const input = ``;

const testInput = ``;

// startin' at zero
let value = 0;

// make an array, split by new lines
const dataArray = input.split('\n');
// const dataArray = testInput.split('\n');

/**
 Function to replace all text-based numbers with their integer equivalents
*/
function findAndReplaceTextNumber(str) {
    let newStr = str
    // replace the overlapping digits
    .replaceAll('zerone', '01')
    .replaceAll('oneight', '18')
    .replaceAll('twone', '21')
    .replaceAll('threeight', '38')
    .replaceAll('fiveight', '58')
    .replaceAll('sevenine', '79')
    .replaceAll('eightwo', '82')
    .replaceAll('eighthree', '83')
    .replaceAll('nineight', '98')

    // replace the single digit numbers
    .replaceAll('zero', '0')
    .replaceAll('one', '1')
    .replaceAll('two', '2')
    .replaceAll('three', '3')
    .replaceAll('four', '4')
    .replaceAll('five', '5')
    .replaceAll('six', '6')
    .replaceAll('seven', '7')
    .replaceAll('eight', '8')
    .replaceAll('nine', '9');

  return newStr;

}

/*
  Given a list of data, find numbers and skip letters.
*/
const findNumber = (dataArray) => {
  
  let thisNumber;
   
  // find the first number
  dataArray.some(letter => {
    
    // if the first character is not a number, return immediately
    const thisCharacter = parseInt(letter);
    if(isNaN(thisCharacter)) {
      return false;
    }
    
    thisNumber = thisCharacter;
    return true;
  })

  return thisNumber;
}

// take in each line of the array and parse for numbers
dataArray.forEach(lineData => {
  // replace all text-based numbers with their integer equivalent
  const newLineData = findAndReplaceTextNumber(lineData);
  // console.log(newLineData);
  
  // split the line into an array.
  const lineArray = newLineData.split('');
    
  // Find the first integer
  const firstNumber = findNumber(lineArray);
  
  // Find the last integer by reversing the line and piping it through the same function
  const lastNumber = findNumber(lineArray.reverse());

  // now that we've found the first and last, create the number
  const thisCalibrationValue = parseInt(`${firstNumber}${lastNumber}`);
  
  value += thisCalibrationValue
});

console.log(value);
