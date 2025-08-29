import React from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import CardContainer from "./components/CardContainer";
import { TodoProvider } from "./Context/TodoContext";

const App = () => {
  return (
    <TodoProvider>
      <Navbar />
      <div className="p-5">
        <Form />
        <CardContainer />
      </div>
    </TodoProvider>
  );
};

export default App;

