// 1. Selecting by ID
const mainTitle = document.getElementById("title");
console.log("Element with ID 'title':", mainTitle);

// 2. Selecting by Class Name
const descriptions = document.getElementsByClassName("description"); 
console.log("Elements with class 'description':", descriptions); 

// 3. Selecting by Tag Name
const allParagraphs = document.getElementsByTagName("p"); 
console.log("All <p> elements:", allParagraphs); 

// 4. Selecting by Name Attribute
const buttonByName = document.getElementsByName("myButton"); 
console.log("Button with name 'myButton':", buttonByName); 

// 5. Using querySelector (selects first match)
const firstParagraph = document.querySelector(".description"); 
console.log("First element with class 'description':", firstParagraph); 

// 6. Using querySelectorAll (selects all matches)
const allDescriptions = document.querySelectorAll(".description"); 
console.log("All elements with class 'description':", allDescriptions);
