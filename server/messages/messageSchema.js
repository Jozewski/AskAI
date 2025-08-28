import mongoose from "mongoose"

const {Schema }= mongoose

const messageSchema = new Schema({
  model:{
    type: String,
    default: ""
  },
  prompt:{
    type: String,
    default: ""
  },
  message: {
    type: String,
    default: ""
  },
  timestamp: {
    type: Date,
    default: new Date()
  }
})

export default messageSchema


