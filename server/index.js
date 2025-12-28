const mongoose = require("mongoose");
const express = require("express");
const cors= require("cors");
const app= express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/toDoList")
.then(()=> console.log("DataBase Connected Successfully"))
.catch(()=> console.error("DataBased failed to connect "));

const taskSchema= new mongoose.Schema({
    name: {type: String , require: true},
    taskCheck : Boolean
})

const taskModel = mongoose.model("taskModel", taskSchema);

// const task1 = new taskModel({name: "gym", taskCheck: true});
// const task2 = new taskModel({name: "study", taskCheck: false});

// task1.save();
// task2.save();

app.get("/taskList",async (req,res)=>{
  const data= await taskModel.find();
  // console.log(data);
  res.json(data);
});

app.delete("/deleteTask/:id",async (req,res)=>{
  const id= req.params.id;
  console.log(id);
  await taskModel.findByIdAndDelete(id);
  res.json("Data Deleted Sucessfully");
});

app.post("/addTask", async (req,res)=>{
  const info = req.body;
  console.log(info);
  const task = new taskModel(info);
  task.save();
  res.json("data added Successfully");
  res.end;

})

app.put("/changeStatus/:id", async (req,res)=>{
  const info = req.body;
  const id= req.params.id;
  console.log(info);
  console.log(id);
  await taskModel.findByIdAndUpdate(id, info , {new: true})
  res.json("Status change successfully");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});