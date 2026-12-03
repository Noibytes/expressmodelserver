const express=require('express')

const app=express()

const employeeRoutes=require('./employeeRoutes')
app.use('/employees',employeeRoutes)

app.listen(5000,()=>{
    console.log("server running")
})