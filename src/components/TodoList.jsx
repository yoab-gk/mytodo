import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { DragOverlay } from "@dnd-kit/core";
import { 
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";

import {
    SortableContext,
    verticalListSortingStrategy,
    arrayMove
} from "@dnd-kit/sortable";

import TodoItem from "./TodoItem";

function TodoList({ todos, setTodos, toggleTodo, deleteTodo, editTodo }) {
    const [activeId, setActiveId] = useState(null);
    const sensors = useSensors(useSensor(PointerSensor));
    const handleDargEnd = (event) => {
        const { active, over }= event;
        //if dropped outside or same item -> do nothing
        if (!over || active.id === over.id) return;
        const oldIndex = todos.findIndex(t => t.id === active.id);
        const newIndex = todos.findIndex(t => t.id === over.id);
        
        const newTodos = arrayMove(todos, oldIndex, newIndex);
        setTodos(newTodos);
    };
    
        if (todos.length === 0) {
            return <p className="text-center text-white-400"> No task found</p>
        }
        return(
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={(event) => {
            setActiveId(event.active.id);
          }}
          onDragEnd={(event) => {
            const { active, over } = event;

            if (over && active.id !== over.id) {
                const oldIndex = todos.findIndex(t => t.id === active.id);
                const newIndex = todos.findIndex(t => t.id === over.id);
                setTodos(arrayMove(todos, oldIndex, newIndex));
            }
            setActiveId(null); 
          }}
          onDragCancel={() => setActiveId(null)}
        >
            <DragOverlay dropAnimation={{ duration: 200 }}>
                {activeId ? (
                    <TodoItem 
                      todo={todos.find(t => t.id === activeId)}
                      toggleTodo={() => {}}
                      deleteTodo={() => {}}
                    />
                ) : null}
            </DragOverlay>
            <SortableContext
              items={todos.map(t => t.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                <AnimatePresence>
                {todos.map(todo => (
                  <TodoItem
                  key={todo.id}
                  todo={todo}
                  toggleTodo={toggleTodo}
                  deleteTodo={deleteTodo}
                  editTodo={editTodo} 
                />
               ))}
                </AnimatePresence>
             </div>
            </SortableContext>
        </DndContext>
    );
}

export default TodoList;