const registerForm = document.getElementById("registration");
const loginForm = document.getElementById("login");
const errorDisplay = document.getElementById("errorDisplay");

function showError ( message,input){
    errorDisplay.textContent = message;
    errorDisplay.style.display = "block";
    input.focus();
}

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
 // clearError();

   const password = registerForm.password.value
   const passwordCheck = registerForm.passwordCheck.value

  let username = registerForm.username.value;
    errorDisplay.innerHTML = " "
  


   if( password.length < 12 ){
    showError( "Passwords must be at least 12 characters long.", password)
   return }
})









 //if (password.length < 12) {

   //   showError("Passwords must be at least 12 characters long.", passwordInput);

   //   return;

   // }

