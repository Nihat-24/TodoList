import React from 'react'
import Todo from './Todo'

function TodoList({ todo, onRemoveTodo, onUpdateTodo }) {

    return (
        <div>
            {todo.map((item) => (
                <Todo key={item.id} todo={item} onRemoveTodo={onRemoveTodo} onUpdateTodo={onUpdateTodo} />
            ))}
        </div>
    )
}

export default TodoList