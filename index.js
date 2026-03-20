var lastSymbolClicked;
var firstClick = false;
var digitsEntered =[];
var numbersClicked=[];
var currentDisplay='';
var zeroClicked= false;


function add(num1,num2) {
    return num1 + num2; 
}

function substract (num1,num2){
    return num1 - num2;
}

function display (parameter){
    currentDisplay=currentDisplay+parameter;
    document.querySelector('p').innerText = currentDisplay;
}

document.querySelector('#btnClear').addEventListener('click',function(){
    currentDisplay='';
    document.querySelector('p').innerText = '0';
});

document.querySelector('#btnEnter').addEventListener('click',function(){
    let numberString = digitsEntered.join('');
    numbersClicked.push(Number(numberString));
    digitsEntered=[];
    currentDisplay='';
    if(lastSymbolClicked==='+'){
        display(add(numbersClicked[numbersClicked.length-1],numbersClicked[numbersClicked.length-2]));
    }else if(lastSymbolClicked==='-'){
        display(substract(numbersClicked[numbersClicked.length-2],numbersClicked[numbersClicked.length-1]));
    }
});

for(let i=0;i<2;i++){
    document.querySelectorAll('.operation')[i].addEventListener('click',function(){       
        let numberString = digitsEntered.join('');
        numbersClicked.push(Number(numberString));
        digitsEntered=[];
        lastSymbolClicked=this.id;
        currentDisplay='';
        document.querySelector('p').innerText = '0';
});
}

for(let i=0;i<10;i++){
    
    document.querySelectorAll('.digit')[i].addEventListener('click',function(){
        if(digitsEntered.length===0){
            if(this.id==='0'){
                return;
            }
        }
        if(!firstClick){
            firstClick=true;
            document.querySelector('h1').innerText= ' ';
        }

        display(this.id);
        digitsEntered.push(this.id);
    });
}
