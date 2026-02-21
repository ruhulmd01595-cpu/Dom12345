console.log('comming')
  

document.getElementById('btn-login').addEventListener('click', function(){
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber)

    const pininput = document.getElementById('pin-input');
    const pin = pininput.value;
    console.log(pin)

    if(contactNumber=='01234567890' & pin=='1234'){
        alert('login succes')
         
        window.location.assign('/home.html')
    }
    else{
        alert('login faled')
        return;
    }
})
