import React, { useEffect, useState } from 'react'

const FetchApi = () => {
    

    const [todos, setTodos] = useState([]);


    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
        .then((res) => res.json())
        .then((data) => setTodos(data));
    }, []);
  return (
        <>
            <div style={{ textAlign: "center"}}>
                <h1>TODO APP (API)</h1>

                {todos.map((todo) => (
                    <div key={todo.id} style={{border: "1px solid gray", margin: "10px", padding: "10px"}}>
                        <h3>{todo.title}</h3>
                        <p>{todo.completed ? "✅ completed" : "❌ not completed"}   </p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default FetchApi;