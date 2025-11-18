const pointsList = [32, 54, 21, 64, 75, 43]

const pointsList2 = [...pointsList];

// console.log(pointsList);
// console.log(pointsList2);


const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};

const toy2 = {...toy};

// console.log(toy);
// console.log(toy2);


// const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};

const updatedToy = {...toy, ...toyUpdate};

// console.log(updatedToy);



const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

const [primero , , ...resto] = colors;

const colorsMod = [primero, ...resto];

console.log(colorsMod);
