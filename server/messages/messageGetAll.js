
import messageModel from "./messageModel.js"


const messageGetAll = async (req, res) => {
  const messages = await messageModel.find()
  console.log("messages", messages)
  res.status(200).json({ "message": "Success!", "messages": messages })
}
export default messageGetAll