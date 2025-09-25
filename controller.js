function changeLanguage(){
    chosenLanguage = chosenLanguage == "Norwegian" ? "English" : "Norwegian";
    updateView()
}

function changeIsDone(checkbox, index){
    const currentDate = new Date();
    tasks[index].isDone = checkbox.checked;
    tasks[index].doneDate = new Date(currentDate).toLocaleDateString();
    updateView()
}

function addTask(){
    const taskDescriptionInput = document.getElementById('taskDescription');
    const taskPersonInput = document.getElementById('taskPerson');
    const taskDeadlineInput = document.getElementById('taskDeadline');
    tasks.push({
        description: taskDescriptionInput.value,
        isDone: false,
        person: taskPersonInput.value,
        //Må lagres med toISOString for å kunne beholde den når du edit, dataen skjønner ikke det
        //den andre veien som en dato, bare som en string
        deadline: new Date(taskDeadlineInput.value).toISOString().substring(0,10),
    });
    taskDescriptionInput.value='';
    taskPersonInput.value='';
    updateView()
}

function editTask(index){
    tasks[index].editMode=true;
    updateView()
}

function deleteTask(index){
    tasks.splice(index, 1);
    updateView()
}

function updateTask(index){
    const taskId = `editDescription${index}`;
    const personId = `editPerson${index}`;
    const descriptionChange = document.getElementById(taskId);
    const personChange = document.getElementById(personId);
    const task = tasks[index];
    task.description = descriptionChange.value;
    task.person = personChange.value;
    //For å få samme format i objektet og her kan denne skrives inn i objektet og. 
    //Kommer ut i 26.9.2025 format
    task.deadline = document.getElementById(`editDeadline${index}`).value;
    //Dette gjør det samme, men får ut datoen i denne formen 2025-09-26. Substring er fordi den kommer
    //først med noen ekstra tall symboler
    // task.deadline = new Date(tempDeadline).toISOString().substring(0,10);
    task.editMode = false;
    updateView()
}