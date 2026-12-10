const swap = (inputs) => {
  return inputs.toReversed();
};

const replace = (array, index, elements) => {
  const output = [...array];

  output[index] = elements[0];
  output[index + 1] = elements[1];

  return output;
};

const onePass = (input) => {
  let result = [...input];
  for (let index = 0; index < input.length - 1; index++) {
    if (result[index] > result[index + 1]) {
      const elements = swap([result[index], result[index + 1]]);
      result = replace(result, index, elements);
    }
  }
  return result;
};

const main = () => {
  console.log(onePass([2, 3, 1, 2, 2]));
};

main();
