let tasks = []
let editingTaskId = null

const table = document.getElementById("taskTable")

const modal = document.getElementById("modal")

const titleInput = document.getElementById("taskTitle")
const descInput = document.getElementById("taskDescription")
const statusInput = document.getElementById("taskStatus")
const startInput = document.getElementById("taskStart")
const endInput = document.getElementById("taskEnd")


async function loadTasks(){

const res = await fetch("/tasks")

tasks = await res.json()

renderTasks()

}


function renderTasks(){

table.innerHTML = ""

tasks.forEach(task => {

let statusLabel = ""
let color = ""

if(task.status === "todo"){
statusLabel = "À faire"
color = "bg-gray-200"
}

if(task.status === "progress"){
statusLabel = "En cours"
color = "bg-yellow-200"
}

if(task.status === "done"){
statusLabel = "Terminée"
color = "bg-green-200"
}

const tr = document.createElement("tr")

tr.className = "border-b"

tr.innerHTML = `

<td class="p-3">${task.title}</td>

<td class="p-3">${task.description}</td>

<td class="p-3 text-center">
<span class="px-2 py-1 rounded ${color}">
${statusLabel}
</span>
</td>

<td class="p-3 text-center">${task.start_date || ""}</td>

<td class="p-3 text-center">${task.end_date || ""}</td>

<td class="p-3 text-center space-x-2">

<button
onclick="editTask(${task.id})"
class="bg-yellow-400 px-3 py-1 rounded"
>
Edit
</button>

<button
onclick="deleteTask(${task.id})"
class="bg-red-500 text-white px-3 py-1 rounded"
>
Delete
</button>

</td>

`

table.appendChild(tr)

})

}


function openModal(){

editingTaskId = null

titleInput.value = ""
descInput.value = ""
statusInput.value = "todo"
startInput.value = ""
endInput.value = ""

modal.classList.remove("hidden")
modal.classList.add("flex")

}


function closeModal(){

modal.classList.add("hidden")

}


function editTask(id){

const task = tasks.find(t => t.id === id)

editingTaskId = id

titleInput.value = task.title
descInput.value = task.description
statusInput.value = task.status
startInput.value = task.start_date
endInput.value = task.end_date

modal.classList.remove("hidden")
modal.classList.add("flex")

}


async function saveTask(){

const data = {

title: titleInput.value,
description: descInput.value,
status: statusInput.value,
start_date: startInput.value,
end_date: endInput.value

}

if(editingTaskId){

await fetch(`/tasks/${editingTaskId}`,{

method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(data)

})

}else{

await fetch("/tasks",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(data)

})

}

closeModal()

loadTasks()

}


async function deleteTask(id){

await fetch(`/tasks/${id}`,{

method:"DELETE"

})

loadTasks()

}


loadTasks()
