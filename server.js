const express = require('express')

const app=express()




app.get("/blog",(req,res)=>{


    res.send("Working")



})



const port= process.env.PORT||3000

app.listen(port,()=>{
    console.log("Server running.....")
})