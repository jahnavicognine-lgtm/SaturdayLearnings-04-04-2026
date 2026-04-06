function assertion(expected, actual) {
  for (let i = 0; i < expected.length; i++) {
    console.log(
      expected[i] === actual[i]
        ? `Index ${i}: Pass`
        : `Index ${i}: Fail`
    );
  }
}assertion([123], [321]);