let display = document.getElementById("display");

function appendNumber(number){
display.value += number;
}

function appendOperator(operator){
display.value += operator;
}

function clearDisplay(){
display.value = "";
}

function calculate(){
display.value = eval(display.value);
}

function deleteNumber(){
display.value = display.value.slice(0, -1);
}