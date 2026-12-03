const express=require('express')

const app=express()

const employeeRoutes=require('./employeerotes')

app.use('/employees',employeeRoutes)

app.listen(5000, () => {
    console.log("Server running");
});