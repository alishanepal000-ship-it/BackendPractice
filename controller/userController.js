const User = require("../model/userModel")

const register = async(req, res) => {
 
    const {firstName, lastName, email, password}=req.body;
    try{
        // ! yo sign le chai chhain vane banera bujhauchha natra chha vane vanne bujhchha
        if(!firstName|| !lastName || !email || !password){  
            return res.status(400).json({
                success: false,
                message:"All fields are required"
            });  

        };

        const existingEmail= await User.findOne({email:email});
        if(existingEmail){
            return res.status(400).json({
                success:false,
                message: "Email already exist."
        });
        };


        const newUSer= new User({
            firstName, lastName, email, password
        });

        await newUSer.save();
        return res.status(201).json({                               
            success:true,
            message: "User Registeres Successfully..",
            newUSer
        })
    }catch(error){
        return res.status(500).json({                               
            success:false,
            message: `Internal Server error ${error}`,
        })

    }
}


const login = async(req, res) => {
 
}


module.exports = {
    register,
    login
}


