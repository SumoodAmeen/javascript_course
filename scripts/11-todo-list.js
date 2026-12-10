let todoArray = [];

function renderTodoList() {
    let htmlElement = '';
    for (let i = 0; i < todoArray.length; i++) {
        let item = todoArray[i];
        let name = item.name;
        let dueDate = item.dueDate;
        
        let html = `<div>${name}</div><div>${dueDate}</div><button onclick="deleteItem(${i})">Delete</button>`;//we used div because we have to style each element seperately using css (for css grid)
        htmlElement += html; 

    }
    document.querySelector('.todo-items').innerHTML = htmlElement;
    console.log(htmlElement);
}

function deleteItem(num) {
    todoArray.splice(num,1);
    renderTodoList();
}


function todoList() {

    let inputElement = document.querySelector('.todo-textbox-js');
    let name = inputElement.value;
    let dueDate = document.querySelector('.todo-date').value;
    todoArray.push({name: name, dueDate: dueDate});
    //console.log(todoArray);
    inputElement.value = '';
    renderTodoList();

}