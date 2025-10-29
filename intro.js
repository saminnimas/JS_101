const outputDiv = document.getElementById('output');

function displayOutput(text) {
    const p = document.createElement('p');
    p.textContent = text;
    outputDiv.appendChild(p);
}

// const userInput = prompt("Enter Number: ");
// // const userInput = 15;

// const number = userInput <= 10 ? userInput : null;

// if (number != null) {
//     displayOutput("The number is: " + number);
//     if (number % 2 === 0) {
//         displayOutput(number + " is even.");
//     }
//     else if (number % 2 === 1) {
//         displayOutput(number + " is odd.");
//     }
//     else {
//         displayOutput(number + " is fraction.");
//     }
// } else {
//     alert("Number is too big!");
//     displayOutput("Provided number within 10.");
// }


// FUNCTIONS //
displayOutput("================ FUNCTIONS ================");

// Traditional function
function addTraditional(a, b) {
    return a + b;
}

// Arrow function
const addArrow = (a, b) => a + b;

displayOutput("Traditional Add: " + addTraditional(1, 2));
displayOutput("Arrow Add: " + addArrow(1, 2));


// LOOPS //
displayOutput("=============== LOOPS ===============");

displayOutput("for loop output (for a number of time i.e. using number):");
for(let i = 0; i < 5; i++) {
    displayOutput("Loop iteration: " + i);
}

// for...in loop: loops through the properties/key of an object
const forInLoop = {
    a: 5,
    b: 10,
    c: 15
}
displayOutput("for...in loop output:");
for (const key in forInLoop) {
    displayOutput("Key: " + key + ", Value: " + forInLoop[key]);
}


// for...of loop: loops through the values of an iterable object (like array)
const forOfLoop = [20, 30, 40];
displayOutput("for...of loop output:");
for (const value of forOfLoop) {
    displayOutput("Value: " + value);
}


// ARRAY METHODS //
displayOutput("\n=============== ARRAY METHODS ===============");
const arrayMethods = [1, 2, 3, 4, 5];
displayOutput("Original Array: " + arrayMethods.join(", "));


// map (arrow function and traditional function)
const mappedArray = arrayMethods.map((num) => num * 2);
displayOutput("map method output (using arrow): " + mappedArray.join(", "));

const mappedArrayTraditional = arrayMethods.map(function(num) {
    return num * 3;
});
displayOutput("map method output (using traditional function): " + mappedArrayTraditional.join(", "));


// forEach
displayOutput("forEach method output:");
arrayMethods.forEach((num) => {
    displayOutput("Number: " + num);
});


// filter
const filteredArray = arrayMethods.filter((num) => num % 2 === 0);
displayOutput("filter method output (even numbers): " + filteredArray.join(", "));


// slice
const slicedArray = arrayMethods.slice(1, 4); // get elements from index 1 to 3
displayOutput("'create new shallow copy of array'; slice method output (from index 1 to 3): " + slicedArray.join(", "));


// splice
const splicedArray = [...arrayMethods]; // clone original array
splicedArray.splice(2, 1); // remove 1 element at index 2
displayOutput("splice method output (after removing index 2): " + splicedArray.join(", "));


// join
const joinedString = arrayMethods.join(" - ");
displayOutput("'create string by joining elements of array'; join method output (joined with ' - '): " + joinedString);


// push
const pushArray = [...arrayMethods];    // clone original array
pushArray.push(6);
displayOutput("push method output (after pushing 6): " + pushArray.join(", "));


// pop
const popArray = [...arrayMethods];   // clone original array
const poppedValue = popArray.pop();
displayOutput("pop method output (after popping): " + popArray.join(", ") + "; Popped value: " + poppedValue);


// shift
const shiftArray = [...arrayMethods];   // clone original array
const shiftedValue = shiftArray.shift();
displayOutput("'remove first element of array', shift method output (after shifting): " + shiftArray.join(", ") + "; Shifted value: " + shiftedValue);


// unshift
const unshiftArray = [...arrayMethods];  // clone original array
unshiftArray.unshift(0);
displayOutput("'add new element at the beginning of array', unshift method output (after unshifting 0): " + unshiftArray.join(", "));


// includes
const includesCheck = arrayMethods.includes(3);
displayOutput("includes method output (check if 3 is in array): " + includesCheck);


displayOutput("\n=============== Array practice ===============");
const sampleArr = ['Welcome', 'to the', 'JS', 'workshop'];
displayOutput("Original Sample Array: " + sampleArr.join(", "));
sampleArr.splice(2, 1); // remove specific element 'JS'
// sampleArr.splice(2, 1, 'JavaScript'); // replace 'JS' with 'JavaScript'
// sampleArr.splice(4, 0, '101'); // add '101' at index 4
displayOutput("Sample Array: " + sampleArr.join(", "));