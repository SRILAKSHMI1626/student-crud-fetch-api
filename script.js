//const URL="http://localhost:3000/student/1";

//GET REQUEST


//let options={
 //   "method":"GET"
//};
//fetch(URL,options)
//.then((res)=>res.json())
//.then((data)=>console.log("GET Data:",data));

//POST REQUEST


// let options={
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "id":"6",
//         "name":"harini",
//         "email":"harini@example.com"
//     })
//     };




//  PATCH REQUEST

// const URL = "http://localhost:3000/student/1";

// let options = {
//     "method": "PATCH",
//     "headers": {
//         "Content-Type": "application/json"
//     },
//     "body": JSON.stringify({
//         "name": "pavi"
//     })
// };

// fetch(URL, options)
//     .then(res => {
//         console.log("PATCH status:", res.status, res.statusText);
//         return res.json();
//     })
//     .then(data => console.log("Updated Record:", data));

//PUT REQUEST

// const URL = "http://localhost:3000/student/5";

// let options={
//     "method":"PUT",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "id":"5",
//         "name":"lakshman Naidu",
//         "email":"lakshman.Naidu@example.com"
//     })
// };
// fetch(URL,options)
// .then((res)=>{
//     console.log("PUT status:",res.status,res.statusText);
// })

//DELETE REQUEST

const URL = "http://localhost:3000/student/6";
let options = {
    "method": "DELETE"
};
fetch(URL, options)
    .then((res) => {
        console.log("DELETE status:", res.status, res.statusText);
    });