const taskInput=document.getElementById("input")
const btn=document.getElementById("btn")
const taskList=document.getElementById("taskList")

btn.addEventListener("click",addTask)

function addTask(){
    const taskText=taskInput.value.trim()

    if(taskText==""){
        alert("Enter a task")
        return;
    }

    const li=document.createElement("li")
    li.textContent=taskText;

    li.addEventListener("click",()=>{
        li.classList.toggle("completed")
    });

    const deletebtn=document.createElement("span")
    deletebtn.textContent="❌"
    deletebtn.className="delete"

    deletebtn.addEventListener("click",(e)=>{
        e.stopPropagation();
        li.remove()
    });

    li.appendChild(deletebtn);

    taskList.appendChild(li);

    taskInput.value=""
}