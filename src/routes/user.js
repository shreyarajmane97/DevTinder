const express = require("express");
const userRouter = express.Router();
const connectionRequest = require("../models/connectionRequest");
const {userAuth} = require("../middlewares/auth");
const User = require("../models/user")

const USER_SAFE_DATA = "firstName lastName photoUrl age gender skills about"

userRouter.get("/user/requests/received",userAuth,async(req,res)=>{
    try{
        const loggedInUser = req.user._id;
        const requests= await connectionRequest.find({toUserId:loggedInUser,status:"interested"}).populate("fromUserId",USER_SAFE_DATA);
        if(requests.length === 0){
            return res.status(404).send("No request found");
        }
        res.json({message:"Data fetched successfully",data:requests});
    }catch(error){
        res.status(400).send("ERROR:",error);
    }
})
userRouter.get("/user/connections",userAuth,async(req,res)=>{
    try{
        const loggedInUser = req.user._id;
        const connectionReq= await connectionRequest.find({$or:[{toUserId:loggedInUser,status:"accepted"},
            {fromUserId:loggedInUser,status:"accepted"}]}).populate("fromUserId",USER_SAFE_DATA);

       res.json({connectionReq})
    }catch(error){
        res.status(400).send("ERROR:"+error.message);
    }
})
userRouter.get("/feed",userAuth,async(req,res)=>{
    try{
        const loggedInUser = req.user;
        const page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        limit = limit > 50 ? 50 : limit;
        const skip = (page - 1) * limit;
        const connectionReq= await connectionRequest.find({
            $or:[{fromUserId:loggedInUser._id},{toUserId:loggedInUser._id}]
        }).select("fromUserId toUserId");

        const hideUsersFromFeed = new Set();
        connectionReq.forEach((req)=>{
            hideUsersFromFeed.add(req.fromUserId.toString());
            hideUsersFromFeed.add(req.toUserId.toString())
        })

        const users = await User.find({
            $and:[{_id:{$nin:Array.from(hideUsersFromFeed)}},
                {_id:{$ne:loggedInUser._id}}]
        }).select(USER_SAFE_DATA).skip(skip).limit(limit);

        res.send(users);

    }catch(err){
        res.status(400).json({message:err.message})
    }
})
module.exports = userRouter;