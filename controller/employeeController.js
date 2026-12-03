const Employee = require('../models/employeModel');

// Add Employee
const addEmployee = async (req, res, next) => {
    try {
        const employee = await Employee.create(req.body);

        res.status(201).json({
            success: true,
            message: "Employee added successfully",
            data: employee
        });

    } catch (error) {
        next(error);
    }
};


// Get All Employees + Search + Filter + Pagination + Sorting
const getEmployees = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const filter = {};

        // Search by name or email
        if (req.query.search) {
            filter.$or = [
                { name: { $regex: req.query.search, $options: 'i' } },
                { email: { $regex: req.query.search, $options: 'i' } }
            ];
        }

        // Filter by department
        if (req.query.department) {
            filter.department = req.query.department;
        }

        // Filter by salary
        if (req.query.salary && req.query.salary.lte) {
            filter.salary = {
                $lte: Number(req.query.salary.lte)
            };
        }

        // Sorting
        const sort = req.query.sort || '-createdAt';

        const employees = await Employee.find(filter)
            .sort(sort.split(',').join(' '))
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            message: "Employees fetched successfully",
            data: employees
        });

    } catch (error) {
        next(error);
    }
};


// Get Employee By ID
const getEmployeeById = async (req, res, next) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee fetched successfully",
            data: employee
        });

    } catch (error) {
        next(error);
    }
};


// Update Employee
const updateEmployee = async (req, res, next) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: employee
        });

    } catch (error) {
        next(error);
    }
};


// Delete Employee
const deleteEmployee = async (req, res, next) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Employee deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// Export Controllers
module.exports = {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};