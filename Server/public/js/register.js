(function(){
  const form = document.getElementById('registerForm');
  if(!form) return;
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const passEl = document.getElementById('password');
  const confirmEl = document.getElementById('confirm');
  const msg = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');

  function showMessage(text, isError){
    msg.textContent = text;
    msg.style.color = isError ? 'salmon' : 'var(--accent)';
    if(!text) msg.style.color = 'transparent';
  }

  function validate(){
    if(!nameEl.value.trim() || !emailEl.value.trim() || !passEl.value || !confirmEl.value){
      showMessage('Please fill all fields', true);
      submitBtn.disabled = true;
      return false;
    }
    if(passEl.value.length < 6){
      showMessage('Password must be at least 6 characters', true);
      submitBtn.disabled = true;
      return false;
    }
    if(passEl.value !== confirmEl.value){
      showMessage('Passwords do not match', true);
      submitBtn.disabled = true;
      return false;
    }
    showMessage('', false);
    submitBtn.disabled = false;
    return true;
  }

  // live validation
  [nameEl, emailEl, passEl, confirmEl].forEach(el => {
    el.addEventListener('input', validate);
  });

  form.addEventListener('submit', function(e){
    // client-side guard only; if invalid, prevent submission.
    if(!validate()){
      e.preventDefault();
    } else {
      // disable button to avoid double-posting; let normal form submission proceed.
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating...';
    }
  });

  // initial check
  validate();
})();
