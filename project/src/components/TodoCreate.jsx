import React, { useState } from 'react'
import './TodoCreate.css'
function TodoCreate({ onCreateTodo }) {
    const [newTodo, setNewTodo] = useState("")

    const todoinfo = () => {
        setNewTodo('');
    }
    const log = () => {
        if (!newTodo) return
        const request = {
            id: Math.floor(Math.random() * 99999999999),
            text: newTodo

        }
        onCreateTodo(request)
        todoinfo();
    }
    return (

        <div className='todo-create'>
            <input type="text" placeholder='Todo login' className='Todo' value={newTodo} onChange={(e) => setNewTodo(e.target.value)} /><br />
            <button onClick={log}>Todo Open</button>
        </div>
    )
}

export default TodoCreate