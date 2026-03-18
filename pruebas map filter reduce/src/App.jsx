import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'
import { Container, Table, Button, Form } from 'react-bootstrap'
import alumnos from './alumnos.json'
import CalificacionesModal from './CalificacionesModal'

// 1. Tareas -> Filtro para que solo se muestren los alumnos del curso de DAW o DAM
// 2. Si de damos al button vemos sus calificaciones utilizando un componente de React
// https://www.react-google-charts.com/
// https://www.react-google-charts.com/examples/bar-chart-material
// modal popup que muestra la media y las calificaciones de cada alumno con las 4 notas y las 4 medias por asignatura = 8 barras en total

// quiero un filtro para que solo se muestren los alumnos del curso de DAW y los del curso de DAM utiliza un checkbox para que se muestren todos

function App() {
  const [cursosFiltrados, setcursosFiltrados] = useState('DAW')
  const [showModal, setShowModal] = useState(false)

  // selección de alumnos:
  //const [alumnoSeleccionado, setAlumnoSeleccionado] = useState(null)

  const alumnosFiltrados =
    cursosFiltrados === 'Todos'
      ? alumnos
      : alumnos.filter((alumno) => alumno.curso === cursosFiltrados)

  // funcion para cerrar el modal
  const hideModal = () => {
    setShowModal(false)
  }

  // TODO CORREGIR ERRORES
  const asignaturas = ['matematicas', 'lenguaje', 'informatica', 'fisica']
  const obtenerMediaAlumno = (calificaciones) => {
    const suma = asignaturas.reduce(
      ((acumulador, asignatura) => acumulador + calificaciones[asignatura],
      0,
    )

    // const obtenerMediaAlumno = (calificaciones) => {

    // }
    const mediasClase = asignaturas.map((asignatura) => {
      const suma = alumnos.reduce(
        (acc, alumno) => acc + alumno.calificaciones[asignatura],
        0,
      )

      return Number(suma / alumnos.length).toFixed(2)
    })

     const mediasClase = asignaturas.reduce((acc, asignatura) => {
        const suma = alumnos.reduce(
          (acumulador, alumno) => acc + alumno.calificaciones[asignatura],
          0,
         )
      })

     const nombrePrimeroAlumno = alumnos[0].nombre
       return Number(suma / asignaturas.length).toFixed(2)
     }

    const filasAlumnos = alumnosFiltrados.map((alumno) => (
      <tr key={alumno.id}>
        <td>
          <img src={alumno.imagen} height={50} />
        </td>
        <td>{alumno.nombre}</td>
        <td>{alumno.apellido}</td>
        <td>{obtenerMediaAlumno(alumno.calificaciones)}</td>
        <td>{alumno.curso}</td>
        <td>
          <Button variant="primary" onClick={() => setShowModal(true)}>
            Ver calificaciones
          </Button>
          {/* <Button variant="danger">Eliminar</Button> */}
        </td>
      </tr>
    ))

    // destructuración y quitamos repetidos con Set()
    const optionCursos = [
      'Todos',
      ...new Set(alumnos.map((alumno) => alumno.curso)),
    ].map((curso) => <option key={curso}>{curso}</option>)

    const mensaje =
      cursosFiltrados === 'Todos'
        ? `Se han encontrado ${alumnos.length} aluos`
        : `Se han encontrado ${alumnosFiltrados.length} alumnos del curso de ${alumnos.length}`

    return (
      <Container>
        <p>{mensaje}</p>
        <Container>
          <select
            class="form-select"
            aria-label="Default select example"
            value={cursosFiltrados}
            onChange={(e) => setcursosFiltrados(e.target.value)}
          >
            {optionCursos}
          </select>
        </Container>
        <br></br>
        <h1>Vite + React</h1>
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Imagen</th>
              <th scope="col">Nombre</th>
              <th scope="col">Apellido</th>
              <th scope="col">Nota media</th>
              <th scope="col">Curso</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>{filasAlumnos}</tbody>
        </table>
        <CalificacioneModal
          show={showModal}
          onHide={hideModal}
          mediasClase={mediasClase}
          mediaAlumno={[6.5, 7.5, 8.5, 9.5]}
          asignaturas={asignaturas}
        />
        {/* <p>El nombre del primer alumno es {nombrePrimeroAlumno}</p> */}
      </Container>
    )
  }
}
export default App
