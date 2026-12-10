const swap = (input, index) => {
  const output = [...input];

  const x = output[index];
  output[index] = output[index + 1];
  output[index + 1] = x;

  return output;
};

const onePass = (input = []) => {
  let result = [...input];
  for (let index = 0; index < input.length - 1; index++) {
    if (result[index] > result[index + 1]) {
      result = swap(result, index);
    }
  }
  return result;
};

const main = () => {
  onePass();
};

main();

module.exports = { onePass };
