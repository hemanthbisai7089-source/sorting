const swap = (input, index) => {
  const output = [...input];
  const x = output[index];
  output[index] = output[index + 1];
  output[index + 1] = x;

  return output;
};

const onePass = (input = [], isOutOfOrder) => {
  let result = [...input];

  for (let index = 0; index < input.length - 1; index++) {
    if (isOutOfOrder(result[index], result[index + 1])) {
      result = swap(result, index);
    }
  }

  return result;
};

const bubbleSort = (input, isOutOfOrder = (left, right) => left > right) => {
  let result = [...input];

  while (result.join("") !== onePass(result, isOutOfOrder).join("")) {
    result = onePass(result, isOutOfOrder);
  }
  return result;
};

const numberBubbleSort = (input) => {};

const main = () => {};

main();

module.exports = { onePass, bubbleSort };
