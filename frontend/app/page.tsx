"use client"

import { useEffect, useState } from "react"
import CodeEditor from "@/components/CodeEditor"
import OutputPanel from "@/components/OutputPanel"
import LanguageSelector from "@/components/LanguageSelector"
import InputPanel from "@/components/InputPanel"
import { api } from "@/lib/api"

export default function Home() {
  const [language, setLanguage] = useState("cpp")
  const [code, setCode] = useState("")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(`code-${language}`)
    if (saved) setCode(saved)
  }, [language])

  useEffect(() => {
    localStorage.setItem(`code-${language}`, code)
  }, [code, language])

  const runCode = async () => {
    setLoading(true)
    setError(false)
    setOutput("")

    try {
      const res = await api.post("/execute", {
        language,
        code,
        input,
      })

      setOutput(res.data.output || "")
      setError(!res.data.success)
    } catch {
      setError(true)
      setOutput("Execution failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="h-screen bg-neutral-950 text-white flex flex-col">
      <header className="flex items-center justify-between px-6 py-3 border-b border-neutral-800">
        <h1 className="text-lg font-semibold">Online IDE</h1>
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[70%] p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-neutral-400">Editor</span>
            <button
              onClick={runCode}
              disabled={loading}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm disabled:opacity-50"
            >
              {loading ? "Running..." : "Run"}
            </button>
          </div>

          <div className="flex-1">
            <CodeEditor
              language={language}
              code={code}
              setCode={setCode}
            />
          </div>
        </div>

        <div className="w-[30%] border-l border-neutral-800 p-4 flex flex-col">
          <InputPanel input={input} setInput={setInput} />
          <OutputPanel output={output} error={error} />
        </div>
      </div>
    </main>
  )
}
