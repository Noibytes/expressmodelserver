const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
require('dotenv').config({ path: '../.env' });

const app = express();

const connectDB = require('../config/db');
const employeeRoute = require('../route/employeeRoute');

// Middleware
app.use(express.json());

// MongoDB connection
connectDB();

// Employee routes
app.use('/employees', employeeRoute);

// Invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    let statusCode = 500;

    if (err.name === 'CastError' || err.name === 'ValidationError') {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message: err.message
    });
});

// Start server
app.listen(process.env.PORT || 6000, () => {
    console.log('Server is running');
});