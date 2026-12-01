const fs = require('fs');

const isTest = true;

// turn the data into an array
if (isTest) {
  dataFile = `${__dirname}/data/demo.txt`;
} else {
  dataFile = `${__dirname}/data/data.txt`;
}

datum = fs.readFileSync(dataFile, 'utf8').toString();

// End Setup ============================================================

let totalXmas = 0;

const reverseString = (str) => {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

/**
 * Strategy:
 * 1. Split the board into an array
 * 2. Loop through the array
 * 3. Find an "X"
 * 4. Look DOWN (y-axis) to find "M"
 * 5. If found, look in the SAME DIRECTION on the y-axis for an "A"
 * 6. If found, look in the SAME DIRECTION on the y-axis for an "S"
 */




const findVertical = (board) => {
  const array = board.split('\n');
  const arrayReversed = board.split('\n').reverse();
  const bothArrays = [array, arrayReversed];

  bothArrays.forEach(element => {
    findXmasVertical(element);
  });
};
const runProgram = (board) => {
  /**
   * ✅ find XMAS forward
   * ✅ find XMAS backwards
   * ✅ find XMAS vertical up
   * ✅ find XMAS vertical down
   * find XMAS southwest -- TODO
   * find XMAS southeast -- TODO
   * find XMAS northwest -- TODO
   * find XMAS northeast -- TODO
   */

  // find XMAS forward & backward
  const findXmas = (board) => {
    const reversed = reverseString(board);
    const combined = board + reversed;
    const word = 'XMAS';

    // find all the horizontal matches
    const result = combined.match(/XMAS/g);
    totalXmas += result.length;

    console.log('---');
    const boardRowsArray = board.split('\n')
    const boardRowsArrayLen = boardRowsArray.length;

    for (let index = 0; index < 1; index++) {
      const currentLetter = word[index];

      for (let x = 0; x < 1; x++) {
        const currRow = boardRowsArray[x];
        const nextRow = boardRowsArray[x + 1]

        for (let i = 0; i < currRow.length; i++) {
          if (currRow[i] === currentLetter) {
            const currRowItem = currRow[i];
            const nextX = x + 1;
            const nextY = i + 1;

            currX = x;
            currY = i;
          }
        }


      }

      /**
       * rows = x coordinates
       * cols = y coordinates
       */
      for (let x = 0; x < boardRowsArray.length; x++) {
        for (let y = 0; y < 1; y++) {
          const thisRow = boardRowsArray[x];
          const rowArray = thisRow.split('');
          console.log({ thisRow, x, y, currentLetter });

          if (rowArray.indexOf(currentLetter) === -1) break;

          const nextX = x + 1;
          const nextY = Y + 1;

          if (nextX === 'M') {

          }
          console.log(word[index+1])
          console.log(rowArray.indexOf(currentLetter));
        }
      }



      // loop over all the board rows
      for (let row = 0; row < 2; row++) {
        const boardRow = boardRowsArray[row];
        const boardRowArray = boardRow.split('');

        let xCoordCurr = boardRowArray.indexOf(currentLetter);


        // if the x-coordinate is out of bounds we can move on
        if (xCoordCurr === -1) {
          // console.log(`no ${currentLetter} found`);
          break;
        }

        const nextLetter = word[index + 1];
        const nextLetterIdx = xCoordCurr + 1

        // if the next letter is undefined, we can move on
        if (nextLetter === undefined) {
          // console.log(`next letter unavailable`)
          break
        }


        // console.log({boardRow, currentLetter});
        // console.log({ boardRow, letter, xCoordCurr, row });
        // console.log({nextLetterIdx, nextLetter})


        // let xCoordPrev = xCoordCurr - 1;
        // let xCoordNext = xCoordCurr + 1;

        // console.log({ xCoordPrev, xCoordCurr, xCoordNext });






        // const xCoords = [];
        // while (matches !== -1) {
        //   xCoords.push(matches);
        //   matches = boardRowArray.indexOf(letter, matches + 1);
        // }
        // console.log({ letter, boardRowArray, xCoords });



        for (let col = 0; col < 1; col++) {
          // const yCoordItem = boardRow[col];
          // const xCoordItem = boardRow.indexOf(yCoordItem)
          // console.log({ boardRowsArray, boardRow, xCoordItem, yCoordItem });
        }
      }
    }


    console.log('---');

    // console.log(totalXmas);
  };

  findXmas(board);
}

runProgram(datum)

