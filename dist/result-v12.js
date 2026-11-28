/* XGPY V12 — original low-poly cast and collectible result card. */
(()=>{'use strict';
const order=['DULL','AWKS','FLEX','DUMB','WHAT','NPCS','SALT','JOKE','MEME','FAKE','BOSS','YAPP','NORM','HYPE','DRAM','WILD'];
const sprite='./assets/xgpy-lowpoly-v12.png';
const $=id=>document.getElementById(id);
function locationOf(code){const i=order.indexOf(code);return {col:i%4,row:Math.floor(i/4)}}
function tile(code,cls){const {col,row}=locationOf(code),e=document.createElement('div');e.className=cls;e.style.backgroundImage=`url("${sprite}")`;e.style.backgroundSize='400% 400%';e.style.backgroundPosition=`${col*100/3}% ${row*100/3}%`;e.setAttribute('role','img');e.setAttribute('aria-label',`${code} 低多边形人格角色`);return e}
function insertCSS(){const s=document.createElement('style');s.textContent=`
/* Result landing is styled like a collectible character card. */
#result{background:#fafaf7;color:#15151a;border-radius:28px;padding:28px 34px 35px;margin-top:34px;box-shadow:0 26px 90px #0003}
#result .result-head{display:flex;flex-direction:column;align-items:center;text-align:center;padding:35px 0 22px;gap:0}
#result .result-head .eyebrow{order:0;color:#625f6b;font-size:13px;letter-spacing:.12em}
#result #type-name{order:1;margin:17px 0 3px;color:#101017;font-size:clamp(40px,6.5vw,76px)}
#result #type-name:before{content:'你是 · ';font-size:.42em;font-weight:600;vertical-align:middle;color:#62616a}
#result #type-code{order:2;background:#bbfc65;color:#11131a;font-weight:900;letter-spacing:-.07em;line-height:1.12;padding:0 22px 7px;transform:rotate(-2deg);font-size:clamp(85px,14vw,154px);margin:15px 0 18px}
#result .xgpy-v12-portrait{order:3;aspect-ratio:1;width:min(100%,450px);margin:9px auto 24px;background-repeat:no-repeat;border-radius:15px}
#result #type-hook{order:4;color:#16151b!important;font-size:clamp(25px,3.5vw,42px);font-weight:900!important;letter-spacing:-.035em;margin:6px 0 9px}
#result #type-desc{order:5;font-size:18px;color:#5c5b66;line-height:1.7;margin:0 auto 16px;max-width:680px}
#result .xgpy-portrait{display:none!important}
#result .result-grid{grid-template-columns:1fr 1fr}
#result .panel{background:#f3f0f7;color:#25232a;border:1px solid #e2dce8;box-shadow:0 4px 24px #37303a0a}
#result .panel h3{color:#29262f}
#result .panel .insight{color:#484552}
#result .dimension-top{color:#39373e;font-weight:700}
#result .bar{background:#d9d4df}
#result .bar div{background:#a0e94d}
#result .tag{background:#e9e4ee;color:#302b3a}
#result .tinycard{border:1px solid #ded8e5;background:#f8f5fb;color:#24212c}
#result .tinycard .muted,#result .disclaimer,#result #copy-status{color:#74707c}
#result .result-actions .button{background:#b8fa57;color:#141414;border-radius:99px}
#result .result-actions .button.ghost{background:#eee9f1;color:#2b2731}
.xgpy-hero-art .xgpy-v12-thumb{width:35%;aspect-ratio:1;flex-shrink:0;background-repeat:no-repeat;border-radius:16px;border:3px solid #20212a;box-shadow:0 10px 40px #0005;transform:rotate(-9deg)}
.xgpy-hero-art .xgpy-v12-thumb:nth-child(2){transform:rotate(4deg) translateY(-14px);margin-left:-19px;z-index:1}
.xgpy-hero-art .xgpy-v12-thumb:nth-child(3){transform:rotate(11deg);margin-left:-19px}
@media(max-width:700px){#result{padding:16px 16px 28px;margin-top:18px;border-radius:20px}#result .result-grid{grid-template-columns:1fr}#result .result-head{padding-top:20px}#result #type-code{font-size:clamp(74px,21vw,118px)}#result #type-desc{font-size:16px}#result .panel{padding:20px}}
`;document.head.appendChild(s)}
function renderResult(code){if(!order.includes(code))return;let e=document.querySelector('.xgpy-v12-portrait');if(e)e.remove();e=tile(code,'xgpy-v12-portrait');const head=document.querySelector('#result .result-head');head.appendChild(e);}
function renderHero(){const gallery=document.querySelector('.xgpy-hero-art');if(!gallery)return;gallery.replaceChildren();['FLEX','DUMB','MEME'].forEach(k=>gallery.appendChild(tile(k,'xgpy-v12-thumb')))}
function loadSheet(){return new Promise((resolve,reject)=>{let img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=sprite})}
function wrap(ctx,s,x,y,w,h,maxLines=3){let l='',used=0;for(const c of s){if(ctx.measureText(l+c).width>w&&l){ctx.fillText(l,x,y);y+=h;used++;l='';if(used>=maxLines)return y}l+=c}if(l)ctx.fillText(l,x,y);return y+h}
async function renderCard(code,secondary){const img=await loadSheet(),T=window.XGPY_TEST.types,d=T[code],c=document.createElement('canvas');c.width=1080;c.height=1440;const x=c.getContext('2d'),bg='#fafaf8';x.fillStyle=bg;x.fillRect(0,0,1080,1440);
 x.fillStyle='#15151b';x.font='900 66px Arial,sans-serif';x.fillText('XGPY',66,105);x.font='bold 31px sans-serif';x.textAlign='right';x.fillText('笑格屁呀',1015,105);x.textAlign='left';
 x.fillStyle='#8b8694';x.font='bold 27px Arial,sans-serif';x.fillText('YOUR SILLY TYPE',66,166);x.font='900 77px sans-serif';x.fillStyle='#17151e';x.fillText('你是：'+d[0],65,268);
 x.save();x.translate(65,310);x.rotate(-.035);x.fillStyle='#b8fb5c';x.fillRect(0,0,615,128);x.fillStyle='#101118';x.font='900 128px Arial,sans-serif';x.fillText(code,15,110);x.restore();
 const {col,row}=locationOf(code),w=img.naturalWidth/4,h=img.naturalHeight/4;
 x.fillStyle='#f0e5f5';x.beginPath();x.roundRect(150,455,780,620,35);x.fill();x.drawImage(img,col*w,row*h,w,h,160,465,760,600);
 x.fillStyle='#19181d';x.font='900 55px sans-serif';x.textAlign='center';x.fillText(d[1],540,1158);x.textAlign='left';x.fillStyle='#4f4a59';x.font='31px sans-serif';wrap(x,d[2],85,1230,910,45,2);
 x.fillStyle='#b8fb5c';x.beginPath();x.roundRect(70,1320,940,75,38);x.fill();x.fillStyle='#1b1b1e';x.font='bold 30px sans-serif';x.fillText('隐藏人格：'+secondary+' · '+(T[secondary]?.[0]||''),106,1371);return c}
function onDownload(){const code=$('type-code').textContent,tag=document.querySelector('#formats .tag:nth-child(2)'),secondary=(tag?.textContent.match(/^[A-Z]+/)||[])[0]||'WHAT',status=$('copy-status');status.textContent='正在绘制你的 3D 人格卡…';renderCard(code,secondary).then(c=>c.toBlob(blob=>{if(!blob){status.textContent='生成失败，请重试。';return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`XGPY-${code}-3D人格卡.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);status.textContent='卡片已生成，可以分享啦。'},'image/png')).catch(()=>{status.textContent='图片生成失败，请重试。'})}
insertCSS();renderHero();const code=$('type-code');new MutationObserver(()=>renderResult(code.textContent)).observe(code,{subtree:true,childList:true,characterData:true});$('download').onclick=onDownload;
window.XGPYV12={renderResult,renderCard,locationOf};
})();
