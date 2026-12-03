let strong=prompt("enetr a number");
let sum=0;
temp=strong;
while (strong>0){
let last=strong%10;
let fact=1
for (let i=1;i<=last; i++){
fact=fact*i;
}
sum=sum+fact;
strong=(strong)/10;
}
if (temp==sum){
    alert("strong no")
}
else{
    alert("not a strong number")
}
