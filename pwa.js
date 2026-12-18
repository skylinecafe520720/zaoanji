// 早安雞 店內 App 共用：註冊離線外殼＋安裝提示（Android 一鍵安裝、iPhone 教學）
(function(){
  var me = document.currentScript, NAME = me.getAttribute('data-name') || '早安雞';
  if('serviceWorker' in navigator) navigator.serviceWorker.register(me.getAttribute('data-sw') || 'sw.js').catch(function(){});
  function standalone(){ return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
  if(standalone()) return;
  var KEY = 'pwa_tip_' + NAME, deferred = null, bar = null;
  function dismissed(){ try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < 7*86400000; } catch(e){ return false; } }
  function hide(remember){ if(bar) bar.remove(); bar = null; if(remember){ try { localStorage.setItem(KEY, String(Date.now())); } catch(e){} } }
  function show(html, canInstall){
    if(dismissed() || !document.body) return;
    hide(false);
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:9999;display:flex;gap:8px;align-items:center;background:#fff3cd;color:#5c4100;border:1px solid #e0c36b;border-radius:12px;padding:10px 12px;font:14px/1.45 -apple-system,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.18)';
    bar.innerHTML = '<span style="flex:1">' + html + '</span>'
      + (canInstall ? '<button data-i style="border:0;background:#c65911;color:#fff;font-weight:700;border-radius:8px;padding:8px 14px;font-size:15px">安裝</button>' : '')
      + '<button data-x aria-label="關閉" style="border:0;background:transparent;color:#5c4100;font-size:20px;padding:0 4px">✕</button>';
    document.body.appendChild(bar);
    bar.querySelector('[data-x]').onclick = function(){ hide(true); };
    var bi = bar.querySelector('[data-i]');
    if(bi) bi.onclick = function(){ if(!deferred) return; deferred.prompt(); deferred.userChoice.then(function(c){ deferred = null; hide(c.outcome !== 'accepted'); }); };
  }
  var ua = navigator.userAgent;
  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inApp = /Line\/|FBAN|FBAV|Instagram|MicroMessenger|Zalo/i.test(ua);
  function start(){
    if(inApp) show(isIOS ? '要安裝<b>' + NAME + '</b>：點 <b>⋯</b> 選「<b>在 Safari 中開啟</b>」' : '要安裝<b>' + NAME + '</b>：點右上角 <b>⋮</b> 選「<b>用瀏覽器開啟</b>」', false);
    else if(isIOS) show('把<b>' + NAME + '</b>加到主畫面：點網址列旁的 <b>⋯</b> → <b>分享</b> → <b>加入主畫面</b>（舊版 iPhone 直接點下方分享按鈕）', false);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred = e; show('把<b>' + NAME + '</b>裝到手機桌面，下次一鍵打開', true); });
  window.addEventListener('appinstalled', function(){ hide(false); });
})();
