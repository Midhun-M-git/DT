# Reflection Tree Structure

## 1. Visual ASCII Tree
(Trace the paths from top to bottom)

```text
       [ START: Greeting ]
              |
      [ OPEN_1: How are you? ]
              |
      [ BRIDGE: Validation ]
              |
      [ A1_Q1: Gut Reaction ]
      /               \
 [ VICTOR PATH ]     [ VICTIM PATH ]
      |                      |
 [ A1_R_HIGH ]          [ A1_R_LOW ]
      \                      /
       \-------[ BRIDGE ]-------/
                  |
         [ A2_Q1: Helping? ]
         /                \
 [ GIVING PATH ]      [ PROTECTING PATH ]
        |                 |
   [ A2_R_GIVE ]     [ A2_R_TAKE ]
        \                /
         \-----[ BRIDGE ]-----/
                  |
         [ A3_Q1: Who's in the picture? ]
         /                \
 [ WIDE RADIUS ]     [ LOCAL RADIUS ]
        |                 |
   [ A3_R_WIDE ]     [ A3_R_NARROW ]
        \                /
         \-----[ SUMMARY ]-----/
                  |
            [ END: Rest ]
```

## 2. Mermaid Logic Diagram
(Render this using a Mermaid viewer)

```mermaid
graph TD
    START[Start: Hey, Let's Reflect] --> OPEN1[How are you actually feeling?]
    OPEN1 --> BRIDGE_A1[Validate Feeling & Intro: Your Hand in Things]
    
    subgraph Axis_1_Agency
    BRIDGE_A1 --> A1_Q1[What was your gut reaction?]
    A1_Q1 -- Solved/Paused --> A1_D1{Decision}
    A1_Q1 -- Hit/Reactive --> A1_D1
    
    A1_D1 -- Strong Hand --> A1_R_H[Reflection: Choosing your steps]
    A1_D1 -- Heavy Day --> A1_R_L[Reflection: You made a choice to be here]
    end
    
    A1_R_H --> BRIDGE_A2[Intro: What You Gave Back]
    A1_R_L --> BRIDGE_A2
    
    subgraph Axis_2_Orientation
    BRIDGE_A2 --> A2_Q1[Did you help someone?]
    A2_Q1 -- Taught/Helped --> A2_D1{Decision}
    A2_Q1 -- Focused/Support --> A2_D1
    
    A2_D1 -- Giving --> A2_R_G[Reflection: Building Culture]
    A2_D1 -- Protecting --> A2_R_T[Reflection: Protecting your energy]
    end
    
    A2_R_G --> BRIDGE_A3[Intro: How Wide was the World?]
    A2_R_T --> BRIDGE_A3
    
    subgraph Axis_3_Radius
    BRIDGE_A3 --> A3_Q1[Who was in the picture?]
    A3_Q1 -- Team/User --> A3_D1{Decision}
    A3_Q1 -- Just Me --> A3_D1
    
    A3_D1 -- Wide Radius --> A3_R_W[Reflection: Real meaning lives here]
    A3_D1 -- Local Radius --> A3_R_N[Reflection: What you do ripples out]
    end
    
    A3_R_W --> SUMMARY[Narrative Synthesis]
    A3_R_N --> SUMMARY
    
    SUMMARY --> END[End: See you tomorrow]
    
    %% Styling
    classDef default font-family:Outfit, font-size:12px;
    classDef start fill:#22d3ee,color:#000;
    classDef bridge fill:#18181b,color:#22d3ee,stroke:#22d3ee;
    classDef decision fill:#f59e0b,color:#000;
    
    class START,END start;
    class BRIDGE_A1,BRIDGE_A2,BRIDGE_A3 bridge;
    class A1_D1,A2_D1,A3_D1 decision;
```
