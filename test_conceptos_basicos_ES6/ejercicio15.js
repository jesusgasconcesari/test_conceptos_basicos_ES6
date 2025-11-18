const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2){
    let element1 = array[index1];
    let element2 = array[index2];

    array[index1] = element2;
    array[index2] = element1;

    console.log(array);
    return array;

}

swap(fantasticFour, 0, 2);