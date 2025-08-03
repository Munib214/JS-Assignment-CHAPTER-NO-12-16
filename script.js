// Exercise 1-6: Basic Array Declarations
var studentNamesLiteral = [];
var studentNamesObject = new Array();
var stringArray = ["apple", "banana", "cherry"];
var numberArray = [10, 20, 30, 40];
var booleanArray = [true, false, true];
var mixedArray = ["text", 25, true, null];

document.getElementById('basicArrays').innerHTML = `
    <p>1. Literal empty array: ${JSON.stringify(studentNamesLiteral)}</p>
    <p>2. Object empty array: ${JSON.stringify(studentNamesObject)}</p>
    <p>3. String array: ${JSON.stringify(stringArray)}</p>
    <p>4. Number array: ${JSON.stringify(numberArray)}</p>
    <p>5. Boolean array: ${JSON.stringify(booleanArray)}</p>
    <p>6. Mixed array: ${JSON.stringify(mixedArray)}</p>
`;

// Exercise 7: Education Qualifications
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
var qualHTML = "<h3>Qualifications in Pakistan:</h3><ol>";
qualifications.forEach(qual => {
    qualHTML += `<li>${qual}</li>`;
});
qualHTML += "</ol>";
document.getElementById('qualifications').innerHTML = qualHTML;

// Exercise 8: Student Scores
var students = ["Ali", "Ahmed", "Sara"];
var scores = [430, 380, 490];
var scoreHTML = "<h3>Student Results</h3><table><tr><th>Name</th><th>Score</th><th>Percentage</th></tr>";

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / 500) * 100;
    scoreHTML += `<tr><td>${students[i]}</td><td>${scores[i]}</td><td>${percentage.toFixed(2)}%</td></tr>`;
}

scoreHTML += "</table>";
document.getElementById('studentScores').innerHTML = scoreHTML;

// Exercise 9: Color Array Manipulations
function runColorExercises() {
    var colors = ["red", "green", "blue"];
    var results = "<h3>Initial Colors:</h3><p>" + colors.join(", ") + "</p>";
    
    // a. Add to beginning
    var newColor = prompt("Enter a color to add to the beginning:");
    colors.unshift(newColor);
    results += `<h3>After adding to beginning (${newColor}):</h3><p>${colors.join(", ")}</p>`;
    
    // b. Add to end
    newColor = prompt("Enter a color to add to the end:");
    colors.push(newColor);
    results += `<h3>After adding to end (${newColor}):</h3><p>${colors.join(", ")}</p>`;
    
    // c. Add two more to beginning
    colors.unshift("yellow", "orange");
    results += `<h3>After adding two more to beginning (yellow, orange):</h3><p>${colors.join(", ")}</p>`;
    
    // d. Delete first color
    var removed = colors.shift();
    results += `<h3>After removing first color (${removed}):</h3><p>${colors.join(", ")}</p>`;
    
    // e. Delete last color
    removed = colors.pop();
    results += `<h3>After removing last color (${removed}):</h3><p>${colors.join(", ")}</p>`;
    
    // f. Add at specific index
    var index = parseInt(prompt("At which index do you want to add a color?"));
    newColor = prompt("Enter the color name:");
    colors.splice(index, 0, newColor);
    results += `<h3>After adding ${newColor} at index ${index}:</h3><p>${colors.join(", ")}</p>`;
    
    // g. Delete from specific index
    index = parseInt(prompt("At which index do you want to delete colors?"));
    var count = parseInt(prompt("How many colors do you want to delete?"));
    var deleted = colors.splice(index, count);
    results += `<h3>After deleting ${count} color(s) from index ${index} (${deleted.join(", ")}):</h3><p>${colors.join(", ")}</p>`;
    
    document.getElementById('colorResults').innerHTML = results;
}

// Exercise 10: Sorting Scores
var studentScores = [320, 230, 480, 120];
studentScores.sort((a, b) => a - b);
document.getElementById('sortedScores').innerHTML = `
    <h3>Sorted Scores (Ascending):</h3>
    <p>${studentScores.join(", ")}</p>
`;

// Exercise 11: Copying Cities
var cities = ["Karachi", "Lahore", "Islamabad", "Peshawar"];
var selectedCities = cities.slice(0, 3);
document.getElementById('cities').innerHTML = `
    <h3>Original Cities:</h3>
    <p>${cities.join(", ")}</p>
    <h3>Selected Cities (first 3):</h3>
    <p>${selectedCities.join(", ")}</p>
`;

// Exercise 12: Joining Array Elements
var arr = ["This ", " is ", " my ", " cat"];
var combinedString = arr.join("");
document.getElementById('joinedString').innerHTML = `
    <h3>Original Array:</h3>
    <p>${JSON.stringify(arr)}</p>
    <h3>Joined String:</h3>
    <p>${combinedString}</p>
`;

// Exercise 13: FIFO Array (Queue)
var fifoArray = [];
fifoArray.push("First");
fifoArray.push("Second");
fifoArray.push("Third");

var fifoOutput = `
    <h3>Queue Operations:</h3>
    <p>Initial queue: ${fifoArray.join(", ")}</p>
    <p>Dequeued: ${fifoArray.shift()}</p>
    <p>Dequeued: ${fifoArray.shift()}</p>
    <p>Remaining queue: ${fifoArray.join(", ")}</p>
`;

document.getElementById('fifo').innerHTML = fifoOutput;

// Exercise 14: LIFO Array (Stack)
var lifoArray = [];
lifoArray.push("First");
lifoArray.push("Second");
lifoArray.push("Third");

var lifoOutput = `
    <h3>Stack Operations:</h3>
    <p>Initial stack: ${lifoArray.join(", ")}</p>
    <p>Popped: ${lifoArray.pop()}</p>
    <p>Popped: ${lifoArray.pop()}</p>
    <p>Remaining stack: ${lifoArray.join(", ")}</p>
`;

document.getElementById('lifo').innerHTML = lifoOutput;

// Exercise 15: Phone Manufacturers Dropdown
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
var dropdownHTML = `
    <h3>Phone Manufacturers:</h3>
    <select>
        ${manufacturers.map(manuf => `<option value="${manuf}">${manuf}</option>`).join("")}
    </select>
`;
document.getElementById('phoneDropdown').innerHTML = dropdownHTML;