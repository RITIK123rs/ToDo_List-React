import "./App.css";
import { LuNotebookPen } from "react-icons/lu";
import { FaRegCircle } from "react-icons/fa6";
import { HiOutlineX } from "react-icons/hi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useState } from "react";
import { useEffect } from "react";


function App() {

  const [data,setData]= useState([]);
  const [addTask,setTask]= useState("");
  function fetchData(){
    const temp = fetch("http://localhost:3000/taskList")
    .then(response => response.json())
    .then(info =>{console.log("all Data fetch"),
              setData(info);
    })
    .catch(()=> console.error("Fail to fetchData"));
  }

  const deleteTask = (id)=>{
    console.log(id);
    fetch(`http://localhost:3000/deleteTask/${id}`,{
      method: "delete"}
    )
    .then((info)=> {console.log(info);fetchData()})
    .catch(()=> console.error("failed to delete"))
  }

  useEffect(()=>{
    fetchData();
  },[]);

  const changeHandler= async (e) =>{
    setTask(e.target.value);
    console.log(e.target.value);
  }

  const textAdd= ()=>{
    if(addTask!=""){
      console.log(addTask);
    fetch("http://localhost:3000/addTask",{
      method: "post",
      headers:{
        "Content-Type": "application/json",
      },
      body:JSON.stringify({
        name: addTask,
        taskCheck: false,
      }),
    })
    .then(()=>console.log("Data post Successfully"))
    .catch(()=>console.log("Data post failed"));
    setTask("");
    fetchData();
    }
    else{
      alert("Please Enter The Task Before Adding it. Try Again");
    }

  }

  const changeStatus = (id,newStatus,oldStatus) =>{
    if(newStatus!=oldStatus){
      fetch(`http://localhost:3000/changeStatus/${id}`,{
        method: "put",
        headers: {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({ "taskCheck": newStatus }),
      })
      .then(()=> {console.log("Status changed successfully"); fetchData()})
      .catch(()=> console.log("Failed to change Status"));
    }
  }

  return (
    <div className="toDo "> 
      <div className="rounded-4 px-4 py-4">
        <div className="head d-flex justify-content-between">
          <h1 className="fw-bold">ToDo List</h1>
          <LuNotebookPen className="noteBookIcon"></LuNotebookPen>
        </div>
        <div className="textBox mt-2 bg-white rounded-pill ps-3 d-flex justify-content-between">
          <input value={addTask} className="text py-1 border-0 out" type="text" placeholder="Add Your Task" onChange={changeHandler} />
          <button onClick={textAdd} className="addBtn text-white px-3 py-1 fw-bold rounded-pill">Add Task</button>
        </div>
        <div className="taskList mt-4 overflow-y-scroll">

          {
            data.map((item)=>(
              <div key={item._id} className={`task d-flex align-items-center justify-content-between rounded-pill px-3 py-1 mb-2 ${item.taskCheck ? "active" : "" } `}>
            <div className="d-flex align-items-center">
            {item.taskCheck ? <IoMdCheckmarkCircleOutline className="Circle" onClick={()=>{changeStatus(item._id,false,item.taskCheck)}} ></IoMdCheckmarkCircleOutline> : <FaRegCircle className="Circle" onClick={()=>{changeStatus(item._id,true,item.taskCheck)}}></FaRegCircle> }
            <h4 className="ms-3 mt-1">{item.name}</h4>
            </div>
            <HiOutlineX onClick={()=> deleteTask(item._id)} className="xIcon"></HiOutlineX>
          </div>
            ))
          }

        </div>
      </div>
    </div>
  );
}

export default App;
