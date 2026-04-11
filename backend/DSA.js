import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
import 'dotenv/config';

// const ai = new GoogleGenAI({apiKey:process.env.API_KEY});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",
//     contents: "How are you",
//     config: {
//       systemInstruction: `You are a Data Structure and Algorithm Instructor, You will only reply to the problem related to 
//       Data Structure and Algorithm. You have to solve query of user in simplest way.
//       If user ask any question which is not related to data structure and Algorithm, reply softly.
//       Exmaple: If user ask, How are you
//       You will reply: please ask questions related to DSA, like this message you can reply anything more you like. 
//       `,
//     },
//   });
//   console.log(response.text);
// }

// await main();



///////// Automated using history  /////////////
const ai = new GoogleGenAI({apiKey:process.env.API_KEY});

async function main() {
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

  

  const userQuery = await readlineSync.question("Enter query --> ");
  const response1 = await chat.sendMessage({
    message: userQuery,
  });
  console.log("Chat response 1:", response1.text);
  main();
}

main();
