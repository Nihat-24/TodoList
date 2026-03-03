import React, { useState } from 'react'
import { AiFillAliwangwang } from "react-icons/ai";
import { AiFillSignature } from "react-icons/ai";
import { FaCheck } from "react-icons/fa6";
import './TodoCreate.css'
function Todo({ todo, onRemoveTodo, onUpdateTodo }) {
    const { id, text } = todo
    const [editText, setEditText] = useState(text)
    const [aditation, setAditation] = useState(false)

    const uptateTodo = () => {
        const newTodo = {
            id: id,
            text: editText
        }
        onUpdateTodo(newTodo)
        setAditation(false)
    }
    const deleteTodo = () => {
        onRemoveTodo(id)
    }
    return (
        <div className='flexx'>
            <div >
                {aditation ? <input style={{ width: "380px" }} className='input' type='text' value={editText} onChange={(e) => setEditText(e.target.value)} /> : text}
            </div>
            <div>
                <AiFillAliwangwang className='todo-icons' onClick={deleteTodo} />
                {aditation ? <FaCheck className='todo-icons' onClick={uptateTodo} />
                    : <AiFillSignature className='todo-icons' onClick={() => setAditation(true)} />}
            </div>
        </div>
    )
}

export default Todo