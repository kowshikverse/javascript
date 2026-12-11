function parent(){
    let a=100;
    let b=200;
    function child(){
        c=100
        console.log(a+b+c);
        return c
    }
    let d=child();
    console.log(a+b+d)

}
parent()