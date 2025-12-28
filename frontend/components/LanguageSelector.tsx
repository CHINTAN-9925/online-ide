export default function LanguageSelector({
  language,
  setLanguage,
}: {
  language: string
  setLanguage: (v: string) => void
}) {
  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="bg-neutral-900 border border-neutral-700 px-3 py-1 rounded"
    >
      <option value="cpp">C++</option>
      <option value="python">Python</option>
    </select>
  )
}
