import mongoose from "mongoose";

const schema = new mongoose.Schema({
    title: String,
    price: String,
    author: String,
    category: String,
    oldPrice: String,
    rating: String,
    image: String,
    description: String


})
const books = mongoose.model("Book", schema)
export default books