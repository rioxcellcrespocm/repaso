const h1 = document.querySelector("h1");
const button = document.querySelector("button");
let feliz =true;

button.addEventListener("click", () => {
    h1.innerText = feliz ? ":(" : ":D";
    feliz = !feliz;
});