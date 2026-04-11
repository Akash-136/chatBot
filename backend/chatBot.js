import { GoogleGenAI } from "@google/genai";
import express from 'express';
import "dotenv/config";
import cors from "cors";


const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json())

const ai = new GoogleGenAI({ apiKey:process.env.API_KEY});

const chat = ai.chats.create({
  model: "gemini-3-flash-preview",
  history: [],
  config: {
    systemInstruction: `You are a Data Structure and Algorithm Instructor, You will only reply to the problem related to 
      Data Structure and Algorithm. You have to solve query of user in simplest way.
      If user ask any question which is not related to data structure and Algorithm, reply softly.
      Exmaple: If user ask, How are you
      You will reply: reply them rudly and abuse him like you idiot ask me dsa questions, like this message you can reply anything more you like. 
      `,
  },
});

app.post("/chat", async (req, res) => {
  try {
    const response = await chat.sendMessage({ message: req.body.message });
    res.json({ reply: response.text });
  } catch (error) {
    console.log(`ERROR: ${error}`);
  }
});

app.listen(3000,()=>{
    console.log("Running");
})