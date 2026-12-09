const result = document.getElementById("result");
// coin flipper engine
document.getElementById("coin-btn").addEventListener("click", function () {
    if (Math.random() < 0.5) {//personal note: random in this case makes a float from 0 to 1 but never really reaching both jsut in the midddle
        result.textContent = "HEADS";
    } else {
        result.textContent = "TAILS";
    }
});

// dice roll engine
document.getElementById("dice-btn").addEventListener("click", function () {
    const sides = Number(document.getElementById("dice-opt").value);
    if (sides === 0) {
        result.textContent = "Pick a die first!";
    } else {
        result.textContent = Math.floor(Math.random() * sides) + 1;//personal note: math.floor() is a rounding down function
    }
});

// Pick from a list
document.getElementById("list-btn").addEventListener("click", function () {
    const text = document.getElementById("list-opt").value;//gets raw text
    const options = text.split("\n").filter(function (line) {//split the the text and put it into an array
        return line.trim() !== "";
    });
    if (options.length === 0) {
        result.textContent = "Add options first!";
    } else {
        result.textContent = options[Math.floor(Math.random() * options.length)].trim();// clears the whitespaces along with picking out the item whit the random number being the index
    }
});