let mouseX=0,mouseY=0;let isDarkMode=!1;let scrollProgress=0;document.addEventListener('DOMContentLoaded',()=>{initPreloader();initCustomCursor();initThemeToggle();initNavigation();initScrollAnimations();initParticleNetwork();initHeroParticles();initModelAnimations();initAuthorCards();initBackToTop();initStatCounters();initParallaxEffect();initMagneticButtons();initRippleEffect()});function initPreloader(){const preloader=document.getElementById('preloader');const body=document.body;if(!preloader){initEntranceAnimations();return}
let progress=0;const progressBar=document.querySelector('.loader-progress');function hidePreloader(){preloader.classList.add('hidden');body.classList.remove('is-loading');initEntranceAnimations()}
const safetyTimeout=setTimeout(()=>{hidePreloader()},3000);const loadingInterval=setInterval(()=>{progress+=Math.random()*20+10;if(progress>=100){progress=100;clearInterval(loadingInterval);clearTimeout(safetyTimeout);setTimeout(hidePreloader,300)}
if(progressBar){progressBar.style.width=progress+'%'}},150)}
function initEntranceAnimations(){const heroElements=document.querySelectorAll('.reveal-text');heroElements.forEach((el,index)=>{setTimeout(()=>{el.style.opacity='1';el.style.transform='translateY(0)'},index*200)})}
function initCustomCursor(){if(window.matchMedia('(pointer: coarse)').matches){return}
const cursor=document.querySelector('.custom-cursor');const follower=document.querySelector('.custom-cursor-follower');if(!cursor||!follower)return;let cursorX=0,cursorY=0;let followerX=0,followerY=0;document.addEventListener('mousemove',(e)=>{cursorX=e.clientX;cursorY=e.clientY;if(Math.random()>0.7){createTrailDot(e.clientX,e.clientY)}});function animateCursor(){cursor.style.left=cursorX-6+'px';cursor.style.top=cursorY-6+'px';followerX+=(cursorX-followerX)*0.1;followerY+=(cursorY-followerY)*0.1;follower.style.left=followerX-20+'px';follower.style.top=followerY-20+'px';requestAnimationFrame(animateCursor)}
animateCursor();const interactiveElements=document.querySelectorAll('a, button, .hover-card, .autor-card');interactiveElements.forEach(el=>{el.addEventListener('mouseenter',()=>{cursor.classList.add('hover');follower.classList.add('hover')});el.addEventListener('mouseleave',()=>{cursor.classList.remove('hover');follower.classList.remove('hover')})})}
function createTrailDot(x,y){const trail=document.querySelector('.cursor-trail');if(!trail)return;const dot=document.createElement('div');dot.className='cursor-trail-dot';dot.style.left=x+'px';dot.style.top=y+'px';trail.appendChild(dot);setTimeout(()=>dot.remove(),500)}
function initThemeToggle(){const themeToggle=document.getElementById('theme-toggle');const body=document.body;const savedTheme=localStorage.getItem('theme');if(savedTheme==='dark'){body.setAttribute('data-theme','dark');isDarkMode=!0}
themeToggle?.addEventListener('click',()=>{isDarkMode=!isDarkMode;if(isDarkMode){body.setAttribute('data-theme','dark');localStorage.setItem('theme','dark')}else{body.removeAttribute('data-theme');localStorage.setItem('theme','light')}
body.style.transition='all 0.5s ease';createThemeWave()})}
function createThemeWave(){const wave=document.createElement('div');wave.style.cssText=`
        position: fixed;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: ${isDarkMode ? '#000000' : '#ffffff'};
        border-radius: 50%;
        transform: translate(-50%, -50%);
        z-index: 9998;
        pointer-events: none;
        transition: width 1s ease, height 1s ease;
    `;document.body.appendChild(wave);setTimeout(()=>{wave.style.width='300vmax';wave.style.height='300vmax'},10);setTimeout(()=>wave.remove(),1000)}
function initNavigation(){const header=document.getElementById('header');const menuToggle=document.getElementById('btn-menu');const menu=document.getElementById('menu');window.addEventListener('scroll',()=>{if(window.scrollY>100){header?.classList.add('scrolled')}else{header?.classList.remove('scrolled')}});menuToggle?.addEventListener('click',()=>{menuToggle.classList.toggle('active');menu?.classList.toggle('active')});document.querySelectorAll('a[href^="#"]').forEach(anchor=>{anchor.addEventListener('click',function(e){e.preventDefault();const target=document.querySelector(this.getAttribute('href'));if(target){const offset=80;const targetPosition=target.getBoundingClientRect().top+window.pageYOffset-offset;window.scrollTo({top:targetPosition,behavior:'smooth'})}})})}
function initScrollAnimations(){const revealElements=document.querySelectorAll('.scroll-reveal');const revealObserver=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}})},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});revealElements.forEach(el=>revealObserver.observe(el))}
function initModelAnimations(){const modeloLineal=document.getElementById('modelo-lineal-animacion');if(modeloLineal){const mensaje=modeloLineal.querySelector('.ml-mensaje');if(mensaje){setInterval(()=>{mensaje.style.opacity='0';setTimeout(()=>mensaje.style.opacity='1',200)},3000)}}}
function init3DPlaceholders(){const containerIds=['animacion-vista','animacion-oido','animacion-tacto','animacion-olfato','animacion-gusto','animacion-ecolocalizacion','animacion-magnetorrecepcion','animacion-electrorrecepcion','animacion-feromonas'];containerIds.forEach(id=>{const container=document.getElementById(id);if(container){container.innerHTML=`
                <div class="modelo-placeholder">
                    <i class="fas fa-cube"></i>
                    <p>Espacio para modelo 3D</p>
                </div>
            `}})}
function initBackToTop(){const btn=document.getElementById('back-to-top');if(!btn)return;window.addEventListener('scroll',()=>{if(window.scrollY>500){btn.classList.add('visible')}else{btn.classList.remove('visible')}});btn.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'})})}
function initParallaxEffect(){const parallaxElements=document.querySelectorAll('.hero-bg-img, .floating-light');window.addEventListener('scroll',()=>{const scrollY=window.scrollY;parallaxElements.forEach((el,index)=>{const speed=0.1+index*0.05;el.style.transform=`translateY(${scrollY * speed}px)`})})}
function initMagneticButtons(){if(isMobile())return;const buttons=document.querySelectorAll('.btn-explorar, .social-btn');buttons.forEach(btn=>{btn.addEventListener('mousemove',(e)=>{const rect=btn.getBoundingClientRect();const x=e.clientX-rect.left-rect.width/2;const y=e.clientY-rect.top-rect.height/2;btn.style.transform=`translate(${x * 0.2}px, ${y * 0.2}px)`});btn.addEventListener('mouseleave',()=>{btn.style.transform='translate(0, 0)'})})}
function initRippleEffect(){const buttons=document.querySelectorAll('.ripple');buttons.forEach(btn=>{btn.addEventListener('click',function(e){const rect=this.getBoundingClientRect();const x=e.clientX-rect.left;const y=e.clientY-rect.top;const ripple=document.createElement('span');ripple.style.cssText=`
                position: absolute;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s linear;
                pointer-events: none;
                left: ${x}px;
                top: ${y}px;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            `;this.appendChild(ripple);setTimeout(()=>ripple.remove(),600)})})}
let konamiCode=[];const konamiSequence=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];document.addEventListener('keydown',(e)=>{konamiCode.push(e.key);konamiCode=konamiCode.slice(-10);if(konamiCode.join(',')===konamiSequence.join(',')){activateEasterEgg()}});function activateEasterEgg(){for(let i=0;i<100;i++){createConfetti()}
const message=document.createElement('div');message.textContent='🎉 ¡Modo Especial Activado! 🎉';message.style.cssText=`
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #c9a227, #000000);
        color: white;
        padding: 30px 60px;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 10000;
        animation: easterEggPop 0.5s ease;
    `;document.body.appendChild(message);setTimeout(()=>message.remove(),3000)}
function createConfetti(){const confetti=document.createElement('div');confetti.style.cssText=`
        position: fixed;
        width: 10px;
        height: 10px;
        background: hsl(${Math.random() * 60 + 40}, 100%, 50%);
        top: -10px;
        left: ${Math.random() * 100}vw;
        z-index: 9999;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
    `;document.body.appendChild(confetti);setTimeout(()=>confetti.remove(),5000)}
const style=document.createElement('style');style.textContent=`
    @keyframes rippleEffect {
        to { transform: scale(4); opacity: 0; }
    }
    @keyframes easterEggPop {
        0% { transform: translate(-50%, -50%) scale(0); }
        50% { transform: translate(-50%, -50%) scale(1.2); }
        100% { transform: translate(-50%, -50%) scale(1); }
    }
    @keyframes confettiFall {
        to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
`;document.head.appendChild(style);console.log('%c🎨 COMUNICA.T','font-size: 24px; font-weight: bold; color: #c9a227;');console.log('%c¡Bienvenido a la experiencia de comunicación!','font-size: 14px; color: #000000;');console.log('%cPrueba el código Konami: ↑↑↓↓←→←→BA','font-size: 12px; color: #c9a227;')