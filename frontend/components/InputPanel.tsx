"use client"

export default function InputPanel({ input, setInput }) {
  return (
    <div className="h-full flex flex-col">
      <div className="text-sm mb-1 text-neutral-400">Standard Input</div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={`Enter input exactly as stdin\nExample:\n5\n1 2 3 4 5`}
        className="flex-1 bg-neutral-900 border border-neutral-800 text-white p-3 rounded resize-none"
      />
    </div>
  )
}
