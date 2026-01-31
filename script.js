let input = document.getElementById("input");
let btn = document.getElementById("button");
let ul = document.getElementById("ulList");

btn.addEventListener("click", () => {
  let text = input.value;

  if (input.value.trim() === "") {
    return;
  }

  let li = document.createElement("li");
  li.textContent = text;

  let DelBtn = document.createElement("button");
  DelBtn.textContent = "Delete";
  DelBtn.className = "delete";

  DelBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(DelBtn);
  ul.appendChild(li);
});

input.value = "";
