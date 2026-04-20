// LOOPING TEXT
const roles = ['IT Support', 'Front end developer', 'Back end developer', 'Full stack developer'];
let i = 0, charPos = 0, deleting = false;
const el = document.getElementById('typing');
function type() {
    const current = roles[i];
    if (deleting) {
        el.textContent = current.substring(0, charPos - 1);
        charPos--;
    } else {
        el.textContent = current.substring(0, charPos + 1);
        charPos++;
    }
    if (!deleting && charPos === current.length) { deleting = true; setTimeout(type, 1500); return; }
    if (deleting && charPos === 0) { deleting = false; i = (i + 1) % roles.length; }
    setTimeout(type, deleting ? 60 : 100);
}
type();

// SMOOTH SCROLL
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const id = link.getAttribute('data-section');
        document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// SOCIAL MEDIA
document.getElementById('linkedin')?.addEventListener('click', () => window.open('https://linkedin.com/in/loremipsum', '_blank'));
document.getElementById('github')?.addEventListener('click', () => window.open('https://github.com/loremipsum', '_blank'));
document.getElementById('emailHero')?.addEventListener('click', () => {
    navigator.clipboard.writeText('lorem.ipsum@example.com');
    alert('Email copied!');
});

// PROJECT CLICK
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => console.log('Project:', card.querySelector('h3').textContent));
});

// TECH BADGE CLICK
document.querySelectorAll('.tech-badge').forEach(badge => {
    badge.addEventListener('click', () => console.log('Tech:', badge.querySelector('span').textContent));
});

// ========== CONTACT FORM DENGAN FORMSPREE ==========
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        formStatus.textContent = '📨 Sending message...';
        formStatus.className = 'form-status';
        
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                formStatus.textContent = '✅ Message sent! I\'ll get back to you soon.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            } else {
                const data = await response.json();
                if (data.errors) {
                    formStatus.textContent = data.errors.map(error => error.message).join(', ');
                } else {
                    throw new Error('Formspree error');
                }
                formStatus.className = 'form-status error';
            }
        } catch (error) {
            console.error('Error:', error);
            formStatus.textContent = '❌ Failed to send message. Please try again later.';
            formStatus.className = 'form-status error';
        }
        
        setTimeout(() => {
            if (formStatus.textContent !== '✅ Message sent! I\'ll get back to you soon.') {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }
        }, 5000);
    });
}

console.log('✅ Portfolio siap - Form terintegrasi dengan Formspree!');