function fishingBoat (budget, season, fishersCount){
    let boatPrice = 0;

    switch (season) {
        case `Spring`: boatPrice = 3000; break;
        case `Summer`: boatPrice = 4200; break;
        case `Autumn`: boatPrice = 4200; break;
        case `Winter`: boatPrice = 2600; break;
    }

    let discount = 0;

    if (fishersCount <= 6){
    discount = boatPrice * 0.10;
    } else if (fishersCount >= 7 && fishersCount <= 11){
    discount = boatPrice * 0.15;
    } else if (fishersCount >= 12) {
    discount = boatPrice * 0.25;
    }

    let finalPrice = boatPrice - discount;

    if (fishersCount % 2 === 0 && season != `Autumn`){
    finalPrice *= 0.95;
    } 

    if (budget >= finalPrice){
        console.log(`Yes! You have ${(budget - finalPrice).toFixed(2)} leva left.`);
    } else {
        console.log(`Not enough money! You need ${(finalPrice - budget).toFixed(2)} leva.`);
    }
}

fishingBoat(2000, "Winter", 13);