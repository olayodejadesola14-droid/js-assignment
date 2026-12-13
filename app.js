
        // demo.textContent = 'say goodbye'
        /*OLAYODE JADESOLA
        Friday 4th December 2026
        This script is meant to write three variables and to console.log the full namee.*/
        const firstName = 'Jadesola'// this stores the first name//
        const lastName = 'oLAYODE'// this stores the last name//
        // const age = '25'// this stores the last name//
        // console.log(` My firstName is ${firstName},My lastName is ${lastName} and i am ${age} years old`)


        const radius = 4;
        const area = Math.PI * radius * radius;
        console.log(area);


        //  Assignnment
    // number 1 //
    
        let x = 10;
        let y = 20;
        console.log(x+y);

         //  Assignnment
    // number 2 //
        // const x = 15;
        // x = 20;
        // console.log(x);
        
         //  Assignnment
    // number 3 //
    let name = "Michelle"; 
    let _score = 30;
    let $total = 720;
    const age = 24;
    const weight = "55kg";

    
    //  MODULE TWO

    
        let taskTitle = "Buy Milk";
        taskTitle = "Call mum";
         console.log(taskTitle);
         alert(taskTitle);

         let taskName = "Read";
         let taskPriority = 4;
         let isCompleted = true;
         console.log(taskName);
         console.log(taskPriority);
         console.log(isCompleted);

       taskTitle = "Bath"
       let dueDate;
       console.log(taskTitle)
       console.log(dueDate);

       let accountHolder ="Michelle";
       let balance = 240000;
       let isActive = false;
       console.log(` Account holder: ${accountHolder} Balance: ${balance} Acive: ${isActive}`)

       if (true){
        var oldWay = "I will leak";
       }
       console.log(oldWay);

       if (true){
        let newWay = "I wont leak";
        console.log(newWay);
       }
       
       let counter =0;
       console.log(counter);
       counter = 1;
       console.log(counter);

       const counter2 = 2;
       console.log(counter2);
        // counter2 = 1;//Assignment to constant variable which gives an error
       console.log(counter2);

       const task ={ title: "Buy Milk", done: false };
       console.log(task);
       task.done = true;
       console.log(task);
    //    task = true;//Assignment to constant variable which gives an error
       console.log(task);

       if (true){
        let newWay = "good";
       }
    //    console.log(newWay);

       if (true){
        var oldWay = "bad";
       }
       console.log(oldWay);


       //DATA TYPES COMMON ERRORS
       let a;
       let b = null
       console.log(a == b); // true ( loose equality coerces)
       console.log( a === b); // false ( strict equality - differnt types)

       //classwork

       let name1 = "Michelle";
       let age1 = 9;
       let doneHomeWork = true;
       let h;
       let comapny = null;
       console.log(name1);
       console.log(age1);
       console.log(doneHomeWork);
       console.log(h);
       console.log(comapny);

       const user = {
        name3: "Faith",
        age: 24,
        isActive: false
        
       }
       console.log(user.name3)
       userCopy = user;
       console.log(user)
       userCopy.name = "ade";
       console.log(userCopy.name)

       let g = 10;
       let i = g;
       g = 40;
       console.log(i );

       const accountinfo = {
        name: 'ola',
        accountbalance:100000,
       }
       
       accountinfo.accountbalance =500000;
       console.log(accountinfo.accountbalance);

       let greeting = "Hello";
       greeting.toUpperCase();
       console.log(greeting);
       greeting = greeting.toUpperCase()
       console.log(greeting)

       let name4 = "femi";
       console.log(typeof name4);
       let age4 = 13;
       console.log(typeof age4);
       let accountName = true;
       console.log(accountName)
       const user2 = {
        name5: "Ini",
        age5: 50,
       }
       console.log(typeof user2.name5);

       let data = 100;
       console.log(typeof data);
       data = "one hundred";
       console.log(typeof data);

       function describe(value) {
        console.log(`the value is ${value}, and its type is ${typeof value}`);
       }
       describe("hello");
       describe(30);
       describe();
       describe(["yam", "beans", "orange"]);
       describe(null);


       //ASSIGNNMENT
       const str = "25";
       console.log( Number("25"));
       console.log( typeof Number("25"));

       const num = "hello";
       console.log( Number("hello"));// it cant be changed to a number because hello i not a number(NaN). It is a string.,=[

       const str1 = "3.99";
       console.log(Number("3.99"));
       console.log(parseFloat("3.99"));

       const str2 = "3.99USD";
       console.log(Number("3.99USD"));
       console.log(parseFloat("3.99USD"));
       //THE ANSWER FOR THE FIRST STRING CHANGING IT O A NUMBER IS DIFF FROM THE SECOND ONE ND THIS BECAUSE THE SECOND STING BEING CHANGED TO A NUMBER IS NOT A NUMBER IT IS A STRING MAKING THE ANSWER NaN

       
       function toBoolean(value){
        
       }
       
       console.log(Boolean(0)); //falsy
        console.log(Boolean("")); //falsy
        console.log(Boolean(null)); //falsy
        console.log(Boolean({})); //truthy
        console.log(Boolean([])); //truthy
        console.log(Boolean(undefined)); //falsy
        console.log(Boolean(NaN)); //falsy
        console.log(Boolean("false")); //falsy
      

       