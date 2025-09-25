updateView()
function updateView(){
    const t = translation[chosenLanguage];
    main.innerHTML = /*HTML*/`
    <button class="language" onclick="changeLanguage()">${t.languageButton}</button>
    <table id="taskTable">${drawTable(t)}</table>
    <br>
    <input placeholder="${t.task}" id="taskDescription" type="text"/>
    <br>
    <input placeholder="${t.person}" id="taskPerson" type="text"/>
    <br>
    <input id="taskDeadline" type="date"/>
    <br>
    <button onclick="addTask()">${t.addTaskButton}</button>
    `;
}

function drawTable(t){
    let html = /*HTML*/`
        <tr>
            <th>${t.task}</th>
            <th>${t.done}</th>
            <th>${t.person}</th>
            <th>${t.deadline}</th>
            <th></th>
            <th>${t.completed}</th>
        </tr>
    `;
    for(let i=0;i<tasks.length;i++){
        html+=createHtmlRow(i, t);
    }
    return html;
}

function createHtmlRow(i, t){
    const task = tasks[i];
    //ternery operator : condition ? valueIfTrue : valueIfFalse;
    //let checkedHtml;
    // if (task.isDone) {
    //     checkedHtml = 'checked="checked"';
    // } else {
    //     checkedHtml = '';
    // }
    const checkedHtml = task.isDone ? 'checked="checked"' : '';
    //!task.editMode = not task sin editMode true = hvis editMode ikke er true
    if(!task.editMode){
        html= /*HTML*/`
        <tr>
            <td>${task.description}</td>
            <td class="checkbox"><input onchange="changeIsDone(this, ${i})" type="checkbox" ${checkedHtml}/></td>
            <td>${task.person}</td>
            <td>${new Date(task.deadline).toLocaleDateString()}</td>
            <td>
            <button onclick="deleteTask(${i})">${t.delete}</button>
            <button onclick="editTask(${i})">${t.edit}</button>
            </td>
            <td>${task.doneDate}</td>
        </tr>
        `;
    }
    else{
        html= /*HTML*/`
        <tr>
            <td><input id="editDescription${i}" type="text" value="${task.description}"/></td>
            <td><input onchange="changeIsDone(this, ${i})" type="checkbox" ${checkedHtml} /></td>
            <td><input id="editPerson${i}" type="text" value="${task.person}"/></td>
            <td><input value="${task.deadline}" id="editDeadline${i}" type="date"/></td>
            <td>
                <button onclick="updateTask(${i})">${t.save}</button>
            </td>
            <td></td>
        </tr>
        `;
    }
    return html;
}