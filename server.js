
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Caling AI Server is ready!");
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        reply: "موتور هوش مصنوعی هنوز فعال نشده است."
      });
    }

    const client = new OpenAI();

    const response = await client.responses.create({
      model: "gpt-5.5",
      instructions: "You are Caling AI, a helpful Persian and English AI assistant.",
      input: req.body.message
    });

    res.json({ reply: response.output_text });

  } catch (error) {
    res.status(500).json({
      reply: "در ارتباط با موتور هوش مصنوعی مشکلی پیش آمد."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Caling AI is running!");
});
