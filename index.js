const registerForm = document.getElementById("registration");
const loginForm = document.getElementById("login");
const errorDisplay = document.getElementById("errorDisplay");

function showError(message, input) {
  errorDisplay.textContent = message;
  errorDisplay.style.display = "block";

  input.focus();
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  //clearError();

  const password = registerForm.password.value;
  const passwordCheck = registerForm.passwordCheck.value;

  let username = registerForm.username.value;
  errorDisplay.innerHTML = " ";

  // 3. Registration Form - Password Validation
  if (password.length < 12) {
    showError("Passwords must be at least 12 characters long.", password);
  
    // Registration Form - store user data


    
localStorage.setItem("username", username);
localStorage.setItem("password", password);
localStorage.setItem("email", email);


console.log(localStorage.getItem("username","password","email"));

 return;

  }

})





//function populateStorage() {
  //localStorage.setItem("username", "name");
  //localStorage.setItem("password", "password");
  //localStorage.setItem("email", "email");
//}

//if (!localStorage.getItem("username")) {
  //populateStorage();
//} else {
  //setStyles();
//}

//if (password.length < 12) {

//   showError("Passwords must be at least 12 characters long.", passwordInput);

//   return;

// }
