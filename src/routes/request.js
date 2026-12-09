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
        const allowedStatuses = ["ignored","intrested"];
        if(!allowedStatuses.includes(status)){
            res.status(400).json({message:"Invalid status type:"+status})
        }
        const toUser = await User.findById(toUserId);
        if(!toUser){
            res.status(400).send("User does not exist");
        }
        const connectionReq = new connectionRequest({fromUserId,toUserId,status});
        const isExistingConnectionRequest = await connectionRequest.findOne({$or:[{fromUserId,toUserId},{fromUserId:toUserId,toUserId:fromUserId}]});
        if(isExistingConnectionRequest && status === "intrested"){ //
            return res.status(400).send({message:"Connection request already exists"})
        }
        if(!isExistingConnectionRequest && status === "ignored"){ //
            return res.status(400).send({message:"Connection request does not exists"})
        }
        if(!isExistingConnectionRequest && status === "intrested"){ //
            const data = await connectionReq.save();
            res.json({message:"connection request sent successfully",data})
        }
        if(isExistingConnectionRequest && status === "ignored" && fromUserId.equals(isExistingConnectionRequest.fromUserId)){
            return res.status(400).send({message:"Request sender itself cannot ignore request"})
        }
        if(isExistingConnectionRequest && status === "ignored" && !fromUserId.equals(isExistingConnectionRequest.fromUserId)){
             const updatedRequest = await connectionRequest.findByIdAndUpdate(
                isExistingConnectionRequest._id,
                { status: "ignored" },
                { new: true, runValidators: true }
            );

            return res.json({
                message: "Connection request status updated successfully",
                data: updatedRequest
            });
        }
    }catch(err){
        res.status(404).send("ERROR:"+err);
    }
})
module.exports = requestRouter