const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("your must write something!");
    }
    else{
        // GET ELEMENT TRGOUH INPUT AND ADD BUTTON 
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        // CREATE CROSS ICON 
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

// FUNCTION TO BAR TASK WHEN IS FINISH AND REMOVE TASK IN CLICK ON THE CROSS
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();

    }
}, false);

// SAVE DATA
function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}


// DISPLAY LIST OF TASK 
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data")
}
showTask();