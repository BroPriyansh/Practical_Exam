// Task:
// Create Product Management APIs using MongoDB.
// Product Schema:
// {
// title: String,
// price: Number,
// stock: Number
// }

// APIs:
// ● POST /products
// ● Get /products
// ● GET /products/:id
// ● PUT /products/:id
// ● DELETE /products/:id
// Constraints:
// ● title required
// ● price and stock cannot be negative
// ● Proper validation required
// Bonus:
// Create API:
// GET /products/out-of-stock

// Return all products with stock = 0.
// leave mongodb jusrt create the api

const express = require('express')
const app = express()
app.use(express.json())
let product = []
let idCounter = 1
app.post('/product',(req,res) => {
    const { title , price , stock} = req.body
    if(!title){
        return res.status(400).json({error : "No title found"})
    }
    if(price < 0 || stock < 0){
        return res.status(400).json({error : "Product details found incorrect"})   
    }
    const newP = {id:idCounter++ , title , price , stock}
    product.push(newP)
    res.status(201).json(newP)
})

app.get('/product',(req,res) => {
    res.json(product)
})

app.get('/product/:id',(req,res) => {
    const id = parseInt(req.params.id)
    const pro = product.find(p => p.id === id)
    if(!pro){
        return res.status(400).json({error : "No product found"})
    }
    res.json(pro)
})

app.put('/product/:id',(req,res) => {
    const id = parseInt(req.params.id)
    const pro = product.find(p=>p.id === id)
    if(!pro){
        return res.status(400).json({error : "No product found"})
    }
})

app.delete('/product/:id',(req,res) => {
    const id = parseInt(req.params.id)
    const pro = product.find(p => p.id === id)
    if(!pro){
        return res.status(404).json({error : "No title found"})
    }
    product = product.filter(p => p.id !== id)
    res.json({message : "Product deleted successfully"})
})

