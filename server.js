const express = require ('express')
const bcrypt = require('bcryptjs')

const app = express()
require ('./database')

const User = require('./Modle/user')
const user = require('./Modle/user')

    //Middleware
app.use(express.json());

//Registration API
app.post('/register',async(req,res)=>{
    try{
        //data.req.body sey aayega
        const{name,email, password}=req.body
        console.log(req.body)

        //check user allready exits
        const olderUser = await user.findOne({email})
        if(olderUser){
            return res.status(400).json({
                message:"User already exits"
            })
        }
        //salt Generate
        const salt = await bcrypt.genSalt(10);
        console.log("Salt =>",salt);

        //Password hash
        const hashedPassword = bcrypt.hash(password, salt);
        console.log("Encrypted Password => ", hashPassword);

        //save in Database
        const user = new User({
            name,
            email,
            password: hashPassword
        });

        await user.save();

        res.status(201).json({
            message:"user Registered successfully",
            data:user
        })
    }catch(error){
        console.log(error);
    }
})
