//method 1(for each)
let foods = ["rice", "beans", "yam", "bread", "butter"]
foods.forEach(function(food){
    console.log("i love " + food)
});

var numbers = [2,3,4,6,8,10]
numbers.forEach(function(number){
    console.log(number)
});

//method 2 (MAP)
let price = [500, 1200, 3000, 6000,12000,24000]
//add 10% vat to every price
let priceWithVat = price.map(function(price){
    return price *(1.1)
});
console.log(priceWithVat);

//arrow function in map method
let score = [90, 80, 70, 60, 50]
newScores = score.map(score => score + 5)
console.log(newScores)


//method 3 (filter)
let scores = [45, 72, 38, 90, 55, 29, 88]
//keep only scores that are 50 and above(passing scores)
let passingScores = scores.filter(function(score)
{return score >= 50})
console.log(passingScores)

//method 4 (find)if not found it return will be -1
const studentNames = ["john", "john", "dupe", "shope", "doe", "ada", "jane", "john"] 
const found = studentNames.find((name) => {
    return name === "john"
});
console.log(found)

//method 5 (reduce)
let cartPrices = [1500, 800, 2200, 450, 1000]
let total = cartPrices.reduce(function(accumulator,current){
    return accumulator + current;
}, 0)//0 is the starting value
console.log(total)

//method6 (push): it adds to the end
let fruits = ["apple", "banana", "mango", "orange"]
fruits.push("mango")
console.log(fruits);

//method 7 (pop):it remove from the end
fruits.pop();
console.log(fruits);

//method 8 (unshift):it's add to the beginning
fruits.unshift("apple");
console.log(fruits)

//method 9 (shift):it's remove from thr beginning
fruits.shift();
console.log(fruits)
