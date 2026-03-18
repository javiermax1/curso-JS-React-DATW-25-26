/*
Desafío 3
Tenemos dos equipos de gimnastas, España y Francia.
Deben competir entre ellos un total de 3 veces.
El que tenga la mayor puntuación media gana el trofeo.
 Calcula la puntuación media de cada equipo teniendo
en cuenta los datos proporcionados.
 Compara la puntuación media de cada equipo para
determinar el ganador y muéstralo por consola. No
olvides que puede haber un empate y ¡los dos serán
campeones!
 BONUS Incluimos un requerimiento de una
puntuación mínima de 100. Con esta regla, un equipo
ganará solo si además de tener mayor puntuación que
el otro equipo tiene al menos 100 puntos.
Datos: España: 96, 108 y 89. Francia 88, 91 y 110.Datos BONUS España 97, 112 y 101. Francia 109, 95 y 123
*/

// let puntuacionEsp = (96 + 108 + 89) / 3
// let puntuacionFra = (88 + 91 + 110) / 3

let España = [96, 108, 89, 97, 112, 101]
let Francia = [88, 91, 110, 109, 95, 123]
//const competicion = 3

const puntuacionEsp = España[0] + España[1] + España[2]
const puntuacionFra = Francia[0] + Francia[1] + Francia[2]

// calcula con una función la puntuación media de cada equipo teniendo en cuenta los datos proporcionados
function puntuacionMedia(puntuacionEsp, puntuacionFra) {
  return (puntuacionEsp + puntuacionFra) / 3
}
console.log(puntuacionMedia(puntuacionEsp, puntuacionFra))

if (puntuacionEsp > puntuacionFra) {
  console.log('El equipo de España gana')
} else if (puntuacionEsp < puntuacionFra) {
  console.log('El equipo de Francia gana')
} else {
  console.log('Empate')
}

const EspañaPuntos = [96, 108, 89]
const FranciaPuntos = [88, 91, 100]

function puntuacionMedia(datos) {
  // recorreco el array y lo sumo
  let puntuacion = 0
  for (let i = 0; i < datos.length; i++) {
    puntuacion = puntuacion + datos[i]
  }
  const media = (puntuacion / datos.length).toFixed(2)
  console.log(media)
  return media
  //return Number(puntuacion / datos.length).toFixed(2)
}
const mediaEspaña = puntuacionMedia(EspañaPuntos)
const mediaFrancia = puntuacionMedia(FranciaPuntos)

console.log(mediaEspaña)
console.log(mediaFrancia)

// puntuacionMedia(EspañaPuntos)
// puntuacionMedia(FranciaPuntos)

// Forma 1
if (mediaEspaña > mediaFrancia) {
  console.log('El equipo de España gana')
} else if (mediaEspaña < mediaFrancia) {
  console.log('El equipo de Francia gana')
} else {
  console.log('Empate')
}

if (mediaEspaña > mediaFrancia && mediaEspaña >= 100) {
  console.log('El equipo de España gana')
} else if (mediaEspaña < mediaFrancia && mediaFrancia >= 100) {
  console.log('El equipo de Francia gana')
} else {
  console.log('Empate')
}

// Forma 2
if (mediaEspaña || mediaFrancia >= 100) {
  if (mediaEspaña > mediaFrancia) {
    console.log('El equipo de España gana')
  } else if (mediaEspaña < mediaFrancia) {
    console.log('El equipo de Francia gana')
  } else {
    console.log('Empate')
  }
}
