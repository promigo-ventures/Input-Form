const form = document.querySelector('.signup-form');
const feedback = document.querySelector('.feedback');
 const pattern = /^[a-zA-Z]{6,12}$/

form.addEventListener('submit', e=>{
  e.preventDefault();
  const username = form.username.value;
 if(pattern.test(username)){
  feedback.textContent = 'that username is valid'
 }
 else{
 feedback.textContent = 'that username must contain letters only & be between 6 & 12 characters long'
 }
})


form,username.addEventListener('keyup', e=>{
  // console.log(e.target.value, form.username.value);
  if(pattern.test(e.target.value)){
    form.username.setAttribute('class', 'success');
  }
  else{
    form.username.setAttribute('class','error');
  }
})