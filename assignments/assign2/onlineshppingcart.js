arr=[100,250,150,500,300,80]
console.log("Original Prices : ", arr);
let res=arr.map((item)=>{   
    return item*1.10
},)
console.log("Prices after 10% increase : ", res);
let res1=arr.filter((i)=> {
    return i>200;
})
console.log("Products Above 200 : ", res1)
let res2=arr.reduce((total,i)=>{
    return total+i;
},0);
console.log("Total Price : ", res2)