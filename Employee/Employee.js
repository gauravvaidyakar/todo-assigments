let form = document.querySelector("form")
let tbody = document.querySelector("tbody")
let empname = document.getElementById("empname")
let Empolyeeid = document.getElementById("Empolyeeid")
let deparpment = document.getElementById("deparpment")
let Experience = document.getElementById("Experience")
let Email = document.getElementById("Email")
let Mobile= document.getElementById("Mobile")

form.addEventListener("submit",getData)

let todo_arr = [];

function getData() {
  event.preventDefault();
  let todo_obj = {
  empname:empname.value,
  Empolyeeid:Empolyeeid.value,
  deparpment:deparpment.value,
  Experience:Experience.value,
  Email:Email.value,
  Mobile:Mobile.value
  };

  todo_arr.push(todo_obj);
 
display(todo_arr);
//   console.log(todo_arr);
}


function display(data){
  tbody.innerHTML = "";

  data.map(function(el){
    let row = document.createElement("tr");

    let col1 = document.createElement("td");
    col1.innerText = el.empname;

    let col2 = document.createElement("td");
    col2.innerText = el.Empolyeeid;

    let col3 = document.createElement("td");
    col3.innerText = el.deparpment;

    let col4 = document.createElement("td");
    col4.innerText = el.Experience;

    let col5 = document.createElement("td");
    col5.innerText = el.Email;

    let col6 = document.createElement("td");
    col6.innerText = el.Mobile;

    let col7 = document.createElement("td");
    let role = "";

    if(el.Experience >= 5){
      role = "Senior";
    }else if(el.Experience >= 2 && el.Experience <= 5){
      role = "Junior";
    }else{
      role = "Fresher";
    }

    col7.innerText = role;

    let col8 = document.createElement("td");
    col8.innerText = "Delete";
    col8.style.color = "white";
    col8.style.backgroundColor = "red";
    col8.style.cursor = "pointer";

    col8.addEventListener("click", function(event){
      event.target.parentNode.remove();
    });

    row.append(col1,col2,col3,col4,col5,col6,col7,col8);
    tbody.append(row);
  });
}



