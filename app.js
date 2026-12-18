
let todo = [];
let user;

while (true) {
    user = prompt("Enter command: add / show / delete / quit");

    if (user === "show") {

        if (todo.length === 0) {
            console.log("Your todo list is empty");
        } else {
            for (let task in todo) {
                console.log(`${Number(task) + 1}: ${todo[task]}`);
            }
        }

    } else if (user === "quit") {
        console.log("Thanks for using todo app");
        break;

    } else if (user === "delete") {

        let delet = prompt("Enter task to delete");
        let check = false;

        for (let task = 0; task < todo.length; task++) {
            if (todo[task] === delet) {
                todo.splice(task, 1);
                task--;
                check = true;
            }
        }

        if (check === false) {
            console.log("Task not found");
        }

    } else if (user === "add") {

        let task = prompt("Enter the task to add");

        if (task !== null && task.trim() !== "") {
            todo.push(task);
        } else {
            console.log("Task cannot be empty");
        }

    } else {
        console.log("Invalid command");
    }
}



