export default function OutputPanel({
  output,
  error,
}: {
  output: string
  error: boolean
}) {
  return (
    <div
      className={`mt-4 p-4 rounded whitespace-pre-wrap ${
        error
          ? "bg-red-950 text-red-300"
          : "bg-neutral-900 text-green-300"
      }`}
    >
      {output || "No output"}
    </div>
  )
}
