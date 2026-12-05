let todoArray = [];
function todoList(){

    let inputElement = document.querySelector('.todo-textbox-js');
    let name = inputElement.value;
    todoArray.push(name);
    console.log(todoArray);
                
}