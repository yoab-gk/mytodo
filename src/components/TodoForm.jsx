import { useState } from "react";

function TodoForm({ addTodo }) {

    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        addTodo(input);
        setInput("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input 
              className="flex-1 p-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
              type="text"
              placeholder="Enter task here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="
              w-full py-2 rounded-xl
              bg-gradient-to-r from-pink-500 to-purple-500
              text-white font-medium
              hover:scale-105 transition
            ">Add Task</button>
        </form>
    );
}

export default TodoForm;