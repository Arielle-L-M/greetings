const greetBtn=document.getElementById("greet-btn");
const nameInput=document.getElementById("name-input");
const greetingText=document.getElementById("greeting-text");

//Add Event Listeners
/* 
cycle 4
*/

greetBtn.addEventListener("click",() => {
    const name = nameInput.value.trim();
    if(name){
        greetingText.textContent= `Hello, ${name}!`;
        greetingText.style.color="green";
    }else{
        greetingText.textContent="PLease enter your name";
        greetingText.style.color="red";
    }
});