"use client"

import Editor from "@monaco-editor/react"

export default function CodeEditor({ language, code, setCode }: any) {
  return (
    <div className="h-full rounded border border-neutral-800 overflow-hidden py-4">
      <Editor
        height="100%"
        theme="vs-dark"
        language={
          language === "cpp" ? "cpp" :
          language === "c" ? "c" :
          language === "java" ? "java" :
          "python"
        }
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          automaticLayout: true,
        }}
      />
    </div>
  )
}
