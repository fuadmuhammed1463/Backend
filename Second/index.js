const express =require('express');

const app = express()

app.use(express.json())

let books = [
    {
        id:1,
        title:"Mejnun al-leyla",
        author:"Nefi",
        price: "$230"
    },
    {
        id:2,
        title:"Get Rich",
        author:"Peter",
        price: "$300"
    }

]

app.get('/books',(req,res)=>{
    return res.status(200).json(books)    
})

app.post('/books', (req, res)=>{
    const book = req.body;
    book.id = books.length + 1
    books.push(book)
    return res.status(201).json(books)
})

app.listen(3000, ( )=>{
    console.log("server is running on port 3000")
})