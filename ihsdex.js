// let user = [
//     {
//         name:"akylai",
//         age : 16,
//         cite : "aksy",
//         id : 1

//     },
//     {
//         name:"berdian",
//         age : 22 ,
//         cite : "bishkek",
//         id : 2

//     },
//     {
//         name:"aijan",
//         age : 16 ,
//         cite : "toktogul",
//         id : 3

//     },
// ]

// let result = document.querySelector(".result")


// result.innerHTML = user.map((at) => {
//     return `<div> 

//     <h1> ${ at.name}  </h1>
// <h5> ${ at.cite}</h5>
// <h3> ${ at.age}</h3>
// <h4> ${ at.id}</h4>
//     </div>`
// }).join("")
// console.log(user);




let box = document.querySelector(".box")

function getTodos1 (){
    fetch("https://jsonplaceholder.typicode.com/todos/").then((response) =>{
        return response.json()

    }).then((todo) =>{
        console.log(todo);
        box.innerHTML = todo.map((item) => {
          return  `<div <div class="data2" >
           <h5>${item.userId}</h5>
          <h3>${item.id}</h3>
          <h4>${item.title}</h4>
          <p>${item.completed}</p>
          </div>`  
        }).join("")
    })
}

getTodos1()



let box1 = document.querySelector(".box1")

function getTodos2 (){
    fetch("https://jsonplaceholder.typicode.com/posts").then((response) =>{
        return response.json()

    }).then((todo) =>{
        console.log(todo);
        box1.innerHTML = todo.map((item) => {
          return  `<div class="data1">
          <h5>${item.userId}</h5>
          <h3>${item.id}</h3>
          <h4>${item.title}</h4>
          <p>${item.body}</p>
          </div>`  
        }).join("")
    })
}

getTodos2()



let box2 = document.querySelector(".box2")

function getTodos3 (){
    fetch("https://jsonplaceholder.typicode.com/users").then((response) =>{
        return response.json()

    }).then((todo) =>{
        console.log(todo);
        box2.innerHTML = todo.map((item) => {
          return  `<div class="data">
          <h1>${item.name}</h1>
          <h3>${item.email}</h3>
          <h5>${item.address.city}</h5>
          </div>`  
        }).join("")
    })
}

getTodos3()








