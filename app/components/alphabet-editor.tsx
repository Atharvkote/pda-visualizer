"use client"

import type React from "react"
import { useState } from "react"

interface AlphabetEditorProps {
  title: string
  description: string
  alphabet: string[]
  onChange: (alphabet: string[]) => void
  placeholder?: string
}

export function AlphabetEditor({ title, description, alphabet, onChange, placeholder }: AlphabetEditorProps) {
  const [newSymbol, setNewSymbol] = useState("")

  const addSymbol = () => {
    const symbol = newSymbol.trim()
    if (symbol && !alphabet.includes(symbol)) {
      onChange([...alphabet, symbol])
      setNewSymbol("")
    }
  }

  const removeSymbol = (symbolToRemove: string) => {
    onChange(alphabet.filter((symbol) => symbol !== symbolToRemove))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSymbol()
    }
  }

  return (
    <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#3b82f6]/30 transition-all duration-300 shadow-lg">
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-lg font-bold text-white">Σ</span>
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <p className="text-sm text-[#a1a1a1] ml-[52px]">{description}</p>
      </div>

      <div className="p-6 space-y-5">
        <div className="flex gap-3">
          <input
            type="text"
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            maxLength={10}
            className="flex-1 px-4 py-2.5 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all"
          />
          <button
            onClick={addSymbol}
            disabled={!newSymbol.trim() || alphabet.includes(newSymbol.trim())}
            className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 min-h-[3rem] p-4 bg-[#0f0f0f] rounded-lg border border-[#2a2a2a]">
          {alphabet.length === 0 ? (
            <p className="text-sm text-[#525252] italic w-full text-center py-2">
              No symbols defined yet. Add symbols using the input above.
            </p>
          ) : (
            alphabet.map((symbol) => (
              <div key={symbol} className="animate-in fade-in zoom-in duration-200">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-[#3b82f6]/30 rounded-lg text-sm font-mono text-[#60a5fa] hover:border-[#3b82f6]/50 transition-all">
                  <span>{symbol}</span>
                  <button
                    onClick={() => removeSymbol(symbol)}
                    className="w-5 h-5 rounded flex items-center justify-center hover:bg-[#ef4444] hover:text-white transition-all duration-200"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#a1a1a1]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse"></div>
          <span>
            {alphabet.length} symbol{alphabet.length !== 1 ? "s" : ""} defined
          </span>
        </div>
      </div>
    </div>
  )
}
