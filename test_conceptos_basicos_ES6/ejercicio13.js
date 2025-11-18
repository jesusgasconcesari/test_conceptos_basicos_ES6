import { mainCharacters } from "./ejercicio12.js";
import { findArrayIndex } from "./ejercicio12.js";

function removeItem (array, text){
    let index = findArrayIndex(array, text);
    return array.splice(index, 1);
}

removeItem(mainCharacters, "Rey");
console.log(mainCharacters);