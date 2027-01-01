// let ans=function (a,b){
//     return a-b
// }
// console.log(ans(2000,100))
// console.log(ans(2000,100))
// console.log(ans(2000,100))
name1 = prompt("enter you name  ")
roll_no=prompt("enter your roll no ")
sub1=Number(prompt(sub1,"enter your subject 1 marks"))
sub2=Number(prompt("enter your subject 2 marks"))
sub3=Number (prompt("enter your subject 3 marks"))

alert(roll_no)
total=(sub1+sub2+sub3)


avg=(sub1+sub2+sub3)/3

if (total>85){
    alert("you got distinction")
} 
else if (total>75){
    alert("you got First class your total marks is ",total)
}
else if (total>55){
    alert("you got second class your total marks is ",total)
}
   
else if (total>40){
    alert("you are just pass and   your total marks is ",total)
}
else (avg<40);{
    alert("Failed")
}    
if (avg>40){
    alert("pass")
}
else{
    alert("failed")
}
alert(name1)
console.log(avg)
console.log(sub1)
console.log(sub2)
console.log(sub3)
console.log(a)
alert(total)
