function validate(){
let name=document.getElementById('name').value
    if(name==""){
        document.getElementById('nameerror').innerText="Name is required"
    }
    else if(!isNaN(name)){
        document.getElementById('nameerror').innerText="Name should be string"
    }
    let email=document.getElementById('email').value
    if(email==""){
        document.getElementById('emailerror').innerText="Email is required"
    }
    else if(email.length>40){
        document.getElementById('emailerror').innerText="You Email is too long"
    }
    let sub=document.getElementById('sub').value
    if(sub==""){
        document.getElementById('suberror').innerText="Subject is required"
    }
    let msg=document.getElementById('msg').value
    if(msg==""){
        document.getElementById('msgerror').innerText="Messageis required"
    }
    return true
}


