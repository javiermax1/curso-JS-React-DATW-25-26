// definir tres objetos Maria Pedro Lucas con altura y peso

const Maria = {
  nombre: 'Maria',
  peso: 60,
  altura: 1.7,
}
const Pedro = {
  nombre: 'Pedro',
  peso: 80,
  altura: 1.7,
}
const Lucas = {
  nombre: 'Lucas',
  peso: 80,
  altura: 1.7,
}

// definimos un array con los objetos
const clase = [Maria, Pedro, Lucas]

console.log(clase)
console.log(clase[0].peso)
console.log(clase[0].altura)

console.log(clase[1].peso)
console.log(clase[1].altura)

console.log(clase[2].peso)
console.log(clase[2].altura)

console.log(clase[0].imc())

//metodo para calcular el imc
// imc: function () {
//     return this.peso / (this.altura * this.altura)
// }
