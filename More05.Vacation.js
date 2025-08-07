// •	При бюджет по-малък или равен от 1000лв.:
// o	Настаняване в "Camp"
// o	Според сезона локацията ще е една от следните и ще струва определен процент от бюджета:
// 	Лято – Аляска – 65% от бюджета
// 	Зима – Мароко – 45% от бюджета
// •	При бюджет по-голям от 1000лв. и по-малък или равен от 3000лв.:
// o	Настаняване в "Hut"
// o	Според сезона локацията ще е една от следните и ще струва определен процент от бюджета:
// 	Лято – Аляска – 80% от бюджета
// 	Зима – Мароко – 60% от бюджета
// •	При бюджет по-голям от 3000лв.:
// o	Настаняване в "Hotel"
// o	Според сезона локацията ще е една от следните и ще струва 90% от бюджета:
// 	Лято – Аляска
// 	Зима – Мароко


function vacation(budget, season) {
    let price;
    let location;
    let accomodationPlace;

    if (budget <= 1000){
        accomodationPlace = `Camp`;
        if (season === `Summer`){
            location = `Alaska`;
            price = 0.65 * budget;
        } else {
            location = `Morocco`;
            price = 0.45 * budget;
        }

    } else if (budget <= 3000){
        accomodationPlace = `Hut`;
        if (season === `Summer`){
            location = `Alaska`;
            price = 0.80 * budget;
        } else {
            location = `Morocco`;
            price = 0.60 * budget;
        }

    } else if (budget > 3000){
        accomodationPlace = `Hotel`;
        if (season === `Summer`){
            location = `Alaska`;
            price = 0.90 * budget;
        } else {
            location = `Morocco`;
            price = 0.90 * budget;
        }

    }

    console.log(location + ` - ` + accomodationPlace + ` - ` + price.toFixed(2)); 

}

vacation(2543.99, `Winter`);