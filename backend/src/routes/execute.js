import express from "express"
import { executeCode } from "../services/executor.js"

const router = express.Router()

router.post("/", async (req, res) => {
  const { language, code, input = "" } = req.body

  if (!language || !code) {
    return res.status(400).json({
      success: false,
      output: "language and code are required",
    })
  }

  try {
    const result = await executeCode(language, code, input)
    res.json(result)
  } catch (err) {
    res.json({
      success: false,
      output: err.message || "Execution failed",
    })
  }
})

export default router
