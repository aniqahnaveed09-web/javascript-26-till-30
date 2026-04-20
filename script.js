// question 1 
// var num = 3.45214
// document.write("number is :" + num + "<br>")
// document.write ("round off :" + Math.round(num) + "<br>")
// document.write ("floor value is :" + Math.floor(num) + "<br>")
// document.write ("ceil value is :" + Math.ceil(num) + "<br>")



// question 2
// var num = -2.673
// document.write("number is :" + num + "<br>")
// document.write ("round off :" + Math.round(num) + "<br>")
// document.write ("floor value is :" + Math.floor(num) + "<br>")
// document.write ("ceil value is :" + Math.ceil(num) + "<br>")


// question 3

// var input = prompt("Enter a number:");
// var number = parseFloat(input);

// var result = Math.abs(number);

// document.write("The absolute value of " + number + " is " + result);

// question 4

// var num = Math.random()*6+1
// document.write("the dice number is :" + parseInt(num))

// question 5


// var arr = ["heads" , "tail"]
// var randomNo = Math.floor(Math.random()*2 + 1)
// var result;
// if(randomNo === 2){
//     result= "heads"
// }else{
//     result ="tails"
// }
// document.write (randomNo + "<br>")
// document.write("random number coin value is : " + result+  "<br>")


// question 6

// var num = Math.floor(Math.random()* 100 + 1)
// document.write("the random value between 1 til 100 is :" + num)



// question 7

// let userInput = prompt("Enter your weight in kilograms:");
// let weight = parseFloat(userInput);
// document.write("The weight of user is " + weight + " kilograms");


// question 8

var secreteNo = Math.floor(Math.random()*10+1)
var userInput = parseInt(prompt("guess a number between 1 and 10"))
if(userInput===secreteNo){
    alert("congrats you got it")
}else{
    alert("OPPSS!! try again later! the secrete number was : " + secreteNo)
}




  
