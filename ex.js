
let fruits = ["🥕", "🍏", "🍎", "🥭", "🍅", "🍑"];

console.log("Original basket:", fruits.join(" "));

let start = 0;
let end = fruits.length - 1;

while (start < end) {

    let temp = fruits[start];
    fruits[start] = fruits[end];
    fruits[end] = temp;
    start++;
    end--;
}

console.log("Reversed basket:", fruits.join(" "));

