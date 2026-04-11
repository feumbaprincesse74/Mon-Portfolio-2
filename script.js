window.addEventListener(scroll,() => {
    const navbar=document.querySelector('.navbar');
    if (window.scrollY > 50) { 
        navbar.computedStyleMap.padding='1rem 10%';
        navbar.style.background='#0b1120';
    } else {
        navbar.style.padding='1.5rem 10%';
        navbar.style.background='rgba(15, 23, 42, 0.95)';
    }
});
const burger=
document.querySelector('.burger');
const nav=
document.querySelector('.nav-links');
burger.addEventListener('click',() => {    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});
const contactform=document.getElementById('contact-form');
contactform.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Form submitted successfully!');
    contactform.reset();
});
const observer=new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity='1';
            entry.target.style.transform='translateY(0)';
        }
    });
});
document.querySelectorAll('.skill-card').forEach(card => {
    card.style.opacity='0';
    card.style.transform='translateY(20px)';
    card.style.transition='all 0.6s ease-out';
    observer.observe(card);
});
const counters=document.querySelectorAll('.stat-number');
const speed=200;
const statCount=(target) => {
    const updateCount=() => {
        const value=+target.getAttribute('data-target');
        if (!target.getAttribute('data-counted')) {
            target.setAttribute('data-target', value);
            target.innerText='0';
        }
        const targetValue=+target.getAttribute('data-target');
        const count=+target.innerText.replace('+', '').replace('%', '');
        const inc=targetValue / speed;
        if (count < targetValue) {
            target.innerText=Math.ceil(count + inc) + (target.getAttribute('data-target').includes
            ('%') ? '%' : '+');
            setTimeout(updateCount, 1);
        } else {
            target.innerText=target.getAttribute('data-target');
             }
            };
    updateCount();
};
const statObserver=new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            statCount(entry.target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
counters.forEach(counter => {
    statObserver.observe(counter);
});
const progressBars=document.querySelectorAll('.progress-bar');
const showProgress=() => {
    progressBars.forEach(progress => {
        const value=progress.getAttribute('data-value');
        progress.style.width;
        progress.style.width='0';
        const observer = new
        IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    progress.style.width=value;
                    observer.unobserve(entry.target);
                }
    });
});
observer.observe(progress);
});
};
showProgress();
const contactBtn=document.querySelector('.btn-glow');
contactBtn.addEventListener('mouseenter', () => {
    contactBtn.innerHTML='c\'est parti! <i class="fas fa-paper-plane"></i>';
});
contactBtn.addEventListener('mouseleave', () => {
    contactBtn.innerHTML='Envoyer <i class="fas fa-paper-plane"></i>';
});
const mobileMenu= () => {
    const burger =
    document.querySelector('.burger');
    const nav =
    document.querySelector('.nav-links');
    const navlinks =
    document.querySelectorAll('.nav-links li');
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        navlinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        burger.classList.toggle('toggle');
    });
    navlinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
}
 const journeyItems = document.querySelectorAll('.timeline-item');
 const observerOptions = {
    threshold: 0.2
 };
 const journeyObserver = new
 IntersectionObserver((entries)=>
{
    entries.forEach(entry => {
        if (entry.isIntersecting)
    {
        entry.target.style.opacity = '1'
        entry.target.style.transform=
        'translateX(0)';
    }
});
}, observerOptions);
journeyItems.forEach((item,index) =>
{
    item.style.opacity = '0';
    item.style.transform = index
    % 2 === 0
     ? 'translateX(-50px)'
     :'translate(50px)';
    item.style.transition = 'all 0.8s ease-out';
    journeyObserver.observe(item);
});



