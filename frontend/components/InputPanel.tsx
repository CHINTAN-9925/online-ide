"use client"

export default function InputPanel({
  input,
  setInput,
}: {
  input: string
  setInput: (val: string) => void
}) {
  return (
    <div className="mb-4">
      <div className="text-sm text-neutral-400 mb-1">
        Standard Input
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={`Enter input here.
• Numbers: one per line
• Arrays: space separated
• Strings: normal text`}
        className="w-full h-28 bg-neutral-900 text-white border border-neutral-800 rounded p-2 resize-none focus:outline-none focus:ring-1 focus:ring-blue-600"
      />
    </div>
  )
}
