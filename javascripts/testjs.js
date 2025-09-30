let input = prompt("Input integer number");
input = parseInt(input, 10);

if (isNaN(input)) {
    alert("Invalid input");
} else if (input === 0) {
    alert("zero integer number");
} else if (input % 2 === 0) {
    alert("even integer number");
} else {
    alert("odd integer number");
}