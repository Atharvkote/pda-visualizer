# PDA Visualizer — Interactive Pushdown Automata Simulator

![PDA Visualizer Screenshot](/public/OP-1.png)

**PDA Visualizer** is an interactive simulator for **Pushdown Automata (PDA)**.
It allows students, educators, and enthusiasts to **define, simulate, and visualize PDAs** with live stack tracing and step-by-step execution.



## Features

* **Visual Simulation:** Step through PDA execution, inspect stack at each step.
* **Predefined Examples:** Balanced parentheses, a^n b^n, palindromes, wcw^R.
* **Custom PDAs:** Define your own PDA with states, alphabets, transitions, and start/accept states.
* **State & Stack Highlighting:** Watch transitions and stack operations in real-time.
* **Interactive UI:** Modern, responsive, and intuitive interface built with React + Tailwind.



## Architecture

The simulator is modular: the **simulation engine** is decoupled from the UI for scalability and testability.

```mermaid
flowchart LR
    %% Subgraph: PDA Simulation Engine
    subgraph pda_simulation_engine_boundary["PDA Simulation Engine<br>/app/lib/pda-simulator.ts"]
        simulator_core["Simulator Core<br>/app/lib/pda-simulator.ts"]
        pda_definition_parser["PDA Definition Parser<br>/app/lib/pda-simulator.ts"]
        simulation_state_manager["Simulation State Manager<br>/app/lib/pda-simulator.ts"]
        simulator_core -->|"Uses"| pda_definition_parser
        simulator_core -->|"Manages"| simulation_state_manager
    end

    %% Subgraph: Frontend UI
    subgraph frontend["Frontend UI<br>/app/client"]
        ui_main["Main React App"]
        pda_visualizer["PDA Visualizer Component"]
        input_panel["Input Panel Component"]
        stack_view["Stack View Component"]
        transition_log["Transition Log Component"]
        examples_panel["Example PDAs Panel"]
    end

    %% Subgraph: Store
    subgraph store["State Management<br>/app/lib/pda-store.ts"]
        pda_store["Zustand PDA Store"]
        ui_store["Zustand UI Store"]
    end

    %% Connections: UI to Engine
    ui_main --> pda_visualizer
    ui_main --> input_panel
    ui_main --> stack_view
    ui_main --> transition_log
    ui_main --> examples_panel

    %% UI -> Store
    pda_visualizer --> pda_store
    input_panel --> pda_store
    transition_log --> ui_store
    examples_panel --> pda_store

    %% Store -> Engine
    pda_store --> simulator_core

    %% Example PDAs
    subgraph examples["Example PDAs<br>/app/lib/examplePDAs.ts"]
        example_balanced["Balanced Parentheses PDA"]
        example_anbn["a^n b^n PDA"]
        example_palindromes["Even-Length Palindromes PDA"]
        example_wcwr["wc(w^R) PDA"]
    end
    examples_panel --> examples
    examples --> pda_store

    %% Simulation flow
    simulator_core --> simulation_state_manager
    simulator_core --> stack_view
    simulation_state_manager --> transition_log
    simulator_core --> pda_visualizer

    %% Styling
    style frontend fill:#3B82F6,stroke:#ffffff,stroke-width:2px,color:#ffffff
    style store fill:#10B981,stroke:#ffffff,stroke-width:2px,color:#ffffff
    style pda_simulation_engine_boundary fill:#F59E0B,stroke:#ffffff,stroke-width:2px,color:#ffffff
    style examples fill:#8B5CF6,stroke:#ffffff,stroke-width:2px,color:#ffffff

```

**Modules:**

| Module                       | Responsibility                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| **Simulator Core**           | Orchestrates PDA simulation, processes input strings, coordinates stack updates        |
| **PDA Definition Parser**    | Validates PDA JSON definitions and converts them into internal data structures         |
| **Simulation State Manager** | Tracks current state, stack contents, and transition history for step-by-step playback |



## Tech Stack

| Technology   | Role                                                  |
| ------------ | ----------------------------------------------------- |
| React        | Frontend UI, interactive simulation                   |
| Vite         | Fast frontend development and bundling                |
| Tailwind CSS | Responsive UI styling                                 |
| TypeScript   | Type safety for simulator engine and frontend         |
| Zustand      | State management for simulation state and PDA storage |
| Mermaid      | Diagrams for PDA visualization (optional)             |



## Example PDAs

The app comes with several **ready-to-run examples**:

```ts
import { examplePDAs } from "./examplePDAs"

// Balanced Parentheses
examplePDAs[0]

// a^n b^n Language
examplePDAs[1]

// Even-Length Palindromes
examplePDAs[2]

// wc(w^R) Language
examplePDAs[3]
```

### Example: Balanced Parentheses PDA

```json
{
  "id": "balanced-parentheses",
  "name": "Balanced Parentheses",
  "description": "Accepts strings with balanced parentheses like (())",
  "states": [
    { "name": "q0", "isAccepting": true },
    { "name": "q1", "isAccepting": false }
  ],
  "inputAlphabet": ["(", ")"],
  "stackAlphabet": ["Z", "X"],
  "transitions": [
    { "id": "t1", "from": "q0", "to": "q1", "read": "(", "pop": "Z", "push": "XZ" },
    { "id": "t2", "from": "q1", "to": "q1", "read": "(", "pop": "X", "push": "XX" },
    { "id": "t3", "from": "q1", "to": "q1", "read": ")", "pop": "X", "push": "ε" },
    { "id": "t4", "from": "q1", "to": "q0", "read": ")", "pop": "Z", "push": "Z" }
  ],
  "startState": "q0",
  "startStackSymbol": "Z"
}
```



## Installation

Clone the repo:

```bash
git clone https://github.com/Atharvkote/PDA-Visualizer.git
cd PDA-Visualizer
```

Install dependencies:

```bash
npm install
npm install --prefix client
```



## Running the App

```bash
# Start the frontend (Vite)
npm run client
```

Open your browser at [PDA Visualizer](https://pda-visualizer.vercel.app/) to explore the simulator.



## Creating Custom PDAs

Define a new PDA in **JSON format**:

```ts
const myPDA: PDA = {
  id: "myPDA",
  name: "My Custom PDA",
  description: "Custom PDA Example",
  states: [{ name: "q0", isAccepting: true }],
  inputAlphabet: ["a", "b"],
  stackAlphabet: ["Z", "A"],
  transitions: [
    { id: "t1", from: "q0", to: "q0", read: "a", pop: "Z", push: "AZ" }
  ],
  startState: "q0",
  startStackSymbol: "Z"
}
```

Then load it into the simulator:

```ts
import { usePDAStore } from "./pda-store";

usePDAStore.getState().loadPDA(myPDA);
```



## Roadmap

* [ ] Add NFA/DFA visualization & conversion
* [ ] Support for context-free grammar → PDA conversion
* [ ] Save/load PDA definitions to localStorage or backend
* [ ] Step-through debugging with stack snapshots
* [ ] Export diagrams as SVG/PNG

---

## References

* 📖 [Pushdown Automata Theory](https://en.wikipedia.org/wiki/Pushdown_automaton)
* 📖 [Mermaid Diagram Syntax](https://mermaid.js.org/syntax/flowchart.html)
* 📖 [TypeScript Documentation](https://www.typescriptlang.org/docs/)
* 📖 [Zustand State Management](https://github.com/pmndrs/zustand)



## License

MIT © [Atharva Kote](https://github.com/Atharvkote)


