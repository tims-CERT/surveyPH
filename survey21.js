const pics={"yes.webp": "yes.webp", "ding.webp": "ding.webp", "ideal-visit.webp": "ideal-visit.webp", "tree.webp": "tree.webp", "choice-scene.png": "choice-scene.png", "tims.webp": "tims.webp", "yours.webp": "yours.webp", "P07.png": "P07.png", "P02.png": "P02.png", "P08.png": "P08.png", "P12.png": "P12.png", "P13.png": "P13.png", "P05.png": "P05.png", "P04.png": "P04.png", "P09.png": "P09.png", "P16.png": "P16.png", "P01.png": "P01.png", "P11.png": "P11.png", "P14.png": "P14.png", "P06.png": "P06.png", "P10.png": "P10.png", "P03.png": "P03.png", "P15.png": "P15.png"};
const schema={"A": ["RID", "VERSION", "SCREEN_PASS", "AGE", "REGION", "AWARENESS", "FREQUENCY", "VISITED", "MEMBER", "INCENTIVE", "INCENTIVE_OTHER", "TRANSPORT", "IMG_IDEAL", "IMG_IDEAL_ORDER", "IMG_YES", "IMG_YES_ORDER", "IMG_TREE", "IMG_TREE_ORDER", "IMG_DING", "IMG_DING_ORDER", "IMG_YOURS", "IMG_YOURS_ORDER", "GENDER", "ROLE", "ROLE_OTHER", "FAMILY", "CHANNEL", "CHANNEL_OTHER", "MOTIVE_01", "MOTIVE_02", "MOTIVE_03", "MOTIVE_04", "MOTIVE_05", "MOTIVE_06", "MOTIVE_07", "MOTIVE_08", "MOTIVE_09", "MOTIVE_10", "MOTIVE_11", "MOTIVE_12", "MOTIVE_13", "PURPOSE_01", "PURPOSE_02", "PURPOSE_03", "PURPOSE_04", "PURPOSE_05", "PURPOSE_06", "PURPOSE_07", "PURPOSE_08", "PURPOSE_09", "TRAIT_01", "TRAIT_02", "TRAIT_03", "TRAIT_04", "TRAIT_05", "TRAIT_06", "TRAIT_07", "TRAIT_08", "TOTAL_SEC", "CBC_TOTAL_SEC", "CBC_JSON", "CBC_TIME_SEC", "CBC_01_LEFT", "CBC_01_RIGHT", "CBC_01_RAW", "CBC_01_SCORE", "CBC_02_LEFT", "CBC_02_RIGHT", "CBC_02_RAW", "CBC_02_SCORE", "CBC_03_LEFT", "CBC_03_RIGHT", "CBC_03_RAW", "CBC_03_SCORE", "CBC_04_LEFT", "CBC_04_RIGHT", "CBC_04_RAW", "CBC_04_SCORE", "CBC_05_LEFT", "CBC_05_RIGHT", "CBC_05_RAW", "CBC_05_SCORE", "CBC_06_LEFT", "CBC_06_RIGHT", "CBC_06_RAW", "CBC_06_SCORE", "CBC_07_LEFT", "CBC_07_RIGHT", "CBC_07_RAW", "CBC_07_SCORE", "CBC_08_LEFT", "CBC_08_RIGHT", "CBC_08_RAW", "CBC_08_SCORE", "CBC_09_LEFT", "CBC_09_RIGHT", "CBC_09_RAW", "CBC_09_SCORE", "CBC_10_LEFT", "CBC_10_RIGHT", "CBC_10_RAW", "CBC_10_SCORE", "CBC_11_LEFT", "CBC_11_RIGHT", "CBC_11_RAW", "CBC_11_SCORE", "CBC_12_LEFT", "CBC_12_RIGHT", "CBC_12_RAW", "CBC_12_SCORE", "T_HOME_SEC", "T_FREQUENCY_SEC", "T_VISIT_SEC", "T_MEMBER_SEC", "T_INCENTIVE_SEC", "T_TRANSPORT_SEC", "T_MOTIVE_SEC", "T_PURPOSE_SEC", "T_IMG_IDEAL_SEC", "T_IMG_YES_SEC", "T_IMG_TREE_SEC", "T_IMG_DING_SEC", "T_IMG_YOURS_SEC", "CBC_INTRO_SEC", "CBC_01_SEC", "CBC_02_SEC", "CBC_03_SEC", "CBC_04_SEC", "CBC_05_SEC", "CBC_06_SEC", "CBC_07_SEC", "CBC_08_SEC", "CBC_09_SEC", "CBC_10_SEC", "CBC_11_SEC", "CBC_12_SEC", "T_GENDER_SEC", "T_ROLE_SEC", "T_FAMILY_SEC", "T_TRAIT_SEC", "T_CHANNEL_SEC", "T_PHONE_SEC", "T_EMAIL_SEC"], "B": ["RID", "PHONE", "EMAIL"]};
const questionKeys={"0": "AGE", "1": "REGION", "2": "AWARENESS", "3": "FREQUENCY", "4": "VISITED", "5": "MEMBER", "6": "INCENTIVE", "7": "TRANSPORT", "10": "IMG_IDEAL", "11": "IMG_YES", "12": "IMG_TREE", "13": "IMG_DING", "14": "IMG_YOURS", "27": "GENDER", "28": "ROLE", "29": "FAMILY", "31": "CHANNEL"};

const cache=(()=>{try{const s=window.sessionStorage;s.setItem('tims.test','1');s.removeItem('tims.test');return s}catch{return {getItem:()=>null,setItem(){},removeItem(){}}}})()
const Q=[{"s": 0, "q": "請問您的年齡？", "o": ["18歲以下", "19～29歲", "30～40歲", "41～50歲", "51～60歲", "61～65歲", "66歲以上"], "m": 1}, {"s": 0, "q": "請問您目前主要居住的地區為何？", "o": ["基隆市", "臺北市", "新北市", "桃園市", "新竹市", "新竹縣", "苗栗縣", "臺中市", "彰化縣", "南投縣", "雲林縣", "嘉義市", "嘉義縣", "臺南市", "高雄市", "屏東縣", "宜蘭縣", "花蓮縣", "臺東縣", "澎湖縣", "金門縣", "連江縣", "其他地區"], "m": 1}, {"s": 0, "q": "請問您是否聽過或者看過下列哪些藥局？（可複選）", "o": ["躍獅藥局", "大樹藥局", "佑全保健藥妝", "丁丁藥局", "以上皆無"], "m": 5, "ex": [4]}, {"s": 1, "q": "您過去3個月前往藥局（含連鎖藥局或地方藥局）的次數為何？（單選）", "o": ["0次", "1–3 次", "4–6 次", "7–9 次", "10 次以上"], "m": 1}, {"s": 1, "q": "請問您曾經到訪或消費過下列哪些藥局？（可複選）", "o": ["躍獅藥局", "大樹藥局", "佑全保健藥妝", "丁丁藥局"], "m": 4, "allowEmpty": true}, {"s": 1, "q": "您目前是哪些藥局品牌的會員？", "o": ["躍獅藥局", "大樹藥局", "佑全保健藥妝", "丁丁藥局", "以上皆未加入"], "m": 5, "ex": [4]}, {"s": 1, "q": "下列哪些加入會員誘因，最能提升您再次前往該藥局的意願？", "o": ["商品折扣", "消費點數回饋（可折抵消費金額）", "會員消費滿額贈禮", "會員生日贈禮", "免費健康量測服務", "定期健康講座或衛教活動", "商品回購提醒服務", "慢性病連續處方箋領藥提醒服務", "其他"], "m": 4}, {"s": 1, "q": "您最常透過何種方式前往藥局或取得藥局商品？", "o": ["步行", "自行車／電動自行車", "機車", "汽車", "大眾運輸", "外送平台(Uber Eats/ Lalamove等)", "委託親友代為購買或領取"], "m": 2}, {"s": 2, "q": "您通常前往「藥局」動機為何？", "rows": ["到藥局買藥或保健品，能有效解決我的健康需求。", "藥局據點方便，能替我節省候診或領藥的時間。", "我想了解商品成分與藥師的專業衛教資訊。", "藥局推出新的保健或健康產品時，我會想嘗試。", "相較於看診，到藥局購買能替我節省開銷。", "這間藥局的價格或折扣優惠非常划算。", "藥師的專業諮詢能減輕我的健康焦慮。", "在舒適明亮的藥局選購，讓我感覺很放鬆。", "選擇好口碑藥局，讓我感到安心。", "藥局若積極經營社區照護服務，會提升我的好感。", "若有知名藝人代言，會提升我前往該藥局的意願。", "若有專業醫師或藥師代言推薦，會驅使我想去消費。", "藥局若擁有可愛的吉祥物代言，會吸引我前往逛逛。"], "o": ["非常不同意", "不同意", "普通", "同意", "非常同意"]}, {"s": 1, "q": "您通常前往「藥局」的主要目的為何？", "o": ["從不", "偶爾", "經常"], "rows": ["憑處方箋領藥（如一般門診處方、慢性病連續處方箋）", "購買非處方藥品（如感冒藥、止痛藥、腸胃藥、外用藥膏等）", "購買保健食品（如維他命、益生菌、葉黃素、魚油等）", "購買醫療照護耗材（如口罩、紗布、血糖試紙、傷口敷料等）", "購買長照生活輔具（如輪椅、助行器、拐杖、氣墊床等）", "購買婦幼及嬰幼兒用品（如奶粉、尿布、奶瓶等）", "購買個人清潔及美容保養用品（如洗髮精、沐浴乳、保養品等）", "進行用藥或健康諮詢（如症狀諮詢、用藥安全、營養保健建議等）", "進行健康檢測（如血壓、血糖、體脂等）"], "freq": true}, {"s": 3, "q": "您認為「理想的藥局」應符合哪些形象？", "o": ["藥師服務專業", "品牌值得信任", "品牌知名度高", "門市地點便利", "商品種類齊全", "優惠促銷活動多", "環境乾淨整潔", "服務態度親切", "服務流程快速", "重視社區健康照護"], "m": 10}, {"s": 3, "q": "您認為「躍獅藥局」符合哪些形象？", "o": ["藥師服務專業", "品牌值得信任", "品牌知名度高", "門市地點便利", "商品種類齊全", "優惠促銷活動多", "環境乾淨整潔", "服務態度親切", "服務流程快速", "重視社區健康照護"], "m": 10, "allowEmpty": true}, {"s": 3, "q": "您認為「大樹藥局」符合哪些形象？", "o": ["藥師服務專業", "品牌值得信任", "品牌知名度高", "門市地點便利", "商品種類齊全", "優惠促銷活動多", "環境乾淨整潔", "服務態度親切", "服務流程快速", "重視社區健康照護"], "m": 10, "allowEmpty": true}, {"s": 3, "q": "您認為「丁丁藥局」符合哪些形象？", "o": ["藥師服務專業", "品牌值得信任", "品牌知名度高", "門市地點便利", "商品種類齊全", "優惠促銷活動多", "環境乾淨整潔", "服務態度親切", "服務流程快速", "重視社區健康照護"], "m": 10, "allowEmpty": true}, {"s": 3, "q": "您認為「佑全保健藥妝」符合哪些形象？", "o": ["藥師服務專業", "品牌值得信任", "品牌知名度高", "門市地點便利", "商品種類齊全", "優惠促銷活動多", "環境乾淨整潔", "服務態度親切", "服務流程快速", "重視社區健康照護"], "m": 10, "allowEmpty": true}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 4, "q": "藥局方案比較｜共12題"}, {"s": 5, "q": "請問您的性別？", "o": ["男性", "女性", "不便回答"], "m": 1}, {"s": 5, "q": "請問您目前的主要身分為何？", "o": ["學生", "受僱工作者", "自營工作者／企業主", "家庭照顧者", "待業中", "退休", "其他"], "m": 1}, {"s": 5, "q": "您的家庭中是否有下列成員？", "o": ["未滿 12 歲兒童", "65 歲以上長者", "需長期照護或行動協助者", "以上皆無", "不便回答"], "m": 5, "ex": [3, 4]}, {"s": 6, "rows": ["我不擅長讓別人喜歡我。", "我很難為了配合不同人和不同情況而改變自己的行為。", "我認為不幸的事若要發生，你再努力也無法阻止。", "我認為比起智慧，幸運更為重要。", "我喜歡處理需要大量思考解決的任務。", "比起那些有一定重要性但不需要太多思考的任務，我更喜歡需要動腦、困難且重要的任務。", "從各方面看來，我較傾向覺得自己是一個失敗者。", "整體來說，我很滿意自己。"], "o": ["非常不同意", "不同意", "普通", "同意", "非常同意"], "q": "請依您的個人特質，評估您對以下敘述的同意程度。"}, {"s": 7, "q": "請問您最常透過哪些管道接觸藥局品牌及促銷資訊？", "o": ["藥局門市／招牌", "藥師或店員介紹", "親友推薦或口碑分享", "醫療院所或健康活動", "藥局品牌官方網站", "搜尋引擎／地圖（Google等）", "社群媒體（Facebook、Instagram、Threads、Dcard等）", "影音平台（YouTube、TikTok等）", "即時通訊軟體（LINE等）", "Podcast節目", "電視／廣播／報章雜誌", "戶外廣告（看板、交通廣告等）", "其他"], "m": 3}, {"s": 8, "q": "您的手機號碼是？（必填）", "o": [], "m": 1, "field": "tel"}, {"s": 8, "q": "您的電子信箱是？（選填）", "o": [], "m": 1, "field": "email"}];
const FIXED_PAIRS = [[9,4],[5,3],[1,13],[14,12],[8,15],[16,11],[2,9],[10,5],[6,1],[12,7],[13,8],[4,16]].map(([a,b],i)=>Object.freeze({task:i+1,left:'P'+String(a).padStart(2,'0'),right:'P'+String(b).padStart(2,'0')}))
Object.freeze(FIXED_PAIRS)
const CBC_N=FIXED_PAIRS.length
const labels=['非常偏好方案A','明顯偏好A','偏好方案A','稍微偏好A','兩者一樣','稍微偏好B','偏好方案B','明顯偏好B','非常偏好方案B']
const titlePair='藥局方案比較｜共12題',descPair='請比較以下兩家藥局的特色與服務，依照您的個人偏好，滑動下方拉條，表示您比較喜歡哪一家藥局，以及喜歡的程度。'
function card(j){
 const id=FIXED_PAIRS[n-c][j?'right':'left']
 return '<span class="maskedArt"><img draggable="false" width="1200" height="1920" src="'+pics[id+'.png']+'" alt="方案'+ 'AB'[j]+'"></span>'
}
function renderPair(i){
 const k=i-c+1
 answers[i]??={raw:null}
 app.innerHTML=`<div class="box wide paired"><div class="row"><h2>${titlePair}</h2><b>第${k}題／共12題</b></div>
 <div class="bar"><div style="width:${100*k/12}%"></div></div><p>${descPair}</p>
 <div id="options"><div class="cards">${[0,1].map(j=>`<button class="plan" onclick="enlarge(${j})"><span class="planTitle">方案 ${'AB'[j]}<em>＋ 放大</em></span>${card(j)}</button>`).join('')}</div>
 <div class="scale9">
 <input id="pref" type="range" aria-label="藥局偏好程度" min="1" max="9" step="1" value="5" oninput="answerPair(+this.value)" onclick="answerPair(+this.value)" onkeydown="if(['Enter',' '].includes(event.key)){event.preventDefault();answerPair(+this.value)}">
 <div class="points">${labels.map((v,j)=>`<button aria-label="${v}，刻度" onclick="answerPair(${j+1})"></button>`).join('')}</div>
 <div class="ends">${[1,3,5,7,9].map(x=>`<button onclick="answerPair(${x})">${labels[x-1]}</button>`).join('')}</div></div></div>
 <div id="err" role="status"></div><nav><small>確認後無法返回修改</small><button class="go" disabled id="next" onclick="nextQ()">${k===12?'確認，繼續填答':'確認，下一題'}</button></nav></div>`
 syncSlider()
 waitCards(i)
}
function validRaw(x){return Number.isInteger(x)&&x>=1&&x<=9}
function answerPair(x){
 if(activeKey!==timeKeys[n-1]||n!==c+state.locked||!validRaw(x)||Q[n]?.s!==4)return
 answers[n].raw=x
 update()
}
function syncSlider(){
 const x=answers[n].raw,ok=validRaw(x)
 $('pref').value=ok?x:5
 $('options').setAttribute('data-side',!ok||x===5?'equal':x<5?'a':'b')
 $('options').setAttribute('data-weight',ok?Math.abs(x-5):0)
 $('options').setAttribute('data-active',ok)
 $('pref').setAttribute('aria-valuetext',ok?labels[x-1]:'尚未作答')
 document.querySelectorAll('.points button').forEach((b,j)=>b.setAttribute('aria-pressed',x===j+1))
 $('next').disabled=!ok||activeKey!==timeKeys[n-1]
 if(activeKey===timeKeys[n-1])$('err').textContent=''
}
function enlarge(j){
 current=j
 zoom.innerHTML=`<div class="row"><b>方案 ${'AB'[j]}</b><button onclick="magnify(this)">再放大 ＋</button><button onclick="zoom.close()">關閉 ×</button></div><div class="viewer">${card(j)}</div><button onclick="enlarge(1-current)">切換至方案 ${'BA'[j]}</button>`
 if(!zoom.open)zoom.showModal()
}
function intro(){
 app.innerHTML=`<div class="box comparison-intro"><h2>${titlePair}</h2><img class="choice-scene" src="${pics['choice-scene.png']}" alt="消費者比較兩家藥局"><p>${descPair}</p><p>點圖可放大。越靠左越偏好 A，越靠右越偏好 B。若兩者一樣，請點選拉條中央或「兩者一樣」。<strong>每題確認後就無法返回修改。</strong></p><nav><button onclick="back()">← 返回</button><button class="go" onclick="begin()">開始比較 →</button></nav></div>`
}
const timeKeys=["T_HOME_SEC", "T_FREQUENCY_SEC", "T_VISIT_SEC", "T_MEMBER_SEC", "T_INCENTIVE_SEC", "T_TRANSPORT_SEC", "T_MOTIVE_SEC", "T_PURPOSE_SEC", "T_IMG_IDEAL_SEC", "T_IMG_YES_SEC", "T_IMG_TREE_SEC", "T_IMG_DING_SEC", "T_IMG_YOURS_SEC", "CBC_INTRO_SEC", "CBC_01_SEC", "CBC_02_SEC", "CBC_03_SEC", "CBC_04_SEC", "CBC_05_SEC", "CBC_06_SEC", "CBC_07_SEC", "CBC_08_SEC", "CBC_09_SEC", "CBC_10_SEC", "CBC_11_SEC", "CBC_12_SEC", "T_GENDER_SEC", "T_ROLE_SEC", "T_FAMILY_SEC", "T_TRAIT_SEC", "T_CHANNEL_SEC", "T_PHONE_SEC", "T_EMAIL_SEC"]
// Script loaded before app.js. Save only accumulated milliseconds, never performance.now() origins.
let activeKey=null, since=null, epoch=0, suspended=false
function startClock(k){
 activeKey=k
 state.elapsed??={}
 state.elapsed[k]??=0
 since=document.hidden||suspended?null:performance.now()
}
function checkpoint(pause){
 if(activeKey&&since!==null){
  const now=performance.now()
  state.elapsed[activeKey]+=Math.max(0,now-since)
  since=pause?null:now
  save()
 }
}
function endClock(){
 epoch++
 checkpoint(true)
 activeKey=null
 since=null
}
function syncClock(){
 if(document.hidden||suspended)checkpoint(true)
 else if(activeKey&&since===null)since=performance.now()
}
document.addEventListener('visibilitychange',syncClock)
window.addEventListener('pagehide',()=>{suspended=true;syncClock()})
window.addEventListener('pageshow',()=>{suspended=false;syncClock()})
setInterval(()=>checkpoint(false),2000)
async function waitCards(i){
 const token=epoch,box=$('options'),next=$('next')
 const imgs=[...box.querySelectorAll('.cards img')]
 box.inert=true
 next.disabled=true
 $('err').textContent='圖卡載入中…'
 try{
  if(imgs.length!==2)throw Error()
  await Promise.all(imgs.map(img=>img.decode?img.decode():new Promise((ok,no)=>{
    if(img.complete)return img.naturalWidth?ok():no()
    img.onload=ok;img.onerror=no
  })))
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  if(token!==epoch)return
  startClock(timeKeys[i-1])
  box.inert=false
  update()
 }catch(e){
  if(token===epoch)$('err').innerHTML='圖卡無法載入，尚未計時。<button onclick="location.reload()">重新載入</button>'
 }
}
function timingData(){
 const out={}
 for(const key of timeKeys)out[key]=state.elapsed?.[key]==null?null:Math.round(state.elapsed[key])/1000
 const seconds=Object.values(out)
 out.TOTAL_SEC=seconds.includes(null)?null:Math.round(seconds.reduce((a,b)=>a+b,0)*1000)/1000
 out.CBC_TIME_SEC=JSON.stringify(FIXED_PAIRS.map(r=>out['CBC_'+String(r.task).padStart(2,'0')+'_SEC']))
 return out
}
;
const sections=['填答資格','到店與消費習慣','到店動機','品牌形象','藥局方案比較','基本資料','個人特質','資訊來源','禮券聯絡方式']
const logos=new Map([['躍獅藥局','yes.webp'],['大樹藥局','tree.webp'],['佑全保健藥妝','yours.webp'],['丁丁藥局','ding.webp']])
const traitSymbols=new Map([
 ['藥師服務專業','M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M4 6h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z M12 10v7m-3.5-3.5h7'],
 ['品牌值得信任','M12 2 3.5 5.5v6c0 5 4.5 9 8.5 10.5 4-1.5 8.5-5.5 8.5-10.5v-6Z M8 12l3 3 5-6'],
 ['品牌知名度高','M12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18 5.8 21.5 7 14.5 2 9.5 9 8.5Z'],
 ['門市地點便利','M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'],
 ['商品種類齊全','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['優惠促銷活動多','M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z M9 15l6-6 M9 9h.3m5.4 6h.3'],
 ['環境乾淨整潔','M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z M19 2v6m-3-3h6 M20 17v4m-2-2h4'],
 ['服務態度親切','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M8 10v.7m8-.7v.7M8 15q4 5 8 0'],
 ['服務流程快速','M13 2 4 14h7l-1 8 10-13h-8Z'],
 ['重視社區健康照護','M12 22 3 13C-2 6 6 0 12 6c6-6 14 0 9 7Z M12 9v7m-3.5-3.5h7'],
])
const purposeSymbols=new Map([
 ['憑處方箋領藥','M5 2h10l4 4v16H5Z M14 2v5h5 M8 9h4m-2-2v4 M8 15h8m-8 3h6'],
 ['購買非處方藥品','M4 13 13 4a5 5 0 0 1 7 7l-9 9a5 5 0 0 1-7-7Z M8.5 8.5l7 7'],
 ['購買保健食品','M6 2h12v4H6Z M8 6v2l-3 3v9q0 2 2 2h10q2 0 2-2v-9l-3-3V6 M9 18q-1-6 7-6 0 7-7 6Zm0 0 3-3'],
 ['購買醫療照護耗材','M3 14 14 3q2-2 4 0l3 3q2 2 0 4L10 21q-2 2-4 0l-3-3q-2-2 0-4Z M7 10l7 7m-4-10 7 7 M6.5 15.5h.1m2 2h.1m6.8-11h.1m2 2h.1'],
 ['購買長照生活輔具','M12 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z M10 7l1 6h6l3 6 2-1 M11 9h5 M7 10a6 6 0 1 0 8 7'],
 ['購買婦幼及嬰幼兒用品','M8 7q0-2 2-2V3a2 2 0 0 1 4 0v2q2 0 2 2 M6 7h12v4H6Z M8 11l-2 3v6q0 2 2 2h8q2 0 2-2v-6l-2-3 M6 15h5m-5 3h3'],
 ['購買個人清潔及美容保養用品','M3 11h12v9q0 2-2 2H5q-2 0-2-2Z M6 11V7h6v4 M9 7V3m-4 0h10l2 2 M7 16h4 M20 9v6m-3-3h6'],
 ['進行用藥或健康諮詢','M7 4h10a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5H9l-6 4 1-5q-2-1-2-4V9a5 5 0 0 1 5-5Z M12 8v6m-3-3h6'],
 ['進行健康檢測','M3 4h18a1 1 0 0 1 1 1v12H2V5a1 1 0 0 1 1-1Z M2 11h5l2-4 4 7 2-5 2 2h5 M12 17v4m-5 0h10'],
 ['其他','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z M7 12h.5m4.25 0h.5m4.25 0h.5']
])
function addTraitIcon(button,symbol){
 const path=typeof symbol==="string"?symbol:traitSymbols.get(button.textContent)
 if(path)button.insertAdjacentHTML('afterbegin','<span class="trait-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg></span>')
}
function brandVisuals(q){
 if(q.freq)return
 if(q.s===3){
  const name=q.q.match(/「(.+?)」/)[1],ideal=name==='理想的藥局'
  const heading=app.querySelector('h2'),panel=document.createElement('div')
  panel.className='identity'+(ideal?' dream':'')
  const img=new Image()
  img.alt=ideal?'消費者走進心中理想的藥局':name+'標誌'
  img.src=pics[ideal?'ideal-visit.webp':logos.get(name)]
  heading.before(panel)
  panel.append(heading,img)
  app.querySelector('.opts').classList.add('traits')
  app.querySelectorAll(".traits .opt").forEach(addTraitIcon)
 }else if(q.o.some(v=>logos.has(v))){
  const grid=app.querySelector('.opts')
  grid.classList.add('brands')
  grid.querySelectorAll('.opt').forEach((button,j)=>{
   const name=q.o[j]
   if(!logos.has(name))return
   const img=new Image(),caption=document.createElement('span')
   img.alt=''
   img.src=pics[logos.get(name)]
   caption.textContent=name
   button.classList.add('brand')
   button.replaceChildren(img,caption)
  })
 }
}
const $=id=>document.getElementById(id),app=$('app'),zoom=$('zoom')
const c=Q.findIndex(q=>q.s===4),key='tims.prod.v21'
let n=-1,limit='',current
function shuffleImages(){
 const orders={},used=new Set()
 Q.forEach((q,i)=>{
  if(q.s!==3)return
  const ids=q.o.map((_,j)=>j)
  do{
   for(let j=ids.length-1;j>0;j--){
    const r=Math.floor(Math.random()*(j+1))
    ;[ids[r],ids[j]]=[ids[j],ids[r]]
   }
  }while(used.has(ids.join(',')))
  used.add(ids.join(','))
  orders[i]=ids
 })
 return orders
}
function init(){return {orders:shuffleImages(),id:crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''),version:'V21',locked:0,answers:{},at:-1,log:[],intro:false}}
let state=JSON.parse(cache.getItem(key)||'null')||init()
if(state.solo)state=init()
let answers=state.answers
Q.forEach((q,i)=>{
 if(q.s===3 && answers[i]) answers[i].v=answers[i].v.filter(v=>v<q.o.length)
})
function save(){

 state.at=n
 const copy={...state,answers:{...answers}}
 Q.forEach((q,i)=>{if(q.field)delete copy.answers[i]})
 cache.setItem(key,JSON.stringify(copy))
}
function resume(){if(state.phase)return receipt();show(state.at===33?32:state.at)}
function resetAll(){cache.removeItem(key);location.reload()}
function installGate(){
 const input=$('code'),msg=$('gateMsg'),ctx=$('codePic').getContext('2d')
 let target='',tries=0
 function refresh(){
  target=Array.from(crypto.getRandomValues(new Uint16Array(5)),v=>v%10).join('')
  input.value='';tries=0
  ctx.fillStyle='#e1f3eb';ctx.fillRect(0,0,320,108)
  ctx.strokeStyle='#abd5c5';ctx.lineWidth=2
  for(let i=-100;i<320;i+=22){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+100,108);ctx.stroke()}
  ctx.font='bold 68px monospace';ctx.textAlign='center';ctx.textBaseline='middle'
  Array.from(target).forEach((v,i)=>{
   ctx.save();ctx.translate(40+i*60,56+12*(Math.random()-.5));ctx.rotate((Math.random()-.5)*.34)
   ctx.fillStyle=i%2?'#005f54':'#143d4c';ctx.fillText(v,0,0);ctx.restore()
  })
 }
 refresh()
 $('newCode').onclick=()=>{refresh();msg.textContent='已更換識別碼。';input.focus()}
 const read=$('speakCode')
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)read.hidden=true
 else read.onclick=()=>{
  const voice=new SpeechSynthesisUtterance([...target].map(d=>'零一二三四五六七八九'[d]).join('，'))
  voice.lang='zh-TW';voice.rate=.85
  speechSynthesis.cancel();speechSynthesis.speak(voice)
 }
 $('gate').onsubmit=e=>{
  e.preventDefault()
  if(input.value.normalize('NFKC')!==target){
   if(++tries>=3){refresh();msg.textContent='已更換識別碼，請輸入新的一組數字。'}
   else msg.textContent='請確認圖中的 5 位數字，再試一次。'
   input.focus();input.select();return
  }
  state.verified=true;show(0)
 }
}
function eligible(){
 const age=answers[0]?.v[0],region=answers[1]?.v[0],visits=answers[2]?.v||[]
 return age>=2&&age<=5&&region>=0&&region<=3&&visits.length>=2&&!visits.includes(4)
}
function phoneValue(){return (answers[32]?.text||'').normalize('NFKC').trim().replace(/[ -]/g,'')}
function phoneOK(){return /^(09[0-9]{8}|無)$/.test(phoneValue())}
function begin(){state.intro=true;show(c)}
function matrix(q,a){
 if(q.freq){
  $('options').innerHTML='<div class="matrix freq"><div class="line labels"><strong id="count"></strong><span>從不</span><span>偶爾</span><span>經常</span></div>'+
   q.rows.map((label,r)=>{
    const title=label.split('（')[0],icon=purposeSymbols.get(title)
    return '<div class="line" role="group" aria-label="'+title+'"><div class="pname"><span class="trait-symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icon+'"/></svg></span><div><strong>'+title+'</strong><small>'+label.slice(title.length)+'</small></div></div>'+
    q.o.map((v,j)=>'<button aria-label="'+title+'，'+v+'" aria-pressed="'+(a.v[r]===j+1)+'" onclick="rate(this,'+r+','+(j+1)+')"><span>'+v+'</span></button>').join('')+'</div>'
   }).join('')+'</div>'
  return
 }
 $('options').innerHTML='<div class="matrix"><div class="line labels"><strong id="count"></strong>'+q.o.map(x=>'<span>'+x+'</span>').join('')+'</div>'+q.rows.map((t,r)=>'<div class="line" role="group" aria-label="'+t+'"><div>'+(r+1)+'. '+t+'</div>'+q.o.map((v,j)=>'<button aria-label="'+(r+1)+' '+v+'" aria-pressed="'+(a.v[r]===j+1)+'" onclick="rate(this,'+r+','+(j+1)+')"><span>'+v+'</span></button>').join('')+'</div>').join('')+'</div>'
}
function rate(btn,r,v){
 answers[n].v[r]=v
 for(const el of btn.parentElement.querySelectorAll('button'))el.setAttribute('aria-pressed',el===btn)
 update()
}
function show(i){
 endClock()
 if(i>=c&&i<c+CBC_N)i=c+state.locked
 if(i<c&&state.locked>0)i=c+state.locked
 n=i;limit='';window.scrollTo(0,0);save()
 if(i===c&&!state.intro){intro();startClock('CBC_INTRO_SEC');return}
 if(i<0){app.innerHTML=$('home').innerHTML;installGate();startClock('T_HOME_SEC');return}
 if(i===Q.length)return receipt()
 if(Q[i].s===4)return renderPair(i)
 let q=Q[i],a=answers[i]??={v:[],text:''}
 let hint=q.s===2?'請依您的實際感受，為以下 13 項敘述逐一選擇同意程度。':q.freq?'請依您平時的到店情況，每一列選擇一個頻率。':i===4?'若以上四家都沒去過，請直接按「確認，下一題」。':i===2?'請勾選所有聽過或看過的品牌。':i===3?'請合計過去 3 個月的到店次數。':q.allowEmpty?'可複選。若沒有符合的項目，可直接按「確認，下一題」。':q.rows?'每一列請選一項，全部完成後再確認。':q.field==='tel'?'手機號碼用於核對及寄送電子禮券。若不想獲得禮券回饋，請填寫「無」即可。聯絡資料與問卷分表保存，以問卷編號核對。':q.field==='email'?(phoneValue()==='無'?'您已選擇不領取禮券，可直接送出問卷。若要領取，請回上一題填入手機號碼。':'電子信箱供禮券相關聯繫使用，您也可以直接送出問卷。'):q.scale?'請選擇您的同意程度。':q.m===1?'單選':q.m<q.o.length?'複選，最多選擇 '+q.m+' 項':'可複選'
 let pos=i+1,total=Q.length
 app.innerHTML='<div class="box '+(q.rows?'sheet':'')+'"><div class="row"><b>'+sections[q.s]+'</b><small>'+('第 '+pos+' / '+total+' 題')+'</small></div><div class="bar"><div style="width:'+pos/total*100+'%"></div></div>'+
 (q.scale?'<small>'+(q.s===2?'選擇藥局時，我在意以下條件':'以下敘述符合您的個人特質嗎？')+'</small>':'')+
 '<h2 tabindex="-1">'+q.q+'</h2><small>'+hint+'</small><div id="options"></div><div id="extra"></div><div id="err" role="status" class="err"></div><nav><button onclick="back()">←　'+(i===0?'首頁':'上一題')+'</button><button class="go" id="next" onclick="nextQ()">'+(i===Q.length-1?'送出問卷':'確認，下一題　→')+'</button></nav></div>'
 if(i===c+CBC_N&&state.locked)$('next').previousElementSibling.replaceWith(document.createElement('span'))
 if(q.rows)matrix(q,a)
 else if(!q.field)$('options').innerHTML='<div class="opts '+(q.m>1?'multi ':'')+(q.scale?'scale':n===1?'places':q.o.length<=3||q.o.some(t=>t.length>20)?'single':'')+'">'+(q.s===3?state.orders[i]:q.o.map((_,j)=>j)).map(j=>'<button class="opt" data-id="'+j+'" onclick="choose('+j+')">'+q.o[j]+'</button>').join('')+'</div>'
 brandVisuals(q)
 update()
 if(i>=3)startClock(timeKeys[i<c?i-2:i-1])
}
function back(){if(state.phase)return;if(state.intro&&n>=c&&n<=c+CBC_N)return;show(n-1)}
function choose(j){
 let q=Q[n],a=answers[n],ex=q.ex||[]
 limit=''
 if(q.m===1)a.v=[j]
 else if(a.v.includes(j))a.v=a.v.filter(k=>k!==j)
 else if(ex.includes(j))a.v=[j]
 else if(a.v.length>=q.m)limit='最多可選擇 '+q.m+' 項，請先取消一個選項。'
 else a.v=[...a.v.filter(k=>!ex.includes(k)),j]
 update()
}
function update(){
 if(Q[n].s===4){save();return syncSlider()}
 let q=Q[n],a=answers[n]
 save()
 if(q.rows){
  let count=a.v.filter(Boolean).length
  $('count').textContent='已填 '+count+' / '+q.rows.length
  $('next').disabled=count!==q.rows.length
  return
 }
 document.querySelectorAll('.opt').forEach((el,j)=>{let on=a.v.includes(Number(el.dataset.id));el.classList.toggle('on',on);el.setAttribute('aria-pressed',on)})
 let other=a.v.some(j=>q.o[j]==='其他'),want=q.field||other
 if(want&&!$('field')){
 $('extra').innerHTML='<input id="field" autocomplete="off" maxlength="150" aria-label="填答內容" type="'+(q.field||'text')+'" placeholder="'+(other?'請說明其他項目':q.field==='tel'?'09xxxxxxxx 或「無」':'example@example.com')+'">'
 if(q.field==='tel'){
   $('field').type='text';$('field').required=true;$('field').setAttribute('aria-label','手機號碼或無')
 }else if(q.field==='email')$('field').setAttribute('aria-label','電子信箱（選填）')
 $('field').value=a.text;$('field').oninput=e=>{a.text=e.target.value;update()}
 }else if(!want)$('extra').innerHTML=''
 let error=other&&!a.text.trim()?'請補充說明。':''
 if(n===32&&a.text&&!phoneOK())error='請輸入 09 開頭的 10 碼手機號碼，或填寫「無」。'
 if(n===33&&a.text.trim()&&!$('field').validity.valid)error='請確認電子信箱格式，或清除內容後送出。'
 $('err').textContent=limit||error
 $('next').disabled=!!error||(n===32&&!phoneOK())||(!q.field&&!q.allowEmpty&&!a.v.length)
}
function nextQ(){
 if(state.phase||$('next').disabled)return
 if(Q[n].s===4 && activeKey!==timeKeys[n-1])return
 let v=answers[n].v
 if(n===2&&!eligible())return finish()
 if(Q[n].s===4){
  const raw=answers[n].raw
  if(n!==c+state.locked||!validRaw(raw)||state.log.length!==state.locked)return
  $('next').disabled=true
  endClock()
  state.log.push({...FIXED_PAIRS[state.locked],raw,score:raw-5,seconds:timingData()[timeKeys[n-1]]})
  state.locked++
  if(state.locked===CBC_N){
   state.payload={CBC_JSON:JSON.stringify({id:state.id,version:'V21',method:'paired-9-fixed',tasks:state.log})}
  }
 }
 if(n===33)return submitSurvey()
 show(n+1)
}
function finish(){
 endClock()
 window.scrollTo(0,0)
 app.innerHTML='<div class="box"><b>台灣行銷科學學會</b><h2>謝謝您的參與！</h2><p>您目前不在本次調查的邀請範圍內，問卷到此結束。</p><nav><button onclick="show(n)">← 上一題</button><button class="go" onclick="resetAll()">返回首頁</button></nav></div>'
}

let pending=null,busy=false
function safeText(s){
 const value=s.trim()
 return /^[=+@-]/.test(value)?'文字：'+value:value
}
const forms=window.TIMS21
function configured(){
 return forms?.version==='V21' && forms.A?.url!==forms.B?.url && ['A','B'].every(k=>{
  const f=forms[k], keys=schema[k],ids=keys.map(name=>f?.entries?.[name])
  return /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/formResponse$/.test(f?.url)&&
    ids.every(v=>/^entry\.\d+$/.test(v))&&new Set(ids).size===keys.length&&Object.keys(f.entries).length===keys.length
 })
}
function payloads(){
 if(!configured()||!state.verified||!eligible()||!phoneOK()||state.log.length!==12||state.locked!==12||!$('field').validity.valid)throw Error('Incomplete')
 const A={RID:state.id,VERSION:'V21',SCREEN_PASS:'PASS',...timingData()}
 const B={RID:state.id,PHONE:phoneValue()==='無'?'無':'TW_'+phoneValue(),EMAIL:safeText(answers[33].text)}
 // 通過篩選且完整作答者，三題篩選原始答案一併回傳 A。PASS 不表示禮券已審核。
 for(const [index,key] of Object.entries(questionKeys)){
  const q=Q[index],a=answers[index],v=a.v
  if(!Array.isArray(v)||(!q.allowEmpty&&!v.length)||v.length>q.m||new Set(v).size!==v.length||
   v.some(x=>!Number.isInteger(x)||!q.o[x])||(v.length>1&&v.some(x=>q.ex?.includes(x))))throw Error(key)
  A[key]=v.slice().sort((a,b)=>a-b).map(x=>q.o[x]).join('｜')||'NONE'
  if(q.s===3){
   const order=state.orders[index]
   if(order.length!==q.o.length||new Set(order).size!==q.o.length||order.some(j=>!Number.isInteger(j)||!q.o[j]))throw Error(key)
   A[key+'_ORDER']=order.map(j=>q.o[j]).join('｜')
  }
  if(q.o.includes('其他')){
   const other=v.some(x=>q.o[x]==='其他')
   if(other&&!a.text.trim())throw Error(key)
   A[key+'_OTHER']=other?safeText(a.text):''
  }
 }
 for(const [i,group] of [[8,'MOTIVE'],[9,'PURPOSE'],[30,'TRAIT']]){
  Q[i].rows.forEach((_,j)=>{
   const value=answers[i].v[j]
   if(!Number.isInteger(value)||!Q[i].o[value-1])throw Error(group)
   A[group+'_'+String(j+1).padStart(2,'0')]=value
  })
 }
 if(timeKeys.some(k=>!Number.isFinite(A[k])||A[k]<0))throw Error('Timing')
 const times=JSON.parse(A.CBC_TIME_SEC)
 FIXED_PAIRS.forEach(({task,left,right},i)=>{
  const r=state.log[i],prefix='CBC_'+String(task).padStart(2,'0')+'_'
  if(r.task!==task||r.left!==left||r.right!==right||!validRaw(r.raw)||r.raw!==answers[c+i].raw||
     r.score!==r.raw-5||r.seconds!==times[i]||times[i]!==A[prefix+'SEC'])throw Error(prefix)
  Object.assign(A,{[prefix+'LEFT']:left,[prefix+'RIGHT']:right,[prefix+'RAW']:r.raw,[prefix+'SCORE']:r.score})
 })
 A.CBC_TOTAL_SEC=Math.round(times.reduce((a,b)=>a+b,0)*1000)/1000
 A.CBC_JSON=state.payload.CBC_JSON
 if(JSON.stringify(JSON.parse(A.CBC_JSON).tasks)!==JSON.stringify(state.log))throw Error('Log')
 function body(k,data){
  const params=new URLSearchParams()
  for(const [name,id] of Object.entries(forms[k].entries)){
   if(data[name]==null||(!String(data[name]).trim()&&!name.endsWith('_OTHER')&&name!=='EMAIL'))throw Error(name)
   params.set(id,data[name])
  }
  if(params.size!==undefined&&params.size!==Object.keys(data).length)throw Error('Fields')
  return params
 }
 return {A:body('A',A),B:body('B',B)}
}
function receipt(){
 window.scrollTo(0,0)
 const done=state.phase==='sent'
 const title=busy?'正在傳送，請勿關閉網頁':done?'謝謝您，問卷已發出！':'傳送狀態尚未確認'
 const note=busy?'請稍候…':done?'已發出問卷與聯絡資料的送出請求。請保留問卷編號，實際收件及禮券資格以學會核對結果為準。':'請保留問卷編號，供台灣行銷科學學會查核。'+(pending?'請確認連線後再重試。若先前資料已送達，可能產生重複紀錄。':'請勿重複填答。')
 app.innerHTML='<div class="box" role="status"><b>台灣行銷科學學會</b><h2>'+title+'</h2><p>'+note+'</p><p style="overflow-wrap:anywhere">問卷編號 <span id="rid"></span></p>'+(!busy&&pending?'<button class="go" onclick="transmit()">重試傳送</button>':'')+'</div>'
 $('rid').textContent=state.id
}
function submitSurvey(){
 if(state.phase||busy)return
 endClock()
 try{pending=payloads()}catch{
  $('err').textContent='資料檢核未通過，尚未送出。請保留頁面並聯絡學會。'
  return
 }
 n=Q.length
 delete answers[32];delete answers[33]
 return transmit()
}
async function transmit(){
 if(busy||!pending)return
 busy=true
 try{
  state.phase='sending'
  save();receipt()
  await Promise.all(['A','B'].map(async k=>{
   if(!pending[k])return
   const ctrl=new AbortController()
   const timer=setTimeout(()=>ctrl.abort(),25000)
   try{
    const r=await fetch(forms[k].url,{method:'POST',mode:'no-cors',referrerPolicy:'no-referrer',credentials:'omit',body:pending[k],signal:ctrl.signal,keepalive:true})
    if(r.type!=='opaque'&&!r.ok)throw Error(k)
    delete pending[k]
   }catch(e){ /* 僅保留網路錯誤的部分待手動重試 */ }
   finally{clearTimeout(timer)}
  }))
  if(Object.keys(pending).length){state.phase='unconfirmed';save();return}
  pending=null
  state.phase='sent'
  save()
 }catch{
  // An interrupted request might have arrived. Never retry automatically.
 }finally{busy=false;receipt()}
}
function magnify(btn){
 const viewer=zoom.querySelector('.viewer')
 const big=viewer.classList.toggle('big')
 btn.textContent=big?'還原 －':'再放大 ＋'
 viewer.scrollTo(0,0)
}
function toggleScene(button){
 const paused=button.closest('.art').classList.toggle('paused')
 button.textContent=paused?'▶':'Ⅱ'
 button.setAttribute('aria-label',paused?'播放動畫':'暫停動畫')
}

if(configured())resume()
else app.innerHTML='<div class="box"><h2>問卷尚未開放</h2><p>回收設定尚未完成，請稍後再試。</p></div>'
