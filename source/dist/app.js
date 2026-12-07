
'use strict';

let locale = (() => { try { return localStorage.getItem('mytreat-language') === 'zh' ? 'zh' : 'en'; } catch { return 'en'; } })();
const translations = {"Create": "制作礼券", "My coupons": "我的礼券", "Emails": "邮件", "Email service connected": "邮件服务已连接", "Preview mode · No email sent": "预览模式 · 邮件仅供预览", "A little treat,": "把一点小心意，", "just for you.": "送给特别的你。", "You make the plans. They pick the fun.": "你安排好心意，把选择留给对方。", "Preview the surprise": "体验收礼的惊喜", "Your note": "留句话", "The experience": "一起做什么", "The look": "装扮一下", "Draft saved": "草稿已保存", "Back": "上一步", "Continue": "下一步", "Create invitation": "制作这份邀请", "Live preview": "实时预览", "Envelope": "信封", "Coupon": "礼券", "A little note. A lovely surprise.": "把想说的话，藏进一封小惊喜。", "One little coupon. Time together.": "一张小小礼券，换一段一起的时光。", "Who is your treat for?": "这份小心意，想送给谁？", "Good company is reason enough.": "想和你待在一起，就是最好的理由。", "To": "送给", "From": "来自", "Title": "给这张礼券起个名字", "Their name": "对方怎么称呼", "Your name": "你的名字", "Personal note": "留一句话", "Make it your own": "写下你的心意", "You plan and cover the costs. They choose the fun.": "安排和花费交给你，开心的方式让对方选。", "An Invitation": "一份小邀请", "My Treat": "这次我请", "Time Together": "一起的时光", "Your Happiness, Sponsored by Me": "本次快乐由我赞助", "Permission to Steal My Day": "准许你占用我的一天", "An Official Invitation to Do Nothing Useful": "正经邀请你不务正业", "Let’s Make a Day Ours": "想把某一天，写成我们", "A few ways to make our day.": "给我们的一天，添点小期待。", "Offer the experiences you would love to arrange.": "选几件你愿意安排的事，等对方来挑。", "Yummy Dinner": "好好吃一顿", "Movie Night": "电影之夜", "Game Time": "一起玩游戏", "A Little Getaway": "短途出逃", "Surprise Me": "给我一个惊喜", "Something delicious, together": "找点好吃的，慢慢聊", "A movie and your favorite company": "好电影，也要和喜欢的人一起看", "A little friendly competition": "来一场轻松的较量", "A break from the everyday": "暂时离开日常，换个地方走走", "Leave the surprise to your host": "具体安排保密，期待就好", "Validity": "有效期", "Within one week": "一周内", "Within one month": "一个月内", "No expiry": "长期有效", "Starts when you create the invitation. Any day of the week works.": "从制作当天开始计算，周几见面都可以。", "Your email": "你的通知邮箱", "You handle the plans and costs. Both of you receive the details.": "由你负责安排和花费，确认后双方都会收到邮件。", "Wrap it your way.": "把心意，装扮成你喜欢的样子。", "A color, a little seal, a touch of you.": "挑个颜色，盖个小印章，就有了你的味道。", "Invitation style": "打开方式", "Dear you,": "亲爱的你，", "MY TREAT": "这次我请", "Color mood": "心情配色", "Butter Yellow": "奶油黄", "Coral Pink": "珊瑚粉", "Mint Green": "薄荷绿", "Lavender": "薰衣草紫", "A little seal": "一枚小印章", "With love": "一点喜欢", "A little sparkle": "一点闪光", "A little note": "一封心意", "An envelope unfolds, or a  Coupon gets stamped and torn. Try Preview the surprise.": "信封轻轻展开，礼券盖戳后沿虚线撕开。点「体验收礼的惊喜」看看吧。", "Used": "已开启", "JUST FOR YOU": "只送给你", "TEAR HERE": "沿此撕开", "All wrapped up.": "心意打包好了。", "This local file is a preview. Open the surprise to try the full experience. Shareable links require hosting.": "先打开惊喜，体验收礼的过程。分享给朋友需要运行网页服务。", "Copy your invitation link to share on WeChat, or open the surprise first.": "复制链接发给朋友，也可以先亲自打开这份惊喜。", "Invitation link": "邀请链接", "Copy link": "复制链接", "Open the surprise": "打开惊喜", "Demo Preview links contain the invitation details. Local previews are saved in this browser.": "预览礼券保存在当前浏览器中；连接邮件服务后可体验真实兑换。", "Invitation link copied.": "邀请链接已复制。", "Select and copy the link manually.": "请选中链接，手动复制。", "YOUR LITTLE COLLECTION": "珍藏的小期待", "Keep the good times": "把好时光，", "close.": "好好收着。", "A little collection of things to look forward to.": "这里，都是值得期待的见面。", "Received": "我收到的", "Sent": "我送出的", "Valid": "待兑换", "Redeemed": "已兑换", "Expired": "已过期", "View / Share invitation": "查看 / 分享邀请", "View details": "查看详情", "View coupon": "查看礼券", "Choose my experience": "选择我的活动", "Open a sample invitation": "打开一张示例礼券", "No valid coupons here yet.": "还没有待兑换的礼券。", "No redeemed coupons here yet.": "还没有已兑换的礼券。", "No expired coupons here yet.": "还没有已过期的礼券。", "Your wallet is saved in this browser. Live invitations use the connected email service.": "卡包保存在当前浏览器中，在线礼券通过已连接的邮件服务发送通知。", "A LITTLE SOMETHING FOR YOU": "有一份心意，等你打开", "Something lovely is waiting inside.": "里面藏着一段值得期待的时光。", "Open invitation": "打开邀请", "Open your invitation": "打开这份邀请", "Take your time. Your invitation will be saved in your wallet.": "慢慢看，这份邀请会为你保存在卡包里。", "A LITTLE MEMORY": "一份小小回忆", "This invitation has expired.": "这份邀请已经过期了。", "Back to my coupons": "返回我的礼券", "Saved to your wallet": "已放进你的卡包", "Your pick. What’s it gonna be?": "这次见面，想怎么过？", "Give me a little outfit hint.": "给我一点穿搭暗示。", "For both of you. Something from your own wardrobe is perfect.": "这是两个人的穿搭约定，衣柜里现成的就很好。", "Casual": "日常舒服一点", "Dress Up": "精心打扮一下", "Anything Goes": "自由发挥", "When works for you?": "什么时候见？你来挑。", "Pick a day, or work it out together later.": "先挑个日子，也可以之后再一起商量。", "Let’s figure it out later": "之后一起商量", "Pick a date": "先挑个日子", "Suggested date · To be confirmed together": "心仪日期 · 最后再一起确认", "Your invitation details": "这份邀请的小约定", "Plans & costs": "安排与花费", "Use": "使用次数", "Once · Redeemed when you confirm your choices": "一次 · 确认选择后即兑换", "Your email for the details": "留个邮箱，收下见面安排", "Demo  generates previews when no email service is connected.": "未连接邮件服务时，可在「邮件」里查看通知预览。", "Anything else they should know?": "还有什么想告诉对方？", "Optional": "选填", "Food preferences, a film you love…": "比如不吃的食物、想看的电影……", "Redeem my treat": "就这样约定吧", "Save it for later": "先收好，晚点再选", "A little invitation. A memory in the making.": "从一份小邀请，开始下一段好时光。", "Experience": "一起做什么", "Dress code": "穿搭约定", "Date": "见面时间", "Note": "补充留言", "Not selected": "还没选", "We will arrange it together": "之后一起商量", "Preview only. No email has been sent.": "这是邮件预览，尚未发送真实邮件。", "Queued": "等待发送", "Retrying": "正在重试", "Accepted by email provider": "邮件服务商已接收", "Failed — check the server email settings": "发送失败，请检查邮件配置", "Sender": "赠送者", "Receiver": "接收者", "Refresh email status": "刷新发送状态", "Good times ahead.": "好啦，开始期待见面吧。", "Your treat has been redeemed.": "这份礼券已经兑换成功。", "Email details": "邮件详情", "Preview only — no email sent": "邮件预览 · 尚未实际发送", "Queued for delivery": "等待发送", "Delivery is retrying": "正在重试发送", "Accepted by the email provider": "邮件服务商已接收", "Delivery failed — check server settings": "发送失败，请检查邮件配置", "THE INVITATION, CONFIRMED": "见面的小约定，已确认", "Your plans,": "我们的安排，", "all together.": "都在这里。", "A copy of the details for both of you.": "一份见面安排，两个人都收到。", "Email details · Each redemption creates two copies. Live delivery status is shown when the email service is connected.": "每次兑换都会为双方生成通知，连接邮件服务后可查看发送状态。", "SENDER": "赠送者", "RECEIVER": "接收者", "Sender email unavailable in this preview": "此预览未提供赠送者邮箱", "Your host covers all plans and costs. Confirm the date together. Here is to new memories.": "安排和花费都有着落，日期再一起确认。期待你们的新回忆。", "View redeemed coupon": "查看已兑换礼券", "Redeem an invitation to see both email copies here.": "兑换一张礼券后，这里会显示双方的邮件。", "Try a sample invitation": "体验一张示例礼券", "Shall we make it a plan?": "那就这样约定？", "Confirm to redeem your treat. You can finalize the suggested date together.": "确认后就完成兑换啦，具体日期还可以再一起商量。", "Confirm my choices": "确认我的选择", "Add both names and a title.": "请填写双方称呼和礼券名称。", "Choose at least one experience.": "至少选一项你愿意安排的活动吧。", "Choose a validity period.": "请选择有效期。", "Add a valid email under The experience.": "请在「一起做什么」中填写有效的通知邮箱。", "This coupon is expired or already redeemed.": "这张礼券已经过期或兑换过了。", "Choose an experience first.": "先选一项活动吧。", "Choose your shared  dress code": "再选一下两个人的穿搭约定吧。", "Choose a date within the validity period.": "请选择有效期内的日期。", "Enter a valid recipient email.": "请填写有效的收件邮箱。", "The email server is unavailable. Please try again.": "暂时连接不上邮件服务，请稍后再试。", "Unable to complete your request.": "暂时没能完成，请再试一次。", "This invitation link is incomplete. Ask your friend to share it again.": "邀请链接不完整，请让朋友重新分享一次。", "Storage is unavailable. Keep this page open to retain your changes.": "暂时无法保存，请先保持这个页面打开。", "Please check the invitation, email, choices and validity dates.": "请检查邀请信息、邮箱和所选日期是否填写正确。", "Invitation not found.": "暂时找不到这份邀请。", "Unable to save your request. Please try again.": "暂时没能保存，请再试一次。", "Close": "关闭", "MyTreat home": "MyTreat 首页", "Main navigation": "主导航", "Creation steps": "制作步骤", "Title suggestions": "标题灵感", "Note suggestions": "赠言灵感"};
function t(text, language = locale) { return language === 'zh' ? translations[text] || text : text; }
function localizeText(text, language) {
 const value = text.trim();
 if (language !== 'zh') return text;
 if (translations[value]) return text.replace(value, translations[value]);
 const patterns = [
  [/^Valid until\s+(.*)$/, m => '有效至 ' + m[1]],
  [/^a little invitation from (.*)$/, m => '来自 ' + m[1] + ' 的小邀请'],
  [/^FOR (.*?) · FROM (.*)$/, m => '送给 ' + m[1] + ' · 来自 ' + m[2]],
  [/^FROM (.*?) · FOR (.*)$/, m => '来自 ' + m[1] + ' · 送给 ' + m[2]],
  [/^(.*), a little invitation for you\.$/, m => m[1] + '，有一份邀请想送给你。'],
  [/^From (.*?)  has a little something for you\.$/, m => m[1] + ' 为你准备了一点小心意。'],
  [/^Pick one\. Plans and costs are on  (.*)\.$/, m => '选你喜欢的就好，安排和花费交给 ' + m[1] + '。'],
  [/^(.*)  covers all planning and costs$/, m => m[1] + ' 负责安排与全部花费'],
  [/^(.*)  takes care of it$/, m => '交给 ' + m[1] + ' 就好'],
  [/^(.*) \(suggested, to be confirmed\)$/, m => m[1] + '（意向日期，待一起确认）'],
  [/^(.*), your invitation has been redeemed$/, m => m[1] + '，你们的见面安排已确认'],
  [/^To: (.*)$/, m => '收件邮箱：' + m[1]],
  [/^Created: (.*)$/, m => '确认时间：' + m[1]],
  [/^(Sender|Receiver): (.*)$/, m => t(m[1], language) + '：' + t(m[2], language)],
  [/^(.*?)\. You can always get in touch with  (.*?)  to make a new plan\.$/, m => localizeText(m[1], language) + '。还可以联系 ' + m[2] + '，再约一次。'],
  [/^To (.*)$/, m => '送给 ' + m[1]],
  [/^From (.*)$/, m => '来自 ' + m[1]]
 ];
 for (const [pattern, replace] of patterns) {
  const match = value.match(pattern);
  if (match) return text.replace(value, replace(match));
 }
 return text;
}
function ui(markup, language = locale) {
 const template = document.createElement('template');
 template.innerHTML = markup;
 const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
 const nodes = [];
 while (walker.nextNode()) nodes.push(walker.currentNode);
 for (const node of nodes) {
  if (node.parentElement?.closest('[data-user-content], textarea, .ticket h2, .ticket-message, .letter-insert strong, .letter-insert p, .gift-heading h1, .gift-heading > p, .mail-content > strong, .mail-content > p[data-note]')) continue;
  const email = node.parentElement?.closest('[data-email-language]');
  node.textContent = localizeText(node.textContent, email?.dataset.emailLanguage || language);
 }
 template.content.querySelectorAll('[aria-label], [placeholder]').forEach(element => {
  for (const attribute of ['aria-label','placeholder']) if(element.hasAttribute(attribute)) element.setAttribute(attribute,t(element.getAttribute(attribute),language));
 });
 return template.innerHTML;
}
function changeLanguage(next) {
 if (next === locale) return;
 const old = locale;
 locale = next;
 try { localStorage.setItem('mytreat-language', locale); } catch {}
 for (const field of ['title','message']) {
  const presets = field === 'title' ? titlePresets : messagePresets;
  const index = presets.findIndex(value => draft[field] === t(value,old));
  if(index >= 0) draft[field] = t(presets[index]);
 }
 draft.locale = locale;
 if (current && !current.redeemed) {
  saveSelection();
  current.selection.locale = locale;
 }
 persist();
 render();
}

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',arrow:'M4 12h16m-6-6 6 6-6 6',mail:'M3 5h18v14H3z M3 5l9 8 9-8',wallet:'M3 6h17v15H3z M3 6V3h14v3 M15 11h6v5h-6z',spark:'m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z',dinner:'M5 2v7m-3-7v5a3 3 0 0 0 6 0V2M5 10v12M18 22V2c-5 4-5 11 0 11',game:'M7 7h10c4 0 6 12 3 13-2 1-4-4-5-4H9c-1 0-3 5-5 4C1 19 3 7 7 7Zm0 3v5m-2-2.5h4m7-2h.1m2 3h.1',park:'M12 19V3m-8 9h16M6 6l12 12M6 18 18 6M6 22l6-9 6 9M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',movie:'M3 6h18v15H3zM3 6l2-4h17l-1 4M7 2l-2 4m8-4-2 4m8-4-2 4M3 11h18',tour:'m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3V5Zm6-3v17m6-14v17',check:'m5 12 4 4L20 5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v6l4 2',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',copy:'M8 8h13v13H8z M16 8V3H3v13h5',shirt:'m8 3-6 4 3 5 3-2v12h8V10l3 2 3-5-6-4c-1 4-7 4-8 0Z',plus:'M12 4v16M4 12h16',close:'m5 5 14 14M5 19 19 5'};
function icon(n,size=18){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]||icons.spark}"/></svg>`}
const activities = [
 {id:'dinner', en:'Yummy Dinner', cn:'Something delicious, together'},
 {id:'movie', en:'Movie Night', cn:'A movie and your favorite company'},
 {id:'game', en:'Game Time', cn:'A little friendly competition'},
 {id:'tour', en:'A Little Getaway', cn:'A break from the everyday'},
 {id:'surprise', en:'Surprise Me', cn:'Leave the surprise to your host'}
];
const titlePresets = ['An Invitation', 'My Treat', 'Time Together'];
const messagePresets = ['Your Happiness, Sponsored by Me', 'Permission to Steal My Day', 'An Official Invitation to Do Nothing Useful', 'Let’s Make a Day Ours'];
const validityOptions = {week:'Within one week', month:'Within one month', forever:'No expiry'};
const dresses = ['Casual', 'Dress Up', 'Anything Goes'];
const palettes = [
 {name:'Butter Yellow', paper:'#FFEAA5', accent:'#78629E'},
 {name:'Coral Pink', paper:'#FFCDD5', accent:'#78629E'},
 {name:'Mint Green', paper:'#C9F1E5', accent:'#78629E'},
 {name:'Lavender', paper:'#E8D5FF', accent:'#78629E'}
];
const day=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)};
const newDraft = () => ({sender:'Yujia', receiver:'Alex', senderEmail:'', locale, title:t('An Invitation'), message:t('Your Happiness, Sponsored by Me'), validity:'month', activities:activities.map(a=>a.id), format:'ticket', theme:'ticket', palette:1, stamp:'heart'});
function expiryFrom(startDate, validity) {
 if (validity === 'forever') return null;
 const date = new Date(startDate + 'T00:00:00Z');
 if (validity === 'week') date.setUTCDate(date.getUTCDate() + 7);
 else {
  const originalDay = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + 1);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth()+1, 0)).getUTCDate();
  date.setUTCDate(Math.min(originalDay, lastDay));
 }
 return date.toISOString().slice(0,10);
}
function expiryText(c) {
 return c.expiresOn ? 'Valid until  ' + c.expiresOn + ' 23:59 (UTC+8)' : 'No expiry';
}
function issueCoupon(source) {
 const issuedOn = day();
 return {...JSON.parse(JSON.stringify(source)), id:uid(), issuedOn, expiresOn:expiryFrom(issuedOn, source.validity)};
}
function migrateCoupon(c) {
 const result = {...c};
 result.format = c.format || (c.theme === 'ticket' ? 'ticket' : 'envelope');
 result.validity = c.validity || 'month';
 if (!Object.hasOwn(c, 'expiresOn')) result.expiresOn = c.useUntil || c.deadline || null;
 result.activities = [...new Set((c.activities || activities.map(a=>a.id)).map(id=>id==='park'?'surprise':id))];
 if (result.selection) {
  result.selection = {...result.selection};
  if (result.selection.activity === 'park') result.selection.activity = 'surprise';
  const oldDress = result.selection.dress || '';
  if (oldDress.includes('·')) result.selection.dress = oldDress.startsWith('Casual')?'Casual':oldDress.startsWith('A Little Dressy')?'Dress Up':'Anything Goes';
 }
 delete result.budget;
 delete result.deadline;
 delete result.useUntil;
 return result;
}
let memory={};try{memory=JSON.parse(localStorage.getItem('my-treat-en-v4')||'{}')||{}}catch{}
let draft = {...newDraft(), ...memory.draft};
if (memory.draft && !memory.draft.validity) {
 draft = {...newDraft(), ...memory.draft, validity:'month'};
 draft.format = memory.draft.theme==='ticket'?'ticket':'envelope';
 draft.activities = migrateCoupon(memory.draft).activities;
 if(draft.title === 'A little weekend,\njust for you.') draft.title = titlePresets[0];
 if(draft.message.includes('see you this weekend')) draft.message = messagePresets[0];
}
draft.locale = locale;
delete draft.budget; delete draft.deadline; delete draft.useUntil;
let coupons = Array.isArray(memory.coupons) ? memory.coupons.map(migrateCoupon) : [];
let mails = Array.isArray(memory.mails) ? memory.mails.map(mail=>({...mail, coupon:migrateCoupon(mail.coupon)})) : [];
let view='create',step=0,previewType=draft.format,filter='Valid',walletType='received',current=null,opened=false,toastTimer;
let emailConnected = false;
let pageTransition = true;
let claimReveal = false;
function persist(){try{localStorage.setItem('my-treat-en-v4',JSON.stringify({draft,coupons,mails}))}catch{toast('Storage is unavailable. Keep this page open to retain your changes.')}}
function status(c){return c.redeemed?'Redeemed':c.expiresOn && c.expiresOn<day()?'Expired':'Valid'}
function palette(c){return palettes[c.palette]||palettes[0]}
function themeStyle(c){let p=palette(c);return `--envelope:${p.paper};--accent:${p.accent}`}
function toast(t){$('#toast').textContent=localizeText(t,locale);$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function uid(){return crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)}
function sample(){return {...issueCoupon(draft), sample:true, senderEmail:draft.senderEmail || 'sender@example.com'}}
function go(v){view=v;pageTransition=true;render();window.scrollTo({top:0,behavior:'smooth'})}
function envelope(c){return `<div class="envelope theme-${esc(c.theme)}" style="${themeStyle(c)}"><div class="letter-insert"><span>MY TREAT</span><strong>${esc(c.title)}</strong><p>${esc(c.message)}</p></div><div class="flap"></div><div class="envelope-front"></div><div class="stamp">${icon(c.stamp,24)}<span>MY TREAT</span></div><div class="seal">${icon(c.stamp,23)}</div><div class="to">To ${esc(c.receiver)}</div><div class="from">a little invitation from ${esc(c.sender)}</div></div>`}
function ticket(c){return `<div class="ticket theme-${esc(c.theme)}" style="${themeStyle(c)}"><div class="ticket-top"><span class="ticket-label">MY TREAT</span><h2>${esc(c.title).replace(/\n/g,'<br>')}</h2><p>FOR ${esc(c.receiver)} · FROM ${esc(c.sender)}</p></div><div class="used-stamp" aria-hidden="true">Used</div><div class="ticket-body"><p class="ticket-message">${esc(c.message)}</p><div class="ticket-bottom">${icon(c.stamp,16)}</div></div><div class="ticket-stub"><span>JUST FOR YOU</span><span>TEAR HERE</span></div></div>`}
function atmosphere() {
 const flower = '<svg class="sea-flower CLASS" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M62 23C44 4 17 12 19 37C20 59 58 63 66 80C73 96 33 86 15 100C-5 116 7 142 31 140C53 138 67 109 83 114C98 119 65 150 71 173C78 198 107 195 112 173C118 150 101 126 117 118C132 110 145 146 168 144C193 142 194 112 171 104C149 96 125 105 124 90C123 75 163 71 171 49C180 25 154 9 136 28C120 45 117 79 100 78C83 77 78 40 62 23Z"/><circle cx="99" cy="98" r="7"/></svg>';
 return `<div class="sea-atmosphere" aria-hidden="true">${flower.replace('CLASS','flower-one')}${flower.replace('CLASS','flower-two')}<i class="bubble"></i><i class="bubble"></i><i class="bubble"></i><i class="bubble"></i></div>`;
}
function render() {
 const content = view==='create' ? creator() : view==='wallet' ? wallet() : view==='mail' ? mailbox() : receiver();
 document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
 $('#app').innerHTML = ui(`<header>
  <button class="brand" data-go="create" aria-label="MyTreat home"><span class="brand-icon">${icon('heart',21)}</span><span><strong>MyTreat</strong></span></button>
  <nav aria-label="Main navigation">
   <button data-go="create" class="${view==='create'?'active':''}">Create</button>
   <button data-go="wallet" class="${view==='wallet'?'active':''}">My coupons</button>
   <button data-go="mail" class="${view==='mail'?'active':''}" aria-label="Emails">${icon('mail',15)} <span>Emails</span></button>
  </nav>
 <div class="language-picker" role="group" aria-label="Language / 语言"><button data-language="en" aria-pressed="${locale==='en'}">English</button><button data-language="zh" aria-pressed="${locale==='zh'}">中文</button></div>
 </header>
 <main class="${pageTransition?'enter':''}">${content}<footer>${emailConnected?'Email service connected':'Preview mode · No email sent'}</footer></main>`);
 pageTransition = false;
 claimReveal = false;
 bind();
}

function creator() {
 return `<div class="intro"><div><h1>A little treat, <em>just for you.</em></h1><p>You make the plans. They pick the fun.</p></div>
 <button class="text-btn" id="sample">${icon('eye',16)} Preview the surprise ${icon('arrow',14)}</button></div>
 <div class="workspace"><section class="editor">
 <div class="steps" role="tablist" aria-label="Creation steps">${['Your note','The experience','The look'].map((text,index)=>`<button role="tab" aria-selected="${step===index}" class="${step===index?'active':''}" data-step="${index}">${text}</button>`).join('')}</div>
 <div class="form-content">${step===0?heartForm():step===1?experienceForm():appearanceForm()}</div>
 <div class="editor-footer"><small>${icon('check',12)} Draft saved</small><div>${step>0?'<button class="btn" id="prev">Back</button>':''}<button class="btn primary" id="next">${step<2?'Continue':'Create invitation'} ${icon('arrow',15)}</button></div></div>
 </section><aside class="preview"><div class="preview-top"><span>Live preview</span><div class="toggle"><button data-preview="envelope" class="${previewType==='envelope'?'active':''}">Envelope</button><button data-preview="ticket" class="${previewType==='ticket'?'active':''}">Coupon</button></div></div>
 <div class="preview-stage"><div id="preview-art" style="width:100%;display:flex;justify-content:center">${previewType==='envelope'?envelope(draft):ticket(draft)}</div></div>
 <p class="preview-caption">${previewType==='envelope'?'A little note. A lovely surprise.':'One little coupon. Time together.'}</p></aside></div>`;
}

function inputField(label,name,value,type='text',extra=''){return `<label class="field"><span>${label}</span><input type="${type}" data-field="${name}" value="${esc(value)}" ${extra}></label>`}
function presetChoices(field, choices) {
 return `<div class="preset-options" aria-label="${field==='title'?'Title suggestions':'Note suggestions'}">${choices.map((text,index)=>`<button class="chip ${draft[field]===t(text)?'selected':''}" data-preset="${field}" data-index="${index}">${esc(t(text))}</button>`).join('')}</div>`;
}
function heartForm() {
 return `<h2 class="section-title">Who is your treat for?</h2><p class="hint">Good company is reason enough.</p>
 <div class="row">${inputField('To','receiver',draft.receiver,'text','maxlength="24" placeholder="Their name"')}${inputField('From','sender',draft.sender,'text','maxlength="24" placeholder="Your name"')}</div>
 ${inputField('Title','title',draft.title.replace(/\n/g,' '),'text','maxlength="70"')}${presetChoices('title',titlePresets)}
 <label class="field"><span>Personal note <span class="optional">Make it your own</span></span><textarea data-field="message" maxlength="240">${esc(draft.message)}</textarea></label>${presetChoices('message',messagePresets)}
 <div class="note">${icon('heart',15)}<span>You plan and cover the costs. They choose the fun.</span></div>`;
}

function experienceForm() {
 return `<h2 class="section-title">A few ways to make our day.</h2><p class="hint">Offer the experiences you would love to arrange.</p>
 <div class="chipset">${activities.map(a=>`<button class="chip ${draft.activities.includes(a.id)?'selected':''}" data-activity="${a.id}" aria-pressed="${draft.activities.includes(a.id)}">${icon(a.id,15)} ${a.en}</button>`).join('')}</div>
 <label class="field"><span>Validity</span><select data-field="validity">${Object.entries(validityOptions).map(([key,label])=>`<option value="${key}" ${draft.validity===key?'selected':''}>${label}</option>`).join('')}</select></label>
 <p class="hint">Starts when you create the invitation. Any day of the week works.</p>
 ${inputField('Your email','senderEmail',draft.senderEmail,'email','placeholder="you@example.com" maxlength="120"')}
 <div class="note">${icon('mail',15)}<span>You handle the plans and costs. Both of you receive the details.</span></div>`;
}
function appearanceForm(){return `<h2 class="section-title">Wrap it your way.</h2><p class="hint">A color, a little seal, a touch of you.</p><span class="field-label">Invitation style</span><div class="theme-grid">${[['envelope','Envelope','Dear you,','#FFEAB0'],['ticket','Coupon','MY TREAT','#E8D5FF']].map(([id,t,art,col])=>`<button class="theme ${draft.format===id?'selected':''}" data-format="${id}" aria-pressed="${draft.format===id}"><div class="theme-art" style="background:${col}">${art}</div>${t}</button>`).join('')}</div><span class="field-label">Color mood <span class="optional">${palette(draft).name}</span></span><div class="swatches">${palettes.map((p,i)=>`<button class="swatch ${draft.palette===i?'selected':''}" data-palette="${i}" style="background:${p.paper}" aria-label="${p.name}" aria-pressed="${draft.palette===i}"></button>`).join('')}</div><span class="field-label">A little seal</span><div class="chipset">${[['heart','With love'],['spark','A little sparkle'],['mail','A little note']].map(([id,t])=>`<button class="chip ${draft.stamp===id?'selected':''}" data-stamp="${id}" aria-pressed="${draft.stamp===id}">${icon(id,15)} ${t}</button>`).join('')}</div><p class="hint" style="margin-top:24px">An envelope unfolds, or a  Coupon gets stamped and torn. Try Preview the surprise.</p>`}
function validateDraft(){
 if(!draft.receiver.trim()||!draft.sender.trim()||!draft.title.trim())return 'Add both names and a title.';
 if(!draft.activities.length)return 'Choose at least one experience.';
 if(!Object.hasOwn(validityOptions,draft.validity))return 'Choose a validity period.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.senderEmail))return 'Add a valid email under The experience.';
 return '';
}
function encodeGift(c){const {senderEmail,selection,redeemed,claimed,role,...safe}=c;return btoa(Array.from(new TextEncoder().encode(JSON.stringify(safe)),b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function giftUrl(c){if(c.live)return location.origin+location.pathname+'#live='+encodeURIComponent(c.id);return (location.protocol==='file:'?location.href.split('#')[0]:location.origin+location.pathname)+'#gift='+encodeGift(c)}
function showDialog(html){const m=$('#modal');m.innerHTML=ui(`<button class="close" aria-label="Close">${icon('close',18)}</button>${html}`);m.querySelector('.close').onclick=()=>m.close();m.showModal()}
function share(c){showDialog(`<div class="success-mark">${icon('mail',25)}</div><h2>All wrapped up.</h2><p>${location.protocol==='file:'?'This local file is a preview. Open the surprise to try the full experience. Shareable links require hosting.':'Copy your invitation link to share on WeChat, or open the surprise first.'}</p><input class="link-input ${location.protocol==='file:'?'hidden':''}" aria-label="Invitation link" readonly value="${esc(giftUrl(c))}"><div class="toolbar"><button class="btn secondary" id="copy-link" ${location.protocol==='file:'?'disabled':''}>${icon('copy',15)} Copy link</button><button class="btn primary" id="try-gift">Open the surprise ${icon('arrow',14)}</button></div><div class="notice">Demo Preview links contain the invitation details. Local previews are saved in this browser.</div>`);$('#copy-link').onclick=async()=>{try{await navigator.clipboard.writeText(giftUrl(c));toast('Invitation link copied.')}catch{$('.link-input').select();toast('Select and copy the link manually.')}};$('#try-gift').onclick=()=>{$('#modal').close();current=c;opened=false;go('receive')}}
function wallet(){let list=coupons.filter(c=>walletType==='sent'?c.role==='sent':c.claimed).filter(c=>status(c)===filter);return `<div class="intro"><div><div class="eyebrow">YOUR LITTLE COLLECTION</div><h1>Keep the good times <em>close.</em></h1><p>A little collection of things to look forward to.</p></div><button class="btn primary" data-go="create">${icon('plus',15)} Create</button></div><div class="toggle" style="width:max-content"><button data-wallet="received" class="${walletType==='received'?'active':''}">Received</button><button data-wallet="sent" class="${walletType==='sent'?'active':''}">Sent</button></div><div class="view-tabs">${['Valid','Redeemed','Expired'].map(s=>`<button data-filter="${s}" class="${filter===s?'active':''}">${s} <small>${coupons.filter(c=>(walletType==='sent'?c.role==='sent':c.claimed)&&status(c)===s).length}</small></button>`).join('')}</div>${list.length?`<div class="wallet-grid">${list.map(c=>`<article class="wallet-card" style="${themeStyle(c)}"><div class="wallet-art"><span class="badge ${c.redeemed?'redeemed':status(c)==='Expired'?'expired':''}">${status(c)}</span><h2>${esc(c.redeemed?activities.find(a=>a.id===c.selection?.activity)?.en:c.title)}</h2>${icon(c.selection?.activity||c.stamp,48)}</div><div class="wallet-body"><p>${walletType==='sent'?'To '+esc(c.receiver):'From '+esc(c.sender)} · ${esc(expiryText(c))}</p><button class="btn secondary" data-coupon="${esc(c.id)}">${walletType==='sent'&&status(c)==='Valid'?'View / Share invitation':c.redeemed?'View details':status(c)==='Expired'?'View coupon':'Choose my experience'} ${icon('arrow',14)}</button></div></article>`).join('')}</div>`:`<div class="empty">${icon('wallet',38)}<p>No ${filter.toLowerCase()} coupons here yet.</p><button class="text-btn" id="sample">Open a sample invitation ${icon('arrow',15)}</button></div>`}<div class="notice">Your wallet is saved in this browser. Live invitations use the connected email service.</div>`}
function receiver(){if(!current)return '';const c=current;if(!opened&&!c.redeemed)return `<section class="recipient"><div class="eyebrow">A LITTLE SOMETHING FOR YOU</div><h1 class="recipient-heading">${esc(c.receiver)}, a little invitation for you.</h1><p class="recipient-sub">From ${esc(c.sender)}  has a little something for you.<br>Something lovely is waiting inside.</p><div class="open-stage" role="button" tabindex="0" aria-label="Open invitation" id="open-envelope">${c.format==='ticket'?ticket(c):envelope(c)}</div><button class="btn primary full" id="open-gift">Open your invitation ${icon('arrow',15)}</button><p class="receiver-bottom">Take your time. Your invitation will be saved in your wallet.</p></section>`;
if(c.redeemed)return redeemed(c);if(status(c)==='Expired')return `<section class="recipient"><div class="receive-card"><div class="eyebrow">A LITTLE MEMORY</div><h1 class="recipient-heading">This invitation has expired.</h1><p class="recipient-sub">${esc(expiryText(c))}. You can always get in touch with  ${esc(c.sender)}  to make a new plan.</p>${ticket(c)}<button class="btn secondary full" data-go="wallet" style="margin-top:20px">Back to my coupons</button></div></section>`;
const s=c.selection||{};return `<section class="recipient"><div class="eyebrow">${icon('check',13)} Saved to your wallet</div><div class="receive-card ${claimReveal?'claim-reveal':''}" style="${themeStyle(c)}"><div class="gift-heading"><div class="eyebrow">FROM ${esc(c.sender)} · FOR ${esc(c.receiver)}</div><h1>${esc(c.title).replace(/\n/g,'<br>')}</h1><p>${esc(c.message)}</p></div><section class="form-section"><h3>Your pick. What’s it gonna be?</h3><p class="hint">Pick one. Plans and costs are on  ${esc(c.sender)}.</p><div class="choice-grid">${activities.filter(a=>c.activities.includes(a.id)).map(a=>`<button class="choice ${s.activity===a.id?'selected':''}" data-select-activity="${a.id}" aria-pressed="${s.activity===a.id}">${icon(a.id,23)}<strong>${a.en}</strong><small>${a.cn}</small></button>`).join('')}</div></section><section class="form-section"><h3>Give me a little outfit hint.</h3><p class="hint">For both of you. Something from your own wardrobe is perfect.</p><div class="chipset">${dresses.map(d=>`<button class="chip ${s.dress===d?'selected':''}" data-dress="${esc(d)}" aria-pressed="${s.dress===d}">${esc(d)}</button>`).join('')}</div></section><section class="form-section"><h3>When works for you?</h3><p class="hint">Pick a day, or work it out together later.</p><div class="chipset"><button class="chip ${s.dateMode!=='now'?'selected':''}" data-date-mode="later">Let’s figure it out later</button><button class="chip ${s.dateMode==='now'?'selected':''}" data-date-mode="now">Pick a date</button></div>${s.dateMode==='now'?`<label class="field date-input"><span>Suggested date · To be confirmed together</span><input type="date" id="chosen-date" value="${esc(s.date||'')}" min="${day()}" ${c.expiresOn?`max="${esc(c.expiresOn)}"`:""}><small class="hint">${esc(expiryText(c))}</small></label>`:''}</section><div class="rules"><strong>${icon('clock',14)} Your invitation details</strong><dl><dt>Plans & costs</dt><dd> ${esc(c.sender)}  covers all planning and costs</dd><dt>Validity</dt><dd>${esc(expiryText(c))}</dd><dt>Use</dt><dd>Once · Redeemed when you confirm your choices</dd></dl></div><label class="field"><span>Your email for the details</span><input id="receiver-email" type="email" value="${esc(s.email||'')}" placeholder="you@example.com" maxlength="120"><small class="hint">Demo  generates previews when no email service is connected.</small></label><label class="field"><span>Anything else they should know?<span class="optional">Optional</span></span><textarea id="receiver-note" placeholder="Food preferences, a film you love…" maxlength="240">${esc(s.note||'')}</textarea></label><p id="receive-error" class="error" role="alert"></p><button class="btn primary full" id="redeem">Redeem my treat ${icon('arrow',15)}</button><button class="text-btn full" data-go="wallet" style="margin-top:10px">Save it for later</button></div><p class="receiver-bottom">A little invitation. A memory in the making.</p></section>`}
function summary(c){const s=c.selection||{};return `<div class="summary"><div><span>Experience</span><b>${esc(activities.find(a=>a.id===s.activity)?.en||'Not selected')}</b></div><div><span>Dress code</span><b>${esc(s.dress||'Not selected')}</b></div><div><span>Date</span><b>${s.dateMode==='now'?esc(s.date)+' (suggested, to be confirmed)':'We will arrange it together'}</b></div><div><span>Plans & costs</span><b>${esc(c.sender)}  takes care of it</b></div><div><span>Validity</span><b>${esc(expiryText(c))}</b></div>${s.note?`<div><span>Note</span><b data-user-content>${esc(s.note)}</b></div>`:''}</div>`}
function deliveryPanel(c) {
 if(!c.live)return '<p class="notice">Preview only. No email has been sent.</p>';
 const states=c.delivery||[{role:'sender',status:'queued'},{role:'receiver',status:'queued'}];
 const labels={queued:'Queued',retrying:'Retrying',accepted:'Accepted by email provider',failed:'Failed — check the server email settings'};
 return `<div class="note email-live"><span>${states.map(item=>`${item.role==='sender'?'Sender':'Receiver'}: ${labels[item.status]||'Queued'}`).join('<br>')}</span></div><button class="text-btn full" id="refresh-delivery">Refresh email status</button>`;
}
function redeemed(c) {
 return `<section class="recipient"><div class="receive-card"><div class="success-box"><div class="success-mark">${icon('check',28)}</div><h2>Good times ahead.</h2><p class="recipient-sub">Your treat has been redeemed.</p></div>${summary(c)}${deliveryPanel(c)}<div class="toolbar" style="margin-top:20px"><button class="btn secondary" data-go="wallet">My coupons</button><button class="btn primary" data-go="mail">Email details</button></div></div></section>`;
}

function mailDeliveryLabel(mail) {
 if(!mail.coupon.live)return 'Preview only — no email sent';
 const coupon=coupons.find(item=>item.id===mail.coupon.id);
 const state=coupon?.delivery?.find(item=>item.role===mail.role)?.status || 'queued';
 const labels={queued:'Queued for delivery',retrying:'Delivery is retrying',accepted:'Accepted by the email provider',failed:'Delivery failed — check server settings'};
 return labels[state] || 'Queued for delivery';
}
function mailbox(){return `<div class="intro"><div><div class="eyebrow">THE INVITATION, CONFIRMED</div><h1>Your plans, <em>all together.</em></h1><p>A copy of the details for both of you.</p></div></div><div class="mail-list"><div class="notice">Email details · Each redemption creates two copies. Live delivery status is shown when the email service is connected.</div>${mails.length?mails.slice().reverse().map(m=>`<details class="mail" data-email-language="${m.locale||m.coupon.locale||'en'}" open><summary>${icon('mail',18)} ${esc(m.toName)}, your invitation has been redeemed <span class="demo-tag">${m.role==='sender'?'SENDER':'RECEIVER'}</span></summary><div class="mail-meta">To: ${esc(m.toEmail||'Sender email unavailable in this preview')}<br>Created: ${esc(new Date(m.time).toLocaleString('en-GB',{timeZone:'Asia/Shanghai'}))} (UTC+8)</div><div class="mail-content"><p class="mail-status">${mailDeliveryLabel(m)}</p><strong>${esc(m.coupon.title)}</strong><p>${esc(m.coupon.sender)} → ${esc(m.coupon.receiver)}</p><p data-note style="white-space:pre-wrap">${esc(m.coupon.message)}</p>${summary(m.coupon)}<p>Your host covers all plans and costs. Confirm the date together. Here is to new memories.</p><button class="text-btn" data-coupon="${esc(m.coupon.id)}">View redeemed coupon ${icon('arrow',14)}</button></div></details>`).join(''):`<div class="empty">${icon('mail',38)}<p>Redeem an invitation to see both email copies here.</p><button class="btn secondary" id="sample">Try a sample invitation</button></div>`}</div>`}
function saveSelection(){if(!current.selection)current.selection={dateMode:'later'};persist()}
function refreshPreview(){const p=$('#preview-art');if(p)p.innerHTML=ui(previewType==='envelope'?envelope(draft):ticket(draft))}
function openGift() {
 const stage = $('.open-stage');
 if (!stage || stage.classList.contains('is-opening')) return;
 stage.classList.add('is-opening');
 $('#open-gift').disabled = true;
 const gift = current;
 setTimeout(() => {
  gift.claimed = true;
  if (!coupons.some(c=>c.id===gift.id)) coupons.push(gift);
  persist();
  if (view === 'receive' && current.id === gift.id) { opened=true; claimReveal=true; render(); }
 }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2450);
}
function attemptRedeem(){const s=current.selection||{};let error='';if(status(current)!=='Valid')error='This coupon is expired or already redeemed.';else if(!current.activities.includes(s.activity))error='Choose an experience first.';else if(!dresses.includes(s.dress))error='Choose your shared  dress code';else if(s.dateMode==='now'&&(!s.date||s.date<day()||(current.expiresOn && s.date>current.expiresOn)))error='Choose a date within the validity period.';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email||''))error='Enter a valid recipient email.';if(error){$('#receive-error').textContent=t(error);$('#receive-error').scrollIntoView({block:'center',behavior:'smooth'});return}showDialog(`<h2>Shall we make it a plan?</h2><p>Confirm to redeem your treat. You can finalize the suggested date together.</p>${summary(current)}<button class="btn primary full" id="final-redeem">Confirm my choices ${icon('check',15)}</button>`);$('#final-redeem').onclick=async()=>{
 const button=$('#final-redeem');button.disabled=true;
 try {
  if(status(current)!=='Valid'){throw Error('This coupon is expired or already redeemed.');}
  if(current.live){
   const result=await api('/api/redeem',{id:current.id,selection:{...s,locale}});
   Object.assign(current,result.coupon);
  } else current.redeemed=new Date().toISOString();
  current.selection = {...current.selection, locale};
  const snapshot=JSON.parse(JSON.stringify(current));
  if(!mails.some(mail=>mail.coupon.id===current.id)){
   mails.push({id:uid(),role:'sender',locale:current.locale||'en',toName:current.sender,toEmail:current.senderEmail,time:current.redeemed,coupon:snapshot},
    {id:uid(),role:'receiver',locale,toName:current.receiver,toEmail:s.email,time:current.redeemed,coupon:snapshot});
  }
  persist();$('#modal').close();render();window.scrollTo({top:0,behavior:'smooth'});
  if(current.live)refreshDelivery(current.id);
 } catch(error){toast(error.message);button.disabled=false;}
}}

function bind(){
 document.querySelectorAll('[data-language]').forEach(button=>button.onclick=()=>changeLanguage(button.dataset.language));
 if($('#refresh-delivery'))$('#refresh-delivery').onclick=()=>refreshDelivery(current.id);
 document.querySelectorAll('[data-preset]').forEach(button=>button.onclick=()=>{
  const field=button.dataset.preset;
  draft[field]=t((field==='title'?titlePresets:messagePresets)[Number(button.dataset.index)]);
  persist();render();
 });
 document.querySelectorAll('[data-format]').forEach(button=>button.onclick=()=>{
  draft.format=button.dataset.format;previewType=draft.format;
  draft.theme=draft.format==='ticket'?'ticket':'letter';persist();render();
 });
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{step=+b.dataset.step;render()});
document.querySelectorAll('[data-field]').forEach(i=>i.oninput=()=>{draft[i.dataset.field]=i.type==='number'?Number(i.value):i.value;persist();refreshPreview();document.querySelectorAll('[data-preset]').forEach(button=>{const choices=button.dataset.preset==='title'?titlePresets:messagePresets;button.classList.toggle('selected',draft[button.dataset.preset]===t(choices[Number(button.dataset.index)]));})});
document.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>{previewType=b.dataset.preview;draft.format=previewType;draft.theme=previewType==='ticket'?'ticket':'letter';persist();render()});
document.querySelectorAll('[data-activity]').forEach(b=>b.onclick=()=>{let id=b.dataset.activity;draft.activities=draft.activities.includes(id)?draft.activities.filter(x=>x!==id):[...draft.activities,id];persist();render()});
for(const name of ['theme','palette','stamp'])document.querySelectorAll('[data-'+name+']').forEach(b=>b.onclick=()=>{draft[name]=name==='palette'?+b.dataset[name]:b.dataset[name];persist();render()});
if($('#prev'))$('#prev').onclick=()=>{step--;render()};
if($('#next'))$('#next').onclick=async()=>{
 if(step<2){step++;render();return;}
 const error=validateDraft();if(error){toast(error);return;}
 const button=$('#next');button.disabled=true;
 try {
  const coupon=emailConnected?(await api('/api/coupons',draft)).coupon:issueCoupon(draft);
  coupon.role='sent';coupons.push(coupon);persist();share(coupon);
 } catch(error){toast(error.message);} finally{button.disabled=false;}
};
if($('#sample'))$('#sample').onclick=()=>{current=sample();opened=false;go('receive')};
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
document.querySelectorAll('[data-wallet]').forEach(b=>b.onclick=()=>{walletType=b.dataset.wallet;render()});
document.querySelectorAll('[data-coupon]').forEach(b=>b.onclick=()=>{let c=coupons.find(c=>c.id===b.dataset.coupon);if(!c)return;if(view==='wallet'&&walletType==='sent'&&status(c)==='Valid'){share(c);return}current=c;opened=true;go('receive')});
if($('#open-gift'))$('#open-gift').onclick=openGift;
if($('#open-envelope')){$('#open-envelope').onclick=openGift;$('#open-envelope').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openGift()}}}
document.querySelectorAll('[data-select-activity]').forEach(b=>b.onclick=()=>{saveSelection();current.selection.activity=b.dataset.selectActivity;persist();render()});
document.querySelectorAll('[data-dress]').forEach(b=>b.onclick=()=>{saveSelection();current.selection.dress=b.dataset.dress;persist();render()});
document.querySelectorAll('[data-date-mode]').forEach(b=>b.onclick=()=>{saveSelection();current.selection.dateMode=b.dataset.dateMode;persist();render()});
for(const [id,key] of [['chosen-date','date'],['receiver-email','email'],['receiver-note','note']])if($('#'+id))$('#'+id).oninput=e=>{saveSelection();current.selection[key]=e.target.value;persist()};
if($('#redeem'))$('#redeem').onclick=attemptRedeem;
}
async function readLink() {
 if(location.hash.startsWith('#live=')){
  try {
   const result=await api('/api/coupons/'+encodeURIComponent(location.hash.slice(6)));
   const previous=coupons.find(item=>item.id===result.coupon.id);
   current=previous||result.coupon;
   Object.assign(current,result.coupon,{delivery:result.delivery});
   if(!previous)coupons.push(current);
   view='receive';opened=!!current.claimed||!!current.redeemed;persist();render();
  } catch(error){toast(error.message);}
  return;
 }
 if (!location.hash.startsWith('#gift=')) return;
 try {
  const raw=location.hash.slice(6);
  if (raw.length>16000) throw Error();
  const incoming=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
  const c=migrateCoupon(incoming);
  if(typeof c.id!=='string'||c.id.length>100||!['sender','receiver','title','message'].every(key=>typeof c[key]==='string'&&c[key].length<500))throw Error();
  if(!Array.isArray(c.activities)||!c.activities.length||!c.activities.every(id=>activities.some(a=>a.id===id)))throw Error();
  if(!Object.hasOwn(validityOptions,c.validity)|| (c.expiresOn!==null&&!/^\d{4}-\d{2}-\d{2}$/.test(c.expiresOn)))throw Error();
  const safe={locale:c.locale==='zh'?'zh':'en',id:c.id,sender:c.sender,receiver:c.receiver,title:c.title,message:c.message,activities:c.activities,validity:c.validity,expiresOn:c.expiresOn,issuedOn:c.issuedOn,
   format:c.format==='ticket'?'ticket':'envelope',theme:c.format==='ticket'?'ticket':'letter',palette:palettes[c.palette]?c.palette:0,stamp:['heart','spark','mail'].includes(c.stamp)?c.stamp:'heart'};
  current=coupons.find(item=>item.id===c.id)||safe;view='receive';opened=!!current.claimed;render();
 } catch {toast('This invitation link is incomplete. Ask your friend to share it again.');}
}
async function api(path, body) {
 const response=await fetch(path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
 let result;try{result=await response.json();}catch{throw Error('The email server is unavailable. Please try again.');}
 if(!response.ok)throw Error(result.error||'Unable to complete your request.');
 return result;
}
async function refreshDelivery(id, attempt=0) {
 try {
  const result=await api('/api/coupons/'+encodeURIComponent(id));
  const coupon=coupons.find(item=>item.id===id);
  if(coupon){coupon.delivery=result.delivery;persist();}
  if(view==='receive'&&current?.id===id){current.delivery=result.delivery;render();}
  if(attempt<20&&result.delivery.some(item=>['queued','retrying'].includes(item.status))){setTimeout(()=>refreshDelivery(id,attempt+1),3000);}
 } catch(error){toast(error.message);}
}
async function detectEmailService(){
 if(!['http:','https:'].includes(location.protocol))return;
 try{const result=await api('/api/status');emailConnected=!!result.emailConfigured;if(emailConnected){render();}}catch{}
}
window.addEventListener('hashchange',readLink);document.body.insertAdjacentHTML('afterbegin',atmosphere());render();readLink();detectEmailService();

