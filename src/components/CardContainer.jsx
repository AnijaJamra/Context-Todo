import React, { useContext } from "react";
import Card from "./Card";
import TodoContext from "../Context/TodoContext";

const CardContainer = () => {

  const { allTodos } = useContext(TodoContext)

  return (
    <div className="border border-gray-200 p-5 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {

        allTodos.map(todo => <Card key={todo.id} todo={todo} />)
      }
      
    </div>
  );
};

export default CardContainer;
