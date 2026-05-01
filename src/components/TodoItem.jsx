import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  //save changes
  const handleEdit = () => {
    if (!editText.trim()) return;
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

    return (
        <motion.div 
          ref={setNodeRef}
          style={style}
          layout="position"
          transition={{
          type: "spring",
          stiffness: 300,
          damping: 20
        }}
        // animator
        animate={{
          scale: isDragging ? 1.15 : 1,
          boxShadow: isDragging
          ? "0px 8px 20px rgba(0,0,0,0.2)"
          : "none"
        }}
        className="
         flex items-center gap-2 p-3 rounded-xl
         bg-white/20 dark:bg-white/10
         backdrop-blur-md
         border border-white/20
         shadow-md
         hover:bg-white/30
         transition
        "
        >
          {/* EDIT MODE */}
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={(e) => {
                if(e.key === "Enter") handleEdit();
                if(e.key === "Escape") {
                  setEditText(todo.text);
                  setIsEditing(false);
                }
              }}
              autoFocus
              className="flex-1 p-1 rounded border"
            />
          ) : (
            <>
            {/* Text Display*/}
          <span
            {...attributes}
            {...listeners}
            className="cursor-grab text-gray/70 hover:text-white"
          >
            ⇅
          </span>

            <span
              onClick={() => toggleTodo(todo.id)}
              onDoubleClick={() => setIsEditing(true)}
              className={`flex-1 cursor-pointer ${
                todo.completed
                ? "line-through text-white-400"
                : "text-gray-900 dark:text-white"
              }`}
            >
                {todo.text}
            </span>
            <button 
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500"
            >
              ❌
            </button>
            </>
          )
        }

        </motion.div>
    );
}

export default TodoItem;