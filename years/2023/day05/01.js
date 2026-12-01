const fs = require('fs');

const isTest = true

// turn the data into an array
if (isTest) {
  // very simple test
  // fileName = 'simple.txt'

  // advent's test data
  fileName = 'test.txt'
} else {
  fileName = 'input.txt'
}

dataFile = `${__dirname}/data/${fileName}`

/**
 * Step 1: Take in the data
 */
const datum = fs.readFileSync(dataFile, 'utf8')
const dataset = datum.split('\n')

console.log(dataset);