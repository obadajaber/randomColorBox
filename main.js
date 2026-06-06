let colors = ["red", "blue", "green", "orange", "purple"];

let wrapper = document.createElement("div");
wrapper.classList.add("wrapper");
document.body.appendChild(wrapper);

// زر تغيير اللون
let button = document.createElement("button");
button.textContent = "Random Color";
wrapper.appendChild(button);

// الصندوق
let box = document.createElement("div");
box.classList.add("box");
wrapper.appendChild(box);

// زر الريست 
let resetButton = document.createElement("button");
resetButton.textContent = "Reset";
wrapper.appendChild(resetButton);

button.addEventListener("click", function () {
  let randomIndex = Math.floor(Math.random() * colors.length);

  let randomColor = colors[randomIndex];

  box.style.backgroundColor = randomColor;

  box.textContent = randomColor;
});

resetButton.addEventListener("click", function () {
  box.style.backgroundColor = "white";
  box.textContent = "";
});