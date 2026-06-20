const taskInput = document.getElementById("taskInput");
const addbtn = document.getElementById("addbtn");
const tasklist = document.getElementById("tasklist");

addbtn.addEventListener("click", function () {
  const task = taskInput.value.trim();

  if (task === "") return;

  const li = document.createElement("li");

  const buttonbox = document.createElement("div");
  buttonbox.style.display = "flex";
  buttonbox.style.flexDirection = "column";
  buttonbox.style.gap = "10px";
  

  const donebtn = document.createElement("button");

  donebtn.innerText = "Done";
  donebtn.style.background = "green";
  donebtn.style.color = "white";
  donebtn.style.fontSize = "20px";
  donebtn.style.borderRadius = "10px";

  donebtn.addEventListener("click", function () {
     if (tasktext.style.textDecoration === "line-through") {
    tasktext.style.textDecoration = "none";
  } else {
    tasktext.style.textDecoration = "line-through";
  }
  });

  const deletebtn = document.createElement("button");
  

  deletebtn.innerText = "Delete";
  deletebtn.style.background = "red";
  deletebtn.style.color = "white";
  deletebtn.style.fontSize = "20px";
  deletebtn.style.borderRadius = "10px";

  deletebtn.addEventListener("click", function () {
    li.remove();
  });

  const tasktext = document.createElement("span");
  tasktext.innerText = task;

  buttonbox.appendChild(donebtn);
  buttonbox.appendChild(deletebtn);
  li.appendChild(buttonbox);
  li.appendChild(tasktext)
  

  tasklist.appendChild(li);

  taskInput.value = "";
});
