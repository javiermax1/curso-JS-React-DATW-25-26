// peticion fetch con promesas
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then((response) => response.json())
  .then((json) => console.log(json.title))
  .catch((error) => console.log(error))

// petición fetch con async await
async function fetchTodo() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    const json = await response.json()
    console.log(json.title)
  } catch (error) {
    console.log(error)
  }
}

fetchTodo()
