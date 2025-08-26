import mongoose from 'mongoose';

const searchSchema = new mongoose.Schema ({
    city: {type: String, required: true},
    temperature: Number,
    description: String,
    date: { type: Date, default: Date.now}
})

export default mongoose.model("Search", searchSchema);