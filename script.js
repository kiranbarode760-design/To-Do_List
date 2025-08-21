function addTask(){
  let task = document.getElementById("task").value;
  if(task==="") return;
  let li = document.createElement("li");
  li.innerHTML = task + " <button onclick='removeTask(this)'>X</button>";
  document.getElementById("list").appendChild(li);
  document.getElementById("task").value="";
}
function removeTask(el){ 
  el.parentElement.remove(); 
}
