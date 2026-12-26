
import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editId, setEditId] = useState(null)
  const [activePage, setActivePage] = useState('Dashboard')

  // AI Chat states
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'AI',
      text: "Hello! I'm your TaskFlow AI Assistant. How can I help you today?"
    }
  ])

  async function getTasks() {
    try {
      const response = await fetch(
        'http://localhost:4486/api/tasks/getTask'
      )

      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getTasks()
  }, [])

  // Send message to AI backend
  async function sendMessage() {
    if (!message.trim() || loading) return

    const userMessage = message.trim()

    setChatHistory(prev => [
      ...prev,
      { sender: 'You', text: userMessage }
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:4486/api/ai/chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain'
          },
          body: userMessage
        }
      )

      const data = await response.text()

      if (response.ok) {
        setChatHistory(prev => [
          ...prev,
          { sender: 'AI', text: data }
        ])

        // Refresh tasks because AI may have changed them
        await getTasks()
      } else {
        setChatHistory(prev => [
          ...prev,
          { sender: 'AI', text: 'Something went wrong. Please try again.' }
        ])
      }
    } catch (error) {
      console.log(error)

      setChatHistory(prev => [
        ...prev,
        { sender: 'AI', text: 'Backend connection failed.' }
      ])
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveTask() {
    const task = {
      title: title,
      description: description,
      completed: false
    }

    try {
      const response = await fetch(
        'http://localhost:4486/api/tasks/addTask',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(task)
        }
      )

      if (response.ok) {
        alert('Task saved successfully!')

        setTitle('')
        setDescription('')
        setShowForm(false)

        getTasks()
      } else {
        alert('Failed to save task')
      }
    } catch (error) {
      console.log(error)
      alert('Backend connection failed')
    }
  }

  async function completeTask(task) {
    const updatedTask = {
      title: task.title,
      description: task.description,
      completed: true
    }

    try {
      const response = await fetch(
        `http://localhost:4486/api/tasks/${task.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedTask)
        }
      )

      if (response.ok) {
        alert('Task completed!')
        getTasks()
      } else {
        alert('Failed to update task')
      }
    } catch (error) {
      console.log(error)
    }
  }

  function editTask(task) {
    setEditId(task.id)
    setTitle(task.title)
    setDescription(task.description)
    setShowForm(true)
    setActivePage('My Tasks')
  }

  async function updateTask() {
    const updatedTask = {
      title: title,
      description: description,
      completed: false
    }

    try {
      const response = await fetch(
        `http://localhost:4486/api/tasks/${editId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedTask)
        }
      )

      if (response.ok) {
        alert('Task updated successfully!')

        setEditId(null)
        setTitle('')
        setDescription('')
        setShowForm(false)

        getTasks()
      } else {
        alert('Failed to update task')
      }
    } catch (error) {
      console.log(error)
    }
  }

  async function deleteTask(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:4486/api/tasks/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (response.ok) {
        alert('Task deleted successfully!')
        getTasks()
      } else {
        alert('Failed to delete task')
      }
    } catch (error) {
      console.log(error)
      alert('Backend connection failed')
    }
  }

  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar */}
        <div className="col-md-2 bg-dark text-white min-vh-100 p-3">
          <h3>TaskFlow</h3>
          <hr />

          <p
            onClick={() => setActivePage('Dashboard')}
            style={{ cursor: 'pointer' }}
          >
            <i className="bi bi-house"></i> Dashboard
          </p>

          <p
            onClick={() => setActivePage('My Tasks')}
            style={{ cursor: 'pointer' }}
          >
            <i className="bi bi-list-task"></i> My Tasks
          </p>

          <p
            onClick={() => setActivePage('AI Assistant')}
            style={{ cursor: 'pointer' }}
          >
            <i className="bi bi-robot"></i> AI Assistant
          </p>
        </div>

        {/* Main Content */}
        <div className="col-md-10 p-4">

          {activePage === 'AI Assistant' ? (

            /* AI Assistant Page */
            <div>
              <h2>AI Assistant</h2>
              <p>Manage your tasks using natural language.</p>

              <div className="card shadow-sm mt-4">

                {/* Chat messages */}
                <div
                  className="p-4"
                  style={{
                    height: '400px',
                    overflowY: 'auto'
                  }}
                >
                  {chatHistory.map((chat, index) => (
                    <div
                      key={index}
                      className={`d-flex mb-3 ${
                        chat.sender === 'You'
                          ? 'justify-content-end'
                          : 'justify-content-start'
                      }`}
                    >
                      <div
                        className={`p-3 rounded ${
                          chat.sender === 'You'
                            ? 'bg-primary text-white'
                            : 'bg-light'
                        }`}
                        style={{ maxWidth: '75%' }}
                      >
                        <strong>{chat.sender}</strong>
                        <p className="mb-0 mt-1">{chat.text}</p>
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <p className="text-muted">
                      AI is thinking...
                    </p>
                  )}
                </div>

                <hr className="m-0" />

                {/* Message input */}
                <div className="d-flex gap-2 p-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ask me to create, update or manage tasks..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        sendMessage()
                      }
                    }}
                    disabled={loading}
                  />

                  <button
                    className="btn btn-primary"
                    onClick={sendMessage}
                    disabled={loading || !message.trim()}
                  >
                    <i className="bi bi-send"></i>
                  </button>
                </div>

              </div>
            </div>

          ) : (

            /* Dashboard and My Tasks Pages */
            <div>

              <h2>{activePage}</h2>
              <p>Welcome to TaskFlow!</p>

              {/* Summary Cards */}
              {activePage === 'Dashboard' && (
                <div className="row mt-4">

                  <div className="col-md-4 mb-3">
                    <div className="card p-3 shadow-sm">
                      <h5>Total Tasks</h5>
                      <h2>{tasks.length}</h2>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    <div className="card p-3 shadow-sm">
                      <h5>Pending Tasks</h5>
                      <h2>
                        {tasks.filter(task => !task.completed).length}
                      </h2>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    <div className="card p-3 shadow-sm">
                      <h5>Completed Tasks</h5>
                      <h2>
                        {tasks.filter(task => task.completed).length}
                      </h2>
                    </div>
                  </div>

                </div>
              )}

              {/* My Tasks */}
              <div className="card shadow-sm p-4 mt-4">

                <div className="d-flex justify-content-between align-items-center">
                  <h4>My Tasks</h4>

                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setEditId(null)
                      setTitle('')
                      setDescription('')
                      setShowForm(!showForm)
                    }}
                  >
                    <i className="bi bi-plus-lg"></i> Add Task
                  </button>
                </div>

                {/* Add Task Form */}
                {showForm && (
                  <div className="mt-3">

                    <input
                      type="text"
                      className="form-control mb-3"
                      placeholder="Enter task title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                      className="form-control mb-3"
                      placeholder="Enter task description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>

                    <button
                      className="btn btn-success"
                      onClick={editId === null ? handleSaveTask : updateTask}
                    >
                      {editId === null ? 'Save Task' : 'Update Task'}
                    </button>

                  </div>
                )}

                <hr />

                {tasks.length === 0 ? (
                  <p className="text-muted text-center">
                    No tasks available. Add your first task!
                  </p>
                ) : (
                  tasks.map(task => (
                    <div className="card p-3 mb-3" key={task.id}>

                      <h5>{task.title}</h5>

                      <p>{task.description}</p>

                      <span className="mb-2">
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>

                      {!task.completed && (
                        <button
                          className="btn btn-success"
                          onClick={() => completeTask(task)}
                        >
                          <i className="bi bi-check-circle"></i> Complete Task
                        </button>
                      )}

                      <button
                        className="btn btn-warning mt-2"
                        onClick={() => editTask(task)}
                      >
                        <i className="bi bi-pencil"></i> Edit
                      </button>

                      <button
                        className="btn btn-danger mt-2 ms-2"
                        onClick={() => deleteTask(task.id)}
                      >
                        <i className="bi bi-trash"></i> Delete
                      </button>

                    </div>
                  ))
                )}

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default App
