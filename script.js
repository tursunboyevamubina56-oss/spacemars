function toogglePassword(){
    const input = document.getElementById('passwordInput');
    const icon = document.getElementById('eyeIcon');
    const btn = document.getElementById('eyeBtn');
    if (input.type === 'password'){
        input.type = 'text';
        btn.setAttribute('aria-label', 'Parolni yashirish');
        icon.innerHTML=`
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
        `;

    }else{
        input.type = 'password';
        btn.setAttribute('aria-label', 'Parolni ko\'rsatish');
        icon.innerHTML=`
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
        `;
    }
}

    const loginInput = document.getElementById('loginInput');
    const passwordInput = document.getElementById('passwordInput');
    const submitBtn = document.getElementById('submitBtn');


     loginInput.addEventListener('input', checkInputs);
passwordInput.addEventListener('input', checkInputs);


    function checkInputs(){

        if(loginInput.value.trim() !== '' && passwordInput.value.trim() !== ''){
            submitBtn.classList.add('active');
            submitBtn.disabled = false;
        }else{
            submitBtn.classList.remove('active');
            submitBtn.disabled = true;
        }
    }
