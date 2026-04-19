//dot length (method of string)
let stringText = "this is a class on string methods"
console.log(stringText.length);

let greeting = ["hello", "beautiful", "nigerians"];
console.log(greeting.length)

//upper and lower case()
let capitalLetter = stringText.toUpperCase()
let smallLettter = stringText.toLowerCase()
console.log(capitalLetter);
console.log(smallLettter);

//trim(), Trimstart(), trimed()
let str = "  hello world!   "
let trimmedstr = str.trim()
let frontTrimmedstr = str.trimStart()
let endTrimmedstr = str.trimEnd()
console.log(trimmedstr)
console.log(frontTrimmedstr)
console.log(endTrimmedstr)

let signupName = " esther"
let signinName = "esther"
if((signupName.trim()) === signinName){
    console.log("welcome back,esther!")
}else{
    console.log("invalid login information")
};

//indexof() and includes()
let userEmail = "anuoluwaposi@tectcrush@gmail.com"
let emailIndex = userEmail.indexOf("@")
console.log(emailIndex)

let emailContainsAt = userEmail.includes("@")
console.log(emailContainsAt)

//starwith and endwith
let userName = "techcrush anuoluwapo 6"
let starts = userName.startsWith("techcrush")
console.log(starts)
let ends = userName.endsWith("6")
console.log(ends)

let openGreeting = "hello world!"
let start = openGreeting.startsWith("hello")
console.log(start)
let end = openGreeting.endsWith("world!")
console.log(end)

//slice() and substring
let texts = "javaScript";
console.log(texts.substring(0, 4))

let text = "hello world"
console.log(text.slice(0,6))

 
//split and join
const names = "john, femi, anu, moni"
const arr = names.split(",")
console.log(arr);
console.log(arr.join(" "));


//replace and replace all
const task = "anu is a techic,anu love code as a techic and i love it for anu"
const replaceTask = task.replace("anu", "she")
console.log(replaceTask)
const replaceAllTask = task.replaceAll("anu", "she")
console.log(replaceAllTask)