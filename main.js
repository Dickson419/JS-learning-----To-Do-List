let allTasks = []

// object constructor for a task
function Task(task,time,date){
    this.task = task;
    this.time = time;
    this.date = date;
}

function addTaskToList(task,time,date){
    let newTask = new Task(task,time,date);
    allTasks.push(newTask);
    displayTasks();
    
}

function getUserResponse(){
    // get the form data by using the element IDs
    let task = document.getElementById("Task").value;
    let time = document.getElementById("Time").value;
    let date = document.getElementById("Due").value;

    addTaskToList(task,time,date);

    
}

/*
1. choose a parent container
2. clear the container before adding anything new
3. loop through all tasks
4. append each new task

*/

function displayTasks(){
    // 1 - use a parent container
    const tasks = document.querySelector(".display-tasks");

    //2. clear the container 
    tasks.innerHTML = "";

    //3. loop over all tasks
    let index = 0;
    allTasks.forEach((taskObj, index) =>{
        const taskDiv = document.createElement("div");
        taskDiv.className = "task-card"; //this is for styling

        //populate the div
        taskDiv.innerHTML = `
        <p>Task: ${taskObj.task}</p>
        <p>Time Allocated: ${taskObj.time}</p>
        <p>Due on: ${taskObj.date}</p>
        
        `;

        // append to the parent container
        tasks.appendChild(taskDiv);

    });
    


}



// ----- the form -----
// use an eventListener to get user input and add it to the array

const submitButton = document.querySelector("#submit-btn");
submitButton.addEventListener("click", getUserResponse);