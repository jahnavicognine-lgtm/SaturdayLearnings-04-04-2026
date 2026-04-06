function Emailformat(input){
  for (let e of input){
    if(e.includes('@') && e.includes(".")){
      console.log(`${e}:valid`)
    }
    else{
      console.log(`${e}:Invalid`)
    }
  }
 
}
Emailformat([
  "test@gmail.com",
  "hello@domain",
  "user.name@yahoo.com",
  "invalidemail",
  "@missing.com"
]);