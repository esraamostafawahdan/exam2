const inputName=document.querySelector('#inputName')
const inputEmail=document.querySelector(' #inputEmail')
const inputPhone=document.querySelector('#inputPhone')
const inputAge=document.querySelector('#inputAge')
const inputPassword=document.querySelector('#inputPassword')
const inputRePassword=document.querySelector('#inputRePassword')
const btnSubmit=document.querySelector('#btnSubmit')

// console.log(inputName,inputEmail,inputAge,inputPhone,inputPassword,inputRePassword,btnSubmit);

function valForm(ele){

    let regex = {
        inputName: /^[a-zA-Z ]+$/,
        inputEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        inputPhone: /^01[0-2,5]{1}[0-9]{8}$/,
        inputAge: /^(?:[1-9][0-9]?|100)$/,
        inputPassword: /^.{1,}$/,
        inputRePassword: /^.{1,}$/
    };

   
    if(regex[ele.id].test(ele.value)) {
        ele.classList.add('is-valid');
        ele.classList.remove('is-invalid');
    } else {
        ele.classList.add('is-invalid');
        ele.classList.remove('is-valid');
    }



    if(
        regex["inputName"].test(inputName.value) &&
        regex["inputAge"].test(inputAge.value) &&
        regex["inputPhone"].test(inputPhone.value) &&
        regex["inputEmail"].test(inputEmail.value) &&
        regex["inputPassword"].test(inputPassword.value) &&
        inputPassword.value === inputRePassword.value
    ){
        btnSubmit.removeAttribute('disabled');
    }
     

}
function clear() {
    inputName.value = null
    inputAge.value = null
   inputEmail.value = null
   inputPassword.value = null
    inputPhone.value = null
   inputRePassword.value = null

    inputAge.classList.remove('is-valid');
     inputName.classList.remove('is-valid');
       inputEmail.classList.remove('is-valid');
     inputPassword.classList.remove('is-valid');
       inputPhone.classList.remove('is-valid');
     inputRePassword.classList.remove('is-valid');


}
btnSubmit.addEventListener('click',function(){
   
    
    clear()

})

document.querySelector('#ContactA').addEventListener('click',function(){
    document.querySelector('#start').classList.add('d-none')
        document.querySelector('#searchSection').classList.add('d-none')

            document.querySelector('#catSec').classList.add('d-none')

                document.querySelector('#areaSec').classList.add('d-none')

                    document.querySelector('#intSec').classList.add('d-none')
                    document.querySelector('#contactSec').classList.remove('d-none')

})