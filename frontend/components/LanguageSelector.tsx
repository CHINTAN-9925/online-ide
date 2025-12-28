"use client"

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="bg-neutral-900 border border-neutral-700 text-white px-3 py-1 rounded"
    >
      <option value="cpp">C++</option>
      <option value="c">C</option>
      <option value="python">Python</option>
      <option value="java">Java</option>
    </select>
  )
}
