const deleteButton = document.querySelector(".del");
const clearButton = document.querySelector(".clear")
const operators = document.querySelectorAll(".operator");
const numbers = document.querySelectorAll(".digit");
const equalButton = document.querySelector(".equal");
const dotButton = document.querySelector(".dot");
const calculatorDisplay = document.querySelector(".display");

let previousNumber = "";
let currentNumber= "";
let currentOperator = null;

function updateDisplay() {
  if (currentNumber === "") {
    calculatorDisplay.value = "0";
  } else {
    calculatorDisplay.value = currentNumber;
  }
}

clearButton.addEventListener("click",()=>{
  previousNumber = "";
  currentNumber = "";
  currentOperator = null;
  updateDisplay();
});

deleteButton.addEventListener("click",()=>{
  if(currentNumber.length>0){
    currentNumber = currentNumber.slice(0,-1);
    updateDisplay();
  }
});

numbers.forEach(button=>{
  button.addEventListener("click",()=>{
    if (currentNumber === "Error") currentNumber = ""; // Reset after error
    currentNumber += button.innerText;
    updateDisplay();
  })
})

dotButton.addEventListener("click",()=>{
  if(!currentNumber.includes(".")){
  currentNumber += ".";
}
    updateDisplay();
  }
);

equalButton.addEventListener("click",()=>{
  calculate();
  updateDisplay();
})

function calculate(){
  let result; 
  let prev = parseFloat(previousNumber);
  let current = parseFloat(currentNumber);

  if (isNaN(prev) || isNaN(current))return;

  switch (currentOperator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "X":
      result = prev * current;
      break;
    case "/":
      if (current===0){
        currentNumber="Error";
        previousNumber="";
        currentOperator=null;
        return
      }
      result = prev/current;
      break;
    default:
      return;
  }
  currentNumber =result.toString();
  currentOperator = null;
  previousNumber= "";
}

operators.forEach(button=>{
  button.addEventListener("click",()=> {
    if (currentNumber==="") return;

    if(currentNumber !== ""){
      calculate();
    }
    currentOperator = button.innerText;
    previousNumber = currentNumber;
    currentNumber = "";
  });
});