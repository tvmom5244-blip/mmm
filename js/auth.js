document.addEventListener('DOMContentLoaded', function () {
    // tabs
    document.querySelectorAll('.tab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.dataset.target;
            document.querySelectorAll('.form').forEach(f => f.classList.remove('active'));
            document.getElementById(target).classList.add('active');
        });
    });

    // password toggle
    document.querySelectorAll('.pass-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                input.type = 'password';
                btn.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    });
    
    // require Google email (gmail / googlemail) for auth forms
    function isGoogleEmail(value) {
        if (!value) return false;
        value = value.trim().toLowerCase();
        return value.endsWith('@gmail.com') || value.endsWith('@googlemail.com');
    }

    function showFieldError(input, message) {
        let err = input.parentElement.querySelector('.error');
        if (!err) {
            err = document.createElement('div');
            err.className = 'error';
            input.parentElement.appendChild(err);
        }
        err.textContent = message;
        input.classList.add('input-error');
    }

    function clearFieldError(input) {
        let err = input.parentElement.querySelector('.error');
        if (err) err.textContent = '';
        input.classList.remove('input-error');
    }

    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]');
            if (!email) return;
            clearFieldError(email);
            if (!isGoogleEmail(email.value)) {
                showFieldError(email, 'مطلوب بريد Google (مثال: yourname@gmail.com)');
                email.focus();
                return;
            }

            // If Firebase is available, check for existing account
            if (typeof firebase !== 'undefined' && firebase && firebase.auth) {
                const btn = form.querySelector('.primary-btn');
                btn.disabled = true;
                btn.textContent = 'التحقق...';
                firebase.auth().fetchSignInMethodsForEmail(email.value.trim())
                    .then(methods => {
                        if (methods && methods.length) {
                            // account exists - attempt sign-in using email/password method if available
                            if (methods.includes('password')) {
                                const pwd = form.querySelector('input[type="password"]').value;
                                firebase.auth().signInWithEmailAndPassword(email.value.trim(), pwd)
                                    .then(() => {
                                        // create session (client-side demo)
                                        localStorage.setItem('sessionUser', email.value.trim());
                                        window.location.href = 'index.html';
                                    })
                                    .catch(err => {
                                        showFieldError(email, 'خطأ بتسجيل الدخول: ' + (err.message || err));
                                        btn.disabled = false; btn.textContent = 'Sign in';
                                    });
                            } else if (methods.includes('google.com')) {
                                showFieldError(email, 'لقد قمت بالتسجيل عبر Google — استخدم زر Google لبدء الجلسة');
                                btn.disabled = false; btn.textContent = 'Sign in';
                            } else {
                                showFieldError(email, 'طريقة تسجيل غير مدعومة.');
                                btn.disabled = false; btn.textContent = 'Sign in';
                            }
                        } else {
                            // no account - prompt to create
                            showFieldError(email, 'ليس لديك حساب. الرجاء الانتقال إلى تبويب Register لإنشاء حساب.');
                            btn.disabled = false; btn.textContent = 'Sign in';
                        }
                    })
                    .catch(err => {
                        showFieldError(email, 'حدث خطأ أثناء التحقق: ' + (err.message || err));
                        btn.disabled = false; btn.textContent = 'Sign in';
                    });
                return;
            }

            // Fallback demo: use localStorage as a simple session store
            const demoUsers = JSON.parse(localStorage.getItem('demoUsers') || '{}');
            const addr = email.value.trim().toLowerCase();
            const isRegister = form.id === 'register';
            if (isRegister) {
                // create demo account
                const pwd = form.querySelector('input[type="password"]').value;
                demoUsers[addr] = { password: pwd };
                localStorage.setItem('demoUsers', JSON.stringify(demoUsers));
                localStorage.setItem('sessionUser', addr);
                window.location.href = 'index.html';
                return;
            }

            // login demo
            if (demoUsers[addr]) {
                const pwd = form.querySelector('input[type="password"]').value;
                if (demoUsers[addr].password === pwd) {
                    localStorage.setItem('sessionUser', addr);
                    window.location.href = 'index.html';
                } else {
                    showFieldError(email, 'كلمة المرور غير صحيحة');
                }
            } else {
                showFieldError(email, 'ليس لديك حساب. الرجاء إنشاء حساب عبر تبويب Register.');
            }
        });
    });
});
