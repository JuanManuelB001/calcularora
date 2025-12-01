const display = document.getElementById('display');


function insert(value){
    display.value += value;
}

function clearDisplay(){
    display.value = '';
}

function deleteLast(){
    display.value = display.value.slice(0, -1);
}

function calculate(){
    let expresion = display.value;

    expression = expresion.replace(/sin\(/g, "Math.sin(");
    expression = expresion.replace(/cos\(/g, "Math.cos(");
    expression = expresion.replace(/tan\(/g, "Math.tan(");
    expression = expresion.replace(/log\(/g, "Math.log10(");
    expression = expresion.replace(/ln\(/g, "Math.log(");

    expresion = expresion.replace(/\^/g, "**");

    try{
        display.value = eval(expresion);
    }catch(e){
        display.value = "Error";
    }
}