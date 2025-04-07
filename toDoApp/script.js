const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ''){
       alert("Please write somthing!"); // it will give alert msg if you add empty task
    }
    else {
        let li = document.createElement("li"); //it will create new list element inside ul
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";  // it will add one span tag with cross icon
        li.appendChild(span);
    }
    inputBox.value = " ";
    saveData(); //herewe call this fun to add task to the local storage
}
//to work check uncked task function and remove task from span we write here new function as below
listContainer.addEventListener("click", function(e) {
 if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
    saveData(); // here call fun to update checked n uncheck data inside storage
 }
 else if(e.target.tagName === "SPAN"){
   e.target.parentElement.remove();
 }
 saveData(); // to update removed data inside storage
}, false)

//now we want to store task inside browser to display task as it is
function saveData(){
    localStorage.setItem("data" , listContainer.innerHTML);
}

//after refreshing browser to display saved data from local storage  write new show function
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data"); //here data recieved from local storage to the container
}
showTask(); //fun call

