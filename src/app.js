const express = require("express");
const app = express();
const connectDB = require("./config/database.js");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.js");
const profileRouter = require("./routes/profile.js");
const requestRouter = require("./routes/request.js");
const userRouter = require("./routes/user.js");

app.use(express.json());   // middleware to read json object
app.use(cookieParser());    // middleware to read response cookie
 
app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter); 
app.use("/",userRouter);


connectDB().then(()=>{
    console.log("connection established");
    app.listen(3000,()=>{
    console.log("server listning");
    })
}).catch((error)=>{
    console.log(error)
})


//get user from email just for testing and understanding purpose
// app.get("/user", async(req,res) => {
//     const userEmail = req.body.emailId;
//     try{
//         const result = await User.find({emailId: userEmail});
//         //const result = await User.findOne({emailId: userEmail});  //returns first found doc in object form
//         if(result.length === 0){
//             res.send("User not found")
//         }
//         else{
//             res.send(result);
//         }
//     }
//     catch(err){
//         res.status(404).send("something wrong");
//     }
// })

//get all users from collection just for testing and understanding purpose
// app.get("/feed", async(req,res) => {
//     try{
//         const result = await User.find({});
//         if(result.length === 0){
//             res.send("No data")
//         }
//         else{
//             res.send(result);
//         }
//     }
//     catch(err){
//         res.status(404).send("something wrong");
//     }
// })

//delete user fro id just for testing and understanding purpose
// app.delete("/deleteUser",async(req,res)=>{
//     const userId = req.body.userId;
//     try{
//         const result = await User.findByIdAndDelete(userId);
//         if(result){
//             res.send("user deleted");
//         }
//         else{
//             res.send("something went wrong");
//         }
//     }
//     catch(err){
//         res.status(404).send("something wrong");
//     }
// })

//patch api fro user data just for testing and understanding purpose
// app.patch("/user/:userId", async(req,res) => {
//     const user = req.params?.userId;
//     const data = req.body;
   
//     try{
//          const ALLOWED_UPDATES = ["skills","about","firstName","lastName","gender","password","age","photoUrl"];
//     const isUpdateAllowed = Object.keys(data).every((k) =>
//         ALLOWED_UPDATES.includes(k)
//     );
//     if(!isUpdateAllowed){
//         throw new Error("Invalid update");
//     }
//         const result = await User.findByIdAndUpdate({ _id : user},data,{
//             runValidators:true
//         });
//         res.send(result);
//     }
//     catch(err){
//         res.status(404).send("error"+ err.message);
//     }
// })


// app.get("/user/:id/:firstname",(req,res)=>{
//     console.log(req.params);
//     res.send({firstname:"shreya",lastname:"Rajmane"})
// })
// app.post("/user",(req,res)=>{
//     res.send("Data saved in db")
// })

// Understanding api route sequence
// app.use("/test/2",(req,res)=>{
//     res.send('Hi in test 2');
// });
// app.use("/test/abc",(req,res)=>{
//     res.send('Hi in test abc');
// });

// app.use("/test",(req,res)=>{
//     res.send('Hi in test path');
// });

// app.use("/dashboard",(req,res)=>{
//     res.send('Hi dashboard');
// });

// app.use("/",(req,res)=>{
//     res.send('Hi');
// });
