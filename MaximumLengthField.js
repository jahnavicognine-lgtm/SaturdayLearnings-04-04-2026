function MaximumLength(inputs,MaximumLength){
for(let i=0;i<inputs.length;i++){
  if (inputs[i].length>MaximumLength){
    console.log(`${inputs[i]} :"Invalid"`);
  }
      else{
        console.log(`${inputs[i]}:"Valid"`)
      }
}
}
MaximumLength(["Apple","Orange"],5)