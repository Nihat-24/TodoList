import { useState } from 'react'
import './App.css'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'



function App() {
  const [todo, setTodo] = useState([])

  const removeTodo = (id) => {
    setTodo([...todo.filter((item) => item.id !== id)])
  }
  const uptateTodo = (newTodo) => {
    const newtodos = todo.map((todo) => {
      if (todo.id === newTodo.id) {
        return newTodo
      }
      return todo
    })
    setTodo([...newtodos])
  }
  const createTodo = (newTodo) => {
    setTodo([...todo, newTodo])
  }
  console.log(todo);
  return (
    <>
      <TodoCreate onCreateTodo={createTodo} />
      <TodoList todo={todo} onRemoveTodo={removeTodo} onUpdateTodo={uptateTodo} />
    </>
  )
}

export default App
