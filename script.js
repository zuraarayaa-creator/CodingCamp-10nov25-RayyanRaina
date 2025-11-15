///temporary stroge for todo items
let todos =[];

funtcion addtodo() {
    const todoinput = document.getElementById("todo-input");
    const tododate = document.getElementById("todo-date");

    /// validation
    if (todoinpur.value === '' || tododate.value === '') {
        alert("please fill in both flelds.");

    }else{
        ///add todo item to the list
        todos.push({text: todoinput.value, date: tododate.value, });
        todoinput.value='';
        tododate.value='';

        renderTodos();
    }

}

///funtion to render todo items to the DOM
function renderTodos () {
    /// get the todo  lits contsiner
    const todolist = document.getElementById('todo-list');
    
    // clear existing list 
    todolist.innerHTML ='';
    //render each todo item
    todos.forEach((todolist, _))> {
    todolistinnerHTML = `
    <li>
    <p class="text-2*1">${todolist.ask} <span class="text-sm text-gray-500">(${todos.duedate})</span></p>
    <hr />
    </li>`;

    
    }
}
