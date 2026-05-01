import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {

  const [todos, setTodos] = useState(() => {
    const saved =localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState("all");
  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  

  // create filtered todos
  const filteredTodos = todos.filter(todo => {
    //search match
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase())
      //filter match
      const matchesFilter =
      filter === "all"
      ? true
      : filter === "active"
      ? !todo.completed
      :todo.completed
      return matchesSearch && matchesFilter;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const remainingCount = todos.length - completedCount;

  // apply dark class to html
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [dark]);
  
  // clear all tasks 
  const clearAllTodos = () => {
    if (todos.length === 0) return;
    if (confirm("Are yousure you want to delete alltasks?")) {
      setTodos([]);
    }
  };
  
  //todo editer function
  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? {...todo, text: newText} : todo
      )
    );
  };

//todo adder function
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };
  
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? {...todo, completed: !todo.completed} : todo
       )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  };

  return (
   <div className="
     min-h-screen flex items-center justify-center
     bg-gradient-to-br from-indigo-500 via-purple-500 t0-pink-500
     dark:from-gray-900 dark:via-gray-800 dark:to-black
   ">
    <div className="
     w-full max-w-md p-6 rounded-2xl
     bg-white/20 dark:bg-white/10
     backdrop-blur-lg
     border border-white/30
     shadow-xl
    ">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">
          To-Do App
        </h1>

        <button
        onClick={() => setDark(!dark)}
        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
         {dark ? "🌞" : "🌙"}
        </button>
      </div>
      
      {/* Search */}
      <input
       type="text"
       placeholder="🔍 Search for tasks...."
       value={search}
       onChange={(e) => setSearch(e.target.value)}
       className="
        w-full p-3 mb-3 rounded-xl
        bg-white/30 dark:bg-gray-800/50
        backdrop-blur-md
        border border-white/30
        text-white placeholder-gray-200
        focus:outline-none focus:ring-2 focus:ring-pink-400
       "
      />
      
      {/* filter tabs */}
      <div className="flex gap-2 mb-3">
        {["all", "active", "completed"].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 py-1 rounded-full text-sm capitalize
              transition
              ${
                filter === type
                ? "bg-white text-black"
                : "bg-white/20 text-white hover:bg-white/30"
              }
           `}
          >
            {type}
          </button>
        ))}
      </div>

      
      {/* Counter */}
      <div className="flex justify-between text-sm text-white/80 mb-2">
        <span>✅ Completed: {completedCount}</span>
        <span>🕒 Remaining: {remainingCount}</span>
      </div>

      <TodoForm addTodo={addTodo} />
      {todos.length > 0 && (
      <button
       onClick={clearAllTodos}
       className="
         w-full py-2 rounded-xl
         bg-gradient-to-r from-pink-500 to-purple-500
         text-white font-medium
         hover:scale-105 transition
       ">
        Clear All Tasks
      </button>
      )}

      <TodoList 
        todos={filteredTodos} 
        setTodos={setTodos}
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo}
        editTodo={editTodo} 
        />
    </div>
   </div>
  );
}

export default App;