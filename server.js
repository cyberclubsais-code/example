const express = require("express");
const cors = require("cors");

const app = express(); // VERY IMPORTANT

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/solve", async (req, res) => {
  const { question } = req.body;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: [
          { role: "user", content: question }
        ]
      })
    });

    const data = await response.json();

    res.json({
      answer: data.choices?.[0]?.message?.content || "No response"
    });

  } catch (err) {
    console.log(err);
    res.json({ answer: "Error connecting to AI" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});