document.getElementById('cashout-btn').addEventListener('click', function(){
    const cashoutNumberInput = document.getElementById('cashout-number');
    const cashoutNumber = cashoutNumberInput.value;
    console.log(cashoutNumber);
     
    const cashoutAmountInput= document.getElementById('cashout-amount');
    const cashoutAmount = cashoutAmountInput.value ;
    console.log(cashoutAmount)
     
    const balanceElement= document.getElementById('balance');
    const balance=balanceElement.innerText;
    console.log(balance)

    const newBalance= Number(balance) - Number(cashoutAmount);
    // console.log('new-balance', newBalance)
    if(newBalance<0){
        alert('fuck of')
        return;
    }

    const cashOutPinInput= document.getElementById('pin-input');
    const pin=cashOutPinInput.value;
    if (pin === "1234") {
    //5-1 true:: show an alert > set Balance
    alert("cashout successfull");

    console.log("new balance", newBalance);
    balanceElement.innerText=newBalance
    } else {
    //5-2 true:: show an error alert > return
    alert("fuck of");
    return;
    }
    })

