"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import PixelBlast from "@/app/utils/pixel-blast"
import Spotlight from "@/app/utils/spotlight"

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-gray-200">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur border-b border-gray-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-[#3b82f6]/40">
                <span className="text-white font-bold">P</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PDA Visualizer</h1>
                <p className="text-sm font-medium text-gray-400">Interactive Pushdown Automata Learning Tool</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
                How it works
              </a>
              <a href="#about-pda" className="text-gray-300 hover:text-white transition-colors">
                About PDA
              </a>
              <a href="#examples" className="text-gray-300 hover:text-white transition-colors">
                Examples
              </a>
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 transition"
              >
                Open App
              </Link>
            </nav>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent" />
      </header>

      <main>
        <section className="relative overflow-hidden min-h-screen">
          {/* Background overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-0" />

          <div className="absolute inset-0 z-0">
            <PixelBlast />
          </div>
          <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(500px_200px_at_20%_0%,rgba(59,130,246,0.15),transparent)]" />
          <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(600px_240px_at_80%_10%,rgba(139,92,246,0.15),transparent)]" />

          {/* Hero content */}
          <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:py-40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-7"
              >
                <h1 className="text-balance text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                  Learn, Define, and Simulate
                  <span className="block bg-clip-text text-transparent bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6]">
                    Pushdown Automata
                  </span>
                </h1>
                <p className="mt-5 text-pretty text-gray-300 leading-relaxed max-w-2xl">
                  A modern, interactive tool to build PDAs, visualize state transitions, and watch the stack evolve in
                  real time. Perfect for students learning Theory of Computation and educators explaining context-free
                  language recognition.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <Link
                  href="/dashboard"
                    className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] shadow-lg shadow-[#3b82f6]/30 hover:opacity-90 transition"
                  >
                    Open the App
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white/90 border border-gray-800 hover:border-gray-700"
                  >
                    How it works
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="lg:col-span-5"
              >
                <Spotlight className="custom-spotlight-card" spotlightColor="rgb(34, 5, 88)">
                  <div className="relative rounded-2xl border-2 border-gray-800 bg-transparent p-6 backdrop-blur z-10">
                    <div className="mb-4 text-sm text-gray-400">What you can do:</div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <li className="rounded-xl border border-gray-800/80 bg-gradient-to-br to-[#220558] from-gray-900/60 px-4 py-3">
                        <span className="font-semibold text-white">Define</span>
                        <p className="text-gray-400 mt-1">States, alphabets, and transitions</p>
                      </li>
                      <li className="rounded-xl border border-gray-800/80 bg-gradient-to-br to-[#220558] from-gray-900/60 px-4 py-3">
                        <span className="font-semibold text-white">Simulate</span>
                        <p className="text-gray-400 mt-1">Step-by-step execution with stack</p>
                      </li>
                      <li className="rounded-xl border border-gray-800/80 bg-gradient-to-br to-[#220558] from-gray-900/60 px-4 py-3">
                        <span className="font-semibold text-white">Visualize</span>
                        <p className="text-gray-400 mt-1">Graph view of states and edges</p>
                      </li>
                      <li className="rounded-xl border border-gray-800/80 bg-gradient-to-br to-[#220558] from-gray-900/60 px-4 py-3">
                        <span className="font-semibold text-white">Share</span>
                        <p className="text-gray-400 mt-1">Import/export example machines</p>
                      </li>
                    </ul>
                    <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent" />
                    <p className="mt-5 text-xs text-gray-500">
                      Tip: Use example PDAs like balanced parentheses, a^n b^n, palindromes, and wcw^R to get started fast.
                    </p>
                  </div>
                </Spotlight>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-16 relative z-10">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">How it works</h2>
            <p className="mt-3 text-gray-400">
              Three simple steps to explore how PDAs recognize context-free languages.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                1. Define
              </div>
              <h3 className="mt-3 text-white font-semibold">Build your PDA</h3>
              <p className="mt-2 text-sm text-gray-400">
                Add states, pick input/stack alphabets, and specify transitions with reads, pops, and pushes.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                2. Simulate
              </div>
              <h3 className="mt-3 text-white font-semibold">Run inputs</h3>
              <p className="mt-2 text-sm text-gray-400">
                Execute step-by-step or auto-play. Watch the stack mutate and track branches with epsilon transitions.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                3. Analyze
              </div>
              <h3 className="mt-3 text-white font-semibold">Understand decisions</h3>
              <p className="mt-2 text-sm text-gray-400">
                Inspect the execution steps and acceptance conditions: final state with empty input.
              </p>
            </div>
          </div>
        </section>


        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">How it works</h2>
            <p className="mt-3 text-gray-400">
              Three simple steps to explore how PDAs recognize context-free languages.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                1. Define
              </div>
              <h3 className="mt-3 text-white font-semibold">Build your PDA</h3>
              <p className="mt-2 text-sm text-gray-400">
                Add states, pick input/stack alphabets, and specify transitions with reads, pops, and pushes.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                2. Simulate
              </div>
              <h3 className="mt-3 text-white font-semibold">Run inputs</h3>
              <p className="mt-2 text-sm text-gray-400">
                Execute step-by-step or auto-play. Watch the stack mutate and track branches with epsilon transitions.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                3. Analyze
              </div>
              <h3 className="mt-3 text-white font-semibold">Understand decisions</h3>
              <p className="mt-2 text-sm text-gray-400">
                Inspect the execution steps and acceptance conditions: final state with empty input.
              </p>
            </div>
          </div>
        </section>

        <section id="about-pda" className="mx-auto max-w-7xl px-6 py-16 text-gray-300">
          <h2 className="text-3xl font-bold text-white mb-4">What is a Pushdown Automaton (PDA)?</h2>
          <p className="mb-4">
            A <span className="font-semibold text-white">Pushdown Automaton (PDA)</span> is an extension of a finite automaton
            that has access to a stack. The stack gives the automaton extra memory, allowing it to recognize
            <span className="font-semibold text-white"> context-free languages (CFLs)</span>. Examples of context-free languages include
            balanced parentheses <code>()</code>, strings of the form <code>a^n b^n</code>, even-length palindromes, and
            mirrored patterns like <code>w c w^R</code>.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Formal Definition</h3>
          <p className="mb-4">
            A PDA is formally defined as a 7-tuple:
            <br />
            <span className="font-semibold text-white">M = (Q, Σ, Γ, δ, q₀, Z₀, F)</span> where:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li><strong>Q</strong>: finite set of states</li>
            <li><strong>Σ</strong>: input alphabet</li>
            <li><strong>Γ</strong>: stack alphabet</li>
            <li>
              <strong>δ</strong>: transition function
              <br />
              {"δ: Q × (Σ ∪ {ε}) × Γ → P(Q × Γ*)"}
              <br />
              (maps current state, input symbol, and stack top to next states and symbols to push)
            </li>
            <li><strong>q₀ ∈ Q</strong>: start state</li>
            <li><strong>Z₀ ∈ Γ</strong>: initial stack symbol</li>
            <li><strong>F ⊆ Q</strong>: set of accepting states</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Acceptance Condition</h3>
          <p className="mb-4">
            A PDA accepts an input string if, after reading the entire string, it reaches an accepting state and the stack is in a valid final configuration. Epsilon (ε) transitions allow the PDA to change states or modify the stack without consuming input symbols.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Stack Behavior</h3>
          <p className="mb-4">
            The stack operates as a Last-In-First-Out (LIFO) memory. Push sequences are applied so that the leftmost symbol becomes the top of the stack. Pop operations compare against the top symbol of the stack. This mechanism enables recognition of nested and mirrored structures in the input.
          </p>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Example: Balanced Parentheses PDA</h3>
          <p className="mb-2">This PDA accepts strings like <code>()</code>, <code>(())</code>, <code>()()</code>:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>{"δ(q0, '(', Z) = {(q1, XZ)}"}</li>
            <li>{"δ(q1, '(', X) = {(q1, XX)}"}</li>
            <li>{"δ(q1, ')', X) = {(q1, ε)}"}</li>
            <li>{"δ(q1, ')', Z) = {(q0, Z)}"}</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Example: aⁿbⁿ PDA</h3>
          <p className="mb-2">Accepts strings with equal numbers of a's followed by b's, e.g., <code>aaabbb</code>:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>{"δ(q0, 'a', Z) = {(q0, AZ)}"}</li>
            <li>{"δ(q0, 'a', A) = {(q0, AA)}"}</li>
            <li>{"δ(q0, 'b', A) = {(q1, ε)}"}</li>
            <li>{"δ(q1, 'b', A) = {(q1, ε)}"}</li>
            <li>{"δ(q1, ε, Z) = {(q2, Z)}"}</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Example: Even-length Palindrome PDA</h3>
          <p className="mb-2">Accepts strings like <code>abba</code>, <code>baab</code>:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>{"δ(q0, 'a', Z) = {(q0, AZ)}"}</li>
            <li>{"δ(q0, 'b', Z) = {(q0, BZ)}"}</li>
            <li>{"δ(q0, 'a', A) = {(q0, AA)}"}</li>
            <li>{"δ(q0, 'b', B) = {(q0, BB)}"}</li>
            <li>{"δ(q0, ε, Z) = {(q1, Z)}"}</li>
            <li>{"δ(q1, 'a', A) = {(q1, ε)}"}</li>
            <li>{"δ(q1, 'b', B) = {(q1, ε)}"}</li>
            <li>{"δ(q1, ε, Z) = {(q2, Z)}"}</li>
          </ul>

          <h3 className="text-2xl font-semibold text-white mt-6 mb-2">Example: wcw⁻¹ PDA</h3>
          <p className="mb-2">Accepts strings of the form <code>w c w^R</code>:</p>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>{"δ(q0, 'a', Z) = {(q0, AZ)}"}</li>
            <li>{"δ(q0, 'b', Z) = {(q0, BZ)}"}</li>
            <li>{"δ(q0, 'a', A) = {(q0, AA)}"}</li>
            <li>{"δ(q0, 'b', B) = {(q0, BB)}"}</li>
            <li>{"δ(q0, 'c', Z) = {(q1, Z)}"}</li>
            <li>{"δ(q1, 'a', A) = {(q1, ε)}"}</li>
            <li>{"δ(q1, 'b', B) = {(q1, ε)}"}</li>
            <li>{"δ(q1, ε, Z) = {(q2, Z)}"}</li>
          </ul>

          <p className="mt-4">
            This PDA uses the stack to store symbols while reading the first part of the string and then matches them in reverse after the separator <code>c</code>. Acceptance occurs when the stack returns to its initial symbol and the PDA reaches an accepting state.
          </p>
        </section>


        {/* Solved Examples */}
        <section id="examples" className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Solved Examples</h2>
            <p className="mt-3 text-gray-400">Explore classic PDAs and try their inputs directly in the app.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Example: Balanced Parentheses */}
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                Balanced Parentheses
              </div>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                Accepts strings of <code className="text-white">()</code> that are properly balanced, e.g.,{" "}
                <code className="text-white">"()"</code>, <code className="text-white">"(())"</code>,{" "}
                <code className="text-white">"()()"</code>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">ε-moves</span>
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">Stack: Z, (</span>
              </div>
              <Link
               href="/dashboard"
                className="mt-5 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 transition"
              >
                Try in App
              </Link>
            </div>

            {/* Example: a^n b^n */}
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                a^n b^n
              </div>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                Accepts strings where the number of <code className="text-white">a</code>'s equals the number of
                <code className="text-white"> b</code>'s, e.g., <code className="text-white">"ab"</code>,{" "}
                <code className="text-white">"aabb"</code>, <code className="text-white">"aaabbb"</code>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">Two phases</span>
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">
                  Push a / pop b
                </span>
              </div>
              <Link
               href="/dashboard"
                className="mt-5 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 transition"
              >
                Try in App
              </Link>
            </div>

            {/* Example: Even-length Palindromes */}
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                Even Palindromes
              </div>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                Accepts even-length palindromes over a small alphabet by mirroring symbols with the stack.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">
                  Mirror check
                </span>
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">
                  ε mid switch
                </span>
              </div>
              <Link
               href="/dashboard"
                className="mt-5 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 transition"
              >
                Try in App
              </Link>
            </div>

            {/* Example: w c w^R */}
            <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 p-6">
              <div className="inline-flex items-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] px-2.5 py-1 text-xs font-semibold text-white">
                w c w^R
              </div>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                Accepts strings of the form <code className="text-white">w c w^R</code>, using{" "}
                <code className="text-white">c</code>
                as a separator between mirrored substrings.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">
                  Mirror separator
                </span>
                <span className="rounded-full border border-gray-800 px-3 py-1 text-xs text-gray-300">Stack check</span>
              </div>
              <Link
                href="/dashboard"
                className="mt-5 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 transition"
              >
                Try in App
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-7xl px-6 pb-12">
        <div className="rounded-2xl border-2 border-gray-800 bg-gradient-to-br to-[#220558] via-gray-950 from-gray-900/60 px-4 py-4 text-center text-sm text-gray-400 backdrop-blur">
          Built for learning PDAs — define, simulate, and analyze.{" "}
          <Link href="/dashboard" className="text-white underline underline-offset-4 decoration-[#3b82f6] hover:opacity-90">
            Open the app
          </Link>
        </div>
      </footer>
    </div>
  )
}
