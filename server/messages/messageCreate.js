import mongoose from "mongoose";
import axios from "axios";
import messageModel from "./messageModel.js";

const messageCreate = async (req, res, done) => {
  const { prompt, model } = req.body;
  console.log("prompt, model", prompt, model);


    const response = await axios.post(`${process.env.OLLAMA_API}`, {
      model,
      prompt,
    });
    console.log("response", response);

    let responseText = "";
    const responseLines = response.data.split("\n");
    for (const d of responseLines) {
      try {
        const obj = JSON.parse(d);
        console.log(obj.response);
        responseText += obj.response;
      } catch (err) {
        // Do nothing but log
        console.log("This llama won't hunt!");
      }
    }

    const message = await messageModel.create({
      model,
      prompt,
      message: responseText,
      timestamp: new Date(),
    });
    console.log("message", message);
    const messages = await messageModel.find()

    res.status(200).json({ success: true, messages: messages });
  
  

};

export default messageCreate;
