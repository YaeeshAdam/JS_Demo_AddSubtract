const addBtn = document.querySelector('.add');
const subtractBtn = document.querySelector('.subtract');
const numberDisplay = document.querySelector('#number');
let currentNumber = 0;

numberDisplay.textContent = currentNumber;
addBtn.addEventListener('mouseenter', ()=>{
    currentNumber = currentNumber + 10;
    numberDisplay.textContent = currentNumber;
})

subtractBtn.addEventListener('mouseenter', ()=>{
    currentNumber = currentNumber - 10;
    numberDisplay.textContent = currentNumber;
})