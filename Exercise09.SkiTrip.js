function skiTrip(daysStay, roomType, review){
    let overnightStay = daysStay - 1;
    let price = 0;

    switch (roomType) {
        case `room for one person`: price = 18; break;
        case `apartment`: price = 25; break;
        case `president apartment`: price = 35; break;
    }

    let totalOvernightPrice = overnightStay * price;

    if (roomType === `room for one person`){
        discount = false;
    } else if (roomType === `apartment`){
        if (daysStay < 10){
            totalOvernightPrice *= 0.70;
        } else if (daysStay >= 10 && daysStay <= 15){
            totalOvernightPrice *= 0.65;
        } else if (daysStay > 15){
            totalOvernightPrice *= 0.50;
        }
    } else if (roomType === `president apartment`){
        if (daysStay < 10){
            totalOvernightPrice *= 0.90;
        } else if (daysStay >= 10 && daysStay <= 15){
            totalOvernightPrice *= 0.85;
        } else if (daysStay > 15){
            totalOvernightPrice *= 0.80;
    }
}

    if (review === `positive`){
        totalOvernightPrice *= 1.25;
    } else {
        totalOvernightPrice *= 0.90;
    }

    console.log(totalOvernightPrice.toFixed(2));

}

skiTrip(2, "apartment", "positive");