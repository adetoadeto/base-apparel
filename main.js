//- Receive an error message when the `form` is submitted if:
// - The `input` field is empty
// - The email address is not formatted correctly
const REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const form = document.querySelector("form");
const errorMessage = document.querySelector("#error-message");

form.addEventListener("submit", (e)=> {
    e.preventDefault();
    
    const userInput = document.querySelector("input");
    const enteredEmail = userInput.value;

    if(enteredEmail.trim().length === 0 || !REGEX.test(enteredEmail)) {
        errorMessage.classList.add("show");
        userInput.classList.add("invalid");
    } else {
        errorMessage.classList.remove("show");
        userInput.classList.remove("invalid");
    }
})

const validateEmail = ()=> {
    
}
