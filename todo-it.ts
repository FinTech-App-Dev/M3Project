console.log("TodoIt");

let todoList: string[] = [];

function updateTodoList(): void {
  const todoListDiv = document.getElementById("todoListContainer") as HTMLDivElement;

  todoListDiv.innerHTML = "";
  todoListDiv.textContent = "";

  const ul = document.createElement("ul");
  ul.setAttribute("id", "todoList");
  todoListDiv.appendChild(ul);

  for (const item of todoList) {
    const li = document.createElement("li");
    li.setAttribute("class", "todo-list-item");
    li.innerHTML = `<a href='#' onclick='removeTodoListItem("${item}")'>${item}</a>`;
    ul.appendChild(li);
  }
}

function addTodo(): void {
  const todoInput = document.getElementById("todoInput") as HTMLInputElement;

  if (todoInput == null) {
    console.error("The todo input is missing from the page!");
    return;
  }

  const newTodo: string = todoInput.value;

  if ("" !== newTodo.trim()) {
    todoList.push(newTodo);
    todoInput.value = "";

    todoList.sort();
    updateTodoList();
    filterTodoList();
  }
}

function filterTodoList(): void {
  const todoListHtml = document.getElementById("todoList") as HTMLUListElement;

  if (todoListHtml === null) {
    return;
  }

  const todoListFilter = document.getElementById("todoFilter") as HTMLInputElement;
  const todoListFilterText = todoListFilter.value.toUpperCase();

  todoListHtml.childNodes.forEach((item) => {
    let itemText: string | null = item.textContent;

    if (itemText !== null) {
      itemText = itemText.toUpperCase();

      if (itemText.startsWith(todoListFilterText)) {
        (item as HTMLLIElement).style.display = "list-item";
      } else {
        (item as HTMLLIElement).style.display = "none";
      }
    }
  });
}

function removeTodoListItem(itemToRemove: string): void {
  todoList = todoList.filter((value: string) => value !== itemToRemove);
  updateTodoList();
  filterTodoList();
}

(window as any).addTodo = addTodo;
(window as any).filterTodoList = filterTodoList;
(window as any).removeTodoListItem = removeTodoListItem;
