let display=document.querySelector('.screen');
function appendvalue(value){
    display.value+=value;
}
function Deletelast(){
    display.value=display.value.slice(0,-1);
}
function calculate(){
    try{
        display.value=eval(display.value);
    }catch{
        display.value="Error.."
    }
}
function cleardisplay(){
    display.value="";
}