import { useEffect, useState } from "react";
import { addTodo, toggleTodo, deleteTodo } from "../../../utils/functions";
import type { Todo } from "../../../types";

import "./TodoWidget.css";

export function TodoWidget() {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const stored = localStorage.getItem("todos");
        return stored ? JSON.parse(stored) : [];
    });

    const [text, setText] = useState("");

    function handleAdd() {
        setTodos(addTodo(todos, text));
        setText("");
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]); 

    return (
        <>
            <div>
                <h2>My Todos</h2>
                <form onSubmit={(e) => { e.preventDefault(); handleAdd(); }}>
                    <label htmlFor="todo-input">Add Todo</label>
                    <input id="todo-input" value={text} onChange={(e) => setText(e.target.value)} />
                    <button>Add</button>
                </form>
            </div>
            <div>
                {todos.length === 0 && <p className="empty">No todos yet — add your first one!</p>}
                <ul className="todos">
                    {todos.map(todo => 
                        <li key={todo.id} className={todo.done ? "done" : "open" }>
                            <button className="todo-item" onClick={() => setTodos(toggleTodo(todos, todo.id))} aria-pressed={todo.done}>{todo.description}</button>
                            <button onClick={() => setTodos(deleteTodo(todos, todo.id))} aria-label="Delete Todo">X</button>
                        </li>
                    )}
                </ul>
            </div>
        </>
    );
}