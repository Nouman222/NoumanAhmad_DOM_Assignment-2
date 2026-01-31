// Task 1: Select Element by ID
// 1. Create a heading with an ID:
// 2. Welcome Student
// 3. Using JavaScript:
// o Select the heading using getElementById
// o Change its text to:
// o DOM Element Selected by ID
let heading = document.getElementById("heading")
heading.innerText="DOM Element Selected by ID"

// Task 2: Select Elements by Tag Name
// 1. Create three paragraphs with different text.
// 2. Using JavaScript:
// o Select all paragraphs using getElementsByTagName
// o Change the text of the first paragraph to:
// o First paragraph updated
let paras = document.getElementsByTagName("p")
let fistpara = paras[0]
fistpara.innerText="First Paragraph Updated"

// Task 3: Select Elements by Class Name
// 1. Create two buttons with the same class name.
// 2. Using JavaScript:
// o Select buttons using getElementsByClassName
// o Change the text
let btn = document.getElementsByClassName("btn")
secondbtn = btn[1]
secondbtn.innerText="Click Me"

// Task 4: Use querySelector
// 1. Create:
// o One heading
// o One paragraph
// 2. Using JavaScript:
// o Select the heading using querySelector
// o Change its text color to blue.
let heading2 = document.querySelector("h2")
heading2.style.color="blue"

// Task 5: Use querySelectorAll
// 1. Create an unordered list with four list items.
// 2. Using JavaScript:
// o Select all list items using querySelectorAll
// o Change the text color of all list items to green.
let listItems = document.querySelectorAll("li")
listItems.forEach(element => {
    element.style.color="orange" // sir due to body white background the green color cann't look clearly so i change the color into orange
});

// Task 6: Change Style Using Selected Element
// 1. Create a paragraph with a class name.
// 2. Using JavaScript:
// o Select the paragraph
// o Change:
//  Font size
//  Text color
//  Background color
let paragraph = document.getElementsByClassName("para")
paragraph[0].style.fontSize = "25px"
paragraph[0].style.color = "white"
paragraph[0].style.backgroundColor = "black"




