const prompte=document.getElementById("prompte");
 function newWindow(){
const Name=document.getElementById("Name").value;
const birthdate=document.getElementById("birthdate").value;
const gender=document.getElementById("gender").value; 

const destinyDisplay=document.getElementById("desp");
 
    if(Name==="" || birthdate==="" || gender===""){
        prompte.style.display="block";
        prompte.textContent="Please fill in all the fields.";

        
    }
    else{
        sessionStorage.setItem("destiny",   "Name: " + Name + "\n" + "Birthdate: " + birthdate + "\n" + "Gender: " + gender
         + "\n OOPS THERE IS NO DESTINY FOR YOU");
       
        
        window.location.href="about.html";
       
       
    }
}
