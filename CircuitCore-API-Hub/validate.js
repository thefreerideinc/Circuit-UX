const fs = require('fs');
const readline = require('readline');

async function processLineByLine() {
  const fileStream = fs.createReadStream('circuit-core-api-hub.yaml');

  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let prevSpaces = 0;
  for await (const line of rl) {
    if (line.match(/^\s*-/) || line.trim() === '') continue; // ignore array items/empty lines
    const match = line.match(/^(\s*)([^\s]+.*)/);
    if(match) {
        let spaces = match[1].length;
        if (spaces % 2 !== 0) {
            console.log(`Potential indentation issue on line: ${line}`);
        }
    }
  }
}

processLineByLine();
