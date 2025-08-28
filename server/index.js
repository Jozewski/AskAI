import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import messageRouter from "./messages/messageIndex.js";

const port = process.env.EXPRESS_PORT || 8000;

const app = express();
app.use(express.json());
app.use(cors());
app.disable("x-powered-by");




app.use("/messages", messageRouter);

try {
  const mongoURL = process.env.MONGODB_URL || "";
  await mongoose.connect(mongoURL);
  console.log(`Ollame UI connected to database ${mongoURL}`);

  app.listen(port, () => {
    console.log(`Ollame UI listening on port ${port}`);
  });
} catch (err) {
  console.log(err);
}
