const express=require('express')
const app=express()

app.use(express.json())
app.post('/students/:id',(req,res)=>{
    console.log(req.params.id)
    console.log(req.query.course)
    console.log(req.body.name)
    console.log(req.body.age)
    console.log(req.body.college)

    res.status(200).json({
        success:true,
        student:{
            id:req.params.id,
            course:req.query.course,
            name:req.body.name,
            age:req.body.age,
            college:req.body.college
        }
    })
})

app.listen(3000,()=>{
    console.log("server is running")
})