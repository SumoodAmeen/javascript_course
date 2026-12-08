let todoArray = [];
function todoList(){

    let inputElement = document.querySelector('.todo-textbox-js');
    let name = inputElement.value;
    todoArray.push(name);
    //console.log(todoArray);

    inputElement.value = '';

    let htmlElement = '';
    for(let i=0; i<todoArray.length; i++){
        let item = todoArray[i];
        let html = `<p>${item}</p>`;
        htmlElement += html;
        
    }

    console.log(htmlElement);
                
}