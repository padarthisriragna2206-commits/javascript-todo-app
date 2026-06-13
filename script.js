let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter='all';

const taskInput=document.getElementById('taskInput');
const addBtn=document.getElementById('addBtn');
const taskList=document.getElementById('taskList');

function saveTasks(){
 localStorage.setItem('tasks',JSON.stringify(tasks));
}

function renderTasks(){
 taskList.innerHTML='';
 let filtered=tasks.filter(task=>{
   if(filter==='active') return !task.completed;
   if(filter==='completed') return task.completed;
   return true;
 });

 filtered.forEach(task=>{
   const li=document.createElement('li');
   li.dataset.id=task.id;
   li.innerHTML=`
   <span class="${task.completed?'completed':''}">${task.text}</span>
   <div>
   <button class="toggle">✓</button>
   <button class="edit">Edit</button>
   <button class="delete">Delete</button>
   </div>`;
   taskList.appendChild(li);
 });
}

addBtn.addEventListener('click',()=>{
 const text=taskInput.value.trim();
 if(!text) return;
 tasks.push({id:Date.now(),text,completed:false});
 taskInput.value='';
 saveTasks();
 renderTasks();
});

taskList.addEventListener('click',(e)=>{
 const li=e.target.closest('li');
 if(!li) return;
 const id=Number(li.dataset.id);
 const task=tasks.find(t=>t.id===id);

 if(e.target.classList.contains('toggle')){
   task.completed=!task.completed;
 }
 if(e.target.classList.contains('edit')){
   const updated=prompt('Edit task',task.text);
   if(updated) task.text=updated;
 }
 if(e.target.classList.contains('delete')){
   tasks=tasks.filter(t=>t.id!==id);
 }
 saveTasks();
 renderTasks();
});

document.querySelectorAll('[data-filter]').forEach(btn=>{
 btn.addEventListener('click',()=>{
   filter=btn.dataset.filter;
   renderTasks();
 });
});

renderTasks();