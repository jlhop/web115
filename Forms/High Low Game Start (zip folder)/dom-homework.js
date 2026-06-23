const myDiv = document.getElementById("myDiv");


const heading = document.createElement("h1");
heading.textContent = "Welcome to DOM homework";
heading.classList.add("highlight");


const paragraph = document.createElement("p");
paragraph.textContent = "This is your first DOM homework assignment";


const ul = document.createElement("ul");

const items = ["Item One", "Item Two", "Item Three"];

items.forEach(itemText => {
    const li = document.createElement("li");
    li.textContent = itemText;
    ul.appendChild(li);});

myDiv.appendChild(heading);
myDiv.appendChild(paragraph);
myDiv.appendChild(ul);

const button = document.getElementById("addItemBtn");
let newItemCount = 1;

button.addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = `New List Item ${newItemCount}`;

   
    li.style.color = getRandomColor();

    ul.appendChild(li);
    newItemCount++;
});


myDiv.addEventListener("click", () => {
    myDiv.style.backgroundColor = getRandomColor();});


function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];}

    return color;}