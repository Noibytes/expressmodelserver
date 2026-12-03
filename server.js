const express = require('express');

const app = express();

// Home route
app.get('/', (req, res) => {
    res.send("Welcome to Express");
});

// About route
app.get('/about', (req, res) => {
    res.send("About Us");
});

// Contact route
app.get('/contact', (req, res) => {
    res.send("Contact Us");
});

// Services route
app.get('/service', (req, res) => {
    res.send("Our Services");
});

app.get('/user/:id',(req,res)=>{
    console.log(req.params.id)
    res.send("user Details")
})

app.get('/employee/:id/:department', (req, res) => {

    console.log(req.params.id);
    console.log(req.params.department);

});

app.get('/employee',(req,res)=>{
    console.log(req.query.name);
    console.log(req.query.department)
})

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});