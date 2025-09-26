const main = document.getElementById('main');
let chosenLanguage = "Norwegian";

//Må lagres med toISOString for å kunne beholde den når du edit, dataen skjønner ikke det
//den andre veien som en dato, bare som en string
let tasks = [
    {description: "Handle til middag", isDone: false, person: "Gyda", deadline: new Date("2025-09-25").toISOString().substring(0,10), doneDate: ""},
    {description: "Lage middag", isDone: false, person: "Christian", deadline: new Date("2025-09-26").toISOString().substring(0,10), doneDate: ""},
    {description: "Spise middag", isDone: false, person: "Mali", deadline: new Date("2025-09-26").toISOString().substring(0,10), doneDate: ""},
    {description: "Vaske opp", isDone: false, person: "Etson", deadline: new Date("2025-09-27").toISOString().substring(0,10), doneDate: ""},
];

let tempDeadline;
//Bruk [{}] når det spiller en rolle hvilken rekkefølge listen er i, feks når man bruker det i en loop
//  hente ut i kode: tasks[0].description er "Handle til middag", tasks[2].person er "Mali"
//Bruk {navn{}} når du vil ha tak i ting ved hjelp av navn og ikke tall
//  hente ut i kode: translation.Norwegian.task er "Gjøremål", translation.English.person er "Responsible"
const translation = {
    Norwegian: {
        languageButton: "English",
        task: "Gjøremål",
        done: "Gjort",
        person: "Ansvarlig",
        deadline: "Frist",
        completed: "Dato fullført",
        delete: "Slett",
        edit: "Rediger",
        save: "Lagre",
        addTaskButton: "Legg til gjøremål",
    },
    English: {
        languageButton: "Norsk",
        task: "Task",
        done: "Done",
        person: "Responsible",
        deadline: "Deadline",
        completed: "Day completed",
        delete: "Delete",
        edit: "Edit",
        save: "Save",
        addTaskButton: "Add task",
    }
}