const validator = require("validator");


const validateSignupData=(req)=>{
    const {firstName,lastName,password,age,emailId} = req.body;
    if(!firstName || !lastName || !password || !emailId){
        throw new Error("Name,lastname,email and password cannot be empty");
    }
    if(!validator.isEmail(emailId)){
        throw new Error("Invalid email id");
    }
}
const validateEditProfileData=(req)=>{
    const allowedEditFields = ["firstName","lastName","age","about","skills"];
    const isFieldValid = Object.keys(req.body).every((key) =>
        allowedEditFields.includes(key)
    )
    return isFieldValid;
}
module.exports = {validateSignupData,validateEditProfileData}