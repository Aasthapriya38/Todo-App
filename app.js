let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");


// Pehle se existing tasks ke liye delete button
let items = document.querySelectorAll("li");

for (let item of items) {

    let delBtn = document.createElement("button");

    delBtn.innerText = "Delete";

    item.appendChild(delBtn);

    delBtn.onclick = function () {
        item.remove();
    };
}


// New task add karne ke liye
btn.onclick = function () {

    let item = document.createElement("li");

    item.innerText = input.value;

    let delBtn = document.createElement("button");

    delBtn.innerText = "Delete";

    item.appendChild(delBtn);

    ul.appendChild(item);

    input.value = "";

    delBtn.onclick = function () {
        item.remove();
    };

};