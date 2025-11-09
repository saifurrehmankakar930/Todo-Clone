// console.log("khushal khan");
// console.log(233);
// console.log(true);
// var name = "khushal";

const input = document.querySelector('#input');
const addBtn = document.querySelector('#addBtn');
const ol = document.querySelector('#ol');
let allTodos = [];

function renderTodos() {
  ol.innerHTML = "";
  for (let i = 0; i < allTodos.length; i++) {
    ol.innerHTML += `
      <li>
        ${allTodos[i]}
        <button onclick="deleteTodo(${i})">Delete</button>
        <button onclick="editTodo(${i})">Edit</button>
      </li>`;
  }
}
function addTodo() {
  allTodos.push(input.value);
  input.value = "";
  renderTodos();
}
function deleteTodo(index) {
  allTodos.splice(index, 1);
  renderTodos();
} 
function editTodo(index) {
  const newTodo = prompt("Edit your todo:", allTodos[index]); 
  if (newTodo !== null && newTodo.trim() !== "") {
    allTodos[index] = newTodo;
    renderTodos();
  }
}



