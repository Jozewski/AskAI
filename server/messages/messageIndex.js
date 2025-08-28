import { Router } from "express"
import messageCreate from "./messageCreate.js"
import messageGetAll from "./messageGetAll.js"

const messageRouter = Router() 

messageRouter.post("/", messageCreate)
messageRouter.get("/", messageGetAll)

// messageRouter.get("/refresh/:socketId", messageRefresh)

export default messageRouter
