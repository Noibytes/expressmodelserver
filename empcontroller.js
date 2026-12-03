const getEmployees=(req,res)=>{
    res.status(200).json({
        success: true,
        message: "All employees fetched"

    })
}


const addEmployees=(req,res)=>{
    res.status(201).json({
        success: true,
        message: "Employees Added"


    })
}

module.exports={getEmployees,addEmployees}