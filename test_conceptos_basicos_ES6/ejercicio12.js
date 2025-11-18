export const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
]

export function findArrayIndex(array, text){
    for(let i = 0; i < array.length; i++){
        if(array[i] == text){
            return i;
        }
    }
}

findArrayIndex(mainCharacters, "Anakin");