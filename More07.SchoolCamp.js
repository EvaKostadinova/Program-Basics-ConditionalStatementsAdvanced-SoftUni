function schoolCamp(season, groupType, studentsCount, nightStaysCount) {
    let pricePerNight;

    if (groupType === `girls` || groupType === `boys`){
        if (season === `Winter`){
            pricePerNight = 9.60;

        } else if (season === `Spring`){
            pricePerNight = 7.20;
        } else if (season === `Summer`){
            pricePerNight = 15;
        }

    } else if (groupType === `mixed`){
        if (season === `Winter`){
            pricePerNight = 10;
        } else if (season === `Spring`){
            pricePerNight = 9.50;
        } else if (season === `Summer`){
            pricePerNight = 20;
        }

    }

    let totalPrice = pricePerNight * nightStaysCount * studentsCount;

    if (studentsCount >= 50) totalPrice *= 0.50;
    if (studentsCount >= 20 && studentsCount < 50) totalPrice *= 0.85;
    if (studentsCount >= 10 && studentsCount < 20) totalPrice *= 0.95;

    let sportType;

    if (groupType === `girls`){
        if (season === `Winter`){
            sportType = `Gymnastics`;
        } else if (season === `Spring`){
            sportType = `Athletics`;
        } else if (season === `Summer`){
            sportType = `Volleyball`;
        }

    } else if (groupType === `boys`){
        if (season === `Winter`){
            sportType = `Judo`;
        } else if (season === `Spring`){
            sportType = `Tennis`;
        } else if (season === `Summer`){
            sportType = `Football`;
        }

    } else if (groupType === `mixed`){
        if (season === `Winter`){
            sportType = `Ski`;
        } else if (season === `Spring`){
            sportType = `Cycling`;
        } else if (season === `Summer`){
            sportType = `Swimming`;
        }

    }

    console.log(`${sportType} ${totalPrice.toFixed(2)} lv.`);
    
}

schoolCamp(`Summer`, `boys`, 60, 70);