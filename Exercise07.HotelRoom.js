function hotelRoom (mounth, overnightStayCount){
    let studioPrice = 0;
    let apartmentPrice = 0;

    if (mounth === `May` || mounth === `October`){
        studioPrice = 50;
        apartmentPrice = 65;
    } else if (mounth === `June` || mounth === `September`){
        studioPrice = 75.20;
        apartmentPrice = 68.70;
    } else if (mounth === `July` || mounth === `August`){
        studioPrice = 76;
        apartmentPrice = 77;
    }

    let finalPriceApartment = apartmentPrice * overnightStayCount;
    let finalPriceStudio = studioPrice * overnightStayCount;

    
    if (overnightStayCount > 14 && (mounth === `May` || mounth === `October`)){
        finalPriceStudio *= 0.70;
    } else if (overnightStayCount > 7 && (mounth === `May` || mounth === `October`)){
        finalPriceStudio *= 0.95;
    } else if (overnightStayCount > 14 && (mounth === `June` || mounth === `September`)){
        finalPriceStudio *= 0.80;
    } 
    
    if (overnightStayCount > 14){
        finalPriceApartment *= 0.90;
    }

    console.log(`Apartment: ${(finalPriceApartment).toFixed(2)} lv.`);
    console.log(`Studio: ${(finalPriceStudio).toFixed(2)} lv`);

}

hotelRoom("August",

20);