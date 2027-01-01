// let response = true;
// let data=new Promise((resolve,reject)=>{
//     if (response==true){
//         resolve("Promise is resolved")
//     }
//     else{
//         reject("Promise is rejected")
//     }
// })
// data.then(((res)=>{
//     console.log(res)

// }))
// .catch((err)=>{
//     console.log(err)
// })
fetch("https//jsonhplaceholder.typicode.com/users")
.then((res)=>{
      console.log(res)
       return res.json()
})
   
.then((info)=>{
    console.log(info)
  })
  .catch((err)=>{
    console.log("Promise is Not Working")
  })