(()=>{'use strict';
const T={
 DULL:['无聊','人类话题终结器','你的聊天记录很健康，没有任何笑点污染。','把朋友聚会聊成周例会。','别把所有闲聊都整理成会议纪要。','冷静可靠，在所有人发疯时你负责保管钥匙。'],
 AWKS:['尬王','冷场制造有限公司 CEO','你不是没有幽默感，你是有幽默感，但大家暂时没收到货。','讲完笑话还愿意给观众提供售后解释。','有时笑点需要一点留白，不需要现场答辩。','脸皮够厚，冷场也打不倒你。'],
 FLEX:['装货','三分实力，十分气势','你可以不了解一件事，但不允许自己看起来不了解。','三分钟把自己包装成行业专家。','自信可以点亮舞台，也可能照出知识盲区。','气势在线，临场不怯场。'],
 DUMB:['纯傻','未经训练的喜剧天才','别人绞尽脑汁设计包袱，你只是正常生活就让人笑出声。','认真提问时制造全场最大意外。','别被别人笑得太开心带跑了自己的问题。','不刻意表演的天然反差。'],
 WHAT:['已读乱回','大脑跨服聊天选手','话听到了，意思也懂了，但回复从隔壁宇宙发来。','用意料之外的联系让正常对话跑偏。','脑回路切换太快时，记得给朋友一张地图。','善于瞬间联想，冷不丁制造笑点。'],
 NPCS:['人机','系统默认回复大师','你的每句话都像是出厂时就写进了使用说明。','任何问题都能使用一套稳定话术。','偶尔可以不用像客服一样正确。','情绪稳定，接话永远有保底方案。'],
 SALT:['阴阳大师','语言腌制工艺传承人','你没说一句脏话，对方却感觉自己被完整调味。','用一句反问送上精准的情绪辣椒。','不是每个场合都需要一句灵魂暴击。','观察敏锐，反讽能力在线。'],
 JOKE:['小丑','把自己当作笑点发电站','别人负责开心，你负责贡献表情包素材。','为了全桌快乐，允许自己暂时丢掉偶像包袱。','别为了一个笑点委屈自己的感受。','自嘲能力强，愿意让气氛松弛。'],
 MEME:['抽象圣体','互联网真人显化','互联网只是一种媒介，你的精神状态已经自带弹幕。','随手把现实翻译成梗图。','抽象浓度过高时，现实世界可能无法解码。','把线上梗转为现场笑点的能力。'],
 FAKE:['假笑怪','社交表情包代言人','你不一定听懂了，但笑声已经提前抵达现场。','用礼貌笑容稳定群聊生态。','不用每次都假装自己懂所有梗。','敏感于氛围，不愿让人尴尬。'],
 BOSS:['爹味大师','没人提问的特邀讲师','没人邀请你开课，但你的 PPT 已经翻到第十二页。','把小话题升级为人生指导会议。','建议有时比笑话更容易让空气凝固。','乐于分享观点，表达有主见。'],
 YAPP:['话痨','人形播客永动机','别人只问今天吃什么，你已经聊到明年经济周期。','用一个逗号延长全场节目时间。','学会在听众还在的时候停下。','故事多、接话快，能持续制造内容。'],
 NORM:['老实人','玩梗现场事实核查员','别人都在开玩笑，你在默默查证参考文献。','把荒诞问题当成真实问题解决。','某些时候朋友只是想笑，不是真的想申请专利。','认真可靠，意外形成冷幽默。'],
 HYPE:['气氛组','掌声与欢呼有限公司','你不一定是讲笑话的人，但你能让全桌觉得他是喜剧之王。','及时鼓掌、接梗、帮朋友救场。','不用为了照顾别人每次都强行捧场。','能察觉氛围，是非常好的喜剧搭子。'],
 DRAM:['戏精','生活不够，演技来凑','世界提供了一句话，你可以现场加演三集。','把买菜都演成颁奖典礼。','有时一句简单回答就够了。','表演与模仿能力突出。'],
 WILD:['发疯文学','随机事件发生器','别人的精神状态是天气预报，你的是系统随机事件。','把日常互动变成不可预测的剧情。','先确认现场有没有人真的需要认真帮助。','大胆无厘头，敢于创造意外。']
};
// Every answer contributes 2 points to its primary match and 1 to a secondary match.
// The displayed order rotates; no letter is a fixed personality key.
const Q=window.XGPY_QUESTIONS||[
['真实社交','你认真说了一句话，结果全桌人突然笑了。你会？',[
['一脸懵：我刚才哪里好笑了？','DUMB','NORM'],['顺着大家的笑声再补一句','JOKE','HYPE'],['跟着一起笑，虽然没搞懂','FAKE','HYPE'],['认真解释：我刚才说的是事实','NORM','DULL']]],
['真实社交','你讲了个自认为巨好笑的梗，全场安静。你会？',[
['算了，换话题，别折磨大家','DULL','HYPE'],['解释笑点：不是，你们没听懂我的意思','AWKS','BOSS'],['自嘲一句：刚才这个梗没过审','JOKE','SALT'],['滔滔不绝讲起第二个梗的完整背景','YAPP','AWKS']]],
['真实社交','有人夸你：“你真的很有幽默感。”第一反应是什么？',[
['确实，我一直觉得自己很有意思','FLEX','BOSS'],['啊？我刚才只是在正常讲话','DUMB','NORM'],['他是不是在阴阳我？','SALT','FAKE'],['接一句：“谢谢，我还没开始收费。”','WHAT','JOKE']]],
['真实社交','全桌都在笑一个梗，只有你没听懂。你会？',[
['先笑两声，融入最重要','FAKE','HYPE'],['直接问：到底哪里好笑？','NORM','DUMB'],['保持微笑，等待下一个话题','NPCS','DULL'],['冷不丁接个毫不相干的话题','WHAT','WILD']]],
['网络话题','朋友发朋友圈：“爱你老己，明天见。”你想评论？',[
['“老己收到，明天别迟到。”','MEME','WHAT'],['“老己是谁？你谈恋爱了？”','DUMB','NORM'],['“建议老己先把欠我的钱还了。”','SALT','JOKE'],['点个赞就行，没必要每条都留言','DULL','NPCS']]],
['网络话题','网友宣布：“我正在重建主体性。”你会？',[
['觉得有道理，想听听他的经历','NORM','HYPE'],['“主体结构验收了吗？”','MEME','WHAT'],['开始写三段长评，解释什么是主体性','YAPP','BOSS'],['“我还在重建星期一的起床能力。”','JOKE','SALT']]],
['网络话题','看到一段 AI 视频：一只猫正在开挖掘机。你会？',[
['先研究有没有 AI 合成的痕迹','NPCS','NORM'],['发给打工人：“你的竞争对手来了。”','MEME','SALT'],['评论：“师傅，挖机证在哪考？”','WHAT','DUMB'],['直接脑补猫咪建筑公司和工地经理','WILD','DRAM']]],
['网络话题','评论区两个人吵得不可开交，你觉得双方都很离谱。你会？',[
['写一篇小作文逐条分析两边的观点','YAPP','BOSS'],['阴阳一句：“二位可以组队参加辩论赛。”','SALT','FLEX'],['围观，不掺和，瓜比较重要','FAKE','DULL'],['加入并提出一套声势浩大的歪理','FLEX','WILD']]],
['真实社交','聚会上有人讲了冷笑话，所有人都没笑。你会？',[
['捧场笑一声，给对方台阶','HYPE','FAKE'],['直说：“你这个梗真不太行。”','SALT','DULL'],['接着他的设定编下去，试着救场','DRAM','JOKE'],['没注意到冷场，继续吃饭','DUMB','NPCS']]],
['真实社交','老板说：“公司就像一个大家庭。”你第一反应是？',[
['“我在家一般不干活。”','SALT','WHAT'],['认真点头，表示认同','NPCS','FAKE'],['“爸，这个月生活费什么时候发？”','JOKE','DRAM'],['回去把原话发给朋友吐槽','DULL','SALT']]],
['真实社交','第一次见面的人开了个冒犯你的玩笑。你会？',[
['直接说：这个玩笑不太合适','NORM','DULL'],['反过来用同样的力度调侃他','SALT','FLEX'],['尴尬笑一下，不想破坏气氛','AWKS','FAKE'],['把话题拐去一个不针对人的荒诞设定','WHAT','HYPE']]],
['真实社交','朋友聚会突然安静了十秒。你会？',[
['安静也挺好的，继续待着','DULL','NPCS'],['主动找个大家都能聊的话题','HYPE','NORM'],['突然说：“刚才是谁按了暂停键？”','WHAT','JOKE'],['模仿记者现场调查冷场原因','DRAM','WILD']]],
['真实社交','朋友在群里说：“今天被领导骂了。”你最可能？',[
['先问他还好吗，要不要聊聊','HYPE','NORM'],['“你们领导这么有空？我也想被关注。”','SALT','AWKS'],['立刻发一个夸张的爆笑表情包','MEME','AWKS'],['开始认真分析他为什么被骂','BOSS','NPCS']]],
['真实社交','朋友说：“我昨天把手机掉火锅里了。”你会追问？',[
['“还能用吗？人没事吧？”','NORM','DULL'],['“手机现在算锅底还是涮品？”','WHAT','DUMB'],['“你第一反应不会是拍视频吧？”','SALT','MEME'],['“先别急，我给你从头讲讲防水等级。”','YAPP','BOSS']]],
['真实社交','你看别人讲笑话，讲完还解释三遍，现场更尴尬。你觉得？',[
['解释清楚是好事，至少信息准确','NPCS','YAPP'],['不如停下来，让笑点自然过去','HYPE','DULL'],['我也有过这种情况，太真实了','AWKS','JOKE'],['观众不笑？那就再加上表演和音效','AWKS','DRAM']]],
['真实社交','有人模仿朋友口音，大家笑了，但被模仿者明显不舒服。你会？',[
['提醒大家别拿他开这种玩笑','NORM','HYPE'],['改成模仿自己，转移笑点','JOKE','DRAM'],['先陪笑，免得空气凝固','FAKE','NPCS'],['改演一段完全虚构的外星人对话','WILD','MEME']]],
['荒诞脑洞','一只猫突然用普通话对你说：“我观察你很久了。”你会？',[
['“你会说话？！”','DUMB','NORM'],['“我真的没带吃的。”','WHAT','SALT'],['“观察报告写完了吗？给我看看。”','BOSS','FLEX'],['开始跟它讨论猫族统治世界的计划','WILD','DRAM']]],
['荒诞脑洞','银行说：“你上辈子的贷款还没还完。”你会？',[
['“你有什么证据证明是我？”','NORM','BOSS'],['“那我上辈子买的东西在哪？”','WHAT','SALT'],['“孟婆汤能抵扣利息吗？”','MEME','DUMB'],['“不好意思，我要先确认这是不是诈骗。”','NPCS','DULL']]],
['荒诞脑洞','有人认真说：“我觉得雨伞抄袭了猫的尾巴。”你会？',[
['解释：两者构造原理不同','NORM','DULL'],['“那猫申请过外观专利吗？”','SALT','FLEX'],['直接扮演法官，要求双方出庭','WILD','DRAM'],['“你是不是昨天没睡好？”','AWKS','DUMB']]],
['网络话题','如果世界上突然没人懂笑话，只剩你懂，你会？',[
['照常生活，不是非得讲笑话','DULL','NPCS'],['四处讲笑话，试着把大家逗笑','HYPE','JOKE'],['宣布自己是最后一位喜剧大师','FLEX','DRAM'],['写一本三百页的《人类幽默消失研究》','YAPP','BOSS']]]
];
const $=id=>document.getElementById(id),key='xgpy-quiz-v10';
let idx=0,answers=Array(Q.length).fill(null),current=null,report='';
function persist(){try{localStorage.setItem(key,JSON.stringify({idx,answers}))}catch{}}
function clear(){try{localStorage.removeItem(key)}catch{}$('resume-box').classList.add('hide')}
function view(id){['home','quiz','result'].forEach(k=>$(k).classList.toggle('hide',k!==id));window.scrollTo({top:0,behavior:'instant'})}
function render(){let q=Q[idx];$('progress-label').textContent=`第 ${idx+1} / ${Q.length} 题`;$('progress').style.width=`${idx/Q.length*100}%`;$('qnum').textContent=`${q[0]} · ${String(idx+1).padStart(2,'0')} / 20`;$('qtitle').textContent=q[1];$('options').replaceChildren();q[2].forEach((o,j)=>{let b=document.createElement('button');b.className='option'+(answers[idx]===j?' selected':'');b.setAttribute('aria-pressed',String(answers[idx]===j));let mark=document.createElement('span');mark.className='letter';mark.textContent='ABCD'[j];let body=document.createElement('span');body.textContent=o[0];b.append(mark,body);b.onclick=()=>{answers[idx]=j;persist();render()};$('options').appendChild(b)});$('prev').disabled=idx===0;$('next').disabled=answers[idx]===null;$('next').textContent=idx===19?'查看我的人格':'下一题'}
function compute(a){
 const keys=Object.keys(T),s=Object.fromEntries(keys.map(k=>[k,0])),expected=Object.fromEntries(keys.map(k=>[k,0])),variance=Object.fromEntries(keys.map(k=>[k,0]));
 Q.forEach((q,i)=>{const options=q[2];for(const k of keys){const possible=options.map(o=>(o[1]===k?2:0)+(o[2]===k?1:0)),mean=possible.reduce((x,y)=>x+y,0)/4;expected[k]+=mean;variance[k]+=possible.reduce((x,y)=>x+(y-mean)**2,0)/4}if(Number.isInteger(a[i])&&a[i]>=0&&a[i]<4){const o=options[a[i]];s[o[1]]+=2;s[o[2]]+=1}});
 // Normalize for unequal opportunities in the authored question bank.
 // These are relative quiz affinities, not population probabilities or ability scores.
 const affinity=Object.fromEntries(keys.map(k=>[k,(s[k]-expected[k])/Math.sqrt(variance[k]+1)]));
 const sorted=keys.sort((a,b)=>affinity[b]-affinity[a]||s[b]-s[a]||a.localeCompare(b));return{sorted,s,affinity,primary:sorted[0],secondary:sorted[1]};
}
function results(){current=compute(answers);let p=current.primary,n=current.secondary,d=T[p],sub=T[n];$('type-code').textContent=p;$('type-name').textContent=d[0];$('type-hook').textContent=d[1];$('type-desc').textContent=d[2];$('strength').textContent=d[3]+' '+d[5];$('watchout').textContent=d[4];$('advice').textContent=`你的附属人格是 ${n} · ${sub[0]}。${sub[2]}`;$('formats').replaceChildren();['主人格 · '+p+' · '+d[0],'附属人格 · '+n+' · '+sub[0]].forEach(t=>{const e=document.createElement('span');e.className='tag';e.textContent=t;$('formats').append(e)});$('dimensions').replaceChildren();[p,n].forEach((k,i)=>{const block=document.createElement('div');block.className='dimension';let top=document.createElement('div');top.className='dimension-top';top.textContent=`${i===0?'主人格':'附属人格'} · ${k} · ${T[k][0]}`;block.append(top);$('dimensions').append(block)});report=`XGPY｜我的搞笑人格：${p} · ${d[0]}\n${d[1]}\n${d[2]}\n被动技能：${d[3]}\n附属人格：${n} · ${sub[0]}\n你是什么搞笑人格？ https://xgpy.net`;clear();view('result')}
function reset(){idx=0;answers=Array(Q.length).fill(null);persist();view('quiz');render()}
function makeCard(){const c=document.createElement('canvas');c.width=1080;c.height=1440;const x=c.getContext('2d'),p=current.primary,d=T[p];x.fillStyle='#11131c';x.fillRect(0,0,1080,1440);const g=x.createRadialGradient(850,100,10,850,100,850);g.addColorStop(0,'#36503a');g.addColorStop(1,'#11131c');x.fillStyle=g;x.fillRect(0,0,1080,1000);x.fillStyle='#c6ff86';x.font='bold 52px sans-serif';x.fillText('XGPY · 笑格屁呀',80,125);x.font='29px sans-serif';x.fillStyle='#d7d5df';x.fillText('你是什么搞笑人格？',80,220);x.fillStyle='#c6ff86';x.font='bold 180px sans-serif';x.fillText(p,70,470);x.font='bold 100px sans-serif';x.fillStyle='#ffffff';x.fillText(d[0],80,610);x.fillStyle='#c6ff86';x.font='bold 48px sans-serif';x.fillText(d[1],80,715);x.font='36px sans-serif';x.fillStyle='#dddce4';wrap(x,d[2],80,810,920,60);x.fillStyle='#ffffff';x.font='bold 39px sans-serif';x.fillText('附属人格：'+current.secondary+' · '+T[current.secondary][0],80,1080);x.fillStyle='#b9bec8';x.font='32px sans-serif';wrap(x,'被动技能：'+d[3],80,1170,900,51);x.fillStyle='#c6ff86';x.font='bold 29px sans-serif';x.fillText('XGPY｜测完别当真，发给朋友才是真',80,1360);return c}
function wrap(ctx,str,x,y,w,h){let line='';for(const ch of str){if(ctx.measureText(line+ch).width>w&&line){ctx.fillText(line,x,y);y+=h;line=''}line+=ch}if(line)ctx.fillText(line,x,y)}
$('start').onclick=reset;$('restart').onclick=()=>{clear();reset()};$('resume').onclick=()=>{view('quiz');render()};$('prev').onclick=()=>{if(idx>0){idx--;persist();render()}};$('next').onclick=()=>{if(answers[idx]===null)return;if(idx===Q.length-1)results();else{idx++;persist();render()}};$('again').onclick=reset;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(report);$('copy-status').textContent='已复制，去群里认领人格吧。'}catch{$('copy-status').textContent='复制失败，请手动选择结果内容。'}};
$('download').onclick=()=>{try{makeCard().toBlob(blob=>{if(!blob)return;let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=`XGPY-${current.primary}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);$('copy-status').textContent='分享卡已生成。'},'image/png')}catch{$('copy-status').textContent='当前浏览器无法生成图片。'}};
try{let saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&Array.isArray(saved.answers)&&saved.answers.length===Q.length){const count=saved.answers.filter(x=>Number.isInteger(x)&&x>=0&&x<4).length;if(count){answers=saved.answers.map(x=>Number.isInteger(x)&&x>=0&&x<4?x:null);idx=Math.min(19,Math.max(0,Number(saved.idx)||0));$('resume-note').textContent=`已完成 ${count}/20 题，从第 ${idx+1} 题继续。`;$('resume-box').classList.remove('hide')}}}catch{}
window.XGPY_TEST={questions:Q,types:T,compute};
})();
