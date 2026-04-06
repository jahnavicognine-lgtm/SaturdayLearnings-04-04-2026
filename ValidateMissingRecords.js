function ValidInput(inputs) {
  for (let input of inputs) {
 
    if (input === "Null" || input == null ||  input.trim() === "") {
      console.log(`Invalid Input: ${input}`);
    }
  }
}
ValidInput(['Null', "", "   ", null, "Session"]);