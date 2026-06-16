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

];

app.use((req,res,next)=>{
    console.log(req.method)
    next()
})

app.get('/books',(req,res)=>{
    return res.status(200).json(books)    
})

app.post('/books', (req, res)=>{
    const book = req.body;
    book.id = books.length + 1
    books.push(book)
    return res.status(201).json(books)
})

app.put('/books/:id', (req, res)=>{
    const book = books.find((b)=>b.id == req.params.id)
    book.title = req.body.title
    book.author = req.body.author
    book.price = req.body.price

    return res.status(200).json(book)
})

app.delete('/books/:id', (req, res)=>{
    book = books.filter(b=>(b.id != req.params.id))
    return res.status(200).json({message:"deleted successfully"})
})

app.use((req,res,next)=>{
    return res.status(404).json({massage: "Route not found..."})
})

app.listen(3000, ( )=>{
    console.log("server is running on port 3000")
})