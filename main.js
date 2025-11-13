// task variable stores the text that comes from the input field
let task = "";

// when we click on the popup this functin gives it class called showPopup and it set display property to block.
let showPopup = () => {
    let popup = document.querySelector('.popup');
    popup.classList.add("showPopup");
}

// this is the opposite of showPopup and it gives it class called hidePopup and it set display property to none;
let hidePopup = () => {
    let popup = document.querySelector('.popup');
    popup.classList.remove("showPopup");
}

// this array is where we store out todolist objects;
let todos = [];

// this function basically takes the value of the input and stores it in task variable;
let todoText = (event) => {
    task += event.target.value;
}

// this function modifies our todo objects by changing complete to true or false and it updates all todos we 
let completed = (id) => {
    todos = todos.map(element => (element.id === id) ? { ...element, complete: !element.complete } : element);
    updateTodosField();
}

// this is the function that updates todos in our page if a new todo added or another deleted 
let updateTodosField = () => {
    let todosField = document.querySelector('.todos');
    todosField.innerHTML = "";
    todos.map(element => {
        todosField.innerHTML += `<div class="todo ${element.complete ? "is-complete" : ""}" onclick="completed(${element.id})"> ${element.text}
                                <div class="delete-todo" onclick="deleteTodo(${element.id})">X</div>`
    })
}


// this function pushs new todos to todos array with a random array
// clears the input field and also hides the popup
let addTask = () => {
    todos.push({
        id: Math.floor(Math.random() * 100) + 1,
        text: task,
        complete: false
    })
    document.querySelector('.add-todo-input').value = "";
    updateTodosField();
    task = "";
    hidePopup();

};
// Removes a todo from the todos array based on its id.
// Calls updateTodosField to refresh the displayed todos.

let deleteTodo = (id) => {
    todos = todos.filter(element => element.id !== id);
    updateTodosField();
}

