"use client"

import { useEffect, useState } from "react"
import { Play } from "lucide-react"
import CodeEditor from "@/components/CodeEditor"
import OutputPanel from "@/components/OutputPanel"
import LanguageSelector from "@/components/LanguageSelector"
import { api } from "@/lib/api"

const BOILERPLATE: Record<string, string> = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello from CodeForge!" << endl;
    return 0;
}`,

  c: `#include <stdio.h>

int main() {
    printf("Hello from CodeForge!\\n");
    return 0;
}`,

  python: `print("Hello from CodeForge!")`,

  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from CodeForge!");
    }
}`,
}

export default function Home() {
  const [language, setLanguage] = useState("cpp")
  const [code, setCode] = useState("")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedCode = localStorage.getItem(`code-${language}`)
    if (savedCode) setCode(savedCode)
    else setCode(BOILERPLATE[language])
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
    <main className="h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      <header className="flex items-center justify-between px-8 py-4 border-b border-neutral-800">
        <h1 className="text-2xl font-bold tracking-wide text-white">
          CodeForge
        </h1>
        <LanguageSelector language={language} setLanguage={setLanguage} />
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[70%] flex flex-col px-6 py-5 gap-4">
          <div className="flex justify-end">
            <button
              onClick={runCode}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 font-semibold bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium disabled:opacity-50"
            >
              <Play size={16} />
              {loading ? "Running..." : "Run"}
            </button>
          </div>

          <div className="flex-1 mt-2 rounded-lg overflow-hidden border border-neutral-800">
            <CodeEditor
              language={language}
              code={code}
              setCode={setCode}
            />
          </div>
        </div>

        <div className="w-[30%] flex flex-col border-l border-neutral-800 px-6 py-5 gap-4">
          <div>
            <h2 className="text-base font-semibold tracking-wide text-neutral-300 mb-2">
              Standard Input
            </h2>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Each input on new line
Arrays: space-separated`}
              className="w-full h-36 bg-neutral-900 border border-neutral-700 rounded-md p-3 text-sm font-mono outline-none resize-none focus:border-blue-500"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-base font-semibold tracking-wide text-neutral-300 mb-2">
              Output
            </h2>
            <OutputPanel output={output} error={error} />
          </div>
        </div>
      </div>
    </main>
  )
}
