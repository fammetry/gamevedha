/* GameVedha: Exit button shown on every game screen. Tap once to open, tap again to leave. */
(function(){
  if(document.getElementById('gvExit'))return;
  var b=document.createElement('button'),armed=0,tm=0;
  b.id='gvExit';b.type='button';b.setAttribute('aria-label','Exit game');
  b.style.cssText='all:unset;box-sizing:border-box;text-align:center;position:fixed;left:0;top:38%;z-index:99999;margin:0;padding:10px 12px 10px 9px;min-height:44px;border:2px solid #fff;border-left:0;border-radius:0 14px 14px 0;background:#dc2626;color:#fff;font:800 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.4);opacity:.85;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
  function set(){b.textContent=armed?'Exit game? Tap again':'✕ Exit';b.style.opacity=armed?'1':'.85';b.style.background=armed?'#991b1b':'#dc2626';}
  set();
  ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','keydown','keyup'].forEach(function(e){b.addEventListener(e,function(ev){if(ev.key&&ev.key.indexOf('Arrow')===0)return;ev.stopPropagation();});});
  b.addEventListener('click',function(ev){ev.stopPropagation();ev.preventDefault();b.blur();
    if(armed){location.href='../../';return;}
    armed=1;set();clearTimeout(tm);tm=setTimeout(function(){armed=0;set();},3000);});
  (document.body||document.documentElement).appendChild(b);
})();
