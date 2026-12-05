function parent (){
    let a=10
    
    function child(){
        let b=8
        return ++a
    }
    
    let result=child();
    console.log(result)
}
console.log(parent())