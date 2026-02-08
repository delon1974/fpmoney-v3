// --- 基础数据 ---
const avatars = [{id:'m1',icon:'👨‍💼'},{id:'f1',icon:'👩‍💼'},{id:'m2',icon:'🧔'},{id:'f2',icon:'👩‍💻'},{id:'r1',icon:'🤖'},{id:'a1',icon:'🦄'},{id:'a2',icon:'👽'},{id:'a3',icon:'🦁'},{id:'a4',icon:'🐼'},{id:'a5',icon:'🦊'}];
const assets = { crypto:{name:"数字币",color:"#FF3333",roi:[-0.6,1.5]}, stock:{name:"股票",color:"#FF8800",roi:[-0.2,0.4]}, gold:{name:"黄金",color:"#FFEE00",roi:[-0.1,0.2]}, estate:{name:"房产",color:"#00FF00",roi:[0.02,0.12]}, bond:{name:"债券",color:"#00CCFF",roi:[0.01,0.06]}, insur:{name:"保险",color:"#5500FF",roi:[0.02,0.03]}, cash:{name:"现金",color:"#AA00FF",roi:[0,0.02]} };
const goalPool = [{id:'car',icon:'🚗',name:'买车',defCost:30,defYear:3},{id:'house',icon:'🏠',name:'买房',defCost:500,defYear:10},{id:'marry',icon:'💍',name:'结婚',defCost:50,defYear:5},{id:'baby',icon:'👶',name:'育儿',defCost:30,defYear:6},{id:'edu',icon:'🎓',name:'留学',defCost:100,defYear:8},{id:'biz',icon:'💼',name:'创业',defCost:200,defYear:12},{id:'travel',icon:'✈️',name:'环游',defCost:80,defYear:15},{id:'retire',icon:'🌴',name:'养老',defCost:1000,defYear:20},{id:'yacht',icon:'🛳️',name:'游艇',defCost:500,defYear:18},{id:'donate',icon:'❤️',name:'慈善',defCost:50,defYear:19}];

// --- 100个事件库 ---
const fullEventPool = [
    {id:1, minAge:20, maxAge:35, msg:"📚 攻读硕士学位，学费支出 15 万，潜力大增。", effect:(p,r)=>{p.incomeGrowth+=0.01;return -15;}},
    {id:2, minAge:22, maxAge:30, msg:"💔 分手搬家，违约金及搬家费损失 3 万。", effect:(p,r)=> -3},
    {id:3, minAge:22, maxAge:35, msg:"💼 跳槽独角兽公司，年结余翻倍！", effect:(p,r)=>{p.savings*=2; return 0;}},
    {id:4, minAge:20, maxAge:35, msg:"🎒 穷游欧洲一个月，花费 5 万。", effect:(p,r)=> -5},
    {id:5, minAge:22, maxAge:40, msg:"💑 步入婚姻，收到的红包扣除酒席略有盈余 5 万。", effect:(p,r)=> 5},
    {id:6, minAge:22, maxAge:35, msg:"📉 租房遭黑中介，损失 2 万。", effect:(p,r)=> -2},
    {id:7, minAge:23, maxAge:35, msg:"💼 获得 PMP/CPA 证书，收入增长率+1%。", effect:(p,r)=>{p.incomeGrowth+=0.01; return 0;}},
    {id:8, minAge:20, maxAge:30, msg:"💻 购买高性能生产力工具，支出 4 万。", effect:(p,r)=> -4},
    {id:9, minAge:22, maxAge:35, msg:"🚗 购买代步车，支出 15 万。", effect:(p,r)=> -15},
    {id:10, minAge:22, maxAge:35, msg:"💼 被裁员领取赔偿 10 万，但今年无结余。", effect:(p,r)=>{let s=p.savings; p.savings=0; return 10-s;}},
    {id:11, minAge:20, maxAge:40, msg:"🎁 同学婚礼份子钱，累计支出 3 万。", effect:(p,r)=> -3},
    {id:12, minAge:25, maxAge:35, msg:"👶 孩子出生！年结余减少 3 万。", effect:(p,r)=>{p.savings-=3; return -3;}},
    {id:13, minAge:22, maxAge:35, msg:"💼 副业自媒体走红，获利 20 万。", effect:(p,r)=> 20},
    {id:14, minAge:20, maxAge:35, msg:"🤕 运动受伤，自费治疗 2 万。", checkInsur:true, baseLoss:2},
    {id:15, minAge:25, maxAge:40, msg:"🏠 支付买房首付，现金流减少 50 万。", effect:(p,r)=> -50},
    {id:16, minAge:35, maxAge:55, msg:"💼 晋升公司高管，期权变现 100 万！", effect:(p,r)=> 100},
    {id:17, minAge:35, maxAge:50, msg:"📉 遭遇中年危机，收入中断一年。", effect:(p,r)=>{let s=p.savings; p.savings=0; return -s;}},
    {id:18, minAge:35, maxAge:50, msg:"👶 二胎降临！年结余减少 5 万。", effect:(p,r)=>{p.savings-=5; return -5;}},
    {id:19, minAge:40, maxAge:60, msg:"🏥 父母住院，医疗及护工费 20 万。", checkInsur:true, baseLoss:20},
    {id:20, minAge:35, maxAge:55, msg:"🎓 子女读国际学校，年结余减半。", effect:(p,r)=>{let l=p.savings*0.5; p.savings*=0.5; return -l;}},
    {id:21, minAge:35, maxAge:55, msg:"💔 离婚，财产分割损失 30% 总资产。", effect:(p,r)=> -p.wealth*0.3},
    {id:22, minAge:40, maxAge:60, msg:"🦷 全家牙齿维护，花费 15 万。", checkInsur:false, effect:(p,r)=> -15},
    {id:23, minAge:35, maxAge:55, msg:"💼 创业项目获融资，资产增加 200 万！", effect:(p,r)=> 200},
    {id:24, minAge:35, maxAge:55, msg:"🚗 换购豪车，支出 60 万。", effect:(p,r)=> -60},
    {id:25, minAge:40, maxAge:60, msg:"💆‍♂️ 高端疗养院调理身体，支出 10 万。", effect:(p,r)=> -10},
    {id:26, minAge:35, maxAge:55, msg:"💼 猎头挖角，年结余提升 50%。", effect:(p,r)=>{p.savings*=1.5; return 0;}},
    {id:27, minAge:40, maxAge:60, msg:"👵 赡养老人聘请保姆，年结余减少 10 万。", effect:(p,r)=>{p.savings-=10; return -10;}},
    {id:28, minAge:35, maxAge:55, msg:"🏠 改善性换房装修，支出 80 万。", effect:(p,r)=> -80},
    {id:29, minAge:35, maxAge:55, msg:"📉 借给朋友的 30 万打水漂。", effect:(p,r)=> -30},
    {id:30, minAge:35, maxAge:55, msg:"🎓 攻读 EMBA，学费支出 40 万。", effect:(p,r)=> -40},
    {id:31, minAge:55, maxAge:99, msg:"🌴 退休！领取年金及公积金 150 万。", effect:(p,r)=> 150},
    {id:32, minAge:60, maxAge:99, msg:"🏥 慢性病治疗，年结余减少 5 万。", effect:(p,r)=>{p.savings-=5; return -5;}},
    {id:33, minAge:55, maxAge:99, msg:"👶 孙辈出生！包大红包 10 万。", effect:(p,r)=> -10},
    {id:34, minAge:60, maxAge:99, msg:"🚢 环球游轮旅行，花费 30 万。", effect:(p,r)=> -30},
    {id:35, minAge:55, maxAge:99, msg:"📉 退休收入减少，年结余减半。", effect:(p,r)=>{p.savings*=0.5; return 0;}},
    {id:36, minAge:60, maxAge:99, msg:"🏠 资助子女买房，支出 100 万。", effect:(p,r)=> -100},
    {id:37, minAge:65, maxAge:99, msg:"🏥 心脑血管手术，花费 40 万。", checkInsur:true, baseLoss:40},
    {id:38, minAge:60, maxAge:99, msg:"🤝 设立家族信托，律师费 5 万。", effect:(p,r)=> -5},
    {id:39, minAge:60, maxAge:99, msg:"🏘️ 卖大房换养老房，套现 300 万！", effect:(p,r)=> 300},
    {id:40, minAge:70, maxAge:99, msg:"🤖 购买养老陪伴机器人，花费 20 万。", effect:(p,r)=> -20},
    {id:41, minAge:0, maxAge:99, msg:"📈 史诗级大牛市！股票资产暴涨 50%！", effect:(p,r)=>p.wealth*r.stock*0.5},
    {id:42, minAge:0, maxAge:99, msg:"📉 金融海啸！股票与数字币腰斩(-50%)！", effect:(p,r)=> -p.wealth*(r.stock+r.crypto)*0.5},
    {id:43, minAge:0, maxAge:99, msg:"🏦 央行加息，资产增值 5%。", effect:(p,r)=>p.wealth*(r.cash+r.bond)*0.05},
    {id:44, minAge:0, maxAge:99, msg:"📉 债券违约潮，债券损失 40%。", effect:(p,r)=> -p.wealth*r.bond*0.4},
    {id:45, minAge:0, maxAge:99, msg:"🚀 科技突破，股票资产涨 30%。", effect:(p,r)=>p.wealth*r.stock*0.3},
    {id:46, minAge:0, maxAge:99, msg:"🏠 房产税开征，房产价值跌 15%。", effect:(p,r)=> -p.wealth*r.estate*0.15},
    {id:47, minAge:0, maxAge:99, msg:"🥇 乱世买黄金，金价大涨 40%。", effect:(p,r)=>p.wealth*r.gold*0.4},
    {id:48, minAge:0, maxAge:99, msg:"📉 恶性通胀！现金缩水 20%。", effect:(p,r)=> -p.wealth*r.cash*0.2},
    {id:49, minAge:0, maxAge:99, msg:"🚀 币圈资产翻倍(+100%)！", effect:(p,r)=>p.wealth*r.crypto*1.0},
    {id:50, minAge:0, maxAge:99, msg:"📉 外资撤离，股市跌 20%。", effect:(p,r)=> -p.wealth*r.stock*0.2},
    {id:51, minAge:0, maxAge:99, msg:"🏠 城市举办大型赛事，房产普涨 20%。", effect:(p,r)=>p.wealth*r.estate*0.2},
    {id:52, minAge:0, maxAge:99, msg:"🏦 负利率时代，现金缩水 5%。", effect:(p,r)=> -p.wealth*r.cash*0.05},
    {id:53, minAge:0, maxAge:99, msg:"🌍 区域战争，整体资产跌 10%。", effect:(p,r)=> -p.wealth*0.1},
    {id:54, minAge:0, maxAge:99, msg:"🤖 AI 接管交易，激进投资损失 20%。", effect:(p,r)=> -p.wealth*(r.stock+r.crypto)*0.2},
    {id:55, minAge:0, maxAge:99, msg:"🚀 生物医药突破，股票增值 15%。", effect:(p,r)=>p.wealth*r.stock*0.15},
    {id:56, minAge:0, maxAge:99, msg:"🔥 家中失火，损失 50 万。", checkInsur:true, baseLoss:50},
    {id:57, minAge:0, maxAge:99, msg:"🚗 交通事故全责，赔偿 30 万。", checkInsur:true, baseLoss:30},
    {id:58, minAge:0, maxAge:99, msg:"🌩️ 遭入室盗窃，损失 10 万。", checkInsur:true, baseLoss:10},
    {id:59, minAge:0, maxAge:99, msg:"🌪️ 台风侵袭，房屋受损 20 万。", checkInsur:true, baseLoss:20},
    {id:60, minAge:0, maxAge:99, msg:"⚖️ 邻里诉讼，赔偿 15 万。", checkInsur:true, baseLoss:15},
    {id:61, minAge:0, maxAge:99, msg:"🏥 急性手术，花费 5 万。", checkInsur:true, baseLoss:5},
    {id:62, minAge:0, maxAge:99, msg:"🆔 身份被盗用，损失 8 万。", checkInsur:false, effect:(p,r)=> -8},
    {id:63, minAge:0, maxAge:99, msg:"🐶 宠物咬伤他人，赔偿 5 万。", checkInsur:true, baseLoss:5},
    {id:64, minAge:0, maxAge:99, msg:"🦠 流行病爆发，自费治疗 10 万。", checkInsur:true, baseLoss:10},
    {id:65, minAge:0, maxAge:99, msg:"📱 手机电脑同时损坏，花费 3 万。", checkInsur:false, effect:(p,r)=> -3},
    {id:66, minAge:0, maxAge:99, msg:"🍀 彩票中二等奖！获 20 万。", effect:(p,r)=>20},
    {id:67, minAge:0, maxAge:99, msg:"💸 遭遇杀猪盘，被骗 25 万。", effect:(p,r)=> -25},
    {id:68, minAge:0, maxAge:99, msg:"🎁 意外遗产 60 万元。", effect:(p,r)=>60},
    {id:69, minAge:0, maxAge:99, msg:"🏛️ 政府发放通胀补贴 3 万。", effect:(p,r)=>3},
    {id:70, minAge:0, maxAge:99, msg:"💎 淘到古董，获利 10 万。", effect:(p,r)=>10},
    {id:71, minAge:0, maxAge:99, msg:"📉 借钱不还，坏账损失 10 万。", effect:(p,r)=> -10},
    {id:72, minAge:0, maxAge:99, msg:"📜 补缴税款及罚金 15 万。", effect:(p,r)=> -15},
    {id:73, minAge:0, maxAge:99, msg:"🎉 电视问答获胜，奖金 5 万。", effect:(p,r)=>5},
    {id:74, minAge:0, maxAge:99, msg:"📉 理财暴雷，损失 20 万。", effect:(p,r)=> -20},
    {id:75, minAge:0, maxAge:99, msg:"🚗 车牌增值 5 万。", effect:(p,r)=>5},
    {id:76, minAge:25, maxAge:45, msg:"📚 考取 MBA，学费 30 万。", effect:(p,r)=> -30},
    {id:77, minAge:30, maxAge:60, msg:"🏠 物业费涨价，年结余减 1 万。", effect:(p,r)=>{p.savings-=1; return -1;}},
    {id:78, minAge:20, maxAge:40, msg:"🦷 拔智齿，花费 1 万。", effect:(p,r)=> -1},
    {id:79, minAge:0, maxAge:99, msg:"📉 奢侈品市场崩盘，资产缩水 5%。", effect:(p,r)=> -p.wealth*0.05},
    {id:80, minAge:0, maxAge:99, msg:"📈 艺术品市场火热，增值 5%。", effect:(p,r)=> p.wealth*0.05},
    {id:81, minAge:25, maxAge:50, msg:"👶 天价夏令营，支出 5 万。", effect:(p,r)=> -5},
    {id:82, minAge:30, maxAge:60, msg:"🚗 车辆大修，支出 8 万。", effect:(p,r)=> -8},
    {id:83, minAge:0, maxAge:99, msg:"🏦 银行多算利息，获利 1 万。", effect:(p,r)=> 1},
    {id:84, minAge:20, maxAge:50, msg:"💔 伴侣失业，年结余减半。", effect:(p,r)=>{p.savings*=0.5; return 0;}},
    {id:85, minAge:0, maxAge:99, msg:"🔥 邻居着火波及，损失 20 万。", checkInsur:true, baseLoss:20},
    {id:86, minAge:0, maxAge:99, msg:"📉 遭遇抢劫，损失 5 万。", effect:(p,r)=> -5},
    {id:87, minAge:25, maxAge:50, msg:"💼 通勤成本增加，买车支出 20 万。", effect:(p,r)=> -20},
    {id:88, minAge:40, maxAge:70, msg:"🏥 腰椎手术，花费 10 万。", checkInsur:true, baseLoss:10},
    {id:89, minAge:0, maxAge:99, msg:"🌍 碳排放税，高耗能资产贬值 5%。", effect:(p,r)=> -p.wealth*0.05},
    {id:90, minAge:0, maxAge:99, msg:"🚀 新能源革命，股票大涨 20%。", effect:(p,r)=>p.wealth*r.stock*0.2},
    {id:91, minAge:20, maxAge:40, msg:"💑 恋爱开销大，年结余减少 2 万。", effect:(p,r)=>{p.savings-=2; return -2;}},
    {id:92, minAge:50, maxAge:80, msg:"👵 聘请护工，年结余减少 8 万。", effect:(p,r)=>{p.savings-=8; return -8;}},
    {id:93, minAge:0, maxAge:99, msg:"📈 消费主义盛行，现金缩水 10%。", effect:(p,r)=> -p.wealth*r.cash*0.1},
    {id:94, minAge:0, maxAge:99, msg:"📉 反垄断调查，科技股跌 20%。", effect:(p,r)=> -p.wealth*r.stock*0.2},
    {id:95, minAge:30, maxAge:60, msg:"🏠 房屋漏水维修，花费 5 万。", effect:(p,r)=> -5},
    {id:96, minAge:0, maxAge:99, msg:"🐶 收养流浪动物，年结余减少 1 万。", effect:(p,r)=>{p.savings-=1; return -1;}},
    {id:97, minAge:20, maxAge:99, msg:"🎁 抽奖中手机，省下 1 万。", effect:(p,r)=> 1},
    {id:98, minAge:35, maxAge:60, msg:"💼 行业协会会费支出 5 万。", effect:(p,r)=> -5},
    {id:99, minAge:0, maxAge:99, msg:"📉 转账错误无法追回，损失 2 万。", effect:(p,r)=> -2},
    {id:100, minAge:0, maxAge:99, msg:"🎉 社区模范家庭奖金 2 千元。", effect:(p,r)=> 0.2}
];

let player = {name:"玩家",avatar:avatars[0],wealth:0,savings:0,inflation:0.03,incomeGrowth:0.05,age:30};
let gameState = {round:0,maxRound:20,goals:[],history:[],chart:null,pieChart:null,finalChart:null,usedEvents:new Set(),yearlyLog:[], yearlyReturns:[]};
let selectedGoalIds = new Set();

function init() {
    const avContainer = document.getElementById('avatar-container');
    avatars.forEach((av,i)=> avContainer.innerHTML+=`<div class="avatar-option ${i===0?'selected':''}" onclick="selectAvatar('${av.id}',this)">${av.icon}</div>`);
    const poolDiv = document.getElementById('goal-pool');
    goalPool.forEach(g=> poolDiv.innerHTML+=`<div class="goal-item" onclick="toggleGoal('${g.id}',this)"><span>${g.icon}</span><label>${g.name}</label></div>`);
    const inputs = document.getElementById('pikmin-inputs');
    Object.keys(assets).forEach(k=>{
        const icon = `<svg viewBox="0 0 100 100" class="pik-icon"><circle cx="50" cy="50" r="40" fill="${assets[k].color}"/><path d="M50 10 Q50 0 60 5" stroke="#2ecc71" stroke-width="5" fill="none"/></svg>`;
        inputs.innerHTML+=`<div class="input-item">${icon}<label style="color:#aaa;font-size:10px;">${assets[k].name}</label><input type="number" id="i-${k}" value="0" oninput="validateInput()"></div>`;
    });
    initPieChart();
    loadData();
}

function applyStrategy(level) {
    Object.keys(assets).forEach(k => document.getElementById(`i-${k}`).value = 0);
    let config = {};
    switch(level) {
        case 1: config = {cash:40, bond:30, insur:30}; break; 
        case 2: config = {cash:20, bond:40, insur:20, gold:10, estate:10}; break; 
        case 3: config = {bond:30, estate:30, gold:10, stock:10, insur:10, cash:10}; break; 
        case 4: config = {stock:20, estate:20, bond:20, gold:10, insur:10, cash:10, crypto:10}; break; 
        case 5: config = {stock:40, estate:20, crypto:10, gold:10, bond:10, cash:10}; break; 
        case 6: config = {stock:50, crypto:20, estate:10, gold:10, cash:10}; break; 
        case 7: config = {crypto:40, stock:40, estate:10, cash:10}; break; 
    }
    Object.keys(config).forEach(k => document.getElementById(`i-${k}`).value = config[k]);
    validateInput();
}

function selectAvatar(id,el){document.querySelectorAll('.avatar-option').forEach(e=>e.classList.remove('selected'));el.classList.add('selected');}
function toggleGoal(id,el){
    if(selectedGoalIds.has(id)){selectedGoalIds.delete(id);el.classList.remove('picked');document.getElementById(`conf-${id}`).remove();}
    else{
        if(selectedGoalIds.size>=5)return alert("最多5个");selectedGoalIds.add(id);el.classList.add('picked');
        const g=goalPool.find(x=>x.id===id);
        document.getElementById('selected-goals-container').innerHTML+=`<div class="goal-input-box show" id="conf-${id}"><strong style="color:#2ed573">${g.icon} ${g.name}</strong><div style="display:flex;gap:5px;margin-top:5px;font-size:12px;align-items:center;">金额:<input type="number" id="cost-${id}" value="${g.defCost}" style="width:40px;background:#222;border:1px solid #444;color:white;">万 年份:<input type="number" id="year-${id}" value="${g.defYear}" style="width:30px;background:#222;border:1px solid #444;color:white;">年</div></div>`;
    }
}

function finishSetup(){
    saveData();
    player.name=document.getElementById('player-name').value;
    player.age=Number(document.getElementById('player-age').value);
    
    // 105岁生命边界锁
    let d = Number(document.getElementById('game-duration').value);
    if (player.age + d > 105) {
        d = 105 - player.age;
        alert(`⚠️ 系统提示：人类模拟极限为 105 岁。\n您的规划年限已自动调整为 ${d} 年。`);
    }
    if(d < 1) d = 1;
    gameState.maxRound = d;

    const sId=document.querySelector('.avatar-option.selected').getAttribute('onclick').match(/'(.*?)'/)[1];
    player.avatar=avatars.find(a=>a.id===sId);
    player.wealth=Number(document.getElementById('init-wealth').value);
    player.savings=Number(document.getElementById('annual-savings').value);
    player.inflation = Number(document.getElementById('inflation-rate').value) / 100;
    player.incomeGrowth = Number(document.getElementById('income-growth').value) / 100;
    
    gameState.goals=[]; 
    selectedGoalIds.forEach(id=>{
        let y=Number(document.getElementById(`year-${id}`).value);
        if(y > gameState.maxRound) y = gameState.maxRound; if(y < 1) y = 1;
        gameState.goals.push({id:id,icon:goalPool.find(x=>x.id===id).icon,name:goalPool.find(x=>x.id===id).name,cost:Number(document.getElementById(`cost-${id}`).value),year:y,done:false});
    });
    gameState.goals.sort((a,b)=>a.year-b.year);
    document.getElementById('setup-screen').style.display='none'; document.getElementById('report-screen').style.display='none';
    document.getElementById('disp-name').innerText=player.name; document.getElementById('disp-avatar').innerText=player.avatar.icon;
    document.getElementById('wealth-display').innerText=Math.floor(player.wealth); document.getElementById('report-duration').innerText=gameState.maxRound;
    document.getElementById('age-display').innerText=player.age;

    gameState.round=0; gameState.history=[]; gameState.usedEvents=new Set(); gameState.yearlyLog=[]; gameState.yearlyReturns=[];
    
    initLineChart(); renderTimeline(); validateInput(); spawnPikmins({});
}

function validateInput(){
    let total=0; let pData=[]; Object.keys(assets).forEach(k=>{let v=Number(document.getElementById(`i-${k}`).value||0);total+=v;pData.push(v);});
    gameState.pieChart.data.datasets[0].data=pData; gameState.pieChart.update();
    document.getElementById('remain-pct').innerText=(100-total)+"%";
    const btn=document.getElementById('exec-btn');
    btn.disabled=(total!==100); btn.style.background=(total===100?"#27ae60":"#444"); btn.innerText=(total===100?"执行决策":"分配未完成");
}

function calculateSharpe(returns) {
    if (returns.length === 0) return 0;
    const rf = 2.0; 
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    if (stdDev === 0) return 0;
    return (mean - rf) / stdDev;
}

function nextRound(){
    if(gameState.round>=gameState.maxRound)return showReport();
    let ratios={}; Object.keys(assets).forEach(k=>ratios[k]=Number(document.getElementById(`i-${k}`).value)/100);
    
    gameState.history.push({
        wealth:player.wealth, savings:player.savings, round:gameState.round, chartData:[...gameState.chart.data.datasets[0].data], usedEvents:new Set(gameState.usedEvents), goals:JSON.parse(JSON.stringify(gameState.goals)), yearlyLog:JSON.parse(JSON.stringify(gameState.yearlyLog)), yearlyReturns:[...gameState.yearlyReturns]
    });

    let startW = player.wealth;
    let invested = player.wealth + player.savings;
    player.wealth = invested;

    let log = ""; let eLog = "无"; let gLog = "";
    let currentAge = player.age + gameState.round;

    let available = fullEventPool.filter(e => {
        if(gameState.usedEvents.has(e.id)) return false;
        let min = e.minAge || 0;
        let max = e.maxAge || 99;
        return currentAge >= min && currentAge <= max;
    });

    if(available.length > 0) {
        let idx = Math.floor(Math.random() * available.length);
        let evt = available[idx];
        gameState.usedEvents.add(evt.id);

        let change = 0;
        let msg = evt.msg;

        if(evt.checkInsur) {
            let cover = Math.min(ratios.insur / 0.2, 1.0);
            let loss = evt.baseLoss * (1 - cover * 0.9);
            change = -loss;
            if(cover > 0.1) msg += ` (🛡️ 保险生效，损失降至 ${loss.toFixed(1)}万)`;
            else msg += ` (⚠️ 无保险，全额损失 ${evt.baseLoss}万)`;
        } else {
            change = evt.effect(player, ratios);
        }
        player.wealth += change;
        log = msg; eLog = msg;
    } else {
        log = "📅 岁月静好，无特殊事件。";
    }

    Object.keys(assets).forEach(k=>{
        let r=Math.random()*(assets[k].roi[1]-assets[k].roi[0])+assets[k].roi[0];
        player.wealth+=(player.wealth*ratios[k]*r);
    });

    let roi = 0; 
    if(invested > 0) roi = ((player.wealth - invested) / invested) * 100;
    gameState.yearlyReturns.push(roi);

    gameState.goals.forEach(g=>{
        if(g.year===(gameState.round+1)&&!g.done){
            const el=document.getElementById(`t-${g.year}`); el.classList.add('active');
            if(player.wealth>=g.cost){ player.wealth-=g.cost; g.done=true; el.classList.add('done'); log+=` 🎉 达成${g.name}!`; gLog=`达成${g.name}`; }
            else{ el.style.opacity=0.3; log+=` 😭 错过${g.name}`; gLog=`错过${g.name}`; }
        }
    });

    player.savings = player.savings * (1 + player.incomeGrowth);
    gameState.goals.forEach(g => { if(!g.done) g.cost = g.cost * (1 + player.inflation); });
    renderTimeline();

    gameState.round++;
    gameState.yearlyLog.push({year:gameState.round, age: player.age + gameState.round, start:Math.floor(startW), end:Math.floor(player.wealth), roi: roi.toFixed(1) + "%", event:eLog, goal:gLog});

    document.getElementById('wealth-display').innerText=Math.floor(player.wealth);
    const roiEl = document.getElementById('roi-display'); roiEl.innerText = roi.toFixed(1) + "%"; roiEl.className = roi >= 0 ? '' : 'negative';
    document.getElementById('round-display').innerText=gameState.round+"/"+gameState.maxRound;
    document.getElementById('event-log').innerText=log;
    document.getElementById('age-display').innerText = player.age + gameState.round;

    gameState.chart.data.datasets[0].data[gameState.round]=player.wealth; 
    gameState.chart.update(); 
    spawnPikmins(ratios);

    if(gameState.round===gameState.maxRound) setTimeout(showReport,1000);
}

function rewind(){
    if(gameState.history.length===0)return alert("已到原点");
    let p=gameState.history.pop(); 
    player.wealth=p.wealth; player.savings=p.savings; 
    gameState.round=p.round; gameState.usedEvents=p.usedEvents; 
    gameState.goals=p.goals; gameState.yearlyLog=p.yearlyLog;
    gameState.yearlyReturns=p.yearlyReturns;

    for(let i=gameState.round+1;i<=gameState.maxRound;i++)gameState.chart.data.datasets[0].data[i]=null; gameState.chart.update();
    document.getElementById('wealth-display').innerText=Math.floor(player.wealth); 
    document.getElementById('round-display').innerText=gameState.round+"/"+gameState.maxRound; 
    document.getElementById('roi-display').innerText="-";
    document.getElementById('event-log').innerText="时光倒流...";
    document.getElementById('age-display').innerText = player.age + gameState.round;
    renderTimeline(); 
    gameState.goals.forEach(g=>{if(g.done)document.getElementById(`t-${g.year}`).classList.add('done');});
}

function showReport(){
    document.getElementById('report-screen').style.display='flex';
    const ctxF=document.getElementById('finalChart').getContext('2d');
    if(gameState.finalChart)gameState.finalChart.destroy();
    gameState.finalChart=new Chart(ctxF,{type:'line',data:gameState.chart.data,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666'}},y:{ticks:{color:'#666'}}}}});
    
    let d=gameState.goals.filter(g=>g.done).length;
    let finalWealth = Math.floor(player.wealth);
    let finalAge = player.age + gameState.maxRound;
    
    let sharpe = calculateSharpe(gameState.yearlyReturns).toFixed(2);
    let sharpeEval = "";
    let sharpeColor = "#aaa";
    if(sharpe >= 1.0) { sharpeEval = "🌟 优秀 (高性价比)"; sharpeColor = "#2ed573"; }
    else if(sharpe >= 0.5) { sharpeEval = "✅ 合格 (稳健)"; sharpeColor = "#f1c40f"; }
    else if(sharpe > 0) { sharpeEval = "⚠️ 一般 (波动大)"; sharpeColor = "#e67e22"; }
    else { sharpeEval = "💀 亏损或风险极高"; sharpeColor = "#c0392b"; }

    let reportText = `【${player.name}】\n💰最終: ${finalWealth}萬\n👴年齡: ${finalAge}歲\n🎯目標: ${d}/${gameState.goals.length}\n📊夏普: ${sharpe}`;
    
    document.getElementById('final-stats').innerHTML=`
        <div style="background:#222; padding:10px; border-radius:8px; margin-bottom:10px; border:1px solid #444;">
            <p style="font-size:16px; color:#2ed573; margin-bottom:5px;">${player.name} (${player.avatar.icon})</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; text-align:center;">
                <div>最终资产<br><b style="color:#f1c40f; font-size:18px;">${finalWealth}万</b></div>
                <div>夏普比率<br><b style="color:${sharpeColor}; font-size:18px;">${sharpe}</b></div>
            </div>
            <p style="margin-top:10px; font-size:12px; color:${sharpeColor}">评价: ${sharpeEval}</p>
        </div>
        <button onclick="copyScore('${reportText.replace(/\n/g, '\\n')}')" style="width:100%; background:#8e44ad; color:white; border:none; padding:10px; border-radius:5px; font-weight:bold; margin-bottom:10px; cursor:pointer;">📋 复制战绩 (发群里)</button>
    `;
}

function copyScore(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("战绩已复制！\n请粘贴到微信群或发给老师。");
    }).catch(err => {
        alert("复制失败，请手动截图。");
    });
}

function initLineChart(){ const ctx=document.getElementById('liveChart').getContext('2d'); if(gameState.chart)gameState.chart.destroy(); let l=Array.from({length:gameState.maxRound+1},(_,i)=>`Y${i}`); let d=new Array(gameState.maxRound+1).fill(null); d[0]=player.wealth; gameState.chart=new Chart(ctx,{type:'line',data:{labels:l,datasets:[{label:'资产',data:d,borderColor:'#2ed573',backgroundColor:'rgba(46,213,115,0.1)',tension:0.2,fill:true}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666'},grid:{color:'#222'}},y:{ticks:{color:'#666'},grid:{color:'#222'}}}}}); }
function initPieChart(){const ctx=document.getElementById('allocationChart').getContext('2d');gameState.pieChart=new Chart(ctx,{type:'doughnut',data:{labels:Object.values(assets).map(a=>a.name),datasets:[{data:[0,0,0,0,0,0,0],backgroundColor:Object.values(assets).map(a=>a.color),borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},cutout:'60%'}});}
function renderTimeline(){ document.getElementById('timeline').innerHTML = gameState.goals.map(g => `<div class="t-goal ${g.done?'done':''}" id="t-${g.year}"><div class="t-year-badge">Y${g.year}</div>${g.icon}<div class="t-cost-badge">${Math.round(g.cost)}w</div></div>`).join(''); }
const canvas=document.getElementById('gameCanvas'); const ctx=canvas.getContext('2d'); let sprites=[];
class Sprite{constructor(c){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.c=c;this.vx=(Math.random()-0.5)*3;this.vy=(Math.random()-0.5)*3;}draw(){ctx.fillStyle=this.c;ctx.beginPath();ctx.arc(this.x,this.y,3,0,Math.PI*2);ctx.fill();ctx.fillStyle="white";ctx.beginPath();ctx.arc(this.x-1,this.y-1,1,0,Math.PI*2);ctx.fill();}update(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>canvas.width)this.vx*=-1;if(this.y<0||this.y>canvas.height)this.vy*=-1;this.draw();}}
function spawnPikmins(r){canvas.width=canvas.parentElement.offsetWidth;canvas.height=canvas.parentElement.offsetHeight;sprites=[];Object.keys(assets).forEach(k=>{for(let i=0;i<(r[k]||0)*50;i++)sprites.push(new Sprite(assets[k].color));});}
function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);sprites.forEach(s=>s.update());requestAnimationFrame(animate);}
function downloadWord(){const rows=gameState.yearlyLog.map(l=>`<tr><td>${l.year} (Age ${l.age})</td><td>${l.start}万</td><td>${l.end}万</td><td>${l.roi}</td><td>${l.event}</td><td>${l.goal}</td></tr>`).join('');const img=gameState.finalChart.toBase64Image();const html=`<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'></head><body><h1 style="text-align:center">PikMoney 报告</h1><img src="${img}" width="500"/><table border="1" style="width:100%;border-collapse:collapse;text-align:center;"><tr><th>年份/年龄</th><th>初</th><th>末</th><th>收益率</th><th>事件</th><th>目标</th></tr>${rows}</table></body></html>`;const blob=new Blob([html],{type:'application/msword'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download="报告.doc";link.click();}
function saveData(){localStorage.setItem('pik_v3_4',JSON.stringify({name:document.getElementById('player-name').value,age:document.getElementById('player-age').value,avatarId:document.querySelector('.avatar-option.selected').getAttribute('onclick').match(/'(.*?)'/)[1],initW:document.getElementById('init-wealth').value,annSav:document.getElementById('annual-savings').value,dur:document.getElementById('game-duration').value}));}
function loadData(){const d=JSON.parse(localStorage.getItem('pik_v3_4'));if(d){document.getElementById('player-name').value=d.name;if(d.age)document.getElementById('player-age').value=d.age;document.getElementById('init-wealth').value=d.initW;document.getElementById('annual-savings').value=d.annSav;document.getElementById('game-duration').value=d.dur;const t=Array.from(document.querySelectorAll('.avatar-option')).find(e=>e.getAttribute('onclick').includes(d.avatarId));if(t)t.click();}}
function replayGame(){document.getElementById('report-screen').style.display='none';document.getElementById('setup-screen').style.display='flex';}

init(); animate();