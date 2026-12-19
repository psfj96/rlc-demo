/* Radiant Life Church website scripts */
(function(){
 var root=document.documentElement;
 function all(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
 function one(s){return document.querySelector(s);}

 /* gold accent lines under the main section headings */
 ['#news h2','#watch h2','#about h2','#ministries h2'].forEach(function(s){var h=one(s);if(h)h.classList.add('accent');});

 /* header tightens once the page scrolls */
 var hdr=one('header.nav');
 function onScroll(){if(hdr)hdr.classList.toggle('scrolled',(window.pageYOffset||root.scrollTop)>40);}
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();

 if(!root.classList.contains('anim')){all('.accent').forEach(function(h){h.classList.add('lit');});return;}

 var items=[];
 function add(list,type,step,mod){list.forEach(function(el,i){if(!el)return;
   el.classList.add('rv');if(type)el.classList.add(type);
   var k=mod?(i%mod):i;el.style.setProperty('--d',(k*(step||0))+'ms');items.push(el);});}

 add([one('#news h2')],'',0);
 add(all('#news .newscard'),'',110,3);
 add(all('#watch > div > *'),'',90);
 add([one('#about h2')],'',0);
 add([one('#about img')],'rv-zoom',0);
 add(all('#about h2 + div > div > div'),'',90);
 add([one('#ministries h2'),one('#ministries h2 + p')],'',90);
 add(all('#ministries > div > div:nth-of-type(1) > .tile'),'',140);
 add(all('#ministries > div > div:nth-of-type(2) > .tile'),'',110,3);
 add([one('#ministries > div > p:last-child')],'',0);
 add(all('#prayer > div:last-child > *'),'',110);
 add([one('#pastors img')],'rv-left',0);
 add(all('#pastors > div > div > *'),'rv-right',90);
 add(all('#give > div > *'),'',140);
 add(all('#vision > div > div > *'),'',90);
 add([one('#vision > div > img')],'rv-zoom',0);
 all('.xsec .xwrap').forEach(function(w){add(Array.prototype.slice.call(w.children),'',90);});
 add([one('#visit img')],'rv-zoom',0);
 add(all('#visit > div > div > *'),'',90);

 var io=new IntersectionObserver(function(entries){
  window.__rlcOK=true;
  entries.forEach(function(e){
   if(!e.isIntersecting)return;
   var el=e.target;io.unobserve(el);
   if(el.getAttribute('data-kb')){var im=el.querySelector(':scope > img');if(im)im.classList.add('kb-go');return;}
   el.classList.add('in');if(el.classList.contains('accent'))el.classList.add('lit');
   var d=parseInt(el.style.getPropertyValue('--d'),10)||0;
   /* once it has settled, hand the element back to its normal styles */
   setTimeout(function(){el.classList.remove('rv','in','rv-zoom','rv-left','rv-right');el.style.removeProperty('--d');},d+1000);
  });
 },{threshold:0.12});
 items.forEach(function(el){io.observe(el);});
 ['#prayer','#watch'].forEach(function(id){var sec=one(id);if(sec&&sec.querySelector(':scope > img')){sec.setAttribute('data-kb','1');io.observe(sec);}});
})();

/* ---- Top slideshow: show each photo for a few seconds, then crossfade to the next ---- */
(function(){
 var wrap=document.querySelector('.heroslides');if(!wrap)return;
 var slides=wrap.querySelectorAll('.heroslide');if(slides.length<2)return;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var secs=parseFloat(wrap.getAttribute('data-seconds'))||7;if(secs<3)secs=3;
 var i=0;setInterval(function(){slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on');},secs*1000);
})();
/* ---- Phone menu closes after a tap ---- */
document.querySelectorAll('.menupanel a').forEach(function(a){a.addEventListener('click',function(){var m=a.closest('details.menu');if(m)m.open=false;});});
/* ---- Dropdown menus: tap or click to open, click elsewhere or press Escape to close ---- */
(function(){
 var dds=Array.prototype.slice.call(document.querySelectorAll('.navlinks .dd'));
 function closeAll(except){dds.forEach(function(d){if(d!==except){d.classList.remove('open');var b=d.querySelector('.ddbtn');if(b)b.setAttribute('aria-expanded','false');}});}
 dds.forEach(function(d){var b=d.querySelector('.ddbtn');if(!b)return;
  b.addEventListener('click',function(e){e.stopPropagation();var open=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false');});
 });
 document.addEventListener('click',function(e){if(!e.target.closest('.navlinks .dd'))closeAll();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll();});
})();
