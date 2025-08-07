function multiplyBy2(input) {
    let index = 0;

    while (index < input.length) {
        let number = Number(input[index]);
        index++;

        if (number < 0) {
            console.log("Negative number!");
            break;
        }

        let result = number * 2;
        console.log(`Result: ${result.toFixed(2)}`);
    }
}
     
multiplyBy2(["-123"]);