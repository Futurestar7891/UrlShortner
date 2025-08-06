import mongoose from "mongoose";

const shortUrlSchema = new mongoose.Schema({
  orgUrl: {
    type: String,
    required: true,
  },
  shortUrl:
    {
      shortCode: {
        type: String,
        required: true,
        length: 5, 
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
      clickCount: {
        type: Number,
        default: 0,
      },
    },

});


export const UrlModel = mongoose.model("Url", shortUrlSchema);
