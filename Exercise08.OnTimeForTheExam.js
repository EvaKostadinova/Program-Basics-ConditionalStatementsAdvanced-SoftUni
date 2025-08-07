function onTimeFirTheExam (hourOfExam, minutesOfExam, hourOfArrival, minuteOfArrival){

    let timeOfExamInMinutes = hourOfExam * 60 + minutesOfExam;
    let timeOfArrivalMinutes = hourOfArrival * 60 + minuteOfArrival;

    let diffMinutes = timeOfArrivalMinutes - timeOfExamInMinutes;

// Това ще ти даде разлика в минути:

// Ако е положителна, значи студентът е закъснял.

// Ако е нула или между -30 и 0, значи е навреме.

// Ако е под -30, значи е подранил с повече от 30 минути.

    if (diffMinutes > 0){
        console.log(`Late`);
    } else if (diffMinutes >= -30 && diffMinutes <= 0){
        console.log(`On time`);
    } else if (diffMinutes < -30){
        console.log(`Early`);  
    }

// Използваш Math.floor(разлика / 60) за часове

// И Math.abs(разлика % 60) за минути

// Не забравяй да добавиш водеща 0 към минутите, ако са под 10 ("05", "09", и т.н.)
    
    let positiveDiff = Math.abs(diffMinutes);
    let hours = Math.floor(positiveDiff/60);
    let minutes = positiveDiff % 60;

    if (minutes < 10 && minutes >= 0){
        minutes = `0` + minutes;
    }

    if (diffMinutes !== 0){
      if (diffMinutes > 0) {
        // Закъснял
        if (positiveDiff < 60 && positiveDiff > 0) {
            console.log(`${positiveDiff} minutes after the start`);
        } else {
            console.log(`${hours}:${minutes} hours after the start`);
        }
    } else if (diffMinutes < 0) {
        // Подранил
        if (positiveDiff < 60) {
            console.log(`${positiveDiff} minutes before the start`);
        } else {
            console.log(`${hours}:${minutes} hours before the start`);
        }
    }
}
}

onTimeFirTheExam(11, 30, 12, 29);