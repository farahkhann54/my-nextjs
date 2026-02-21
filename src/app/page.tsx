"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [todos , setTodos] = useState<string[]>([])
  const [todo , setTodo] = useState<string>("")
  const updateTodoList = ()=>{
   setTodos([...todos,todo])
   setTodo("")
  }
  const deleteTodo = (index:number)=>{
    setTodos(todos.filter((_,i)=> i !== index))
  }
  return (
    <div  className="h-screen w-full bg-black flex flex-col items-center justify-center">
     <h1 className="text-2xl font-mono">Todo App</h1>
     <div className="h-20 w-full flex items-center justify-center">
     <input type="text" value={todo} onChange={(e)=>setTodo(e.target.value)} className="p-2 bg-amber-400 rounded" />
     <button onClick={()=>updateTodoList()} className="p-2 rounded bg-green-700">Add Todo</button>
     </div>
     <div className="h-10 w-75 scroll-auto">
      {
        todos.map((value,index)=>(
          <div key={index} className="flex justify-between bg-amber-400 rounded">
            <ul className="flex items-center justify-center pl-2">
               <li>{value}</li> 
            </ul>
            <div>
          <button onClick={()=>deleteTodo(index)} className="p-2 ml-2 h-10 w-21 text-xs rounded bg-red-500">Delete Todo</button>
          </div>
            </div>
        ))
      }
     </div>
     </div>
  
  );
}
