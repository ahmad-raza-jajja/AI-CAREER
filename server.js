import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;

app.post("/career", async (req, res) => {
  try {
    const { skills, interests, goals } = req.body;

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3",
      {
        inputs: `You are a career AI assistant. Suggest career paths and a learning roadmap for someone with skills: ${skills}, interests: ${interests}, and goals: ${goals}.`
      },
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
        },
      }
    );

    res.json({ roadmap: response.data[0].generated_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong!" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
});
