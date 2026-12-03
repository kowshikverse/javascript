let prime=prompt("enter your number")
let count=0;
for(let i=1; i<=prime; i++){
    if (prime%i==0){
    count++;
    }
}
if (count==2){
    alert("prime number");
}else{
    alert("not a prime no");
}
