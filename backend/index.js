const express = require("express")
require('dotenv').config()
const cors =  require("cors")
const mysql = require("./src/DBConnection/index")
const exc = require("./src/DBConnection/excecutions")
const jwt = require("jsonwebtoken")
const port = process.env.PORT || 4000;
const app = express()
const secret = process.env.SECRET_TOKEN;

app.use(cors())

app.post("/token",(req, res)=>{
    const {id: sub, name} = {id:process.env.SC_U, name: process.env.SC_U}

    const token = jwt.sign({
        sub,
        name,
        exp: Date.now() + 60 *1000
    }, secret)
    res.send({token})
})

app.get("/private",(req, res)=>{
    try {
        const token = req.headers.authorization.split(" ")[1]
        const payload = jwt.verify(token, secret)
        
        if(Date.now() > payload.exp){
            return res.status(401).send({error: "token expired"})
        }
        res.send("private")
    } catch (error) {
        res.status(401).send({error: error.message})
    }
})

app.get("/", (req, res) =>{
    res.send(`Get out of here`);
})
app.get("/licenciatura", (req,res)=>{

     try {
        const token = req.headers.authorization.split(" ")[1]
        const payload = jwt.verify(token, secret)
        console.log(token);
        
        if(Date.now() > payload.exp) res.status(401).send({error: "token expired"})
        
         exc(mysql().db, req, res).licenciatura()
    } catch (error) {
        res.status(401).send({error: error.message})
    }
   
})
// app.get("/adminlicenciatura", (req,res)=>{
//     exc(mysql().db, req, res).licenciaturaAdmin()
// })
app.get("/posgrado", (req,res)=>{
     try {
        const token = req.headers.authorization.split(" ")[1]
        const payload = jwt.verify(token, secret)
     
        if(Date.now() > payload.exp) res.status(401).send({error: "token expired"})
        
         exc(mysql().db, req, res).posgrado()
    } catch (error) {
        res.status(401).send({error: error.message}) 
    }
})
// app.get("/adminposgrado", (req,res)=>{
//     exc(mysql().db, req, res).posgradoAdmin()
// })
app.get("/hilos", (req,res)=>{
    exc(mysql().db, req, res).hilos()
})
app.listen(port, ()=> console.log("PORT YOU'RE USING IS:", port));