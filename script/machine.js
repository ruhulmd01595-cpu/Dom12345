console.log('mechine added')
 function getValueFromInput(id){
    const Input = document.getElementById(id);
    const value = Input.value;
    console.log(id, value);
    return value;
 }