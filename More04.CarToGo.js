// •	При бюджет по-малък или равен от 100лв.:
// o	Класът ще е - "Economy class"
// o	Според сезона колата и цената ще са:
// 	Лято – Кабрио – 35% от бюджета
// 	Зима – Джип – 65% от бюджета
// •	При бюджет по-голям от 100лв. и по-малък или равен от 500лв.:
// o	Класът ще е - "Compact class"
// o	Според сезона колата и цената ще са:
// 	Лято – Кабрио – 45% от бюджета
// 	Зима – Джип – 80% от бюджета
// •	При бюджет по-голям от 500лв.:
// o	Класът ще е – "Luxury class"
// o	За всеки сезон колата ще е джип и цената ще е:
// 	90% от бюджета


function carToGo(budget, season) {
    let carClass = ``;
    let carType = ``;
    let carPrice = 0;

    if (budget <= 100){
        carClass = `Economy class`;
        if (season === `Summer`){
            carType = `Cabrio`;
            carPrice = budget * 0.35;
        } else {
            carType = `Jeep`; 
            carPrice = budget * 0.65;
        }

    } else if (budget <= 500){
        carClass = `Compact class`;
        if (season === `Summer`){
            carType = `Cabrio`;
            carPrice = budget * 0.45;
        } else { 
            carType = `Jeep`;
            carPrice = budget * 0.80;
        }

    } else if (budget > 500){
        carClass = `Luxury class`;
        if (season === `Summer` || season === `Winter`){
            carType = `Jeep`;
            carPrice = budget * 0.90;
        }
    }

    console.log(carClass);
    console.log(carType + ` - ` + carPrice.toFixed(2));
    
} 
    

carToGo(70.50, `Winter`);