"use strict";
console.log("TodoIt");
var todoList = [];
function updateTodoList() {
    var todoListDiv = document.getElementById("todoListContainer");
    todoListDiv.innerHTML = "";
    todoListDiv.textContent = "";
    var ul = document.createElement("ul");
    ul.setAttribute("id", "todoList");
    todoListDiv.appendChild(ul);
    for (var _i = 0, todoList_1 = todoList; _i < todoList_1.length; _i++) {
        var item = todoList_1[_i];
        var li = document.createElement("li");
        li.setAttribute("class", "todo-list-item");
        li.innerHTML = "<a href='#' onclick='removeTodoListItem(\"".concat(item, "\")'>").concat(item, "</a>");
        ul.appendChild(li);
    }
}
function addTodo() {
    var todoInput = document.getElementById("todoInput");
    if (todoInput == null) {
        console.error("The todo input is missing from the page!");
        return;
    }
    var newTodo = todoInput.value;
    if ("" !== newTodo.trim()) {
        todoList.push(newTodo);
        todoInput.value = "";
        todoList.sort();
        updateTodoList();
        filterTodoList();
    }
}
function filterTodoList() {
    var todoListHtml = document.getElementById("todoList");
    if (todoListHtml === null) {
        return;
    }
    var todoListFilter = document.getElementById("todoFilter");
    var todoListFilterText = todoListFilter.value.toUpperCase();
    todoListHtml.childNodes.forEach(function (item) {
        var itemText = item.textContent;
        if (itemText !== null) {
            itemText = itemText.toUpperCase();
            if (itemText.startsWith(todoListFilterText)) {
                item.style.display = "list-item";
            }
            else {
                item.style.display = "none";
            }
        }
    });
}
function removeTodoListItem(itemToRemove) {
    todoList = todoList.filter(function (value) { return value !== itemToRemove; });
    updateTodoList();
    filterTodoList();
}
window.addTodo = addTodo;
window.filterTodoList = filterTodoList;
window.removeTodoListItem = removeTodoListItem;
//# sourceMappingURL=todo-it.js.map