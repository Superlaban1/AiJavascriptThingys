const correctnumber = Math.floor(Math.random() * 101);
console.log(correctnumber)
const butt = document.getElementById("Submitbutt");
butt.addEventListener("click", dinFunktion);
function dinFunktion(){
    const guessednumber = document.getElementById("guess");
    const numberguess = parseInt(guessednumber.value)
    if (numberguess == correctnumber){
        alert ("Correct");
    }
    else{
        alert ("Wrong you suck!")
    };
}