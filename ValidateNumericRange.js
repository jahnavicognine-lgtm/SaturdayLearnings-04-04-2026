function RangeNumber(numbers, max = 99, min = 1) {
  for (let num of numbers) {
    if (num >= min && num <= max) {
      console.log(`${num}: Valid`);
    } else {
      console.log(`${num}: Invalid`);
    }
  }
}
 
RangeNumber([10, 23, 45, -34]);