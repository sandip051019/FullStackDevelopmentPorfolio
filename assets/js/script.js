/* ==========================================
   CET138 PROFESSIONAL PORTFOLIO
   Author: Sandip
========================================== */
/* ==========================================
   TYPING ANIMATION
========================================== */
document.addEventListener("DOMContentLoaded", () => {
const typingElement = document.getElementById("typing");
// Some pages do not have this typing area, so I stop it here.
if(!typingElement) return;
const text = "Aspiring Full Stack Developer";
let index = 0;
function typeText(){
if(index < text.length){
typingElement.innerHTML += text.charAt(index);
index++;
setTimeout(typeText,80);
}
}
typeText();
});
/* ==========================================
   FULL STACK SIMULATION
========================================== */
function simulateFlow(){
// These are the boxes used in the full stack flow.
let steps = document.querySelectorAll(".step");
// This message explains the current step to the user.
let message = document.getElementById("flowMessage");
const messages = ["The user starts the request by entering details or clicking a button.","The frontend collects the information and sends it to the server.","The backend checks the request and applies the application logic.","The database stores, finds or confirms the data needed for the response."];
steps.forEach(step => {
// Clear the old green colour before running it again.
step.classList.remove("active-step");
});
if(message){ message.innerHTML = "Starting request flow..."; }
steps.forEach((step,index) => {
setTimeout(() => {
// Each step turns green one by one.
step.classList.add("active-step");
if(message){ message.innerHTML = messages[index]; }
},index * 800);
});
}
/* ==========================================
   HTML LIVE PREVIEW
========================================== */
function updatePreview(){
// This gets the HTML typed by the user.
let code = document.getElementById("htmlInput");
// This is the preview box on the page.
let preview = document.getElementById("preview");
if(!code || !preview) return;
// The typed code is placed inside the preview area.
preview.innerHTML = code.value;
}
/* ==========================================
   CSS FLEXBOX PLAYGROUND
========================================== */
function setRow(){
const container = document.getElementById("flexDemo");
if(!container) return;
// Row layout puts the boxes next to each other.
updateFlexButton("setRow");
container.style.flexDirection = "row";
container.style.justifyContent = "flex-start";
container.style.alignItems = "flex-start";
}
function setColumn(){
const container = document.getElementById("flexDemo");
if(!container) return;
// Column layout stacks the boxes vertically.
updateFlexButton("setColumn");
container.style.flexDirection = "column";
container.style.justifyContent = "flex-start";
container.style.alignItems = "flex-start";
}
function setCenter(){
const container = document.getElementById("flexDemo");
if(!container) return;
// This moves the boxes into the centre.
updateFlexButton("setCenter");
container.style.flexDirection = "row";
container.style.justifyContent = "center";
container.style.alignItems = "center";
}
function setSpaceBetween(){
const container = document.getElementById("flexDemo");
if(!container) return;
// Space between spreads the boxes apart.
updateFlexButton("setSpaceBetween");
container.style.flexDirection = "row";
container.style.justifyContent = "space-between";
container.style.alignItems = "flex-start";
}
function updateFlexButton(handlerName){
const buttons = document.querySelectorAll(".button-group .btn");
buttons.forEach(button => {
// This makes the selected button look active.
button.classList.toggle("is-selected",button.getAttribute("onclick") === handlerName + "()");
});
}
/* ==========================================
   CSS ANIMATION DEMO
========================================== */
function animateBox(){
let box = document.getElementById("animateBox");
if(!box) return;
// This changes the box shape for a short animation.
box.style.transform = "rotate(360deg) scale(1.1)";
setTimeout(() => { box.style.transform = "rotate(0deg) scale(1)"; },1000);
}
/* ==========================================
   REAL CALCULATOR
========================================== */
function pressCalc(value){
const display = document.getElementById("calculatorDisplay");
if(!display) return;
const operators = ["+","-","x","Ã·"];
const lastCharacter = display.value.slice(-1);
const isOperator = operators.includes(value);
const lastIsOperator = operators.includes(lastCharacter);
// If the display has only 0, the first number replaces it.
if(display.value === "0" || display.value === "Error"){
if(isOperator) return;
display.value = value;
return;
}
// If the last value is already an operator, replace it with the new one.
// This stops inputs like 2-+*4 from happening.
if(isOperator && lastIsOperator){
display.value = display.value.slice(0,-1) + value;
return;
}
// This stops two decimal points being added in the same number.
if(value === "."){
const currentNumber = display.value.split(/[+\-xÃ·]/).pop();
if(currentNumber.includes(".")) return;
}
display.value += value;
}
function clearCalc(){
const display = document.getElementById("calculatorDisplay");
if(!display) return;
display.value = "0";
}
function deleteCalc(){
const display = document.getElementById("calculatorDisplay");
if(!display) return;
// Delete one character, but keep 0 if the display becomes empty.
display.value = display.value.length > 1 ? display.value.slice(0,-1) : "0";
}
function calculateReal(){
const display = document.getElementById("calculatorDisplay");
if(!display) return;
// JavaScript needs * and /, so I change the calculator symbols first.
const expression = display.value.replaceAll("x","*").replaceAll("Ã·","/");
// This only allows numbers and basic calculator symbols.
if(!/^[0-9+\-*/. ]+$/.test(expression)){
display.value = "Error";
return;
}
try{
// This works out the answer from what is in the display.
const answer = Function("return " + expression)();
display.value = Number.isFinite(answer) ? Number(answer.toFixed(8)).toString() : "Error";
}
catch(error){
// If the calculation is not valid, I show Error instead.
display.value = "Error";
}
}
/* ==========================================
   SIMPLE INPUT CALCULATOR
========================================== */
function calculateSimple(){
const first = document.getElementById("calcFirst");
const second = document.getElementById("calcSecond");
const operator = document.getElementById("calcOperator");
const result = document.getElementById("calcResult");
if(!first || !second || !operator || !result) return;
const numberOne = Number(first.value);
const numberTwo = Number(second.value);
if(first.value === "" || second.value === ""){
result.innerHTML = "Please enter both numbers.";
result.style.color = "red";
return;
}
let answer;
if(operator.value === "add"){ answer = numberOne + numberTwo; }
else if(operator.value === "subtract"){ answer = numberOne - numberTwo; }
else if(operator.value === "multiply"){ answer = numberOne * numberTwo; }
else{
if(numberTwo === 0){
result.innerHTML = "Cannot divide by zero.";
result.style.color = "red";
return;
}
answer = numberOne / numberTwo;
}
result.innerHTML = "Result: " + answer;
result.style.color = "lime";
}
function calculateAge(){
let birthYear = document.getElementById("birthYear");
let result = document.getElementById("ageResult");
if(!birthYear || !result) return;
// The user must enter a year first.
if(birthYear.value === ""){
result.innerHTML = "Please enter your birth year.";
result.style.color = "red";
return;
}
let age = new Date().getFullYear() - birthYear.value;
// This stops strange ages from being accepted.
if(age < 0 || age > 120){
result.innerHTML = "Please enter a realistic birth year.";
result.style.color = "red";
return;
}
result.innerHTML = "Your age is " + age;
result.style.color = "lime";
}
/* ==========================================
   CSS LIVE STYLE TESTER
========================================== */
function updateStyleTester(){
// These are the controls and the preview box in the CSS page.
const demo = document.getElementById("styleTesterBox");
const colour = document.getElementById("styleColour");
const radius = document.getElementById("styleRadius");
const spacing = document.getElementById("styleSpacing");
const output = document.getElementById("styleOutput");
if(!demo || !colour || !radius || !spacing || !output) return;
// These lines change the CSS values live.
demo.style.background = colour.value;
demo.style.borderRadius = radius.value + "px";
demo.style.padding = spacing.value + "px";
// This prints the CSS so the user can read what changed.
output.innerHTML = "background: " + colour.value + "; border-radius: " + radius.value + "px; padding: " + spacing.value + "px;";
}
/* ==========================================
   TODO APP
========================================== */
function addTask(){
let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");
if(!input || !list) return;
if(input.value.trim() === "") return;
// Create a new list item for the task.
let li = document.createElement("li");
li.innerHTML = input.value;
li.style.cursor = "pointer";
li.onclick = function(){
// Clicking the task marks it as finished.
this.style.textDecoration = "line-through";
};
list.appendChild(li);
input.value = "";
}
/* ==========================================
   RANDOM QUOTE GENERATOR
========================================== */
const quotes = ["Learning never exhausts the mind.","Practice makes progress.","Code. Test. Improve.","Small steps every day.","Every expert was once a beginner."];
function generateQuote(){
let quote = document.getElementById("quote");
if(!quote) return;
// Pick one random quote from the list.
let random = Math.floor(Math.random() * quotes.length);
quote.innerHTML = quotes[random];
}
/* ==========================================
   DARK MODE TOGGLE
========================================== */
function toggleTheme(){
// This adds or removes the light theme class.
document.body.classList.toggle("light-theme");
}
/* ==========================================
   SIMPLE QUIZ
========================================== */
function checkAnswer(answer){
let result = document.getElementById("quizResult");
if(!result) return;
// HTML is the right answer because it structures the page.
if(answer === "html"){
result.innerHTML = "Correct: HTML structures web pages.";
result.style.color = "lime";
}
else{
result.innerHTML = "Incorrect. Try again.";
result.style.color = "red";
}
}
/* ==========================================
   FORM VALIDATION
========================================== */
function validateForm(){
let name = document.getElementById("name");
let email = document.getElementById("email");
let output = document.getElementById("formOutput");
if(!name || !email || !output) return;
// Both fields need text before the form can pass.
if(name.value.trim() === "" || email.value.trim() === ""){
output.innerHTML = "Please fill all fields.";
output.style.color = "red";
return false;
}
output.innerHTML = "Form submitted successfully.";
output.style.color = "lime";
return false;
}
/* ==========================================
   ACTIVE NAVIGATION
========================================== */
document.addEventListener("DOMContentLoaded",() => {
// This finds the current page and highlights its nav link.
let links = document.querySelectorAll(".nav-links a");
let current = window.location.pathname.split("/").pop();
links.forEach(link => {
if(link.getAttribute("href") === current){ link.classList.add("active"); }
});
});
/* ==========================================
   SCROLL TO TOP BUTTON
========================================== */
function scrollTopPage(){
// Smooth scroll back to the top of the page.
window.scrollTo({ top:0, behavior:"smooth" });
}
