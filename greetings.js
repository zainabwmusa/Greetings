  const h1 = document.getElementById("h1");
  const username = document.getElementById("username");
  const submit = document.getElementById("submit");
 const p1 = document.getElementById("p1");
   
  let name;
  
  submit.onclick = function(){
    name = username.value;
    if(name ===""){
      p1.textContent = `*please enter your username* `;
      p1.style.color = "green";
    }
    else{
      p1.textContent = ``;
      h1.textContent = `Good Night ${name}! `;
      h1.style.color = "green";
    }
  }
  