let gameName = document.getElementById("#game-name");
let main = document.querySelectorAll(".main");
let input = document.querySelectorAll(".input");
let taskName = document.getElementById("taskname");
let addBtn = document.getElementById("addbtn");
let box = document.getElementById("box")

addBtn.addEventListener("click" , () => {
    if(taskName.value === ""){
        alert("Please Enter Your Task");
    }else{
        let li = document.createElement("li");
        li.innerText =  taskName.value;
        box.appendChild(li);

        let closeBtn = document.createElement("span");
        closeBtn.innerText ="\u00d7";
        li.after(closeBtn);
        closeBtn.addEventListener("click",() => {
            box.removeChild(li);
            closeBtn.style.display ="none";
        
    
        })
    }    taskName.value = "";


})

box.addEventListener("click" ,(a) =>{
    if(a.target.tagName = "li"){
      a.target.classList.toggle("checked");
    }
})







