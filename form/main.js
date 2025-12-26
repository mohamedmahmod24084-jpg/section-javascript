 

 document.getElementById("myform").addEventListener("submit",(event)=>{
    event.preventDefault();
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const subject=document.getElementById("subject").value;
    const textarea=document.getElementById("message").value;


    const error1=document.getElementById("message-error-1");
    const error2=document.getElementById("message-error-2");
    const error3=document.getElementById("message-error-3");
    const error4=document.getElementById("message-error-4");
    let valid=true;

    error1.textContent="";
    error2.textContent="";
    error3.textContent="";
    error4.textContent="";

    if(name===""){
        error1.textContent="invalid name"
        valid=false;
        
    }else if (name.length < 3 || name.length > 17){
        error1.textContent="invalid name"
        valid=false;
        

    }
    if(email===""){
        error2.textContent="invalid email"
       return valid=false;
    

    }
    if(subject!=="" && subject.length<6){
        error3.textContent="invalid subject"
        return valid=false;
       

    }
    if(textarea!=="" && textarea.length<3){
        error4.textContent="invalid message"
        return valid=false;
       
    }
    else{
       return  alert("submitted successfully");
       

    }
    
});


