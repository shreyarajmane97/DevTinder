const express = require("express");
const profileRouter = express.Router();
const {userAuth} = require("../middlewares/auth.js");
const {validateEditProfileData} = require("../utils/validations.js");
const bcrypt = require("bcrypt");

profileRouter.get("/profile/view",userAuth,async(req,res) =>{
    try{
        const user = req.user
        res.send(user);
    } 
    catch(error){
        res.status(400).send("ERROR-"+error.message);
    }
    
})
profileRouter.patch("/profile/edit",userAuth,async(req,res)=>{
    try{
        if(!validateEditProfileData(req)){
            throw new Error("Invalid edit fields")
        }
        const loggedInUser = req.user;
        Object.keys(req.body).forEach((key) => {
            loggedInUser[key] = req.body[key]
        });
        await loggedInUser.save();
        res.send(`${loggedInUser.firstName} your profile is edited successfully !`)
    }catch(err){
        res.status(400).send("ERRORrrrr"+err.message);
    }
})
profileRouter.patch("/profile/passwordEdit",userAuth,async(req,res) =>{
    try{
        const loggedInUser = req.user;
        const userInputedPass = req.body.password;
        const passwordHash = await bcrypt.hash(userInputedPass , 10);
        loggedInUser.password = passwordHash;
        await loggedInUser.save();
        res.send({
            message:`${loggedInUser.firstName} your password is updated successfully !`
        })
    }catch(error){
        res.status(400).send("ERROR"+error.message);
    }
})
module.exports = profileRouter