const express = require("express");
const mongoose = require ("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Connection string database
mongoose.connect("mongodb+srv://20256544_db_user:IjxkYzZBOuiN6GcV@testing.l2fgajl.mongodb.net/aptech?retryWrites=true&w=majority")
.then(() => console.log("MongoDB connected Successfully"))
.catch(console.error);

//Schema + Model
const userSchema = new mongoose.Schema({
    studentName: String,
    course: String,
    rating: Number,
    comments: String,
});

const User = mongoose.model("feedback",userSchema,"feedback");

//Routes
app.post ("/feedback", async(req,res)=>{
    try{
        const user = await User.create(req.body);
        res.json({message: "User Registration successfully.", user});

    }catch(err){
        res.status(500).json({error:err.message});
    }
});

// start seerver
app.listen(5000, () => console.log("Server running on port 5000"));