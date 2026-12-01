// Extend this catalog toward 600 entries by adding rows that follow the same schema.
const topics = [
  { id:'office', name:'辦公室溝通與管理', en:'Office & Administration', icon:'▤', color:'blue', words:[
    ['agenda','n.','議程','a-gen-da','Our agenda includes the quarterly hiring plan.','我們的議程包含季度招募計畫。','set an agenda','agendum（待辦事項）','cover / address an item'],
    ['reschedule','v.','重新安排','re-sched-ule','Could we reschedule the client call for Friday?','我們可以把客戶電話會議改到週五嗎？','reschedule a meeting','re-（再次）+ schedule（排程）','postpone / arrange for another time'],
    ['supervisor','n.','主管','su-per-vi-sor','Please ask your supervisor to approve the request.','請向你的主管提出核准申請。','immediate supervisor','super（在上）+ vis（看）+ -or（人）','manager / person in charge'],
    ['out of order','phr.','故障；無法使用','out-of-or-der','The copy machine is out of order until noon.','影印機在中午前都故障無法使用。','equipment out of order','order（運作秩序）','not working / unavailable'],
    ['colleague','n.','同事','col-league','A colleague will cover the reception desk.','一位同事會代班接待櫃台。','work with a colleague','col-（共同）+ league（夥伴）','coworker / fellow employee'],
    ['deadline','n.','截止期限','dead-line','Please submit the report before the deadline.','請在截止期限前提交報告。','meet a deadline','dead（最終）+ line（界線）','due date / time limit'],
    ['efficient','adj.','有效率的','ef-fi-cient','The new filing system is more efficient.','新的歸檔系統更有效率。','efficient process','ef-（出）+ fic（做）+ -ent（具有）','productive / time-saving'],
    ['notify','v.','通知','no-ti-fy','Notify the team if your schedule changes.','若行程有變，請通知團隊。','notify someone of a change','not（標記）+ -ify（使）','inform / let someone know'],
  ]},
  { id:'finance', name:'財務預算與報表', en:'Finance & Budgeting', icon:'◈', color:'green', words:[
    ['revenue','n.','營收','rev-e-nue','Online sales generated most of the revenue.','線上銷售創造了大部分營收。','annual revenue','re-（回）+ ven（來）','income / sales proceeds'],
    ['invoice','n.','發票；請款單','in-voice','Please attach the invoice to your expense claim.','請將發票附在費用申報中。','issue an invoice','in-（進入）+ voice（聲音；帳目）','bill / payment request'],
    ['reimburse','v.','報銷；償還','re-im-burse','The company will reimburse your travel expenses.','公司會報銷你的差旅費。','reimburse an employee','re-（回）+ imburse（放入錢包）','repay / refund'],
    ['outstanding','adj.','未付清的；傑出的','out-stand-ing','Several invoices remain outstanding this month.','本月仍有幾張發票尚未付款。','outstanding balance','out（在外）+ stand（保持）','unpaid / remaining'],
    ['budget','n.','預算','bud-get','The department stayed within its annual budget.','部門支出控制在年度預算內。','within the budget','源自古法語 bougette（小袋）','funds available / spending plan'],
    ['expenditure','n.','支出','ex-pen-di-ture','Travel expenditure fell by eight percent.','差旅支出下降了百分之八。','capital expenditure','ex-（向外）+ pend（花費）','expenses / outlay'],
    ['allocate','v.','分配；撥出','al-lo-cate','We allocated extra funds to staff training.','我們額外撥款給員工培訓。','allocate funds','loc（放置）+ -ate（使）','assign / set aside'],
    ['quarterly','adv.','每季；每季一次','quar-ter-ly','The finance team reviews expenses quarterly.','財務團隊每季檢視支出。','quarterly report','quarter（四分之一）+ -ly','every three months / four times a year'],
  ]},
  { id:'hr', name:'人事招聘與培訓', en:'HR & Recruitment', icon:'♙', color:'purple', words:[
    ['applicant','n.','申請人；應徵者','ap-pli-cant','Each applicant must complete an online form.','每位應徵者都必須填寫線上表格。','job applicant','ap-（朝向）+ plic（申請）','candidate / person applying'],
    ['qualification','n.','資格；條件','qual-i-fi-ca-tion','The position requires a teaching qualification.','這個職位需要具備教學資格。','meet the qualifications','qual（品質）+ -ify（使）+ -ation','credentials / required experience'],
    ['probation','n.','試用期','pro-ba-tion','New employees have a three-month probation period.','新進員工有三個月的試用期。','probation period','pro-（向前）+ bat（測試）','trial period / initial evaluation'],
    ['promotion','n.','升遷；促銷','pro-mo-tion','Her promotion to team lead takes effect in June.','她升任組長一職將於六月生效。','earn a promotion','pro-（向前）+ mot（移動）','advancement / move to a higher role'],
    ['recruit','v.','招募','re-cruit','We plan to recruit two customer service agents.','我們計畫招募兩位客服專員。','recruit new staff','re-（再次）+ cruit（成長）','hire / bring in staff'],
    ['orientation','n.','新人訓練；導覽','o-ri-en-ta-tion','Orientation begins at 9 a.m. on Monday.','新人訓練週一上午九點開始。','employee orientation','orient（定位；定向）+ -ation','induction / introduction session'],
    ['eligible','adj.','符合資格的','el-i-gi-ble','Part-time staff are eligible for this benefit.','兼職員工符合此項福利的資格。','eligible for benefits','elig（選擇）+ -ible（可…的）','qualified / entitled'],
    ['appraisal','n.','績效評估','ap-prais-al','Managers complete staff appraisals in December.','經理於十二月完成員工績效評估。','performance appraisal','ap-（加強）+ prais（評價）','evaluation / performance review'],
  ]},
  { id:'business', name:'商務會議與合約談判', en:'Meetings & Contracts', icon:'◇', color:'amber', words:[
    ['negotiate','v.','協商；談判','ne-go-ti-ate','Our lawyers will negotiate the final terms.','我們的律師將協商最終條款。','negotiate a contract','neg-（否定）+ oti（閒暇；交易）','discuss terms / bargain'],
    ['clause','n.','條款','clause','The warranty clause covers replacement parts.','保固條款涵蓋更換零件。','contract clause','claus（關閉；條文）','provision / section of an agreement'],
    ['proposal','n.','提案；建議','pro-pos-al','The board reviewed our proposal yesterday.','董事會昨天審閱了我們的提案。','submit a proposal','pro-（向前）+ pos（放置）','plan / recommendation'],
    ['reach a consensus','phr.','達成共識','reach-a-con-sen-sus','The teams reached a consensus on the delivery date.','各團隊就交貨日期達成共識。','reach a consensus','consent（同意）+ consensus（共同意見）','come to an agreement / agree'],
    ['negotiate terms','phr.','協商條件','ne-go-ti-ate-terms','Both parties negotiated terms for the renewal.','雙方就續約條件進行協商。','negotiate favorable terms','negotiation（談判）','discuss / settle the conditions'],
    ['amendment','n.','修正案；修改','a-mend-ment','The amendment changes the payment schedule.','這項修正更改了付款時程。','contract amendment','amend（修改）+ -ment（結果）','revision / change to an agreement'],
    ['tentative','adj.','暫定的；試探性的','ten-ta-tive','Tuesday is the tentative date for the launch.','週二是產品發表會的暫定日期。','tentative schedule','tent（伸展；嘗試）+ -ive','provisional / not yet final'],
    ['convene','v.','召集；召開','con-vene','The committee will convene next Thursday.','委員會將於下週四召開會議。','convene a meeting','con-（一起）+ ven（來）','hold / call a meeting'],
  ]},
];

const ipaMap={
  agenda:'/əˈdʒendə/',reschedule:'/ˌriːˈskedʒuːl/',supervisor:'/ˈsuːpərˌvaɪzər/','out of order':'/aʊt əv ˈɔrdər/',colleague:'/ˈkɑliːɡ/',deadline:'/ˈdedlaɪn/',efficient:'/ɪˈfɪʃənt/',notify:'/ˈnoʊtɪfaɪ/',
  revenue:'/ˈrevənuː/',invoice:'/ˈɪnvɔɪs/',reimburse:'/ˌriːɪmˈbɜːrs/',outstanding:'/aʊtˈstændɪŋ/',budget:'/ˈbʌdʒɪt/',expenditure:'/ɪkˈspendɪtʃər/',allocate:'/ˈæləkeɪt/',quarterly:'/ˈkwɔrtərli/',
  applicant:'/ˈæplɪkənt/',qualification:'/ˌkwɑlɪfɪˈkeɪʃən/',probation:'/proʊˈbeɪʃən/',promotion:'/prəˈmoʊʃən/',recruit:'/rɪˈkruːt/',orientation:'/ˌɔriənˈteɪʃən/',eligible:'/ˈelɪdʒəbəl/',appraisal:'/əˈpreɪzəl/',
  negotiate:'/nɪˈɡoʊʃieɪt/',clause:'/klɔz/',proposal:'/prəˈpoʊzəl/','reach a consensus':'/riːtʃ ə kənˈsensəs/','negotiate terms':'/nɪˈɡoʊʃieɪt tɜːrmz/',amendment:'/əˈmendmənt/',tentative:'/ˈtentətɪv/',convene:'/kənˈviːn/'
};

export const wordBank = topics.flatMap((topic, ti) => topic.words.map((w, wi) => ({
  id:`${topic.id}-${wi+1}`, word:w[0], ipa:ipaMap[w[0]], pos:w[1], meaningZh:w[2], syllables:w[3],
  usAudioText:w[0], ukAudioText:w[0], exampleEn:w[4], exampleZh:w[5], collocations:[w[6], w[0].split(' ').length > 1 ? w[0] : `${w[0]} in the workplace`], rootBreakdown:w[7],
  paraphraseTrap:{ original:w[0], paraphrase:w[8].split(' / '), note:'多益常改寫關鍵字，請留意語意相同但用字不同的選項。' }, topic:{id:topic.id,name:topic.name,unit:Math.floor(wi/4)+1}, level:Math.floor(wi/4)+1,
})));

export const topicList=topics.map(({words,...topic})=>topic);
export const levels=[{id:1,title:'職場實習生',en:'Intern',min:0,max:300,score:'400–500'},{id:2,title:'辦公室專員',en:'Specialist',min:301,max:800,score:'500–650'},{id:3,title:'部門經理',en:'Manager',min:801,max:1500,score:'650–750'},{id:4,title:'專案總監',en:'Director',min:1501,max:2500,score:'750–850'},{id:5,title:'執行長',en:'CEO',min:2501,max:Infinity,score:'860+ 金證'}];
