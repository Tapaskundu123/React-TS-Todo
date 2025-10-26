import { useState, type FormEvent, useContext } from "react";
import { TodoContext } from "../contextAPI/context";

const AddTodo = () => {
  const [todoTask, setTodoTask] = useState<string>("");

  const context = useContext(TodoContext);

  const HandleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!todoTask.trim()) return;

    context?.handleAddTodo(todoTask);

    setTodoTask("");
  };

  return (
    <div>
      <form onSubmit={HandleSubmit}>
        <input
          type="text"
          value={todoTask}
          onChange={(e) => setTodoTask(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddTodo;
