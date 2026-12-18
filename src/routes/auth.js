const express = require("express");
const authRouter = express.Router();
const User = require("../models/user.js");
const {validateSignupData} = require("../utils/validations.js");
const bcrypt = require("bcrypt");


authRouter.post("/signup",async(req,res) =>{
    console.log(req.body);

    // just for testing with hardcoded object
    // const user = new User({
    //     firstName:"shreya",
    //     lastName:"Rajmane",
    //     gender:"Female",
    //     passsword:"test",
    //     age: 29,
    //     emailId:"ssr@gmail.com"
    // })
    try{
        validateSignupData(req);
        const {firstName,lastName,emailId,password,age,skills,about} = req.body;
        const passwordHash = await bcrypt.hash(password,10);
        const user = new User({firstName,lastName,emailId,password:passwordHash,age,skills,about});
        await user.save(); 
        res.send('User created');
    }
    catch (err){
        res.status(404).send("ERROR"+err.message);
    }
})


authRouter.post("/login",async(req,res)=>{
    try{
        const {emailId,password} = req.body;
        //first check if email id is resent in db or not and then compare password if user exist
        const user = await User.findOne({emailId:emailId});
        if(!user){
            throw new Error("Email id is not present")
        }
        const isPasswordValid = await user.validatePassword(password);
        if(isPasswordValid){
            const token = await user.getJWT(); 
            res.cookie("token",token);
            res.send("login successful")
        }
        else{
            throw new Error("Password is not correct");
        }
    }
    catch(err){
        res.status(404).send("ERROR"+err.message);
    }
})
authRouter.post("/logout",async(req,res) =>{
    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send();
})
module.exports = authRouter 