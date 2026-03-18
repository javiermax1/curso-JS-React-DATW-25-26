import './style.css'

const notas = [1, 2, 3, 4, 5, 10, 9, 8, 7, 6]

const nuevasnotas = notas.map((n) => n + 1)

const notasFiltro = notas.filter((n) => n >= 5)
const notasFiltro2 = notas.filter((n) => n < 5)

console.log(notasFiltro)
console.log(notasFiltro2)

// array de objetos
const alumnos = [
  { nombre: 'Juan', nota: 7 },
  { nombre: 'María', nota: 9 },
  { nombre: 'Pedro', nota: 4 },
  { nombre: 'Ana', nota: 6 },
  { nombre: 'Luis', nota: 8 },
]

const notaMedia =
  alumnos.reduce((acum, alumno) => acum + alumno.nota, 0) / alumnos.length
console.log(alumnos)
console.log(notaMedia)

// utiliza el operador de spread ...
const alumnoNuevo = { nombre: 'Sofía', nota: 10 }
const alumnosActualizados = [...alumnos, alumnoNuevo]
console.log(alumnosActualizados)

// destructuring
const [primerAlumno, segundoAlumno] = alumnos
console.log(primerAlumno)
console.log(segundoAlumno)

const { nombre: nombrePrimerAlumno, nota: notaPrimerAlumno } = primerAlumno
console.log(nombrePrimerAlumno)
console.log(notaPrimerAlumno)

// ponme un ejemplo de oprador rest
// Claro, aquí tienes un ejemplo de cómo usar el operador rest en JavaScript:

const numbers = [1, 2, 3, 4, 5]
const [first, ...rest] = numbers
console.log(first) // Output: 1
console.log(rest) // Output: [2, 3, 4, 5]

// En este ejemplo, el operador rest (`...rest`) se utiliza para capturar el resto de los elementos del array `numbers` después de asignar el primer elemento a la variable `first`. El resultado es que `first` contiene el valor `1`, y `rest` contiene un nuevo array con los valores `[2, 3, 4, 5]`.

// ponme un ejemplo de oprador spread
// Claro, aquí tienes un ejemplo de cómo usar el operador spread en JavaScript:

const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]

// Usando el operador spread para combinar dos arrays
const combinedArray = [...arr1, ...arr2]
console.log(combinedArray) // Output: [1, 2, 3, 4, 5, 6]

// Usando el operador spread para copiar un array
const copiedArray = [...arr1]
console.log(copiedArray) // Output: [1, 2, 3]

// Usando el operador spread para pasar elementos de un array como argumentos a una función
function sum(a, b, c) {
  return a + b + c
}

const alumnos = [
  {
    nombre: 'Juan',
    apellido: 'Perez',
    edad: 20,
    curso: 'Matemáticas',
  },
  {
    nombre: 'María',
    apellido: 'Gomez',
    edad: 22,
    curso: 'Historia',
  },
  {
    nombre: 'Carlos',
    apellido: 'Lopez',
    edad: 19,
    curso: 'Ciencias',
  },
]

// Función para mostrar los nombres completos de los alumnos
function mostrarNombresCompletos(alumnos) {
  return alumnos.map((alumno) => `${alumno.nombre} ${alumno.apellido}`)
}

// Función para filtrar alumnos por curso
function filtrarAlumnosPorCurso(alumnos, curso) {
  return alumnos.filter((alumno) => alumno.curso === curso)
}

// Ejemplo de uso
console.log(mostrarNombresCompletos(alumnos)) // ["Juan Perez", "María Gomez", "Carlos Lopez"]

document.querySelector('#app').innerHTML = `
<h1>Hello Vite!</h1>
<p>This is a Vite project.</p>


`
