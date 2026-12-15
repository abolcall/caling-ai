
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
    const message = req.body.message?.trim();

    if (!message) {
      return res.status(400).json({
        reply: "لطفاً یک پیام بنویس."
      });
    }

    // حالت آزمایشی بدون API
    if (!process.env.OPENAI_API_KEY) {
      return res.json({
        reply:
          "سلام! من کالینگ هستم. پیام تو را دریافت کردم: «" +
          message +
          "»\n\nاین پاسخ در حالت آزمایشی نمایش داده شده است. برای پاسخ هوشمند واقعی باید API فعال شود."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions:
        "You are Caling AI, a helpful Persian and English assistant.",
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "در ارتباط با کالینگ مشکلی پیش آمد."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Caling AI is running!");
});

