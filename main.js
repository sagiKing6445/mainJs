const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter A? ', (a) => {
  rl.question('Enter B? ', (b) => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    const sum = numA + numB;
    console.log(`A + B = ${sum}`);
    rl.close();
  });
});