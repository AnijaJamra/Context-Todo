
import React, { useContext, useEffect, useState } from "react";
import TodoContext from "../Context/TodoContext";


const Form = () => {

  const {dispatch, edit} = useContext(TodoContext)

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
   
   if (!edit.isEdit) {
     //save todo
    dispatch({
      type: "ADD_TODO",
      payload: {id: crypto.randomUUID(), title, description}
    })

   } else {
    //update Todo
    dispatch ({
      type: "UPDATE_TODO",
      payload: { id: edit.todo.id, title, description }
    })
   }

    setTitle("")
    setDescription("")
    
  }


  useEffect(() => {
    setTitle(edit.todo.title)
    setDescription(edit.todo.description)
  },[edit])

  return (
    <div className="p-5">
      <form onSubmit={handleSubmit}>
        <input
        value={title}
        onChange={(e)=> setTitle(e.target.value)}
          type="text"
          className="border w-full my-2 p-2 rounded-md outline-none"
          placeholder="Enter Title" required
        />
        <textarea
         value={description}
        onChange={(e)=> setDescription(e.target.value)}
          className="border w-full my-2 p-2 rounded-md outline-none"
          placeholder="Enter Description" required
        ></textarea>
        <button className="bg-yellow-500 w-full py-2 rounded-md text-white font-bold hover:bg-yellow-600 duration-200">
          Save
        </button>
      </form>
    </div>
  );
};

export default Form;
