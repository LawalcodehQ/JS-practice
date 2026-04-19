//if-else statement
let userAge = 16;
if(userAge >= 18){
    console.log("welcome to club 9ja")
}else{
    console.log("sorry,you are not allow")
};


//else-if
let gender = "other"
if(gender === "famale"){
    console.log("welcome to the ladies section")
}else if (gender === "male"){
    console.log("welcome to the male section")
}else if(gender === "other"){
    console.log("you don't belong here")
};


let userName = "anuoluwapo"
let password = "password123"
if(userName === "anuoluwapo" && password !== "password123"){
    console.log("welcome")
}else if (userName === "anuoluwapo" && password !== "password123"){
    console.log("you are not welcome")
}else if(user === "anuoluwapo"  || password !== "123"){
    console.log("login fail")
};

//switch
let day = 2
switch(day){
    case 1:
    console.log("monday");
    break;
    case 2:
        console.log("tuesday");
        case 3:
            console.log("wednessday");
            break;
            default:
                console.log("invalig day")
};

