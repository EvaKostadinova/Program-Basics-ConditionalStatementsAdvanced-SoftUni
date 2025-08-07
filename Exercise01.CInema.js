function cinema (type, rows, cols){

    let pricePerTicket = 0;

    if (type === `Premiere`){
        pricePerTicket = 12;
    } else if (type === `Normal`){
        pricePerTicket = 7.50;
    } else if (type === `Discount`){
        pricePerTicket = 5;
    }

    let income = pricePerTicket * rows * cols;
    console.log(`${income.toFixed(2)} leva`);

}




cinema (`Premiere`, 10, 12);