function truckDriver(season, kilometerPerMounth) {
    let incomePerKilometer;

    if (kilometerPerMounth <= 5000){
        if (season === `Spring` || season === `Autumn`){
            incomePerKilometer = 0.75;
        } else if (season === `Summer`){
            incomePerKilometer = 0.90;
        } else if (season === `Winter`){
            incomePerKilometer = 1.05;
        }

    } else if (kilometerPerMounth <= 10000){
        if (season === `Spring` || season === `Autumn`){
            incomePerKilometer = 0.95;
        } else if (season === `Summer`){
            incomePerKilometer = 1.10;
        } else if (season === `Winter`){
            incomePerKilometer = 1.25;
        }
    } else {
        incomePerKilometer = 1.45;
    }

    let salary = (kilometerPerMounth * incomePerKilometer) * 4;
    let finalSalary = 0.90 * salary;
    console.log(finalSalary.toFixed(2));

}

truckDriver(`Winter`, 16042);