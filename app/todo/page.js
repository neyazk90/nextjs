const Todo = async () => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
    const data = await response.json()

    return (
        <div>
            <h1>Todo</h1>
            {data.map((todo) => (
                <div key={todo.id}>
                    <h2>{todo.title}</h2>
                    <p>{todo.completed ? 'Completed' : 'Not Completed'}</p>
                </div>
            ))}
        </div>
    )
}

export default Todo;