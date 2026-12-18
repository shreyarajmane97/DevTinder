const mongoose = require("mongoose");
const connectionRequestSchema= mongoose.Schema({
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    status:{
        type:String,
        required:true,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:'{value} is incorrect status type'
        }
    },
},    {timestamps:true}
);
connectionRequestSchema.index({fromUserId:1,toUserId:1});
connectionRequestSchema.pre("save",function(){
    const connectionReq = this;
    if(connectionReq.fromUserId.equals(connectionReq.toUserId)){
        throw new Error("Cannot send connection request to yourself")
    }
})
const connectionRequest = mongoose.model("connectionRequest",connectionRequestSchema);
module.exports = connectionRequest;