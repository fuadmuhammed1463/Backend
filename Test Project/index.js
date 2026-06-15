const express = require ('express');

const app = express();

app.use(express.json())

app.get('/', (req,res)=>{

    // we use {.send} for html code and {.json} for javascript code
    return res.send("<h1>Hello Everyone!!!</h1>")
})
app.post('/', (req,res)=>{

    return res.send("<h1>uploaded</h1>")
})
app.put('/', (req,res)=>{

    return res.send("<h1>updated</h1>")
})
app.delete('/', (req,res)=>{

    return res.send("<h1>deleted</h1>")
})

app.get('/about', (req,res)=>{

    return res.send("<h1 style=color='red';>welcome to about!!!</h1>")
})


// Params
app.delete('/users/:id', (req,res)=>{

    return res.send("Users deleted with ID" + req.params.id )
})


// Query
app.get('/search', (req, res)=>{
   
    return res.send("Searching for " + req.query.q + "and" + req.query.z )
})

// Body
app.post('/users', (req, res)=>{
    const user = req.body
    return res.send("User created with fullName: " + user.fullName +" "+ user.lastName +" ")
})

app.listen(3000, ()=>{
    console.log("server start at port 3000")
})

