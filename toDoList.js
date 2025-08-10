const writeToDo = document.querySelector("#writeTodo");
const addBtn = document.querySelector("#addBtn");
const toDOList = document.querySelector("#toDoList");

let editTodo = null;

const toDo = () => {
  const inputText = writeToDo.value.trim();
  if (inputText.length <= 0) {
    alert("please enter something");
    return false;
  }

  if (addBtn.value === "Edit") {
    editTodo.target.previousElementSibling.innerHTML = inputText;
    addBtn.value = "Add";
    writeToDo.value = "";
  } else {
    let li = document.createElement("li");
    let p = document.createElement("p");
    let dltBtn = document.createElement("button");
    let editBtn = document.createElement("button");

    p.innerHTML = inputText;
    li.appendChild(p);

    editBtn.classList.add("editBtn");
    editBtn.innerText = "Edit";
    li.appendChild(editBtn);

    dltBtn.classList.add("dltBtn");
    dltBtn.innerText = "remove";
    li.appendChild(dltBtn);

    toDOList.appendChild(li);
    writeToDo.value = "";
  }
};

updateTodo = (e) => {
  if (e.target.innerHTML === "remove") {
    toDOList.removeChild(e.target.parentElement);
  } else {
    if (e.target.innerHTML === "Edit") {
      writeToDo.value = e.target.previousElementSibling.innerHTML;
      writeToDo.focus();
      addBtn.value = "Edit";
      editTodo = e;
    }
  }
};

// Function to save local todo
// const saveLocalTodos = (todo) => {
//     let todos;
//     if (localStorage.getItem("todos") === null) {
//         todos = [];
//     }
//     else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//     }
//     todos.push(todo);
//     localStorage.setItem("todos", JSON.stringify(todos));
// }

// // Function to get local todo
// const getLocalTodos = () => {
//     let todos;
//     if (localStorage.getItem("todos") === null) {
//         todos = [];
//     }
//     else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//         todos.forEach(todo => {

//             //Creating p tag
//             const li = document.createElement("li");
//             const p = document.createElement("p");
//             p.innerHTML = todo;
//             li.appendChild(p);

//             // Creating Edit Btn
//             const editBtn = document.createElement("button");
//             editBtn.innerText = "Edit";
//             editBtn.classList.add("btn", "editBtn");
//             li.appendChild(editBtn);

//             // Creating Delete Btn
//             const deleteBtn = document.createElement("button");
//             deleteBtn.innerText = "Remove";
//             deleteBtn.classList.add("btn", "deleteBtn");
//             li.appendChild(deleteBtn);

//             toDOList.appendChild(li);
//         });
//     }
// }

// // Function to delete local todo
// const deleteLocalTodos = (todo) => {
//     let todos;
//     if (localStorage.getItem("todos") === null) {
//         todos = [];
//     }
//     else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//     }

//     let todoText = todo.children[0].innerHTML;
//     let todoIndex = todos.indexOf(todoText);
//     todos.splice(todoIndex, 1);
//     localStorage.setItem("todos", JSON.stringify(todos));
//     // Array functions : slice / splice
//     console.log(todoIndex);
// }

// const editLocalTodos = (todo) => {
//     let todos = JSON.parse(localStorage.getItem("todos"));
//     let todoIndex = todos.indexOf(todo);
//     todos[todoIndex] = inputBox.value;
//     localStorage.setItem("todos", JSON.stringify(todos));
// }

// document.addEventListener('DOMContentLoaded', getLocalTodos);

addBtn.addEventListener("click", toDo);

toDOList.addEventListener("click", updateTodo);
