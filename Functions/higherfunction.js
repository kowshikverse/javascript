function add(a,b){
    return a+b
}
function sub(a,b){
    return a-b
}
function total(a,b,add,sub){
    return add(a,b) + sub(a,b)
}
let result=total(400,899,add,sub)
console.log(result);