let usernameInput = document.getElementById("username-input");
let characterCounter = document.getElementById("character-counter")
usernameInput.addEventListener("input",function(){
    let maxLength = 19;
    let inputValue = usernameInput.value;
    let counter = maxLength - inputValue.length;
    characterCounter.innerText = counter
})