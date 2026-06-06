// INITIALISE THE SAVED CREDENTIALS
const CREDENTIALS = ["filhan@mail.com", "12345"];
// NOW TAKE THE USER INPUTS AND VALIDATE THEM
function AunthenticateUser(CREDENTIALS, email, password) {
  if (email === CREDENTIALS[0] && password === CREDENTIALS[1]) {
    return true;
  } else {
    for (let counter = 1; counter <= 3; counter++) {
      let email = prompt("Enter email again: ");
      let password = prompt("Enter password again: ");

      if (email === CREDENTIALS[0] && password === CREDENTIALS[1]) {
        return true;
        break
      }
      return false;
    }
  }
}
let user_email = prompt("Enter your email: ");
let user_password = prompt("Enter your password: ");
let aunthenticated = AunthenticateUser(CREDENTIALS, user_email, user_password);
console.log(aunthenticated);


// 
