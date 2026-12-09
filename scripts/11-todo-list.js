let todoArray = ['hi', 'how are you'];

function renderTodoList() {
    let htmlElement = '';
    for (let i = 0; i < todoArray.length; i++) {
        let item = todoArray[i];
        let html = `<p>${item}</p>`;
        htmlElement += html;

    }
    document.querySelector('.todo-items').innerHTML = htmlElement;
    console.log(htmlElement);
}


function todoList() {

    let inputElement = document.querySelector('.todo-textbox-js');
    let name = inputElement.value;
    todoArray.push(name);
    //console.log(todoArray);
    inputElement.value = '';
    renderTodoList();

}