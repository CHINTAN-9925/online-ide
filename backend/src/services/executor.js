import { exec } from "child_process"
import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

export const executeCode = async (language, code, input = "") => {
  const jobId = uuidv4()
  const jobDir = path.join("/tmp", jobId)

  fs.mkdirSync(jobDir, { recursive: true })

  let filename = ""
  let image = ""
  let runCmd = ""

  if (language === "python") {
    filename = "main.py"
    image = "online-ide-python"
    runCmd = "python main.py"
  }

  if (language === "cpp") {
    filename = "main.cpp"
    image = "online-ide-cpp"
    runCmd = "g++ main.cpp -o main && ./main"
  }

  if (language === "c") {
    filename = "main.c"
    image = "online-ide-c"
    runCmd = "gcc main.c -o main && ./main"
  }

  if (language === "java") {
  filename = "Main.java"
  image = "online-ide-java"
  runCmd = "javac Main.java && java Main"
}


  if (!filename) {
    return {
      success: false,
      output: "Unsupported language",
    }
  }

  fs.writeFileSync(path.join(jobDir, filename), code)
  fs.writeFileSync(path.join(jobDir, "input.txt"), input)

  const dockerCmd = `
docker run --rm \
-v ${jobDir}:/app \
-w /app \
${image} \
sh -c "${runCmd} < input.txt"
`

  return new Promise((resolve) => {
    exec(dockerCmd, { timeout: 5000 }, (error, stdout, stderr) => {
      if (error) {
        resolve({
          success: false,
          output: stderr || error.message,
        })
      } else {
        resolve({
          success: true,
          output: stdout,
        })
      }
    })
  })
}
