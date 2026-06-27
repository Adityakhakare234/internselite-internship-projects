// Get elements from the page
var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");
var errorMsg = document.getElementById("errorMsg");
var emptyMsg = document.getElementById("emptyMsg");
var counterMsg = document.getElementById("counterMsg");

// When Add button is clicked, add the task
addBtn.addEventListener("click", function () {
  addTask();
});

// Allow pressing Enter key to add task
taskInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  var taskText = taskInput.value.trim();

  // Validation - don't allow empty tasks
  if (taskText === "") {
    errorMsg.style.display = "block";
    return;
  } else {
    errorMsg.style.display = "none";
  }

  // Create a new list item
  var li = document.createElement("li");

  // Checkbox to mark task as completed
  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // Text of the task
  var span = document.createElement("span");
  span.textContent = taskText;

  // Delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  // When checkbox is clicked, toggle completed style
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      li.classList.add("completed");
    } else {
      li.classList.remove("completed");
    }
    updateCounter();
  });

  // When delete button is clicked, remove the task
  deleteBtn.addEventListener("click", function () {
    li.remove();
    updateEmptyMsg();
    updateCounter();
  });

  // Add checkbox, text and delete button into the list item
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Add the list item into the task list
  taskList.appendChild(li);

  // Clear the input box
  taskInput.value = "";
  taskInput.focus();

  updateEmptyMsg();
  updateCounter();
}

// Show or hide "No tasks yet" message based on list content
function updateEmptyMsg() {
  if (taskList.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}

// Show how many tasks are completed out of total
function updateCounter() {
  var total = taskList.children.length;

  if (total === 0) {
    counterMsg.style.display = "none";
    return;
  }

  var completed = taskList.querySelectorAll("li.completed").length;
  counterMsg.textContent = completed + " of " + total + " tasks completed";
  counterMsg.style.display = "block";
}

// Run once when page loads
updateEmptyMsg();
updateCounter();
