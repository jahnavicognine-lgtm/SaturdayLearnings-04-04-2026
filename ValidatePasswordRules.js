function validatePassword(password) {
  let hasUppercase = false;
  let hasNumber = false;
  for (let i = 0; i < password.length; i++) {
    let ch = password[i];
    if (ch >= 'A' && ch <= 'Z') {
      hasUppercase = true;
    }
    if (ch >= '0' && ch <= '9') {
      hasNumber = true;
    }
  }
 
  if (hasUppercase && hasNumber && password.length >= 6) {
    console.log("Valid Password");
  } else {
    console.log("Invalid Password");
  }
}
 
validatePassword("Abc123");  
validatePassword("abcdef");  
validatePassword("ABC");    