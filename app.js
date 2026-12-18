// console.log("HelloWorld");
// let a =3;
// let b =4;
// console.log("Arjun Gupta");
// console.log("sum" + (a+b));
// let pencilPrice= 10;
// let erasePrice= 5;
// let output ="The total price is :" + (pencilPrice + erasePrice) +"Rupees";
// console.log(output);
// let price = `The total price :  ${pencilPrice +erasePrice} Rupees `;
// console.log(price);
// let c = 90;
// console.log(c++);
// console.log(++c); 
// let age = 14;
// if(age>18){
//     console.log("You can vote");

// }
// else{
//     console.log("You can not vote");
// }
// if(!5<4){
//     console.log("5 i greater than 4 ");
// }
// let str ="Hello Good Morning New Delhi";
// if(str.charAt(0) == 'a' && str.length() >3){
//     console.log(` String is good ${str}`);

    
// }
// else{
//     console.log(`String is not good ${str}` );
// }
// let name ="Arjun"
// let fullname = "Gupta"
// console.log(name + fullname)
// console.log(name,fullname)
// console.log(`The total price is give by ${name} is give by ${fullname}`);
// let day = Number(prompt("Enter the day :"))
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("WednesDay");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//     default:
//         console.log("Enter the valud number");                            
// }
// alert("Something is wrong");
// console.log(prompt("Enter your name"));
// // String Methods //
// let stre = " asa asda ads   ";
// console.log(stre.trim()); 
// console.log(stre.indexOf("d"));
// let msg = "help";
// msg.toUpperCase();
// let nae = "Apna College";
// let student = [12,12,12,3];
// let car = ["Car " , "Audi" , "xiv"];

// let movie = "avatar";
// let user;

// while (user != movie && user != "quit" && user != "done") {
//     user = prompt("Enter the movie");

//     if (user === movie) {
//         console.log("Wow! You got it correct.");
//         break;
//     }
// }
// let todo =[];
// let req = prompt("Enter your request");
// while(true){
//     if(req == quit){
//         console.log("Thanks for using this app ");
//         break;
//     }
//     else if(req == show){
//         console.log("______");
//         for(task of todo){
//             console.log(todo);
//         }
//         console.log("______");

//     }
//     else {
//         let add = prompt("What elements you want to add in todo application");
//         todo.push(add);

//     }
// }
let student = [12,12,13,19,18];
let count = 0;
let total = 0;
let n = student.length;
for( marks of student){
    console.log(marks);
    if(marks >= 40){
        count++;
    }
    total += marks;

}
console.log("Passing Students : " , count);
console.log("Total Marks :" , total);
console.log("Average Marks" , total/n);
let prices = [120, 250, 80, 450, 100];
total = 0;
let max = -Infinity;
count = 0;
let index =-1;
n = prices.length;
for( price of prices){
    
    console.log("Product price of : " ,  "item  = " , price);
    if(max>price){
        max = price;
        index = price.index;
    }
    if(price>100){
        count++;
    }
    total += price;


}
console.log("Total bill : " , total);
console.log("Number of items crossing 100 " , count);
console.log(" Average Prices : " , total/n);
let todo =[];

let c = 1;
while(true){
    user = prompt(`Enter the  ${c} task : `);
    
    if(user == "show"){
        for( task of todo){
            console.log(task  + " : " + task.index);
            

        }
        
        break;
    }
    else if(user == "quit"){
        console.log("Thnaks for using todo app");
        break;
    }
    else if(user == "delete"){
        let delet = prompt("Enter which task you want to delete ");
        
        for(task in todo){
            if(task == delet){
                todo.pop();
            }
            if(task.index == todo.length -1){
                console.log("Deleting element is not present in the list ");
            }
        }
    }
    else if(user == "add"){
        
    
        
        let task = prompt("Enter the adding task");
        todo.push(task);
        
    }
    c++;
    
}



