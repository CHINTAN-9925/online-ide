import express from "express"
import { executeCode } from "../services/executor.js"

const router = express.Router()

router.post("/", async (req, res) => {
  const { language, code } = req.body
  console.log(code)

  if (!language || !code) {
    return res.status(400).json({
      success: false,
      output: "language and code are required"
    })
  }

  const result = await executeCode(language, code)
  res.json(result)
})

export default router
