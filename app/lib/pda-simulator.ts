import type { PDA, PDATransition, ExecutionStep } from "./pda-store"

interface Configuration {
  state: string
  input: string
  stack: string[]
}

interface SimulationResult {
  steps: ExecutionStep[]
  accepted: boolean
}

export class PDASimulator {
  private pda: PDA
  private steps: ExecutionStep[]

  constructor(pda: PDA) {
    this.pda = pda
    this.steps = []
  }

  simulate(inputString: string): SimulationResult {
    this.steps = []
    const initialConfig: Configuration = {
      state: this.pda.startState,
      input: inputString,
      stack: [this.pda.startStackSymbol],
    }
    this.addStep(initialConfig, undefined, "Starting simulation")
    const result = this.simulateRecursive([initialConfig], 0, new Set())
    return { steps: this.steps, accepted: result }
  }

  private simulateRecursive(configurations: Configuration[], stepCount: number, visited: Set<string>): boolean {
    if (stepCount > 1000) return false
    let accepted = false
    const newConfigurations: Configuration[] = []
    for (const config of configurations) {
      const key = `${config.state}|${config.input}|${config.stack.join(",")}`
      if (visited.has(key)) continue
      visited.add(key)
      if (this.isAcceptingConfiguration(config)) {
        this.addStep(config, undefined, "Accepted!")
        accepted = true
        continue
      }
      const transitions = this.findApplicableTransitions(config)
      for (const t of transitions) {
        const newConfig = this.applyTransition(config, t)
        if (newConfig) {
          newConfigurations.push(newConfig)
          this.addStep(newConfig, t, this.generateExplanation(config, t, newConfig))
        }
      }
    }
    if (newConfigurations.length > 0) {
      accepted ||= this.simulateRecursive(newConfigurations, stepCount + 1, visited)
    }
    return accepted
  }

private findApplicableTransitions(config: Configuration): PDATransition[] {
  return this.pda.transitions
    .filter((t) => t.from === config.state)
    .filter((t) => {
      const inputSymbol = config.input.length > 0 ? config.input[0] : "ε"
      if (t.read !== "ε" && t.read !== inputSymbol) return false
      const stackTop = config.stack.length > 0 ? config.stack[config.stack.length - 1] : ""
      if (t.pop !== "ε" && t.pop !== stackTop) return false
      return true
    })
    .sort((a, b) => (a.read === "ε" && b.read !== "ε" ? -1 : 0))
}


  private applyTransition(config: Configuration, transition: PDATransition): Configuration | null {
    const newConfig: Configuration = {
      state: transition.to,
      input: config.input,
      stack: [...config.stack],
    }
    if (transition.read !== "ε") {
      if (config.input.length === 0 || config.input[0] !== transition.read) return null
      newConfig.input = config.input.slice(1)
    }
    if (transition.pop !== "ε") {
      const stackTop = config.stack[config.stack.length - 1]
      if (stackTop !== transition.pop) return null
      newConfig.stack.pop()
    }
    if (transition.push !== "ε") {
      const symbolsToPush = transition.push.split("").reverse()
      newConfig.stack.push(...symbolsToPush)
    }
    return newConfig
  }

  private generateExplanation(config: Configuration, transition: PDATransition, newConfig: Configuration): string {
    let explanation = `In state ${config.state}, `
    if (transition.read !== "ε") {
      explanation += `reading symbol '${transition.read}' from input. `
    } else {
      explanation += `making epsilon transition. `
    }
    if (transition.pop !== "ε" && transition.push !== "ε") {
      explanation += `Pop '${transition.pop}' and push '${transition.push}'. `
    } else if (transition.pop !== "ε") {
      explanation += `Pop '${transition.pop}'. `
    } else if (transition.push !== "ε") {
      explanation += `Push '${transition.push}'. `
    }
    if (config.state !== newConfig.state) {
      explanation += `Transition to state ${newConfig.state}. `
    }
    const oldStackStr = config.stack.join(" ")
    const newStackStr = newConfig.stack.join(" ")
    if (oldStackStr !== newStackStr) {
      explanation += `Stack changes from [${oldStackStr}] to [${newStackStr}].`
    }
    return explanation
  }

private addStep(config: Configuration, transition?: PDATransition, explanation?: string, accepted: boolean = false): void {
  const step: ExecutionStep = {
    stepNumber: this.steps.length,
    currentState: config.state,
    remainingInput: config.input,
    stack: [...config.stack],
    transition,
    explanation: explanation || "",
    configuration: `(${config.state}, ${config.input || "ε"}, ${config.stack.join("")})`,
    accepted // ← instead of false
  }
  this.steps.push(step)
}


  private isAcceptingConfiguration(config: Configuration): boolean {
    return config.input === "" && config.stack.length === 1 && config.stack[0] === this.pda.startStackSymbol && this.isAcceptingState(config.state)
  }

  private isAcceptingState(stateName: string): boolean {
    return this.pda.states.some((state) => state.name === stateName && state.isAccepting)
  }
}
