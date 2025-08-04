let result;
let inputs = document.getElementById('number');
function value1(value1) {
  
    inputs.value+= value1;
    

    
    
}

function clear1() {
    inputs.value = inputs.value.slice(0,-1);
}
function clear2() {
    inputs.value = '';
}

function result1() {
    
    try{
    inputs.value = eval(inputs.value);
    }
    catch(error){
        inputs.value = "Error";
    }
    
    setTimeout(() => {
        if(inputs.value === 'Error'){
            inputs.value = '';
        }
    },500);
   

}