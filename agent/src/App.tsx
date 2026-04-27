import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, RefreshCw, Moon, Sparkles } from 'lucide-react';
import treeData from '../../tree/reflection-tree.json';

type NodeType = 'start' | 'question' | 'decision' | 'reflection' | 'bridge' | 'summary' | 'end';

interface Option {
  text: string;
  target: string;
  signal?: string;
  value?: string;
}

interface Node {
  id: string;
  type: NodeType;
  text?: string;
  options?: Option[];
  next?: string;
  logic?: string;
  signal?: string;
}

interface State {
  currentNodeId: string;
  answers: Record<string, string>;
  signals: Record<string, string>; // Changed to store dominant label for ease
  counts: Record<string, number>;
  history: string[];
}

const App: React.FC = () => {
  const [state, setState] = useState<State>({
    currentNodeId: 'START',
    answers: {},
    signals: {},
    counts: {},
    history: [],
  });

  const currentNode = useMemo(() => {
    return treeData.tree.find((n) => n.id === state.currentNodeId) as Node;
  }, [state.currentNodeId]);

  // Handle auto-advance nodes
  useEffect(() => {
    if (!currentNode) return;

    if (currentNode.type === 'decision') {
      const target = evaluateLogic(currentNode.logic || '', state);
      advance(target);
    } else if (currentNode.type === 'start' || currentNode.type === 'bridge') {
       // Start and bridge might wait for a tiny bit or just allow "Next"
       // Actually, for better UX, let's auto-advance bridge/start after a delay or show a single button
    }
  }, [currentNode]);

  const evaluateLogic = (logic: string, currentState: State) => {
    // Simple logic evaluator
    // Format: "signal:axis2:contribution > signal:axis2:entitlement ? TARGET_A : TARGET_B"
    // Format: "signal:axis1:victor >= 1 ? TARGET_A : TARGET_B"
    
    const parts = logic.split('?');
    const condition = parts[0].trim();
    const targets = parts[1].split(':').map(t => t.trim());

    const match = condition.match(/signal:([\w:]+)\s*([><=]+)\s*(\d+)/);
    if (match) {
      const [_, signalKey, operator, threshold] = match;
      const val = currentState.counts[signalKey] || 0;
      const thresh = parseInt(threshold);
      
      let result = false;
      if (operator === '>') result = val > thresh;
      if (operator === '>=') result = val >= thresh;
      if (operator === '<') result = val < thresh;
      if (operator === '<=') result = val <= thresh;
      if (operator === '==') result = val === thresh;

      return result ? targets[0] : targets[1];
    }

    // Comparison logic: "signal:axis2:contribution > signal:axis2:entitlement"
    const compareMatch = condition.match(/signal:([\w:]+)\s*>\s*signal:([\w:]+)/);
    if (compareMatch) {
      const [_, key1, key2] = compareMatch;
      const val1 = currentState.counts[key1] || 0;
      const val2 = currentState.counts[key2] || 0;
      return val1 >= val2 ? targets[0] : targets[1];
    }

    return targets[0]; // Fallback
  };

  const interpolate = (text: string) => {
    if (!text) return '';
    return text.replace(/\{([\w._|]+)\}/g, (_, path) => {
      // Handle fallback interpolation: {A1_Q2_LOW.answer|A1_Q2_HIGH.answer}
      const options = path.split('|');
      for (const opt of options) {
        const [nodeId, field] = opt.split('.');
        if (field === 'answer' && state.answers[nodeId]) {
          return state.answers[nodeId];
        }
      }

      // Handle dominant calculation: {axis1.dominant}
      if (path.endsWith('.dominant')) {
        const axis = path.split('.')[0];
        const poles = Object.keys(state.counts).filter(k => k.startsWith(axis));
        if (poles.length === 0) return 'neutral';
        
        // Find pool with max count
        let maxPole = poles[0];
        poles.forEach(p => {
          if (state.counts[p] > state.counts[maxPole]) maxPole = p;
        });
        return maxPole.split(':')[1];
      }

      return `[${path}]`;
    });
  };

  const advance = (targetId: string, signal?: string, answerValue?: string) => {
    setState((prev) => {
      const newCounts = { ...prev.counts };
      if (signal) {
        newCounts[signal] = (newCounts[signal] || 0) + 1;
      }
      
      const newAnswers = { ...prev.answers };
      if (answerValue) {
        newAnswers[prev.currentNodeId] = answerValue;
      }

      return {
        currentNodeId: targetId,
        answers: newAnswers,
        signals: prev.signals, // Placeholder
        counts: newCounts,
        history: [...prev.history, prev.currentNodeId],
      };
    });
  };

  const restart = () => {
    setState({
      currentNodeId: 'START',
      answers: {},
      signals: {},
      counts: {},
      history: [],
    });
  };

  if (!currentNode) return <div>Node not found: {state.currentNodeId}</div>;

  return (
    <>
      <div className="glow" />
      <motion.div 
        key={state.currentNodeId}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="container"
      >
        <div className="header">
          <div className="logo">DeepThought Reflect</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(state.history.length / treeData.tree.length) * 100}%` }} />
          </div>
          <Sparkles size={16} color="var(--accent)" />
        </div>

        <div className="content">
          {currentNode.type === 'start' && (
            <>
              <h1>{currentNode.text}</h1>
              <button className="btn-primary" onClick={() => advance(currentNode.next || '')}>
                Begin Reflection <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </button>
            </>
          )}

          {currentNode.type === 'bridge' && (
            <>
              <h1>{interpolate(currentNode.text || '')}</h1>
              <button className="btn-primary" onClick={() => advance(currentNode.next || '')}>
                Continue <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </button>
            </>
          )}

          {currentNode.type === 'question' && (
            <>
              <h1>{interpolate(currentNode.text || '')}</h1>
              <div className="options-grid">
                {currentNode.options?.map((opt, i) => (
                  <button 
                    key={i} 
                    className="option-btn"
                    onClick={() => advance(opt.target, opt.signal, opt.text)}
                  >
                    {opt.text}
                    <ChevronRight size={18} opacity={0.5} />
                  </button>
                ))}
              </div>
            </>
          )}

          {currentNode.type === 'reflection' && (
            <>
              <div className="reflection-text">{interpolate(currentNode.text || '')}</div>
              <button className="btn-primary" onClick={() => advance(currentNode.next || '')}>
                Next <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </button>
            </>
          )}

          {currentNode.type === 'summary' && (
            <>
              <h1>Daily Synthesis</h1>
              <div className="reflection-text" style={{ fontStyle: 'italic', borderLeft: '2px solid var(--accent)', paddingLeft: '20px' }}>
                {interpolate(currentNode.text || '')}
              </div>
              <button className="btn-primary" onClick={() => advance(currentNode.next || '')}>
                Finalize <ArrowRight size={18} style={{ marginLeft: 8 }} />
              </button>
            </>
          )}

          {currentNode.type === 'end' && (
            <div style={{ textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
              >
                <Moon size={48} color="var(--accent)" style={{ marginBottom: 24 }} />
              </motion.div>
              <h1>{currentNode.text}</h1>
              <button className="option-btn" style={{ marginTop: 32, margin: '32px auto 0' }} onClick={restart}>
                <RefreshCw size={18} style={{ marginRight: 8 }} /> Start New Session
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default App;
