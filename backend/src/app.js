import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import executeRoute from "./routes/execute.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Backend running")
})

app.use("/execute", executeRoute)

const PORT = process.env.PORT || 8000
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
})
