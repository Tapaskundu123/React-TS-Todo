import { ReactNode, createContext, useState } from "react";

export type Todo = {
  id: string;
  task: string;
  completed: boolean;
  createdAt: Date;
};

export type TodoContextType = {
  todos: Todo[];
  handleAddTodo: (task: string) => void;
};

export type TodoProviderProps = {
  children: ReactNode;
};

export const TodoContext = createContext<TodoContextType | null>(null);

export const TodoProvider = ({ children }: TodoProviderProps) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = (task: string) => {
    setTodos((prev) => [
      {
        id: Math.random().toString(),
        task,
        completed: false,
        createdAt: new Date(),
      },
      ...prev,
    ]);
    
  };
  console.log("Todos: ", todos);

  return (
    <TodoContext.Provider value={{ todos, handleAddTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

