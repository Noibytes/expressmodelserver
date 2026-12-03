const express = require('express');

const router = express.Router();

const { getEmployees, addEmployees } = require('./empcontroller');

router.get('/', getEmployees);

router.post('/', addEmployees);

module.exports = router;