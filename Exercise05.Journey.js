function journey (budget, season){
    let destination = ``;
    let acommodation = ``;
    let spent = 0;

    if (budget <= 100){
        destination = `Bulgaria`;
        if (season === `summer`){
            acommodation = `Camp`;
            spent = budget * 0.30;
        } if (season === `winter`){
            acommodation = `Hotel`;
            spent = budget * 0.70;
        }
    } else if (budget <= 1000){
        destination = `Balkans`;
        if (season === `summer`){
            acommodation = `Camp`;
            spent = budget * 0.40;
        } if (season === `winter`){
            acommodation = `Hotel`;
            spent = budget * 0.80;
        }
    } else if (budget > 1000){
        destination = `Europe`;
        acommodation = `Hotel`;
        spent = budget * 0.90;
    }

    console.log(`Somewhere in ${destination}`);
    console.log(`${acommodation} - ${spent.toFixed(2)}`);
    
}

journey(75, `winter`);