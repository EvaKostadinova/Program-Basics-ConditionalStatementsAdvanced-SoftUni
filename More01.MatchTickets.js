function matchTickets (budget, ticketCategory, peopleCount){
    let ticketPrice = 0;

    if (ticketCategory === `VIP`) {
        ticketPrice = 499.99;
    } else if ( ticketCategory === `Normal`){
        ticketPrice = 249.99;
    }

    let transportExpenses = 0;

    if (peopleCount >= 1 && peopleCount <= 4) {
    transportExpenses = budget * 0.75;
    } else if (peopleCount <= 9) {
    transportExpenses = budget * 0.60;
    } else if (peopleCount <= 24) {
    transportExpenses = budget * 0.50;
    } else if (peopleCount <= 49) {
    transportExpenses = budget * 0.40;
    } else if (peopleCount >= 50){
    transportExpenses = budget * 0.25;
    }
    
    let ticketTotalSum = ticketPrice * peopleCount;
    let remainingBudget = budget - transportExpenses;

    if (remainingBudget >= ticketTotalSum){
    console.log(`Yes! You have ${(remainingBudget - ticketTotalSum).toFixed(2)} leva left.`);
    } else {
    console.log(`Not enough money! You need ${(ticketTotalSum - remainingBudget).toFixed(2)} leva.`);
    }
}

matchTickets (3000, `VIP`, 49);