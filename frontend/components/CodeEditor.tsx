"use client"

import Editor from "@monaco-editor/react"

type Props = {
  language: string
  code: string
  setCode: (value: string) => void
}

export default function CodeEditor({ language, code, setCode }: Props) {
  return (
    <div className="border border-neutral-700 rounded overflow-hidden ">
      <Editor
        className="py-4"
        height="600px"
        theme="vs-dark"
        language={language === "cpp" ? "cpp" : "python"}
        value={code}x
        onChange={(value) => {
          if (typeof value === "string") {
            setCode(value)
          }
        }}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          wordWrap: "on",
          automaticLayout: true,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  )
}
