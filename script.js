(function(){
 "use strict";
 // Persistent theme toggle (works on GitHub Pages and local hosting).
 var themeButton=document.getElementById('themeToggle');
 var themeMeta=document.querySelector('meta[name="theme-color"]');
 var savedTheme='dark';
 try{savedTheme=localStorage.getItem('bhaiyaamalik-theme')||'dark';}catch(e){}
 function applyTheme(theme){
   var light=theme==='light';
   document.documentElement.setAttribute('data-theme',light?'light':'dark');
   document.documentElement.style.colorScheme=light?'light':'dark';
   if(themeButton){themeButton.setAttribute('aria-pressed',String(light));themeButton.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');themeButton.innerHTML=light?'☾ <span>DARK</span>':'☼ <span>LIGHT</span>';}
   if(themeMeta)themeMeta.setAttribute('content',light?'#f3efe3':'#0b0b0b');
   try{localStorage.setItem('bhaiyaamalik-theme',light?'light':'dark');}catch(e){}
 }
 applyTheme(savedTheme);
 if(themeButton)themeButton.addEventListener('click',function(){applyTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light');});
 // Replace unavailable portfolio photos with a local branded fallback instead of broken-image icons.
 document.querySelectorAll('img').forEach(function(img){img.addEventListener('error',function(){if(img.dataset.fallbackApplied)return;img.dataset.fallbackApplied='1';img.src='images/brand-placeholder.svg';img.classList.add('image-fallback');});});
 var menuBtn=document.getElementById('menuBtn'), nav=document.getElementById('navPop'), navClose=document.getElementById('navClose');
 var developerModal=document.getElementById('developerModal'), developerOpen=document.getElementById('developerOpen'), developerClose=document.getElementById('developerClose');
 var projectModal=document.getElementById('projectModal'), projectClose=document.getElementById('projectModalClose');
 var resumeModal=document.getElementById('resumeModal');
 function openLayer(el){ if(!el)return; el.classList.add('open'); el.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); }
 function closeLayer(el){ if(!el)return; el.classList.remove('open'); el.setAttribute('aria-hidden','true'); if(!document.querySelector('.nav-pop.open,.developer-modal.open,.project-modal.open,.resume-modal.open')) document.body.classList.remove('modal-open'); }
 function closeMenu(){closeLayer(nav); if(menuBtn)menuBtn.setAttribute('aria-expanded','false');}
 if(menuBtn){menuBtn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation(); if(nav.classList.contains('open'))closeMenu();else{closeLayer(developerModal);openLayer(nav);menuBtn.setAttribute('aria-expanded','true');}});}
 if(navClose)navClose.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();closeMenu();});
 if(nav)nav.addEventListener('click',function(e){if(e.target===nav)closeMenu();});
 if(developerOpen)developerOpen.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();closeMenu();openLayer(developerModal);});
 if(developerClose)developerClose.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();closeLayer(developerModal);});
 if(developerModal)developerModal.addEventListener('click',function(e){if(e.target===developerModal)closeLayer(developerModal);});
 document.addEventListener('click',function(e){
   var navLink=e.target.closest('[data-scroll-to]');
   if(navLink){e.preventDefault();var target=document.getElementById(navLink.getAttribute('data-scroll-to'));closeMenu();if(target){target.scrollIntoView({behavior:'smooth',block:'start'});if(history.replaceState)history.replaceState(null,'','#'+target.id);}}
 });
 // Project detail cards: every listed project, including the featured project, opens a detail view.
 function showProject(el){
   var title=el.getAttribute('data-project-title')||'Project';
   var desc=el.getAttribute('data-project-description')||'';
   document.getElementById('projectModalTitle').textContent=title;
   document.getElementById('projectModalDescription').textContent=desc;
   var link=document.getElementById('projectModalLink');
   var url=el.getAttribute('data-project-url');
   if(url && /^https?:\/\//i.test(url)){link.href=url;link.hidden=false;}else link.hidden=true;
   openLayer(projectModal);
 }
 document.addEventListener('click',function(e){var card=e.target.closest('.project-open-card,.project-trigger');if(card){e.preventDefault();showProject(card);}});
 document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches('.project-open-card')){e.preventDefault();showProject(e.target);}});
 if(projectClose)projectClose.addEventListener('click',function(){closeLayer(projectModal);});
 if(projectModal)projectModal.addEventListener('click',function(e){if(e.target===projectModal)closeLayer(projectModal);});
 // Resume preview and export as PNG. User can then save the downloaded image to Gallery.
 var openResume=document.getElementById('openResume'), closeResume=document.getElementById('closeResume'), downloadResume=document.getElementById('downloadResumeImage');
 if(openResume)openResume.addEventListener('click',function(){openLayer(resumeModal);});
 if(closeResume)closeResume.addEventListener('click',function(){closeLayer(resumeModal);});
 if(resumeModal)resumeModal.addEventListener('click',function(e){if(e.target===resumeModal)closeLayer(resumeModal);});
 if(downloadResume)downloadResume.addEventListener('click',function(){
   var sheet=document.getElementById('resumeSheet');
   if(typeof html2canvas==='undefined'){alert('Image export library could not load. Check your internet connection and try again.');return;}
   downloadResume.disabled=true;downloadResume.textContent='Preparing image…';
   html2canvas(sheet,{scale:2,useCORS:true,backgroundColor:'#ffffff'}).then(function(canvas){
     var a=document.createElement('a');a.download='bhaiyaamalik-resume.png';a.href=canvas.toDataURL('image/png');a.click();
   }).catch(function(){alert('Could not create the resume image. Please try again.');}).finally(function(){downloadResume.disabled=false;downloadResume.textContent='Download Resume Image';});
 });
 // Logo/sticker uploads are local previews only; no file is uploaded to a server.
 function addImageStickers(inputId,gridId){var input=document.getElementById(inputId),grid=document.getElementById(gridId);if(!input||!grid)return;input.addEventListener('change',function(){Array.from(input.files||[]).forEach(function(file){if(!file.type.startsWith('image/'))return;var url=URL.createObjectURL(file),box=document.createElement('div');box.className='logo-sticker uploaded-sticker';var img=document.createElement('img');img.src=url;img.alt=file.name;box.appendChild(img);grid.appendChild(box);});input.value='';});}
 addImageStickers('companyLogoUpload','companyStickerGrid');addImageStickers('visitorStickerUpload','visitorStickerGrid');
 // Accessible Escape handling and prevent menu/developer popup click cross-talk.
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){[nav,developerModal,projectModal,resumeModal].forEach(function(el){if(el&&el.classList.contains('open'))closeLayer(el);});if(menuBtn)menuBtn.setAttribute('aria-expanded','false');}});
 // Animate reveal elements as they enter the viewport without hiding content if observer is unavailable.
 var revealEls=document.querySelectorAll('[data-reveal]');
 if('IntersectionObserver' in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target);}});},{threshold:.08});revealEls.forEach(function(el){observer.observe(el);});}
 else revealEls.forEach(function(el){el.classList.add('in');});
 // Startup boot sequence
 var startupIntro=document.getElementById('startupIntro'),startupPower=document.getElementById('startupPower'),startupSkip=document.getElementById('startupSkip'),startupStatus=document.getElementById('startupStatus'),retroComputer=document.getElementById('retroComputer'),bootTimer=null,done=false;
 function enter(){if(done)return;done=true;if(bootTimer)clearTimeout(bootTimer);if(startupIntro){startupIntro.classList.add('is-leaving');setTimeout(function(){startupIntro.style.display='none';},650);}}
 function power(){if(done||!startupPower||startupPower.disabled)return;startupPower.disabled=true;if(retroComputer)retroComputer.classList.add('booting');var messages=['&gt; INITIALIZING BHAIYAAMALIK OS','&gt; LOADING CREATIVE MODULES','&gt; CONNECTING TO BHAIYAAMALIK','&gt; SYSTEM READY ✓'];var i=0;function step(){if(done)return;if(startupStatus)startupStatus.innerHTML=messages[i];i++;if(i<messages.length)bootTimer=setTimeout(step,650);else bootTimer=setTimeout(enter,550);}bootTimer=setTimeout(step,500);}
 if(startupPower)startupPower.addEventListener('click',power);if(startupSkip)startupSkip.addEventListener('click',enter);

})();
