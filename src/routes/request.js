const express = require("express");
const requestRouter = express.Router();
const User = require("../models/user.js");
const {userAuth} = require("../middlewares/auth.js");
const connectionRequest = require("../models/connectionRequest.js");

requestRouter.post("/request/send/:status/:toUserId",userAuth,async(req,res)=>{
    try{
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;
        const allowedStatuses = ["ignored","interested"];
        if(!allowedStatuses.includes(status)){
            return res.status(400).json({message:"Invalid status type:"+status})
        }
        const toUser = await User.findById(toUserId);
        if(!toUser){
           return res.status(400).send("User does not exist");
        }
        const connectionReq = new connectionRequest({fromUserId,toUserId,status});
        const isExistingConnectionRequest = await connectionRequest.findOne({$or:[{fromUserId,toUserId},{fromUserId:toUserId,toUserId:fromUserId}]});
        if(isExistingConnectionRequest){ //
            return res.status(400).send({message:"Connection request already exists"})
        }
        if(!isExistingConnectionRequest && (status === "interested" || status === "ignored")){ //
            const data = await connectionReq.save();
            res.json({message:"connection request sent successfully",data})
        }
    }catch(err){
        res.status(404).send("ERROR:"+err);
    }
})
requestRouter.post("/request/review/:status/:requestId",userAuth,async(req,res)=>{
    try{
        const loggedInUser = req.user._id;
        const {status,requestId} = req.params;
        const allowedStatuses = ["accepted","rejected"];
        if(!allowedStatuses.includes(status)){
            res.status(400).send("Invalid status value"+status);
        }
        const connectionReq = await connectionRequest.findOne({_id:requestId,toUserId:loggedInUser,status:"interested"});
        if(!connectionReq){
            return res.status(400).send("Connection request not found");
        }
        connectionReq.status = status;
        const data = await connectionReq.save();
        return res.json({message:"connection request "+ status,data});
    }catch(error){
        res.status(400).send("ERROR:"+error.message);
    }
})
module.exports = requestRouter