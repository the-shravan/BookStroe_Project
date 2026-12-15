import books from "../model/bookSchema.js";

export const getBook = async (req, res) => {
    try {
        const book = await books.find()
        res.status(200).json({
            status: true,
            message: "get all books....",
            data: book
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}

export const createBook = async (req, res) => {
    try {
        const newBook = await books.create(req.body)
        res.status(201).json({
            status: true,
            message: "add book.........",
            data: newBook
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}
