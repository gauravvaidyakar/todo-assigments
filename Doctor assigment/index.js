let form = document.querySelector("form");
let tbody = document.querySelector("tbody");
let docname = document.getElementById("docname");
let d = document.getElementById("doc");
let S = document.getElementById("specialization");
let E = document.getElementById("Experience");
let Em = document.getElementById("Email");
let M = document.getElementById("Mobile");

form.addEventListener("submit", getData);

let todo_arr = [];

function getData() {
  event.preventDefault();
  let todo_obj = {
   docname:docname.value,
   d:doc.value,
   S:specialization.value,
   E:Experience.value,
   Em:Email.value,
   M:Mobile.value
  };

  todo_arr.push(todo_obj);
 
display(todo_arr);
//   console.log(todo_arr);
}



function display(data){
  
    tbody.innerHTML = null;
// //   console.log(data)
data.map(function(el){
    let row = document.createElement("tr");
    let col1 = document.createElement("td");
    col1.innerText = el.docname;
    let col2 = document.createElement("td");
    col2.innerText = el.d;
    let col3 = document.createElement("td");
    col3.innerText = el.S
    let col4 = document.createElement("td");
    col4.innerText = el.E;
    let col5 = document.createElement("td");
    col5.innerText = el.Em;
    let col6 = document.createElement("td");
    col6.innerText = el.M;
    let col7 = document.createElement("td");
    if(el.E > 5){
      el.E ="senior"
    }else if(el.E >=2 && el.E <=5){
      el.E = "junior"
    }else{
      el.E = "Tranee"
    }
    col7.innerText = el.E;
    let col8 = document.createElement("td");
    col8.innerText = "Delete"
    col8.style.color = "white"
    col8.style.backgroundColor = "red"
   col8.addEventListener("click",Deletfun)


    row.append(col1, col2, col3,col4,col5,col6,col7,col8);
    tbody.append(row);
})

}

function Deletfun(){
  console.log(event.target.parentNode.remove());
  
}


