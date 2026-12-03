const express=require('express')


const app=express()

app.use((req,res,next)=>{
    console.log("inside middleware")
    next()

})
app.get('/employee',(req,res)=>{
    res.status(200).json({
        success:true,
        "message":"All employees fetched"
    })
})
app.listen(4000,()=>{
    console.log("server is running")
})