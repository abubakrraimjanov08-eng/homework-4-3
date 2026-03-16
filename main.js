
function getShortNames(arr) {
  return arr.filter(name => name.length <= 5);
}

const input1 = ['Евдоким','Ivan','Игнат','Denis '];
const output1 = getShortNames(input);

console.log(output);

// //////////////////////
function cubeNumbers(arr) {
  return arr.map(num => {
    if (num % 3 === 0 && num % 5 === 0) {
      return 0;
    }
    return num ** 3;
  });
}

const input2 = [7, 8, 15, 30, 2];
const output2 = cubeNumbers(input);

console.log(output);
// ///////////////
function wordLengths(arr) {
  return arr.map(word => word.length);
}

const input3 = ['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень'];
const output3 = wordLengths(input);

console.log(output);