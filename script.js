document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.querySelector('.login-btn');

    // Form validation and submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Basic validation
        if (!username || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('Password must be at least 6 characters long', 'error');
            return;
        }
        
        // Simulate login process
        simulateLogin(username, password);
    });

    // Input focus effects
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Real-time validation
        input.addEventListener('input', function() {
            validateInput(this);
        });
    });

    // Facebook login button
    const facebookBtn = document.querySelector('.facebook-btn');
    facebookBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showMessage('Facebook login functionality would be implemented here', 'info');
    });

    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password a');
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        showMessage('Password reset functionality would be implemented here', 'info');
    });

    // Sign up link
    const signupLink = document.querySelector('.signup-card a');
    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        showMessage('Sign up functionality would be implemented here', 'info');
    });
});

// Simulate login process
function simulateLogin(username, password) {
    const loginBtn = document.querySelector('.login-btn');
    
    // Show loading state
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Remove loading state
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
        
        // Simulate successful login
        showMessage(`Welcome back, ${username}!`, 'success');
        
        // Clear form
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        
        // Optional: Redirect to dashboard after successful login
        // setTimeout(() => {
        //     window.location.href = '/dashboard';
        // }, 2000);
        
    }, 2000);
}

// Input validation
function validateInput(input) {
    const value = input.value.trim();
    const inputGroup = input.parentElement;
    
    // Remove existing validation classes
    inputGroup.classList.remove('valid', 'invalid');
    
    if (input.type === 'password') {
        if (value.length >= 6) {
            inputGroup.classList.add('valid');
        } else if (value.length > 0) {
            inputGroup.classList.add('invalid');
        }
    } else if (input.type === 'text') {
        if (value.length > 0) {
            inputGroup.classList.add('valid');
        }
    }
}

// Show message function
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    
    // Add styles
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 6px;
        color: white;
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#00c851',
        error: '#ff4444',
        info: '#33b5e5',
        warning: '#ffbb33'
    };
    
    messageEl.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(messageEl);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .input-group.valid input {
        border-color: #00c851;
        background: #f8fff9;
    }
    
    .input-group.invalid input {
        border-color: #ff4444;
        background: #fff8f8;
    }
    
    .input-group.focused input {
        border-color: #833ab4;
        background: white;
    }
`;
document.head.appendChild(style);

// Add some interactive features
document.addEventListener('keydown', function(e) {
    // Enter key to submit form
    if (e.key === 'Enter' && document.activeElement.tagName === 'INPUT') {
        const form = document.querySelector('.login-form');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// Add hover effects for better UX
document.querySelectorAll('button, a').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-1px)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
}); 