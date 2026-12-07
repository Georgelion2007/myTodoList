const taskInput = document.getElementById('task-input');

const addTaskBtn = document.getElementById('add-task-btn');

const taskList = document.getElementById('task-list');

addTaskBtn.addEventListener('click', ()=>{
    const myTasks = taskInput.value.trim()
    if(myTasks){
        const listItems = document.createElement("li");
        listItems.textContent = myTasks;

        const delItem = document.createElement("button");
        delItem.textContent = "Delete";
    
        delItem.onclick = ()=>{
            listItems.remove();
        }
        listItems.appendChild(delItem);
        
        taskList.appendChild(listItems);
        
        taskInput.value ="";
    }else{
        alert("Error ❌\nPlease create a Task")
    }



    taskList.appendChild(delItem)
});
