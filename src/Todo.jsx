import React, { useState } from "react";

function App() {
    const [input, setInput] = useState("");
    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const addTodo = () => {
        setTodos([...todos, input]);
        setInput("");
    };
    const deleteTodo = (index) => {
        const newTodos = todos.filter((item, i) => i !== index);
        setTodos(newTodos);
    };
    const editTodo = (index) => {
        const updatedTodo = prompt("Edit Todo", todos[index]);

        const newTodos = [...todos];

        newTodos[index] = updatedTodo;

        setTodos(newTodos);
    };

    const filteredTodos = todos.filter((todo) =>
        todo.includes(search)
    );

    return (
        <div>

            <h1>Todo List</h1>


            <input
                type="text"
                placeholder="Enter todo"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button onClick={addTodo}>
                Add
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Search todo"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredTodos.map((todo, index) => (
                <div key={index}>

                    <h3>{todo}</h3>

                    <button onClick={() => editTodo(index)}>
                        Edit
                    </button>

                    <button onClick={() => deleteTodo(index)}>
                        Delete
                    </button>

                </div>
            ))}

        </div>
    );
}

export default App;