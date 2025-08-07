function flowers(hrizantemiCount, rosesCount, tulipsCount, season, holidayOrNot) {
    let hrizantemiPrice = 0;
    let rosesPrice = 0;
    let tulipsPrice = 0;

    if (season === `Spring` || season === `Summer`){
        hrizantemiPrice = 2;
        rosesPrice = 4.10;
        tulipsPrice = 2.50;
    } else if (season === `Autumn` || season === `Winter`){
        hrizantemiPrice = 3.75;
        rosesPrice = 4.50;
        tulipsPrice = 4.15;
    }

    let totalPrice = hrizantemiPrice * hrizantemiCount + rosesPrice * rosesCount + tulipsPrice * tulipsCount;

    if (holidayOrNot === `Y`){
    totalPrice *= 1.15;
    }
    
    const flowersCount = hrizantemiCount + rosesCount + tulipsCount;

    if (tulipsCount > 7 && season === `Spring`) totalPrice *= 0.95;
    if (rosesCount >= 10 && season === `Winter`) totalPrice *= 0.90;
    if (flowersCount > 20) totalPrice *= 0.80;

    console.log((totalPrice + 2).toFixed(2));
    
}

flowers(10, 10, 10, `Autumn`, `N`);