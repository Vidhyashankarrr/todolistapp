let refinput = document.getElementById("todo-input");// Reference to the input field
let collectedData = [];// Array to collect input values
let AddTodoBtn = document.getElementById("AddTodoBtn");// Reference to the "Add Todo" button
let taskList = document.getElementById("taskList");// Reference to the task list container



// Add event listener to the "Add Todo" button
AddTodoBtn.addEventListener("click", (e)=> { 
   console.log(refinput.value)
   if (refinput.value === "") {// Check if the input is empty
       alert("Please enter a task");
       return;// Exit the function if input is empty
   }
   collectedData.push(refinput.value);// Add the input value to the collectedData array
   console.log(collectedData);  
   taskList.innerHTML += ` <div class="d-flex justify-content-between align-items-center p-2  border border-dark border-2 "  >
                <span class="fw-bolder">${refinput.value}</span>
                <button id="clear-completed-btn" class="btn btn-danger btn-md mb-2 clearbtn">Clear Completed</button>
       
        </div>`;// Append a new task item to the task list
   refinput.value = "";
   
    

});
// Event delegation for dynamically added "Clear Completed" buttons
    taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("clearbtn")) {
    e.target.parentElement.remove(); 
  }
 
});