import { useContext } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import TodoContext from "../Context/TodoContext";

const Card = ({todo}) => {

  const { dispatch } = useContext(TodoContext)

  const handleRemove = (e) => {
 dispatch({ type: "REMOVE_TODO", payload: todo.id })

  }

    const handleEdit = (e) => {
 dispatch({ type: "EDIT_TODO", payload: todo })

  }
  
  return (
    <div className="relative p-5 border  border-slate-200 rounded-md shadow-md">
      <h1 className="text-2xl font-semibold my-4">{todo.title}</h1>
      <p className="text-sm font-bold text-gray-700 text-1xl ">{todo.description}</p>
      <div className="absolute top-4 right-4 flex space-x-4">
        <button onClick={() => handleEdit(todo)} className="text-yellow-500 text-3xl">
          <FaEdit />
        </button>
        <button onClick={( handleRemove) } className="text-red-500 text-3xl">
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default Card;
