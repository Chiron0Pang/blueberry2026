
const PAYROLL_CALCULATOR_I18N={
'zh-TW':{title:'📅 工資日期計算機',intro:'選擇其中一日返工日期，計算所屬結算週及發薪日期。',label:'選擇返工日期',periodLabel:'工資結算週期（星期四至星期三）',payLabel:'💰 工資及 Payslip 發放',payTime:'星期一下午 17:00 前',missingLabel:'⚠️ 未收到工資或 Payslip',spam:'❗先檢查垃圾郵件！',notify:'星期一晚上 19:00 前通知管理層',explain:'計算方式：由所選日期回推至星期四，結算至下一個星期三，並於結算週後的星期一發薪。'},
'zh-CN':{title:'📅 工资日期计算器',intro:'选择其中一天的上班日期，计算所属结算周及发薪日期。',label:'选择上班日期',periodLabel:'工资结算周期（周四至周三）',payLabel:'💰 工资及 Payslip 发放',payTime:'周一下午 17:00 前',missingLabel:'⚠️ 未收到工资或 Payslip',spam:'❗请先检查垃圾邮件！',notify:'周一晚上 19:00 前通知管理层',explain:'计算方式：从所选日期回推至周四，结算至下一个周三，并于结算周结束后的周一发薪。'},
'en':{title:'📅 Payroll Date Calculator',intro:'Choose a work date to see its payroll week and payment date.',label:'Select work date',periodLabel:'Pay period (Thursday–Wednesday)',payLabel:'💰 Pay and Payslip issued',payTime:'By Monday 5:00 PM',missingLabel:'⚠️ Missing pay or payslip',spam:'❗Check your spam folder first!',notify:'Notify management by Monday 7:00 PM',explain:'Calculation: the pay period runs Thursday to Wednesday, and payment is due the following Monday.'},
'ja':{title:'📅 給与日計算ツール',intro:'勤務日を選択すると、給与締め期間と支給日を確認できます。',label:'勤務日を選択',periodLabel:'給与締め期間（木曜～水曜）',payLabel:'💰 給与・給与明細の支給',payTime:'月曜日 17:00 まで',missingLabel:'⚠️ 給与または明細が届かない場合',spam:'❗まず迷惑メールを確認！',notify:'月曜日 19:00 までに管理者へ連絡',explain:'計算方法：選択した日を含む木曜から翌水曜までを締め期間とし、その翌月曜日に支給します。'},
'ko':{title:'📅 급여 날짜 계산기',intro:'근무 날짜를 선택하면 정산 기간과 급여 지급일을 확인할 수 있습니다.',label:'근무 날짜 선택',periodLabel:'급여 정산 기간 (목요일~수요일)',payLabel:'💰 급여 및 명세서 지급',payTime:'월요일 오후 5시까지',missingLabel:'⚠️ 급여 또는 명세서를 받지 못한 경우',spam:'❗먼저 스팸 메일을 확인하세요!',notify:'월요일 오후 7시까지 관리자에게 알리세요',explain:'계산 방법: 선택한 날짜가 포함된 목요일부터 다음 수요일까지 정산하고, 그다음 월요일에 지급합니다.'}
};
function updatePayrollCalculator(language){
 const root=document.querySelector('[data-payroll-calculator]');if(!root)return;
 const dict=PAYROLL_CALCULATOR_I18N[language]||PAYROLL_CALCULATOR_I18N['zh-TW'];
 root.querySelectorAll('[data-pc]').forEach(el=>{const key=el.getAttribute('data-pc');if(dict[key])el.textContent=dict[key];});
 const input=root.querySelector('#payroll-work-date');
 function render(){
   if(!/^\d{4}-\d{2}-\d{2}$/.test(input.value))return;
   const [year,month,day]=input.value.split('-').map(Number);
   const date=new Date(Date.UTC(year,month-1,day));
   if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)return;
   const thursday=new Date(date.getTime()-((date.getUTCDay()+3)%7)*86400000);
   const wednesday=new Date(thursday.getTime()+6*86400000);
   const monday=new Date(thursday.getTime()+11*86400000);
   const fmt=d=>String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear();
   root.querySelector('#pc-period').textContent=fmt(thursday)+' – '+fmt(wednesday);
   root.querySelector('#pc-paydate').textContent=fmt(monday);
   root.querySelector('#pc-alertdate').textContent=fmt(monday);
 }
 input.oninput=render;render();
}

const FARM_TRANSLATIONS = {
  en: {
    "🚹 男士如廁注意：小便時請對準馬桶，嚴禁尿在地上或馬桶外。如不慎濺出，請立即清潔，保持洗手間衛生。":"🚹 Male restroom users: Aim into the toilet when urinating. Do not urinate on the floor or outside the toilet. Clean up any splashes immediately and keep the restroom hygienic.",
    "🚽 廁紙及洗手間清潔：使用後請沖走廁紙，或放入垃圾桶；不可把廁紙、紙筒或垃圾丟在地上。使用完畢請保持馬桶及地面清潔。":"🚽 Toilet paper and cleanliness: Flush used toilet paper or place it in the bin. Never leave toilet paper, cardboard rolls or rubbish on the floor. Keep the toilet and floor clean after use.","⚠️ 嚴禁站在馬桶或馬桶座上蹲廁：坐式馬桶應坐著使用。站上去容易滑倒、失去平衡，馬桶或座板也可能破裂，造成割傷、跌傷及嚴重受傷。":"⚠️ Never stand or squat on the toilet or toilet seat: Use a seated toilet while sitting. Standing on it may lead to slipping, loss of balance, breakage of the bowl or seat, cuts, falls and serious injuries.","📸 洗手間不合格清潔示範":"📸 Example of unacceptable toilet cleanliness",
    "💧 飲水地區":"💧 Drinking water area","只供飲用，嚴禁用來清潔雙手！請保持飲水桶及出水口清潔。":"For drinking only. Do not wash your hands here! Keep the water container and outlet clean.","📸 飲水地區實拍":"📸 Drinking water area photo",
    "🧼 清潔雙手地區":"🧼 Handwashing area","只供清潔雙手，嚴禁飲用！請只使用經確認安全的洗手用水。":"For handwashing only. Do not drink! Use only water confirmed safe for handwashing.","📸 清潔雙手地區實拍":"📸 Handwashing area photo",
    "📸 交桶區實拍位置":"📸 Bucket hand-in station",
    "❌ 不合格果桶（嚴禁混入雜物及壞果）":"❌ Unacceptable bucket (No debris or bad fruit)","桶內只能有全藍、果皮完整的好果，不得混入葉子、枝梗、紅果、綠果、爛果或其他不合格果實。交桶前必須檢查清楚。":"The bucket must contain only fully blue berries with intact skins. Do not mix in leaves, stems, red or green berries, rotten fruit or other rejected berries. Check your bucket before handing it in.","📸 不合格果桶實拍示範":"📸 Example of an unacceptable bucket",
    "❌ 起皺果實（輕微起皺也不要）":"❌ Wrinkled fruit (Reject even slight wrinkling)","果實表面只要出現皺紋或皺縮，即使只是輕微起皺、果實已全藍，也不要採摘或放入採果桶。":"Do not pick or place berries with any wrinkles or shrivelling in the bucket, even if the wrinkles are slight and the fruit is fully blue.","📸 起皺不合格果實示範":"📸 Example of rejected wrinkled fruit",
    "❌ 木質化果實（不要採摘）":"❌ Woody/scarred fruit (Do not pick)","果皮出現乾硬、木質化的疤痕，即使果實已全藍，也不要放入採果桶。":"Do not put berries with dry, hard, woody scars into the picking bucket, even if fully blue.","📸 木質化不合格果實示範":"📸 Example of rejected woody/scarred fruit",
    "📝 請假事宜及申請格式":"📝 Leave Requests and Application Format","為方便安排每日工作及人手，如需請假，請盡早通知工頭，並提供完整資料。":"To help with daily work and staffing arrangements, please notify the supervisor as early as possible if you need leave and provide all required information.","📋 請按照以下格式發送":"📋 Please use the following format","📅 請假日期：":"📅 Leave date(s):","例如：28/09/2026 ～ 30/09/2026":"Example: 28/09/2026 – 30/09/2026","👤 姓名：":"👤 Name:","🏷️ 請假類型：":"🏷️ Type of leave:","事假／病假／其他":"Personal leave / Sick leave / Other","📝 原因：":"📝 Reason:","🔙 預計返工日期：":"🔙 Expected return-to-work date:","完成後，請將以上資料發給工頭處理。":"Once completed, please send the above information to the supervisor for processing.","⚠️ 請假注意事項":"⚠️ Leave Request Guidelines","⏰ 事假請最少提前 72 小時（3日）通知：":"⏰ Please give at least 72 hours (3 days) notice for planned personal leave:","如屬可預先安排的長假，應更早提出，以便安排工作及人手。不可抗力等事宜，如突發家庭事故等，可例外處理，但須在可行情況下盡快通知管理層，說明原因、請假日期及預計返工日期。如情況有變，請及時更新。":"For longer leave that can be planned in advance, please give more notice so work and staffing can be arranged. Circumstances beyond your control, such as unexpected family emergencies, may be treated as exceptions. Notify management as soon as practicable, giving the reason, leave dates and expected return date. Keep management informed of any changes.","🤒 病假／突發情況請盡快通知：":"🤒 Sick leave / unexpected situations — notify us as soon as possible:","如因生病或突發情況無法上班，請在知道自己無法上班後盡快通知工頭，不要等到上班時間過後才通知。":"If illness or an unexpected situation means you cannot work, notify the supervisor as soon as you know. Do not wait until after your shift has started.","📅 請清楚提供請假日期：":"📅 Clearly state your leave dates:","如連續請假多日，請寫清楚開始日期、結束日期及預計返工日期。":"For leave covering several days, clearly state the start date, end date and expected return-to-work date.","❌ 請不要只發「今日唔返」：":"❌ Do not simply message “I’m not coming in today”:","請按照以上格式提供姓名、日期、請假類型及原因，方便工頭記錄及安排人手。":"Please provide your name, date(s), type of leave and reason using the format above so the supervisor can record the absence and arrange staffing.","🔄 如需延長請假，請再次通知：":"🔄 If you need to extend your leave, notify us again:","如未能按照原定日期返工，請盡快通知工頭新的預計返工日期。":"If you cannot return on the original date, notify the supervisor as soon as possible with your new expected return date.","⚠️ 未通知而缺勤：":"⚠️ Absence without notice:","如沒有按照程序通知而沒有上班，將記錄為":"If you do not attend work and have not notified us according to this procedure, it will be recorded as ","「未通知缺勤」":"“absence without notice”","，並由管理人員跟進。":", and management will follow up.","📩 提交資料後請留意回覆：":"📩 Check for a reply after submitting your request:","如工頭需要確認日期或其他資料，請配合回覆，以便完成記錄及安排。":"If the supervisor needs to confirm dates or other information, please reply promptly so the record and staffing arrangements can be completed.",
    "🌐 翻譯":"🌐 Translate","農場員工重要資訊公告":"Important Information for Farm Workers","請全體工作人員務必仔細閱讀並遵守以下規範":"All workers must read and follow the rules below carefully.",
    "@All 各位請注意：":"@All — Attention everyone:","請嚴格遵守農場守則，一旦被發現違規，可能會請你即時離场！":"Please follow all farm rules. If you are found breaking the rules, you may be required to leave the farm immediately.",
    "💰 工資和 Payslip 注意事項":"💰 Pay and Payslip Information","工資結算週期：":"Pay period:","星期四 至 下星期三 為一週。":"One pay week runs from Thursday to the following Wednesday.","工資及Payslip的發放時間：":"Pay and payslip issue time:","將於（結算週）的":"They will be issued by ","下週一,下午 17:00 前":"5:00 pm on the following Monday","發放完畢。":".","未收到工資及Payslip":"If you have not received your pay or payslip","(星期一,17:00後)":" (after 5:00 pm on Monday)","：如未收到工資和 payslip":"If you have not received your pay and payslip ","(先在垃圾郵件查核一下!!!再三告知先查核一下)":"(please check your spam/junk folder first)","，請務必於":" please notify management by ","週一晚上 19:00 分前":"7:00 pm on Monday","主動告知管理層。":".",
    "🚫 違規即時離場守則（請嚴格遵守）":"🚫 Rules That May Result in Immediate Removal (Strictly Enforced)","禁止坐桶：":"Do not sit on buckets:","大家不要坐桶子（農場的桶子只是用來採果,不是拿來坐!）。":"Farm buckets are for picking fruit only. Do not sit on them.","吸煙限制：":"Smoking restrictions:","嚴禁在場內吸煙（包括":"Smoking is strictly prohibited on the farm, including ","電子煙":"vaping/e-cigarettes","）。如需吸煙，請務必移步至場外指定區域。":". If you need to smoke, go to the designated area outside the farm.","交果洗手：":"Wash your hands after handing in fruit:","每次交果完畢後，請務必清洗雙手。":"Wash your hands every time after handing in your fruit.","場內禁食：":"No food in the work area:","場內禁止帶入食物及進食，(如帶了食物,請放在場外門口外)且":"Do not bring food into or eat in the work area. If you bring food, leave it outside the entrance. ","只允許飲用純水":"Only plain water is permitted","（禁止含糖飲料）。":"; sugary drinks are not allowed.","休息進食規範：":"Eating during breaks:","大家在休息時間如需進食，請至場外用餐。重新開始採果前，請務必洗手。":"If you eat during a break, please eat outside the work area. Wash your hands before you resume picking.","嚴禁隨地小便：":"No urinating or defecating on the farm:","請絕對不要在場內的草地上隨地大小二便。":"Do not urinate or defecate on the grass or anywhere in the farm area.","耳機配戴限制：":"Earphone restrictions:","如需配戴耳機，":"If you wear earphones, ","請只戴一邊":"use only one earbud","，以確保能聽到現場廣播或其他聲音（例如：叫大家交桶子）。":" so you can still hear announcements and instructions, such as calls to hand in buckets.","手套規格：":"Glove requirements:","嚴禁配戴不符合農場規格的手套（例如：不能使用完全覆蓋手指的手套，":"Do not wear gloves that do not meet farm requirements. Gloves must not fully cover your fingers; ","必須完全露出所有手指":"all fingers must remain fully exposed","）。":".","禁止戴太陽眼鏡：":"No sunglasses:","工作期間不能戴太陽眼鏡，以確保採收品質與眼睛能辨別顏色。":"Do not wear sunglasses while working, so colours can be seen accurately and picking quality can be maintained.","嚴禁損害農場利益：":"Do not damage farm property or interests:","嚴禁做出任何對農場造成風險損失的事情。例如：":"Do not do anything that may cause loss or damage to the farm. This includes ","偷竊":"theft","（包括藍莓及其他不屬於你的私人財產）、私自關掉農場水系統、破壞農場設備等。":" (including blueberries or other property that does not belong to you), turning off the farm water system without permission, or damaging farm equipment.",
    "🧺 農場採果規則":"🧺 Farm Picking Rules","不要選擇行數":"Do not choose your own row","，請按順序行數去採果。":"; pick the rows in the assigned order.","請 2 人為一組去採果，若只有 1 人，請變為 3 人一組（如有變更，會跟大家說）。":"Pick in pairs. If one person is left without a partner, form a group of three. You will be told if this arrangement changes.","在所有行數尚未完成之前，請不要偷採別人的行數的藍莓！":"Do not pick blueberries from another person's row while there are still unfinished rows.","若自己的那一行數（包括隊友）已完成，請前往":"When you and your teammate(s) have finished your row, move to a new row ","（同一區）":"in the same section","的新行數去採果。":" and continue picking.","若所有行數都已經有人正在採摘，你將會聽到「":"If every row is already being picked, wait until you hear “","」，才去幫其他人的行數去採果。":"” before helping in another person's row.","請聽從任何指示，包括採摘的行數及交桶。":"Follow all instructions, including which row to pick and when to hand in your bucket.","若有很多人需要洗手時，請禮貌排隊，不要插隊。":"If many people are waiting to wash their hands, please queue politely and do not cut in line.","‼️ 請各位保持和平，如有投訴，請跟管理層說，不要自行處理。":"‼️ Please remain respectful. If you have a complaint or concern, speak to management rather than handling it yourself.",
    "⚠️ 包裝注意事項":"⚠️ Packing Rules","在開工前（":"Begin preparing ","5分鐘":"5 minutes","）開始做準備工作。":" before your shift starts.","包裝前，請記得必須要用酒精搓手液。":"Use alcohol-based hand sanitiser before packing.","要戴包裝帽子（包好所有露出的頭髮）。":"Wear a packing hairnet/cap and make sure all hair is fully covered.","長頭髮的，必須綁起來。":"Long hair must be tied back.","手上（不能）戴任何飾物，包括手錶。":"Do not wear jewellery or a watch on your hands or wrists.","水瓶要放在休息室。":"Keep water bottles in the break room.","請專心工作，不要聊天，":"Stay focused on your work and avoid chatting. ","不能戴耳機及不要用手機‼️":"Do not wear earphones or use your phone while working. ‼️","如藍莓掉在地上，請馬上撿起來掉在垃圾桶。":"If blueberries fall on the floor, pick them up immediately and put them in the rubbish bin.","做完包裝，需立即做清潔（包括清洗機器及掃地）。":"After packing is finished, clean the work area immediately, including the machines and floor.",
    "📋 其他注意事項":"📋 Other Important Information","洗手間衛生問題：":"Toilet hygiene:","如果女生們需要更換生理用品，請用洗手間裡面的紙袋把用過的生理用品裝好，再掉進垃圾桶。":"If you need to change a sanitary product, place the used item in one of the paper bags provided in the toilet before putting it in the bin.","節能與整潔：":"Cleanliness and energy saving:","請各位保持洗手間清潔，和用完洗手間":"Please keep the toilet clean and ","必須關燈":"turn off the light after use","。":".","早上停車規範：":"Morning parking:","請大家早上":"In the morning, please ","不要把車停在洗手方這邊":"do not park near the hand-washing area","，因為開車門的聲音，會打擾到附近鄰居。":" because the sound of car doors may disturb nearby neighbours.","📸 洗手間告示（紙袋與關燈提示）":"📸 Toilet notice (paper bags and lights)","📸 外部告示（早上切勿在此停車）":"📸 Outdoor notice (no morning parking here)",
    "🍇 採果技巧與好壞果圖鑑":"🍇 Picking Tips and Blueberry Quality Guide","💡 腰帶使用規範":"💡 Using the Picking Belt","把藍莓桶連結腰帶上，盡量把它們拉緊，可以令腰部受力轉移到腳部。":"Attach the blueberry buckets securely to the belt and tighten it as much as comfortably possible. This helps distribute the load away from your lower back.","📸 腰帶綁法示範一":"📸 Belt setup example 1","📸 腰帶拉緊示範二":"📸 Belt setup example 2","🚛 交滿桶藍莓地方":"🚛 Where to Hand In Full Buckets","把自己滿藍莓的桶交到車上。":"Take your full blueberry bucket to the collection vehicle.","📸 交桶上車位置":"📸 Bucket hand-in point","✅ 好果標準":"✅ Good Fruit Standard","是全藍、沒有花、沒有樹枝、和沒有破皮膚的才是好果。":"Good blueberries should be fully blue, with no flowers, twigs, or damaged skin.","📸 標準好果示範一":"📸 Good fruit example 1","📸 標準好果示範二":"📸 Good fruit example 2","❌ 紅/綠果（嚴禁採摘）":"❌ Red/Green Fruit (Do Not Pick)","是不能採的，採摘會被警告！！！":"Do not pick red or green fruit. Picking it may result in a warning.","📸 不合格紅綠果一":"📸 Unripe fruit example 1","📸 不合格紅綠果二":"📸 Unripe fruit example 2","⚠️ 破皮果實處理":"⚠️ Damaged/Split Fruit","在採摘時如果有發現，請自行食了它解決。如果在桶內過多是會被警告！！在採摘時遇到容易破皮的，請用360度轉動方式採摘。":"If you find a split berry while picking, do not place it in your bucket. Too many damaged berries in your bucket may result in a warning. For berries that split easily, gently twist them 360 degrees when picking.","📸 破皮果實與採摘手法":"📸 Split fruit and picking technique","🚯 鼻屎果（小果）不摘":"🚯 Do Not Pick Very Small Berries","就是小到有如鼻屎的，自己都不會食的就不要摘了，可以直接跳過。":"If a berry is extremely small and you would not choose to eat it yourself, leave it on the plant and move on.","📸 鼻屎果大小對比":"📸 Very small berry size example","🍂 嚴禁掉果規範":"🍂 Do Not Drop Good Fruit on the Ground","禁止把好果掉在地上(除了壞果)":"Do not throw good fruit on the ground. Only genuinely bad fruit may be discarded there.","壞果/爛果定義：已經軟化，爆汁，蟲咬的果才可掉在地上。":"Bad/rotten fruit means berries that are soft, leaking juice, or damaged by insects.","（如經發現，會被警告，嚴重的人員會被停工及開除！）":"If this rule is breached, you may receive a warning. Serious breaches may result in suspension from work or termination.","📸 地面掉果不合格示範":"📸 Incorrect fruit disposal example","🌟 請大家做個好採手 🌟":"🌟 Please Be a Good Picker 🌟","👍 優秀土撥鼠採手榮譽榜":"👍 Good picker example",
    "🚜 常規農場工作守則":"🚜 General Farm Work Rules","請絕對聽從管理人員的合理指示。":"Follow all reasonable instructions given by management.","工作時間內需保持積極、認編的工作態度。":"Maintain a positive and responsible attitude while working.","請準時到達規定的農場（採果區域）集合，切勿遲到。":"Arrive on time at the designated farm/picking area. Do not be late.","成績與品質要求：":"Performance and quality requirements:","所有人的採收成績與品質均需盡量做到最好。成績欠佳或工作態度欠佳者，將面臨被停工及請離開的風險。":"Everyone is expected to maintain the best picking performance and quality they reasonably can. Poor performance or an unsatisfactory work attitude may result in suspension from work or being asked to leave.","📍 農場導航與介紹影片 (Farm Directory)":"📍 Farm Directions and Introduction Videos","澳洲":"Australia","🗺️ Google 導航地圖":"🗺️ Google Maps","🚙 Waze 導航":"🚙 Waze Navigation","▶️ 導航影片":"▶️ Directions Video","3. Ravensbourne Farm (經理場)":"3. Ravensbourne Farm (Manager's Farm)","請嚴格遵守農場守則 • 違規者將面臨即時離場處分":"Please follow all farm rules • Breaches may result in immediate removal from the work area"
  },
  "zh-CN": {
    "🚹 男士如廁注意：小便時請對準馬桶，嚴禁尿在地上或馬桶外。如不慎濺出，請立即清潔，保持洗手間衛生。":"🚹 男士如厕注意：小便时请对准马桶，严禁尿在地上或马桶外。如不慎溅出，请立即清洁，保持洗手间卫生。",
    "🚽 廁紙及洗手間清潔：使用後請沖走廁紙，或放入垃圾桶；不可把廁紙、紙筒或垃圾丟在地上。使用完畢請保持馬桶及地面清潔。":"🚽 厕纸及洗手间清洁：使用后请冲走厕纸，或放入垃圾桶；不可把厕纸、纸筒或垃圾丢在地上。使用完毕请保持马桶及地面清洁。","⚠️ 嚴禁站在馬桶或馬桶座上蹲廁：坐式馬桶應坐著使用。站上去容易滑倒、失去平衡，馬桶或座板也可能破裂，造成割傷、跌傷及嚴重受傷。":"⚠️ 严禁站在马桶或马桶座上蹲厕：坐式马桶应坐着使用。站上去容易滑倒、失去平衡，马桶或座板也可能破裂，造成割伤、跌伤及严重受伤。","📸 洗手間不合格清潔示範":"📸 洗手间不合格清洁示范",
    "💧 飲水地區":"💧 饮水地区","只供飲用，嚴禁用來清潔雙手！請保持飲水桶及出水口清潔。":"只供饮用，严禁用来清洁双手！请保持饮水桶及出水口清洁。","📸 飲水地區實拍":"📸 饮水地区实拍",
    "🧼 清潔雙手地區":"🧼 清洁双手地区","只供清潔雙手，嚴禁飲用！請只使用經確認安全的洗手用水。":"只供清洁双手，严禁饮用！请只使用经确认安全的洗手用水。","📸 清潔雙手地區實拍":"📸 清洁双手地区实拍",
    "📸 交桶區實拍位置":"📸 交桶区实拍位置",
    "❌ 不合格果桶（嚴禁混入雜物及壞果）":"❌ 不合格果桶（严禁混入杂物及坏果）","桶內只能有全藍、果皮完整的好果，不得混入葉子、枝梗、紅果、綠果、爛果或其他不合格果實。交桶前必須檢查清楚。":"桶内只能有全蓝、果皮完整的好果，不得混入叶子、枝梗、红果、绿果、烂果或其他不合格果实。交桶前必须检查清楚。","📸 不合格果桶實拍示範":"📸 不合格果桶实拍示范",
    "❌ 起皺果實（輕微起皺也不要）":"❌ 起皱果实（轻微起皱也不要）","果實表面只要出現皺紋或皺縮，即使只是輕微起皺、果實已全藍，也不要採摘或放入採果桶。":"果实表面只要出现皱纹或皱缩，即使只是轻微起皱、果实已全蓝，也不要采摘或放入采果桶。","📸 起皺不合格果實示範":"📸 起皱不合格果实示范",
    "❌ 木質化果實（不要採摘）":"❌ 木质化果实（不要采摘）","果皮出現乾硬、木質化的疤痕，即使果實已全藍，也不要放入採果桶。":"果皮出现干硬、木质化的疤痕，即使果实已全蓝，也不要放入采果桶。","📸 木質化不合格果實示範":"📸 木质化不合格果实示范",
    "📝 請假事宜及申請格式":"📝 请假事宜及申请格式","為方便安排每日工作及人手，如需請假，請盡早通知工頭，並提供完整資料。":"为方便安排每日工作及人手，如需请假，请尽早通知工头，并提供完整资料。","📋 請按照以下格式發送":"📋 请按照以下格式发送","📅 請假日期：":"📅 请假日期：","例如：28/09/2026 ～ 30/09/2026":"例如：28/09/2026 ～ 30/09/2026","👤 姓名：":"👤 姓名：","🏷️ 請假類型：":"🏷️ 请假类型：","事假／病假／其他":"事假／病假／其他","📝 原因：":"📝 原因：","🔙 預計返工日期：":"🔙 预计返工日期：","完成後，請將以上資料發給工頭處理。":"完成后，请将以上资料发给工头处理。","⚠️ 請假注意事項":"⚠️ 请假注意事项","⏰ 事假請最少提前 72 小時（3日）通知：":"⏰ 事假请最少提前 72 小时（3天）通知：","如屬可預先安排的長假，應更早提出，以便安排工作及人手。不可抗力等事宜，如突發家庭事故等，可例外處理，但須在可行情況下盡快通知管理層，說明原因、請假日期及預計返工日期。如情況有變，請及時更新。":"如属可预先安排的长假，应更早提出，以便安排工作及人手。不可抗力等事宜，如突发家庭事故等，可例外处理，但须在可行情况下尽快通知管理层，说明原因、请假日期及预计返工日期。如情况有变，请及时更新。","🤒 病假／突發情況請盡快通知：":"🤒 病假／突发情况请尽快通知：","如因生病或突發情況無法上班，請在知道自己無法上班後盡快通知工頭，不要等到上班時間過後才通知。":"如因生病或突发情况无法上班，请在知道自己无法上班后尽快通知工头，不要等到上班时间过后才通知。","📅 請清楚提供請假日期：":"📅 请清楚提供请假日期：","如連續請假多日，請寫清楚開始日期、結束日期及預計返工日期。":"如连续请假多日，请写清楚开始日期、结束日期及预计返工日期。","❌ 請不要只發「今日唔返」：":"❌ 请不要只发“今天不上班”：","請按照以上格式提供姓名、日期、請假類型及原因，方便工頭記錄及安排人手。":"请按照以上格式提供姓名、日期、请假类型及原因，方便工头记录及安排人手。","🔄 如需延長請假，請再次通知：":"🔄 如需延长请假，请再次通知：","如未能按照原定日期返工，請盡快通知工頭新的預計返工日期。":"如未能按照原定日期返工，请尽快通知工头新的预计返工日期。","⚠️ 未通知而缺勤：":"⚠️ 未通知而缺勤：","如沒有按照程序通知而沒有上班，將記錄為":"如没有按照程序通知而没有上班，将记录为","「未通知缺勤」":"“未通知缺勤”","，並由管理人員跟進。":"，并由管理人员跟进。","📩 提交資料後請留意回覆：":"📩 提交资料后请留意回复：","如工頭需要確認日期或其他資料，請配合回覆，以便完成記錄及安排。":"如工头需要确认日期或其他资料，请配合回复，以便完成记录及安排。",
    "🌐 翻譯":"🌐 翻译","農場員工重要資訊公告":"农场员工重要信息公告","請全體工作人員務必仔細閱讀並遵守以下規範":"请所有工作人员务必仔细阅读并遵守以下规定","各位請注意":"各位请注意","請嚴格遵守農場守則":"请严格遵守农场规则","工資":"工资","發放":"发放","週":"周","請":"请","農場":"农场","採果":"采果","規則":"规则","嚴禁":"严禁","場內":"场内","藍莓":"蓝莓","包裝":"包装","注意事項":"注意事项","導航":"导航","影片":"视频","洗手間":"洗手间","關燈":"关灯","車":"车","經理場":"经理场","離場":"离场","開除":"解雇","員工":"员工","資訊":"信息","壞果":"坏果","爛果":"烂果","標準":"标准","紅/綠果":"红/绿果","採摘":"采摘","工作守則":"工作规则","管理層":"管理层","電子煙":"电子烟","太陽眼鏡":"太阳眼镜","週一":"周一","星期一":"星期一","下週一":"下周一","繁體中文":"繁体中文"
  },
  ja: {
    "🚹 男士如廁注意：小便時請對準馬桶，嚴禁尿在地上或馬桶外。如不慎濺出，請立即清潔，保持洗手間衛生。":"🚹 男性の方へ：排尿時は便器の中を狙い、床や便器の外に尿をこぼさないでください。飛び散った場合はすぐに清掃し、トイレを清潔に保ってください。",
    "🚽 廁紙及洗手間清潔：使用後請沖走廁紙，或放入垃圾桶；不可把廁紙、紙筒或垃圾丟在地上。使用完畢請保持馬桶及地面清潔。":"🚽 トイレットペーパーと清掃：使用済みの紙は流すかゴミ箱に入れてください。紙や芯、ゴミを床に捨てないでください。使用後は便器と床を清潔に保ってください。","⚠️ 嚴禁站在馬桶或馬桶座上蹲廁：坐式馬桶應坐著使用。站上去容易滑倒、失去平衡，馬桶或座板也可能破裂，造成割傷、跌傷及嚴重受傷。":"⚠️ 便器や便座の上に立ったりしゃがんだりしないでください。洋式便器は座って使用してください。滑って転倒したり、便器や便座が破損して切り傷や重大なけがをする危険があります。","📸 洗手間不合格清潔示範":"📸 不衛生なトイレの例",
    "💧 飲水地區":"💧 飲料水エリア","只供飲用，嚴禁用來清潔雙手！請保持飲水桶及出水口清潔。":"飲用専用。手洗い禁止！飲料水容器と注ぎ口を清潔に保ってください。","📸 飲水地區實拍":"📸 飲料水エリアの写真",
    "🧼 清潔雙手地區":"🧼 手洗い場","只供清潔雙手，嚴禁飲用！請只使用經確認安全的洗手用水。":"手洗い専用、飲用禁止！手洗いに安全であることが確認された水のみ使用してください。","📸 清潔雙手地區實拍":"📸 手洗い場の写真",
    "📸 交桶區實拍位置":"📸 バケツ提出場所の写真",
    "❌ 不合格果桶（嚴禁混入雜物及壞果）":"❌ 不合格のバケツ（異物・傷んだ実は禁止）","桶內只能有全藍、果皮完整的好果，不得混入葉子、枝梗、紅果、綠果、爛果或其他不合格果實。交桶前必須檢查清楚。":"バケツには全体が青く、皮に傷がない良品だけを入れてください。葉、枝、赤い実、緑の実、腐った実などの不合格品を混ぜないでください。提出前に必ず確認してください。","📸 不合格果桶實拍示範":"📸 不合格のバケツの実例",
    "❌ 起皺果實（輕微起皺也不要）":"❌ しわのある果実（軽いしわも不可）","果實表面只要出現皺紋或皺縮，即使只是輕微起皺、果實已全藍，也不要採摘或放入採果桶。":"表面にしわや縮みがある果実は、わずかなしわでも、全体が青くても収穫したりバケツに入れたりしないでください。","📸 起皺不合格果實示範":"📸 しわのある不合格果実の例",
    "❌ 木質化果實（不要採摘）":"❌ 木質化した果実（収穫禁止）","果皮出現乾硬、木質化的疤痕，即使果實已全藍，也不要放入採果桶。":"果皮に乾いて硬い木質化した傷がある実は、全体が青くても収穫バケツに入れないでください。","📸 木質化不合格果實示範":"📸 木質化した不合格果実の例",
    "📝 請假事宜及申請格式":"📝 休暇申請について・申請フォーマット","為方便安排每日工作及人手，如需請假，請盡早通知工頭，並提供完整資料。":"毎日の作業と人員配置を円滑に行うため、休暇が必要な場合はできるだけ早く現場責任者へ連絡し、必要事項をすべて伝えてください。","📋 請按照以下格式發送":"📋 以下の形式で送信してください","📅 請假日期：":"📅 休暇日：","例如：28/09/2026 ～ 30/09/2026":"例：28/09/2026 ～ 30/09/2026","👤 姓名：":"👤 氏名：","🏷️ 請假類型：":"🏷️ 休暇の種類：","事假／病假／其他":"私用休暇／病気休暇／その他","📝 原因：":"📝 理由：","🔙 預計返工日期：":"🔙 出勤再開予定日：","完成後，請將以上資料發給工頭處理。":"記入後、上記の情報を現場責任者へ送ってください。","⚠️ 請假注意事項":"⚠️ 休暇申請時の注意事項","⏰ 事假請最少提前 72 小時（3日）通知：":"⏰ 予定できる私用休暇は、少なくとも72時間（3日）前までに連絡してください：","如屬可預先安排的長假，應更早提出，以便安排工作及人手。不可抗力等事宜，如突發家庭事故等，可例外處理，但須在可行情況下盡快通知管理層，說明原因、請假日期及預計返工日期。如情況有變，請及時更新。":"事前に予定できる長期休暇の場合は、作業と人員配置のため、さらに早めに申し出てください。突然の家庭の事情など、やむを得ない事情については例外として対応する場合があります。ただし、可能になり次第速やかに管理者へ理由、休暇期間、復帰予定日を連絡し、変更があれば知らせてください。","🤒 病假／突發情況請盡快通知：":"🤒 病気／緊急の場合は、できるだけ早く連絡してください：","如因生病或突發情況無法上班，請在知道自己無法上班後盡快通知工頭，不要等到上班時間過後才通知。":"病気や緊急の事情で出勤できない場合は、出勤できないと分かった時点で、できるだけ早く現場責任者へ連絡してください。勤務開始時刻を過ぎるまで待たないでください。","📅 請清楚提供請假日期：":"📅 休暇日を明確に伝えてください：","如連續請假多日，請寫清楚開始日期、結束日期及預計返工日期。":"数日間連続して休む場合は、開始日、終了日、出勤再開予定日を明確に記載してください。","❌ 請不要只發「今日唔返」：":"❌ 「今日は休みます」だけの連絡はしないでください：","請按照以上格式提供姓名、日期、請假類型及原因，方便工頭記錄及安排人手。":"上記の形式で氏名、日付、休暇の種類、理由を伝え、記録と人員配置ができるようにしてください。","🔄 如需延長請假，請再次通知：":"🔄 休暇を延長する場合は、改めて連絡してください：","如未能按照原定日期返工，請盡快通知工頭新的預計返工日期。":"予定していた日に復帰できない場合は、新しい出勤再開予定日をできるだけ早く現場責任者へ連絡してください。","⚠️ 未通知而缺勤：":"⚠️ 連絡なしの欠勤：","如沒有按照程序通知而沒有上班，將記錄為":"この手順に従った連絡をせずに出勤しなかった場合は、","「未通知缺勤」":"「連絡なしの欠勤」","，並由管理人員跟進。":"として記録し、管理者が確認・対応します。","📩 提交資料後請留意回覆：":"📩 申請後は返信を確認してください：","如工頭需要確認日期或其他資料，請配合回覆，以便完成記錄及安排。":"現場責任者から日付やその他の情報について確認があった場合は、記録と人員配置を完了できるよう返信してください。",
    "🌐 翻譯":"🌐 翻訳",
    "農場員工重要資訊公告":"農場スタッフへの重要なお知らせ",
    "請全體工作人員務必仔細閱讀並遵守以下規範":"スタッフの皆さんは、以下のルールをよく読み、必ず守ってください。",
    "@All 各位請注意：":"@All 皆さんへ：",
    "請嚴格遵守農場守則，一旦被發現違規，可能會請你即時離场！":"農場のルールを必ず守ってください。違反が確認された場合、直ちに退場を求めることがあります。",
    "💰 工資和 Payslip 注意事項":"💰 給与・給与明細（Payslip）について",
    "工資結算週期：":"給与計算期間：",
    "星期四 至 下星期三 為一週。":"木曜日から翌週の水曜日までを1週間とします。",
    "工資及Payslip的發放時間：":"給与および給与明細の発行時刻：",
    "將於（結算週）的":"対象となる給与計算週の",
    "下週一,下午 17:00 前":"翌週月曜日17:00までに",
    "發放完畢。":"支給・発行します。",
    "未收到工資及Payslip":"給与・給与明細が届いていない場合",
    "(星期一,17:00後)":"（月曜日17:00以降）",
    "：如未收到工資和 payslip":"：給与または給与明細が届いていない場合は、",
    "(先在垃圾郵件查核一下!!!再三告知先查核一下)":"（まず迷惑メールフォルダを必ず確認してください）",
    "，請務必於":"、必ず",
    "週一晚上 19:00 分前":"月曜日19:00までに",
    "主動告知管理層。":"管理者へ連絡してください。",
    "🚫 違規即時離場守則（請嚴格遵守）":"🚫 違反時に即時退場となる場合があるルール（厳守）",
    "禁止坐桶：":"バケツに座らないこと：",
    "大家不要坐桶子（農場的桶子只是用來採果,不是拿來坐!）。":"農場のバケツは収穫用です。椅子代わりに座らないでください。",
    "吸煙限制：":"喫煙について：",
    "嚴禁在場內吸煙（包括":"農場内では、",
    "電子煙":"電子タバコ",
    "）。如需吸煙，請務必移步至場外指定區域。":"を含め喫煙を固く禁止します。喫煙する場合は、必ず農場外の指定場所へ移動してください。",
    "交果洗手：":"果実を提出した後の手洗い：",
    "每次交果完畢後，請務必清洗雙手。":"果実を提出するたびに、必ず両手を洗ってください。",
    "場內禁食：":"作業エリア内での飲食禁止：",
    "場內禁止帶入食物及進食，(如帶了食物,請放在場外門口外)且":"作業エリア内への食べ物の持ち込み・飲食は禁止です。食べ物を持参した場合は入口の外に置いてください。",
    "只允許飲用純水":"飲み物は水のみ可",
    "（禁止含糖飲料）。":"（糖分を含む飲料は禁止）。",
    "休息進食規範：":"休憩中の飲食：",
    "大家在休息時間如需進食，請至場外用餐。重新開始採果前，請務必洗手。":"休憩中に食事をする場合は、作業エリアの外で食べてください。収穫を再開する前に、必ず手を洗ってください。",
    "嚴禁隨地小便：":"農場内での排泄禁止：",
    "請絕對不要在場內的草地上隨地大小二便。":"農場内の芝生などで排尿・排便をしないでください。",
    "耳機配戴限制：":"イヤホンの使用制限：",
    "如需配戴耳機，":"イヤホンを使用する場合は、",
    "請只戴一邊":"片耳だけにしてください",
    "，以確保能聽到現場廣播或其他聲音（例如：叫大家交桶子）。":"。場内アナウンスや「バケツを提出してください」などの指示が聞こえる状態を保ってください。",
    "手套規格：":"手袋の規定：",
    "嚴禁配戴不符合農場規格的手套（例如：不能使用完全覆蓋手指的手套，":"農場の規定に合わない手袋は禁止です。指全体を覆う手袋は使用できず、",
    "必須完全露出所有手指":"すべての指先が完全に出るものを使用してください",
    "）。":"。",
    "禁止戴太陽眼鏡：":"サングラス禁止：",
    "工作期間不能戴太陽眼鏡，以確保採收品質與眼睛能辨別顏色。":"収穫品質を保ち、果実の色を正確に見分けられるよう、作業中はサングラスを着用しないでください。",
    "嚴禁損害農場利益：":"農場に損害を与える行為の禁止：",
    "嚴禁做出任何對農場造成風險損失的事情。例如：":"農場に損失や損害を与えるおそれのある行為は禁止です。例：",
    "偷竊":"盗難",
    "（包括藍莓及其他不屬於你的私人財產）、私自關掉農場水系統、破壞農場設備等。":"（ブルーベリーや自分の所有物ではない物を持ち去ることを含む）、無断で農場の給水システムを止めること、農場設備を破損することなど。",
    "🧺 農場採果規則":"🧺 農場での収穫ルール",
    "不要選擇行數":"自分で列を選ばないでください",
    "，請按順序行數去採果。":"。指定された順番どおりに収穫してください。",
    "請 2 人為一組去採果，若只有 1 人，請變為 3 人一組（如有變更，會跟大家說）。":"原則として2人1組で収穫してください。1人余る場合は3人1組にしてください。変更がある場合はお知らせします。",
    "在所有行數尚未完成之前，請不要偷採別人的行數的藍莓！":"すべての列が終わるまでは、他の人が担当している列のブルーベリーを勝手に収穫しないでください。",
    "若自己的那一行數（包括隊友）已完成，請前往":"当自己和队友所在的那一行都已完成时，请前往",
    "（同一區）":"同じエリア内",
    "的新行數去採果。":"の新しい列へ移動して収穫してください。",
    "若所有行數都已經有人正在採摘，你將會聽到「":"すべての列で既に誰かが収穫している場合は、「",
    "」，才去幫其他人的行數去採果。":"」という指示を聞いてから、他の人の列を手伝ってください。",
    "請聽從任何指示，包括採摘的行數及交桶。":"収穫する列やバケツを提出するタイミングなど、すべての指示に従ってください。",
    "若有很多人需要洗手時，請禮貌排隊，不要插隊。":"手洗いを待つ人が多い場合は、順番を守って並び、割り込まないでください。",
    "‼️ 請各位保持和平，如有投訴，請跟管理層說，不要自行處理。":"‼️ お互いに冷静かつ礼儀正しく対応してください。苦情や問題がある場合は、自分たちで解決しようとせず、管理者に伝えてください。",
    "⚠️ 包裝注意事項":"⚠️ パッキング作業の注意事項",
    "在開工前（":"作業開始の",
    "5分鐘":"5分前",
    "）開始做準備工作。":"から準備を始めてください。",
    "包裝前，請記得必須要用酒精搓手液。":"パッキング作業の前に、必ずアルコール手指消毒剤を使用してください。",
    "要戴包裝帽子（包好所有露出的頭髮）。":"ヘアネット／作業帽を着用し、髪がすべて中に収まるようにしてください。",
    "長頭髮的，必須綁起來。":"長い髪は必ず結んでください。",
    "手上（不能）戴任何飾物，包括手錶。":"手や手首には、腕時計を含むアクセサリー類を着用しないでください。",
    "水瓶要放在休息室。":"水筒・飲料ボトルは休憩室に置いてください。",
    "請專心工作，不要聊天，":"作業に集中し、私語は控えてください。",
    "不能戴耳機及不要用手機‼️":"作業中はイヤホンの着用および携帯電話の使用は禁止です‼️",
    "如藍莓掉在地上，請馬上撿起來掉在垃圾桶。":"ブルーベリーが床に落ちた場合は、すぐに拾ってゴミ箱に捨ててください。",
    "做完包裝，需立即做清潔（包括清洗機器及掃地）。":"パッキング終了後は、機械の洗浄や床の掃除を含め、直ちに清掃してください。",
    "📋 其他注意事項":"📋 その他の注意事項",
    "洗手間衛生問題：":"トイレの衛生：",
    "如果女生們需要更換生理用品，請用洗手間裡面的紙袋把用過的生理用品裝好，再掉進垃圾桶。":"生理用品を交換する場合は、使用済みのものをトイレに備え付けの紙袋に入れてからゴミ箱へ捨ててください。",
    "節能與整潔：":"清潔・節電：",
    "請各位保持洗手間清潔，和用完洗手間":"トイレを清潔に保ち、使用後は",
    "必須關燈":"必ず照明を消してください",
    "。":"。",
    "早上停車規範：":"朝の駐車について：",
    "請大家早上":"朝は、",
    "不要把車停在洗手方這邊":"手洗い場付近に駐車しないでください",
    "，因為開車門的聲音，會打擾到附近鄰居。":"。車のドアを開閉する音が近隣住民の迷惑になるためです。",
    "📸 洗手間告示（紙袋與關燈提示）":"📸 トイレの案内（紙袋・消灯）",
    "📸 外部告示（早上切勿在此停車）":"📸 屋外の案内（朝はここに駐車しないでください）",
    "🍇 採果技巧與好壞果圖鑑":"🍇 収穫のコツとブルーベリー品質ガイド",
    "💡 腰帶使用規範":"💡 収穫用ベルトの使い方",
    "把藍莓桶連結腰帶上，盡量把它們拉緊，可以令腰部受力轉移到腳部。":"ブルーベリー用バケツをベルトにしっかり取り付け、無理のない範囲でベルトを締めてください。腰への負担を軽減し、体全体で支えやすくなります。",
    "📸 腰帶綁法示範一":"📸 ベルト装着例 1",
    "📸 腰帶拉緊示範二":"📸 ベルト調整例 2",
    "🚛 交滿桶藍莓地方":"🚛 満杯のバケツを提出する場所",
    "把自己滿藍莓的桶交到車上。":"ブルーベリーで満杯になったバケツは、回収車まで持って行って提出してください。",
    "📸 交桶上車位置":"📸 バケツ提出場所",
    "✅ 好果標準":"✅ 良品の基準",
    "是全藍、沒有花、沒有樹枝、和沒有破皮膚的才是好果。":"全体が青く、花や枝が混ざっておらず、皮に傷や裂けがないものが良品です。",
    "📸 標準好果示範一":"📸 良品例 1",
    "📸 標準好果示範二":"📸 良品例 2",
    "❌ 紅/綠果（嚴禁採摘）":"❌ 赤い実・緑の実（収穫禁止）",
    "是不能採的，採摘會被警告！！！":"赤い実や緑の実は収穫しないでください。収穫した場合、注意・警告の対象となります。",
    "📸 不合格紅綠果一":"📸 未熟果の例 1",
    "📸 不合格紅綠果二":"📸 未熟果の例 2",
    "⚠️ 破皮果實處理":"⚠️ 皮が裂けた果実の扱い",
    "在採摘時如果有發現，請自行食了它解決。如果在桶內過多是會被警告！！在採摘時遇到容易破皮的，請用360度轉動方式採摘。":"収穫中に皮が裂けた実を見つけた場合は、バケツには入れないでください。バケツ内に傷んだ実が多い場合は警告の対象となります。皮が裂けやすい実は、やさしく360度ひねるようにして収穫してください。",
    "📸 破皮果實與採摘手法":"📸 皮が裂けた実と収穫方法",
    "🚯 鼻屎果（小果）不摘":"🚯 極端に小さい実は収穫しない",
    "就是小到有如鼻屎的，自己都不會食的就不要摘了，可以直接跳過。":"極端に小さく、自分でも食べたいと思わないような実は収穫せず、そのまま残してください。",
    "📸 鼻屎果大小對比":"📸 小さすぎる実のサイズ例",
    "🍂 嚴禁掉果規範":"🍂 良品を地面に捨てないこと",
    "禁止把好果掉在地上(除了壞果)":"良品を地面に捨てないでください。地面に捨ててよいのは不良果のみです。",
    "壞果/爛果定義：已經軟化，爆汁，蟲咬的果才可掉在地上。":"不良果・腐敗果とは、柔らかくなっているもの、汁が出ているもの、虫に食われているものを指します。",
    "（如經發現，會被警告，嚴重的人員會被停工及開除！）":"違反が確認された場合は警告の対象となり、重大な場合は作業停止または解雇となることがあります。",
    "📸 地面掉果不合格示範":"📸 不適切な廃棄例",
    "🌟 請大家做個好採手 🌟":"🌟 良いピッカーを目指しましょう 🌟",
    "👍 優秀土撥鼠採手榮譽榜":"👍 良い収穫作業の例",
    "🚜 常規農場工作守則":"🚜 農場での基本作業ルール",
    "請絕對聽從管理人員的合理指示。":"管理者からの合理的な指示には必ず従ってください。",
    "工作時間內需保持積極、認編的工作態度。":"勤務中は前向きで責任ある姿勢で作業してください。",
    "請準時到達規定的農場（採果區域）集合，切勿遲到。":"指定された農場（収穫エリア）の集合場所に時間どおり到着してください。遅刻しないでください。",
    "成績與品質要求：":"作業実績・品質基準：",
    "所有人的採收成績與品質均需盡量做到最好。成績欠佳或工作態度欠佳者，將面臨被停工及請離開的風險。":"全員が可能な限り高い収穫実績と品質を維持することが求められます。作業実績または勤務態度が不十分な場合、作業停止または退場を求められることがあります。",
    "📍 農場導航與介紹影片 (Farm Directory)":"📍 農場へのアクセス・案内動画",
    "澳洲":"オーストラリア",
    "🗺️ Google 導航地圖":"🗺️ Google マップ",
    "🚙 Waze 導航":"🚙 Waze ナビ",
    "▶️ 導航影片":"▶️ 道順動画",
    "3. Ravensbourne Farm (經理場)":"3. Ravensbourne Farm（マネージャー農場）",
    "請嚴格遵守農場守則 • 違規者將面臨即時離場處分":"農場のルールを必ず守ってください • 違反した場合、直ちに退場を求められることがあります"
  },
  ko: {
    "🚹 男士如廁注意：小便時請對準馬桶，嚴禁尿在地上或馬桶外。如不慎濺出，請立即清潔，保持洗手間衛生。":"🚹 남성 화장실 이용 안내: 소변을 볼 때 변기 안을 정확히 조준하고 바닥이나 변기 밖에 소변을 보지 마세요. 튄 경우 즉시 닦아 화장실을 청결하게 유지하세요.",
    "🚽 廁紙及洗手間清潔：使用後請沖走廁紙，或放入垃圾桶；不可把廁紙、紙筒或垃圾丟在地上。使用完畢請保持馬桶及地面清潔。":"🚽 화장지 및 화장실 청결: 사용한 화장지는 물에 내리거나 쓰레기통에 버리세요. 화장지, 휴지심 또는 쓰레기를 바닥에 버리지 마세요. 사용 후 변기와 바닥을 깨끗하게 유지하세요.","⚠️ 嚴禁站在馬桶或馬桶座上蹲廁：坐式馬桶應坐著使用。站上去容易滑倒、失去平衡，馬桶或座板也可能破裂，造成割傷、跌傷及嚴重受傷。":"⚠️ 변기나 변기 시트 위에 올라서거나 쪼그려 앉지 마세요. 좌변기는 앉아서 사용하세요. 미끄러지거나 균형을 잃고 변기 또는 시트가 파손되어 베임, 낙상 및 심각한 부상을 입을 수 있습니다.","📸 洗手間不合格清潔示範":"📸 불결한 화장실의 예",
    "💧 飲水地區":"💧 식수 구역","只供飲用，嚴禁用來清潔雙手！請保持飲水桶及出水口清潔。":"음용 전용, 손 씻기 금지! 식수통과 출수구를 청결하게 유지하세요.","📸 飲水地區實拍":"📸 식수 구역 실제 사진",
    "🧼 清潔雙手地區":"🧼 손 씻는 구역","只供清潔雙手，嚴禁飲用！請只使用經確認安全的洗手用水。":"손 씻기 전용, 음용 금지! 손 씻기에 안전하다고 확인된 물만 사용하세요.","📸 清潔雙手地區實拍":"📸 손 씻는 구역 실제 사진",
    "📸 交桶區實拍位置":"📸 수확통 제출 장소 실제 사진",
    "❌ 不合格果桶（嚴禁混入雜物及壞果）":"❌ 불합격 수확통 (이물질 및 불량 과실 금지)","桶內只能有全藍、果皮完整的好果，不得混入葉子、枝梗、紅果、綠果、爛果或其他不合格果實。交桶前必須檢查清楚。":"수확통에는 완전히 파랗고 껍질이 온전한 과실만 담으세요. 잎, 줄기, 빨간색·초록색 과실, 썩은 과실 등 불량 과실을 섞지 마세요. 제출 전에 반드시 확인하세요.","📸 不合格果桶實拍示範":"📸 불합격 수확통 실제 예시",
    "❌ 起皺果實（輕微起皺也不要）":"❌ 주름진 과실 (약간의 주름도 불가)","果實表面只要出現皺紋或皺縮，即使只是輕微起皺、果實已全藍，也不要採摘或放入採果桶。":"표면에 주름이나 쭈그러짐이 있으면 약간의 주름이라도, 완전히 파랗더라도 수확하거나 통에 넣지 마세요.","📸 起皺不合格果實示範":"📸 주름진 불합격 과실 예시",
    "❌ 木質化果實（不要採摘）":"❌ 목질화된 과실 (수확 금지)","果皮出現乾硬、木質化的疤痕，即使果實已全藍，也不要放入採果桶。":"껍질에 건조하고 딱딱한 목질화 상처가 있으면 완전히 파랗더라도 수확 통에 넣지 마세요.","📸 木質化不合格果實示範":"📸 목질화된 불합격 과실 예시",
    "📝 請假事宜及申請格式":"📝 휴가 신청 안내 및 작성 형식","為方便安排每日工作及人手，如需請假，請盡早通知工頭，並提供完整資料。":"매일의 작업과 인원 배치를 원활하게 하기 위해 휴가가 필요한 경우 가능한 한 빨리 현장 책임자에게 알리고 필요한 정보를 모두 제공해 주세요.","📋 請按照以下格式發送":"📋 아래 형식으로 보내 주세요","📅 請假日期：":"📅 휴가 날짜:","例如：28/09/2026 ～ 30/09/2026":"예: 28/09/2026 ～ 30/09/2026","👤 姓名：":"👤 이름:","🏷️ 請假類型：":"🏷️ 휴가 유형:","事假／病假／其他":"개인 사유／병가／기타","📝 原因：":"📝 사유:","🔙 預計返工日期：":"🔙 출근 재개 예정일:","完成後，請將以上資料發給工頭處理。":"작성 후 위 내용을 현장 책임자에게 보내 처리해 주세요.","⚠️ 請假注意事項":"⚠️ 휴가 신청 시 주의사항","⏰ 事假請最少提前 72 小時（3日）通知：":"⏰ 예정된 개인 사유 휴가는 최소 72시간(3일) 전에 알려 주세요:","如屬可預先安排的長假，應更早提出，以便安排工作及人手。不可抗力等事宜，如突發家庭事故等，可例外處理，但須在可行情況下盡快通知管理層，說明原因、請假日期及預計返工日期。如情況有變，請及時更新。":"미리 계획할 수 있는 장기 휴가라면 작업과 인원 배치를 위해 더 일찍 알려 주세요. 갑작스러운 가족 사정 등 본인이 통제할 수 없는 불가피한 상황은 예외로 처리될 수 있습니다. 다만 가능한 한 빨리 관리자에게 사유, 휴가 날짜와 복귀 예정일을 알리고 변경 사항도 알려 주세요.","🤒 病假／突發情況請盡快通知：":"🤒 병가／긴급 상황은 가능한 한 빨리 알려 주세요:","如因生病或突發情況無法上班，請在知道自己無法上班後盡快通知工頭，不要等到上班時間過後才通知。":"질병이나 갑작스러운 상황으로 출근할 수 없다면 출근이 어렵다는 것을 알게 된 즉시 현장 책임자에게 알려 주세요. 근무 시작 시간이 지난 뒤까지 기다리지 마세요.","📅 請清楚提供請假日期：":"📅 휴가 날짜를 명확하게 알려 주세요:","如連續請假多日，請寫清楚開始日期、結束日期及預計返工日期。":"여러 날 연속으로 휴가를 사용하는 경우 시작일, 종료일, 출근 재개 예정일을 명확하게 적어 주세요.","❌ 請不要只發「今日唔返」：":"❌ “오늘 출근하지 않습니다”라고만 보내지 마세요:","請按照以上格式提供姓名、日期、請假類型及原因，方便工頭記錄及安排人手。":"위 형식에 따라 이름, 날짜, 휴가 유형 및 사유를 알려 주어 현장 책임자가 기록하고 인원을 배치할 수 있도록 해 주세요.","🔄 如需延長請假，請再次通知：":"🔄 휴가를 연장해야 하는 경우 다시 알려 주세요:","如未能按照原定日期返工，請盡快通知工頭新的預計返工日期。":"원래 예정된 날짜에 복귀할 수 없다면 새로운 출근 재개 예정일을 가능한 한 빨리 현장 책임자에게 알려 주세요.","⚠️ 未通知而缺勤：":"⚠️ 사전 연락 없는 결근:","如沒有按照程序通知而沒有上班，將記錄為":"이 절차에 따라 알리지 않고 출근하지 않은 경우 ","「未通知缺勤」":"“사전 연락 없는 결근”","，並由管理人員跟進。":"으로 기록되며 관리자가 확인 및 후속 조치를 합니다.","📩 提交資料後請留意回覆：":"📩 신청 후 답변을 확인해 주세요:","如工頭需要確認日期或其他資料，請配合回覆，以便完成記錄及安排。":"현장 책임자가 날짜나 기타 정보를 확인해야 하는 경우 기록과 인원 배치를 완료할 수 있도록 답변해 주세요.",
    "🌐 翻譯":"🌐 번역",
    "農場員工重要資訊公告":"농장 근로자 중요 안내",
    "請全體工作人員務必仔細閱讀並遵守以下規範":"모든 근로자는 아래 규정을 주의 깊게 읽고 반드시 준수해 주세요.",
    "@All 各位請注意：":"@All 모두 주의해 주세요:",
    "請嚴格遵守農場守則，一旦被發現違規，可能會請你即時離场！":"농장 규정을 반드시 준수해 주세요. 규정 위반이 확인될 경우 즉시 농장에서 퇴장하도록 요구받을 수 있습니다.",
    "💰 工資和 Payslip 注意事項":"💰 급여 및 급여명세서(Payslip) 안내",
    "工資結算週期：":"급여 정산 기간:",
    "星期四 至 下星期三 為一週。":"목요일부터 다음 주 수요일까지를 1주로 계산합니다.",
    "工資及Payslip的發放時間：":"급여 및 급여명세서 지급 시간:",
    "將於（結算週）的":"해당 정산 주의",
    "下週一,下午 17:00 前":"다음 주 월요일 오후 5시까지",
    "發放完畢。":"지급 및 발송됩니다.",
    "未收到工資及Payslip":"급여 또는 급여명세서를 받지 못한 경우",
    "(星期一,17:00後)":"(월요일 오후 5시 이후)",
    "：如未收到工資和 payslip":"：급여 또는 급여명세서를 받지 못했다면 ",
    "(先在垃圾郵件查核一下!!!再三告知先查核一下)":"(먼저 스팸/정크 메일함을 반드시 확인해 주세요)",
    "，請務必於":" 반드시 ",
    "週一晚上 19:00 分前":"월요일 오후 7시까지",
    "主動告知管理層。":"관리자에게 알려 주세요.",
    "🚫 違規即時離場守則（請嚴格遵守）":"🚫 위반 시 즉시 퇴장 조치될 수 있는 규정 (엄격 준수)",
    "禁止坐桶：":"버킷에 앉지 마세요:",
    "大家不要坐桶子（農場的桶子只是用來採果,不是拿來坐!）。":"농장의 버킷은 과일 수확용입니다. 의자처럼 앉지 마세요.",
    "吸煙限制：":"흡연 제한:",
    "嚴禁在場內吸煙（包括":"농장 내에서는 ",
    "電子煙":"전자담배",
    "）。如需吸煙，請務必移步至場外指定區域。":"를 포함한 흡연이 엄격히 금지됩니다. 흡연이 필요한 경우 반드시 농장 밖 지정 구역으로 이동해 주세요.",
    "交果洗手：":"과일 제출 후 손 씻기:",
    "每次交果完畢後，請務必清洗雙手。":"과일을 제출한 뒤에는 매번 반드시 양손을 씻어 주세요.",
    "場內禁食：":"작업 구역 내 음식 금지:",
    "場內禁止帶入食物及進食，(如帶了食物,請放在場外門口外)且":"작업 구역 안으로 음식을 가져오거나 먹는 것은 금지됩니다. 음식을 가져왔다면 입구 밖에 두세요. ",
    "只允許飲用純水":"마실 수 있는 것은 물뿐입니다",
    "（禁止含糖飲料）。":"(당이 든 음료는 금지).",
    "休息進食規範：":"휴식 시간 식사 규정:",
    "大家在休息時間如需進食，請至場外用餐。重新開始採果前，請務必洗手。":"휴식 시간에 식사할 경우 작업 구역 밖에서 드세요. 다시 수확을 시작하기 전에 반드시 손을 씻어 주세요.",
    "嚴禁隨地小便：":"농장 내 노상 배변·배뇨 금지:",
    "請絕對不要在場內的草地上隨地大小二便。":"농장 안의 잔디나 그 밖의 장소에서 소변이나 대변을 보지 마세요.",
    "耳機配戴限制：":"이어폰 착용 제한:",
    "如需配戴耳機，":"이어폰을 착용해야 한다면 ",
    "請只戴一邊":"한쪽만 착용해 주세요",
    "，以確保能聽到現場廣播或其他聲音（例如：叫大家交桶子）。":". 현장 방송이나 버킷 제출 안내 등 주변의 지시를 들을 수 있어야 합니다.",
    "手套規格：":"장갑 규정:",
    "嚴禁配戴不符合農場規格的手套（例如：不能使用完全覆蓋手指的手套，":"농장 기준에 맞지 않는 장갑은 착용할 수 없습니다. 손가락 전체를 덮는 장갑은 사용할 수 없으며, ",
    "必須完全露出所有手指":"모든 손가락이 완전히 드러나야 합니다",
    "）。":".",
    "禁止戴太陽眼鏡：":"선글라스 착용 금지:",
    "工作期間不能戴太陽眼鏡，以確保採收品質與眼睛能辨別顏色。":"수확 품질을 유지하고 과일 색을 정확히 구분할 수 있도록 작업 중에는 선글라스를 착용하지 마세요.",
    "嚴禁損害農場利益：":"농장에 손해를 끼치는 행위 금지:",
    "嚴禁做出任何對農場造成風險損失的事情。例如：":"농장에 손실이나 피해를 줄 수 있는 행동은 금지됩니다. 예: ",
    "偷竊":"절도",
    "（包括藍莓及其他不屬於你的私人財產）、私自關掉農場水系統、破壞農場設備等。":"(블루베리 또는 본인 소유가 아닌 물건을 가져가는 행위 포함), 허가 없이 농장 급수 시스템을 끄는 행위, 농장 장비를 훼손하는 행위 등.",
    "🧺 農場採果規則":"🧺 농장 수확 규정",
    "不要選擇行數":"임의로 수확할 줄(row)을 선택하지 마세요",
    "，請按順序行數去採果。":". 지정된 순서에 따라 수확해 주세요.",
    "請 2 人為一組去採果，若只有 1 人，請變為 3 人一組（如有變更，會跟大家說）。":"원칙적으로 2명씩 한 조로 수확합니다. 한 명이 남는 경우 3명이 한 조가 되어 주세요. 변경 사항이 있으면 별도로 안내합니다.",
    "在所有行數尚未完成之前，請不要偷採別人的行數的藍莓！":"모든 줄의 수확이 끝나기 전에는 다른 사람이 담당하는 줄의 블루베리를 임의로 따지 마세요.",
    "若自己的那一行數（包括隊友）已完成，請前往":"自分とチームメイトが担当する列の収穫を終えたら、",
    "（同一區）":"같은 구역의",
    "的新行數去採果。":" 새로운 줄로 이동해 계속 수확해 주세요.",
    "若所有行數都已經有人正在採摘，你將會聽到「":"모든 줄에서 이미 누군가 수확 중이라면 “",
    "」，才去幫其他人的行數去採果。":"”라는 지시를 들은 뒤 다른 사람의 줄을 도와주세요.",
    "請聽從任何指示，包括採摘的行數及交桶。":"수확할 줄과 버킷 제출 시점 등 모든 지시에 따라 주세요.",
    "若有很多人需要洗手時，請禮貌排隊，不要插隊。":"손을 씻으려는 사람이 많을 때는 질서 있게 줄을 서고 새치기하지 마세요.",
    "‼️ 請各位保持和平，如有投訴，請跟管理層說，不要自行處理。":"‼️ 서로 침착하고 예의 있게 대해 주세요. 불만이나 문제가 있으면 직접 해결하려 하지 말고 관리자에게 알려 주세요.",
    "⚠️ 包裝注意事項":"⚠️ 포장 작업 주의사항",
    "在開工前（":"작업 시작 ",
    "5分鐘":"5분 전",
    "）開始做準備工作。":"부터 준비를 시작해 주세요.",
    "包裝前，請記得必須要用酒精搓手液。":"포장 작업 전에는 반드시 알코올 손 소독제를 사용해 주세요.",
    "要戴包裝帽子（包好所有露出的頭髮）。":"헤어넷/작업모를 착용하고 머리카락이 모두 안으로 들어가도록 해 주세요.",
    "長頭髮的，必須綁起來。":"긴 머리는 반드시 묶어 주세요.",
    "手上（不能）戴任何飾物，包括手錶。":"손과 손목에는 시계를 포함한 장신구를 착용하지 마세요.",
    "水瓶要放在休息室。":"물병은 휴게실에 두세요.",
    "請專心工作，不要聊天，":"작업에 집중하고 잡담은 삼가 주세요. ",
    "不能戴耳機及不要用手機‼️":"작업 중 이어폰 착용과 휴대전화 사용은 금지됩니다‼️",
    "如藍莓掉在地上，請馬上撿起來掉在垃圾桶。":"블루베리가 바닥에 떨어지면 즉시 주워 쓰레기통에 버려 주세요.",
    "做完包裝，需立即做清潔（包括清洗機器及掃地）。":"포장 작업이 끝나면 기계 세척과 바닥 청소를 포함해 즉시 작업장을 청소해 주세요.",
    "📋 其他注意事項":"📋 기타 주의사항",
    "洗手間衛生問題：":"화장실 위생:",
    "如果女生們需要更換生理用品，請用洗手間裡面的紙袋把用過的生理用品裝好，再掉進垃圾桶。":"생리용품을 교체할 경우, 사용한 제품을 화장실에 비치된 종이봉투에 넣은 뒤 쓰레기통에 버려 주세요.",
    "節能與整潔：":"청결 및 절전:",
    "請各位保持洗手間清潔，和用完洗手間":"화장실을 깨끗하게 사용하고, 사용 후에는 ",
    "必須關燈":"반드시 불을 꺼 주세요",
    "。":".",
    "早上停車規範：":"아침 주차 규정:",
    "請大家早上":"아침에는 ",
    "不要把車停在洗手方這邊":"손 씻는 곳 근처에 주차하지 마세요",
    "，因為開車門的聲音，會打擾到附近鄰居。":". 자동차 문을 여닫는 소리가 인근 주민에게 방해가 될 수 있기 때문입니다.",
    "📸 洗手間告示（紙袋與關燈提示）":"📸 화장실 안내 (종이봉투 및 소등)",
    "📸 外部告示（早上切勿在此停車）":"📸 외부 안내 (아침에는 이곳에 주차 금지)",
    "🍇 採果技巧與好壞果圖鑑":"🍇 수확 요령 및 블루베리 품질 안내",
    "💡 腰帶使用規範":"💡 수확용 벨트 사용법",
    "把藍莓桶連結腰帶上，盡量把它們拉緊，可以令腰部受力轉移到腳部。":"블루베리 버킷을 벨트에 단단히 연결하고 무리가 가지 않는 범위에서 벨트를 조여 주세요. 허리에 집중되는 부담을 줄이는 데 도움이 됩니다.",
    "📸 腰帶綁法示範一":"📸 벨트 착용 예시 1",
    "📸 腰帶拉緊示範二":"📸 벨트 조절 예시 2",
    "🚛 交滿桶藍莓地方":"🚛 가득 찬 버킷 제출 장소",
    "把自己滿藍莓的桶交到車上。":"블루베리가 가득 찬 버킷은 수거 차량으로 가져가 제출해 주세요.",
    "📸 交桶上車位置":"📸 버킷 제출 위치",
    "✅ 好果標準":"✅ 좋은 과실 기준",
    "是全藍、沒有花、沒有樹枝、和沒有破皮膚的才是好果。":"전체가 파란색이고 꽃이나 가지가 섞여 있지 않으며 껍질이 터지거나 손상되지 않은 블루베리가 좋은 과실입니다.",
    "📸 標準好果示範一":"📸 좋은 과실 예시 1",
    "📸 標準好果示範二":"📸 좋은 과실 예시 2",
    "❌ 紅/綠果（嚴禁採摘）":"❌ 빨간색/초록색 과실 (수확 금지)",
    "是不能採的，採摘會被警告！！！":"빨간색 또는 초록색 과실은 따지 마세요. 수확할 경우 경고를 받을 수 있습니다.",
    "📸 不合格紅綠果一":"📸 미숙과 예시 1",
    "📸 不合格紅綠果二":"📸 미숙과 예시 2",
    "⚠️ 破皮果實處理":"⚠️ 껍질이 터진 과실 처리",
    "在採摘時如果有發現，請自行食了它解決。如果在桶內過多是會被警告！！在採摘時遇到容易破皮的，請用360度轉動方式採摘。":"수확 중 껍질이 터진 과실을 발견하면 버킷에 넣지 마세요. 버킷 안에 손상된 과실이 너무 많으면 경고를 받을 수 있습니다. 껍질이 쉽게 터지는 과실은 부드럽게 360도 돌리듯이 따 주세요.",
    "📸 破皮果實與採摘手法":"📸 껍질이 터진 과실과 수확 방법",
    "🚯 鼻屎果（小果）不摘":"🚯 지나치게 작은 과실은 수확하지 마세요",
    "就是小到有如鼻屎的，自己都不會食的就不要摘了，可以直接跳過。":"너무 작아서 본인도 먹고 싶지 않을 정도의 과실은 따지 말고 그대로 두세요.",
    "📸 鼻屎果大小對比":"📸 지나치게 작은 과실 크기 예시",
    "🍂 嚴禁掉果規範":"🍂 좋은 과실을 바닥에 버리지 마세요",
    "禁止把好果掉在地上(除了壞果)":"좋은 과실은 바닥에 버리지 마세요. 실제로 상한 과실만 바닥에 버릴 수 있습니다.",
    "壞果/爛果定義：已經軟化，爆汁，蟲咬的果才可掉在地上。":"상한/썩은 과실은 물러졌거나 즙이 터져 나오거나 벌레에 먹힌 과실을 의미합니다.",
    "（如經發現，會被警告，嚴重的人員會被停工及開除！）":"규정 위반이 확인되면 경고를 받을 수 있으며, 심각한 경우 작업 중지 또는 해고 조치될 수 있습니다.",
    "📸 地面掉果不合格示範":"📸 잘못된 과실 폐기 예시",
    "🌟 請大家做個好採手 🌟":"🌟 좋은 수확 작업자가 되어 주세요 🌟",
    "👍 優秀土撥鼠採手榮譽榜":"👍 올바른 수확 작업 예시",
    "🚜 常規農場工作守則":"🚜 기본 농장 작업 규정",
    "請絕對聽從管理人員的合理指示。":"관리자의 합리적인 지시를 반드시 따라 주세요.",
    "工作時間內需保持積極、認編的工作態度。":"근무 중에는 적극적이고 책임감 있는 태도로 작업해 주세요.",
    "請準時到達規定的農場（採果區域）集合，切勿遲到。":"지정된 농장(수확 구역)의 집합 장소에 정시에 도착해 주세요. 지각하지 마세요.",
    "成績與品質要求：":"작업 실적 및 품질 기준:",
    "所有人的採收成績與品質均需盡量做到最好。成績欠佳或工作態度欠佳者，將面臨被停工及請離開的風險。":"모든 근로자는 가능한 한 최상의 수확 실적과 품질을 유지해야 합니다. 작업 실적이나 근무 태도가 좋지 않을 경우 작업 중지 또는 퇴장 조치를 받을 수 있습니다.",
    "📍 農場導航與介紹影片 (Farm Directory)":"📍 농장 길찾기 및 안내 영상",
    "澳洲":"호주",
    "🗺️ Google 導航地圖":"🗺️ Google 지도",
    "🚙 Waze 導航":"🚙 Waze 길찾기",
    "▶️ 導航影片":"▶️ 길찾기 영상",
    "3. Ravensbourne Farm (經理場)":"3. Ravensbourne Farm (매니저 농장)",
    "請嚴格遵守農場守則 • 違規者將面臨即時離場處分":"농장 규정을 반드시 준수해 주세요 • 위반 시 즉시 작업장에서 퇴장 조치될 수 있습니다"
  }
};


const SIGNAL_SECTION_TRANSLATIONS = {
  en: `<h2>💬 Signal Social Group</h2><p>Everyone is welcome to join voluntarily! Find friends to hang out with, organise activities, share stories and useful information, chat and get to know one another.</p><p>This is an informal social group, not a channel for farm work announcements. Please be friendly and respectful.</p><p><strong>📱 Scan the QR code below with Signal to join.</strong></p>`,
  "zh-CN": `<h2>💬 Signal 活动交流群</h2><p>欢迎大家自愿加入！可以在群组内寻找队友一起出去玩、交流生活趣事、分享信息、聊聊天，认识新朋友。</p><p>此群组属于自由交流性质，并非农场工作通知群组。请互相尊重，友善交流。</p><p><strong>📱 使用 Signal 扫描下方二维码即可加入。</strong></p>`,
  ja: `<h2>💬 Signal 交流グループ</h2><p>どなたでも自由に参加できます！一緒に遊びに行く仲間を探したり、日常の出来事や役立つ情報を共有したり、気軽におしゃべりして交流しましょう。</p><p>このグループは自由参加の交流用であり、農場の業務連絡グループではありません。お互いを尊重し、友好的に交流してください。</p><p><strong>📱 Signalで下のQRコードを読み取って参加してください。</strong></p>`,
  ko: `<h2>💬 Signal 친목 모임</h2><p>누구나 자유롭게 참여할 수 있습니다! 함께 놀러 갈 친구를 찾고, 일상 이야기와 유용한 정보를 나누고, 편하게 대화하며 친해져 보세요.</p><p>이 그룹은 자율적으로 참여하는 친목 모임이며 농장의 업무 공지 채널이 아닙니다. 서로 존중하며 친절하게 소통해 주세요.</p><p><strong>📱 Signal에서 아래 QR 코드를 스캔해 참여하세요.</strong></p>`
};
const LEAVE_SECTION_TRANSLATIONS = {
  en: `<h2>📝 Leave Requests and Application Format</h2><p>To help with daily work and staffing arrangements, please notify the supervisor as early as possible if you need leave and provide all required information.</p><h3>📋 Please use the following format</h3><p><strong>📅 Leave date(s):</strong><br>Example: 28/09/2026 – 30/09/2026</p><p><strong>👤 Name:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🏷️ Type of leave:</strong><br>Personal leave / Sick leave / Other</p><p><strong>📝 Reason:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🔙 Expected return-to-work date:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>Once completed, please send the above information to the supervisor for processing.</strong></p><h3>⚠️ Leave Request Guidelines</h3><ol><li><strong>⏰ Please give at least 72 hours (3 days) notice for planned personal leave:</strong> For longer leave that can be planned in advance, please give more notice so work and staffing can be arranged. Circumstances beyond your control, such as unexpected family emergencies, may be treated as exceptions. Notify management as soon as practicable, giving the reason, leave dates and expected return date. Keep management informed of any changes.</li><li><strong>🤒 Sick leave / unexpected situations — notify us as soon as possible:</strong> If illness or an unexpected situation means you cannot work, notify the supervisor as soon as you know. Do not wait until after your shift has started.</li><li><strong>📅 Clearly state your leave dates:</strong> For leave covering several days, clearly state the start date, end date and expected return-to-work date.</li><li><strong>❌ Do not simply message “I’m not coming in today”:</strong> Please provide your name, date(s), type of leave and reason using the format above so the supervisor can record the absence and arrange staffing.</li><li><strong>🔄 If you need to extend your leave, notify us again:</strong> If you cannot return on the original date, notify the supervisor as soon as possible with your new expected return date.</li><li><strong>⚠️ Absence without notice:</strong> If you do not attend work and have not notified us according to this procedure, it will be recorded as <strong>“absence without notice”</strong>, and management will follow up.</li><li><strong>📩 Check for a reply after submitting your request:</strong> If the supervisor needs to confirm dates or other information, please reply promptly so the record and staffing arrangements can be completed.</li></ol>`,
  "zh-CN": `<h2>📝 请假事宜及申请格式</h2><p>为方便安排每日工作及人手，如需请假，请尽早通知工头，并提供完整资料。</p><h3>📋 请按照以下格式发送</h3><p><strong>📅 请假日期：</strong><br>例如：28/09/2026 ～ 30/09/2026</p><p><strong>👤 姓名：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🏷️ 请假类型：</strong><br>事假／病假／其他</p><p><strong>📝 原因：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🔙 预计返工日期：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>完成后，请将以上资料发给工头处理。</strong></p><h3>⚠️ 请假注意事项</h3><ol><li><strong>⏰ 事假请最少提前 72 小时（3天）通知：</strong>如属可预先安排的长假，应更早提出，以便安排工作及人手。不可抗力等事宜，如突发家庭事故等，可例外处理，但须在可行情况下尽快通知管理层，说明原因、请假日期及预计返工日期。如情况有变，请及时更新。</li><li><strong>🤒 病假／突发情况请尽快通知：</strong>如因生病或突发情况无法上班，请在知道自己无法上班后尽快通知工头，不要等到上班时间过后才通知。</li><li><strong>📅 请清楚提供请假日期：</strong>如连续请假多日，请写清楚开始日期、结束日期及预计返工日期。</li><li><strong>❌ 请不要只发“今天不上班”：</strong>请按照以上格式提供姓名、日期、请假类型及原因，方便工头记录及安排人手。</li><li><strong>🔄 如需延长请假，请再次通知：</strong>如未能按照原定日期返工，请尽快通知工头新的预计返工日期。</li><li><strong>⚠️ 未通知而缺勤：</strong>如没有按照程序通知而没有上班，将记录为<strong>“未通知缺勤”</strong>，并由管理人员跟进。</li><li><strong>📩 提交资料后请留意回复：</strong>如工头需要确认日期或其他资料，请配合回复，以便完成记录及安排。</li></ol>`,
  ja: `<h2>📝 休暇申請について・申請フォーマット</h2><p>毎日の作業と人員配置を円滑に行うため、休暇が必要な場合はできるだけ早く現場責任者へ連絡し、必要事項をすべて伝えてください。</p><h3>📋 以下の形式で送信してください</h3><p><strong>📅 休暇日：</strong><br>例：28/09/2026 ～ 30/09/2026</p><p><strong>👤 氏名：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🏷️ 休暇の種類：</strong><br>私用休暇／病気休暇／その他</p><p><strong>📝 理由：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🔙 出勤再開予定日：</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>記入後、上記の情報を現場責任者へ送ってください。</strong></p><h3>⚠️ 休暇申請時の注意事項</h3><ol><li><strong>⏰ 予定できる私用休暇は、少なくとも72時間（3日）前までに連絡してください：</strong>事前に予定できる長期休暇の場合は、作業と人員配置のため、さらに早めに申し出てください。突然の家庭の事情など、やむを得ない事情については例外として対応する場合があります。ただし、可能になり次第速やかに管理者へ理由、休暇期間、復帰予定日を連絡し、変更があれば知らせてください。</li><li><strong>🤒 病気／緊急の場合は、できるだけ早く連絡してください：</strong>病気や緊急の事情で出勤できない場合は、出勤できないと分かった時点で、できるだけ早く現場責任者へ連絡してください。勤務開始時刻を過ぎるまで待たないでください。</li><li><strong>📅 休暇日を明確に伝えてください：</strong>数日間連続して休む場合は、開始日、終了日、出勤再開予定日を明確に記載してください。</li><li><strong>❌ 「今日は休みます」だけの連絡はしないでください：</strong>上記の形式で氏名、日付、休暇の種類、理由を伝え、記録と人員配置ができるようにしてください。</li><li><strong>🔄 休暇を延長する場合は、改めて連絡してください：</strong>予定していた日に復帰できない場合は、新しい出勤再開予定日をできるだけ早く現場責任者へ連絡してください。</li><li><strong>⚠️ 連絡なしの欠勤：</strong>この手順に従った連絡をせずに出勤しなかった場合は、<strong>「連絡なしの欠勤」</strong>として記録し、管理者が確認・対応します。</li><li><strong>📩 申請後は返信を確認してください：</strong>現場責任者から日付やその他の情報について確認があった場合は、記録と人員配置を完了できるよう返信してください。</li></ol>`,
  ko: `<h2>📝 휴가 신청 안내 및 작성 형식</h2><p>매일의 작업과 인원 배치를 원활하게 하기 위해 휴가가 필요한 경우 가능한 한 빨리 현장 책임자에게 알리고 필요한 정보를 모두 제공해 주세요.</p><h3>📋 아래 형식으로 보내 주세요</h3><p><strong>📅 휴가 날짜:</strong><br>예: 28/09/2026 ～ 30/09/2026</p><p><strong>👤 이름:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🏷️ 휴가 유형:</strong><br>개인 사유／병가／기타</p><p><strong>📝 사유:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>🔙 출근 재개 예정일:</strong><br>＿＿＿＿＿＿＿＿</p><p><strong>작성 후 위 내용을 현장 책임자에게 보내 처리해 주세요.</strong></p><h3>⚠️ 휴가 신청 시 주의사항</h3><ol><li><strong>⏰ 예정된 개인 사유 휴가는 최소 72시간(3일) 전에 알려 주세요:</strong> 미리 계획할 수 있는 장기 휴가라면 작업과 인원 배치를 위해 더 일찍 알려 주세요. 갑작스러운 가족 사정 등 본인이 통제할 수 없는 불가피한 상황은 예외로 처리될 수 있습니다. 다만 가능한 한 빨리 관리자에게 사유, 휴가 날짜와 복귀 예정일을 알리고 변경 사항도 알려 주세요.</li><li><strong>🤒 병가／긴급 상황은 가능한 한 빨리 알려 주세요:</strong> 질병이나 갑작스러운 상황으로 출근할 수 없다면 출근이 어렵다는 것을 알게 된 즉시 현장 책임자에게 알려 주세요. 근무 시작 시간이 지난 뒤까지 기다리지 마세요.</li><li><strong>📅 휴가 날짜를 명확하게 알려 주세요:</strong> 여러 날 연속으로 휴가를 사용하는 경우 시작일, 종료일, 출근 재개 예정일을 명확하게 적어 주세요.</li><li><strong>❌ “오늘 출근하지 않습니다”라고만 보내지 마세요:</strong> 위 형식에 따라 이름, 날짜, 휴가 유형 및 사유를 알려 주어 현장 책임자가 기록하고 인원을 배치할 수 있도록 해 주세요.</li><li><strong>🔄 휴가를 연장해야 하는 경우 다시 알려 주세요:</strong> 원래 예정된 날짜에 복귀할 수 없다면 새로운 출근 재개 예정일을 가능한 한 빨리 현장 책임자에게 알려 주세요.</li><li><strong>⚠️ 사전 연락 없는 결근:</strong> 이 절차에 따라 알리지 않고 출근하지 않은 경우 <strong>“사전 연락 없는 결근”</strong>으로 기록되며 관리자가 확인 및 후속 조치를 합니다.</li><li><strong>📩 신청 후 답변을 확인해 주세요:</strong> 현장 책임자가 날짜나 기타 정보를 확인해야 하는 경우 기록과 인원 배치를 완료할 수 있도록 답변해 주세요.</li></ol>`
};

const FARM_BLOCK_TRANSLATIONS = {
  ja: {
    "pay-cycle":"<strong>給与計算期間：</strong>木曜日から翌週水曜日までを1週間として計算します。",
    "pay-time":"<strong>給与および給与明細の支給時期：</strong>対象週の<span class=\"highlight\">翌週月曜日 午後5:00まで</span>に支給・送付します。",
    "pay-missing":"<strong>給与または給与明細が届いていない場合<span style=\"color:red;font-size:1.2em;font-weight:bold;\">（月曜日 午後5:00以降）</span>：</strong>給与または給与明細が届いていない場合は、<span style=\"color:#8B008B;font-weight:900;\">まず迷惑メール／ジャンクメールフォルダを必ず確認してください</span>。確認後も届いていない場合は、<span style=\"color:#c51626;font-size:1.45em;font-weight:900;\">（当日）</span><span class=\"highlight\">月曜日 午後7:00まで</span>に管理者へ連絡してください。",
    "rule-1":"<strong>バケツに座らない：</strong>農場のバケツは収穫用です。椅子代わりに座らないでください。",
    "rule-2":"<strong>喫煙制限：</strong>農場内では<span class=\"highlight\">電子タバコ</span>を含む喫煙を禁止します。喫煙する場合は、必ず農場外の指定場所へ移動してください。",
    "rule-3":"<strong>果実提出後の手洗い：</strong>果実を提出するたびに、必ず両手を洗ってください。",
    "rule-4":"<strong>農場内での飲食禁止：</strong>農場内への食べ物の持ち込み・飲食は禁止です。食べ物を持参した場合は入口の外に置いてください。<span class=\"highlight\">飲めるのは水のみ</span>です（糖分を含む飲料は禁止）。",
    "rule-5":"<strong>休憩中の飲食：</strong>休憩中に食事をする場合は農場外で食べてください。収穫を再開する前に必ず手を洗ってください。",
    "rule-6":"<strong>農場内での排泄禁止：</strong>農場内の芝生などで排尿・排便をしないでください。",
    "rule-7":"<strong>イヤホンの使用制限：</strong>イヤホンを使用する場合は<span class=\"highlight\">片耳だけ</span>にしてください。場内放送やバケツ提出の指示などが聞こえる状態を保ってください。",
    "rule-8":"<strong>手袋の規定：</strong>農場の基準に合わない手袋は禁止です。指全体を覆う手袋は使用できません。<span class=\"highlight\">すべての指が完全に出るもの</span>を使用してください。",
    "rule-9":"<strong>サングラス禁止：</strong>収穫品質を保ち、果実の色を正確に確認できるよう、作業中はサングラスを着用しないでください。",
    "rule-10":"<strong>農場に損害を与える行為の禁止：</strong>農場に損失や危険をもたらす行為は禁止です。例：<span class=\"highlight\">盗難</span>（ブルーベリーや自分の所有物ではない物を持ち去る行為を含む）、無断で給水設備を止める、農場設備を破損する等。"
  },
  ko: {
    "pay-cycle":"<strong>급여 정산 기간:</strong> 목요일부터 다음 주 수요일까지를 1주로 계산합니다.",
    "pay-time":"<strong>급여 및 급여명세서 지급 시간:</strong> 해당 정산 주의 <span class=\"highlight\">다음 주 월요일 오후 5시까지</span> 지급 및 발송됩니다.",
    "pay-missing":"<strong>급여 또는 급여명세서를 받지 못한 경우 <span style=\"color:red;font-size:1.2em;font-weight:bold;\">(월요일 오후 5시 이후)</span>:</strong> 급여 또는 급여명세서를 받지 못했다면 <span style=\"color:#8B008B;font-weight:900;\">먼저 스팸/정크 메일함을 반드시 확인해 주세요</span>. 확인 후에도 받지 못했다면 <span style=\"color:#c51626;font-size:1.45em;font-weight:900;\">(당일)</span><span class=\"highlight\">월요일 오후 7시까지</span> 관리자에게 알려 주세요.",
    "rule-1":"<strong>버킷에 앉지 마세요:</strong> 농장의 버킷은 과일 수확용입니다. 의자처럼 앉지 마세요.",
    "rule-2":"<strong>흡연 제한:</strong> 농장 내에서는 <span class=\"highlight\">전자담배</span>를 포함한 흡연이 금지됩니다. 흡연이 필요한 경우 반드시 농장 밖 지정 구역으로 이동해 주세요.",
    "rule-3":"<strong>과일 제출 후 손 씻기:</strong> 과일을 제출한 뒤에는 매번 반드시 양손을 씻어 주세요.",
    "rule-4":"<strong>작업 구역 내 음식 금지:</strong> 작업 구역 안으로 음식을 가져오거나 먹는 것은 금지됩니다. 음식을 가져왔다면 입구 밖에 두세요. <span class=\"highlight\">마실 수 있는 것은 물뿐입니다</span> (당이 든 음료는 금지).",
    "rule-5":"<strong>휴식 시간 식사 규정:</strong> 휴식 시간에 식사할 경우 작업 구역 밖에서 드세요. 다시 수확을 시작하기 전에 반드시 손을 씻어 주세요.",
    "rule-6":"<strong>농장 내 배변·배뇨 금지:</strong> 농장 안의 잔디나 그 밖의 장소에서 소변이나 대변을 보지 마세요.",
    "rule-7":"<strong>이어폰 착용 제한:</strong> 이어폰을 착용할 경우 <span class=\"highlight\">한쪽만 착용해 주세요</span>. 현장 방송이나 버킷 제출 안내 등 주변의 지시를 들을 수 있어야 합니다.",
    "rule-8":"<strong>장갑 규정:</strong> 농장 기준에 맞지 않는 장갑은 착용할 수 없습니다. 손가락 전체를 덮는 장갑은 사용할 수 없으며, <span class=\"highlight\">모든 손가락이 완전히 드러나야 합니다</span>.",
    "rule-9":"<strong>선글라스 착용 금지:</strong> 수확 품질을 유지하고 과일 색을 정확히 구분할 수 있도록 작업 중에는 선글라스를 착용하지 마세요.",
    "rule-10":"<strong>농장에 손해를 끼치는 행위 금지:</strong> 농장에 손실이나 피해를 줄 수 있는 행동은 금지됩니다. 예: <span class=\"highlight\">절도</span> (블루베리 또는 본인 소유가 아닌 물건을 가져가는 행위 포함), 허가 없이 농장 급수 시스템을 끄는 행위, 농장 장비를 훼손하는 행위 등."
  }
};

const FARM_ORIGINAL_HTML = new WeakMap();

function translateTextNodes(root, map) {
  const entries=Object.entries(map).sort((a,b)=>b[0].length-a[0].length);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  for(const node of nodes){
    if(node.parentElement && ['SCRIPT','STYLE'].includes(node.parentElement.tagName)) continue;
    let value=node.nodeValue;
    for(const [from,to] of entries){
      if(from.length>=2 && value.includes(from)) value=value.split(from).join(to);
    }
    node.nodeValue=value;
  }
}

for (const [lang, blocks] of Object.entries({"zh-CN":{"rule-8":"<strong>手套规格：</strong>采果时禁止佩戴手套（包括一次性手套、园艺手套及任何其他手套）。只允许使用布料保护套，且<span class=\"highlight\">必须完全露出所有五根手指（包括拇指）</span>，不能只露出指尖。","glove-gallery-title":"❌ 以下三张图片均为禁止使用的示范","glove-caption-1":"❌ 禁止使用 1","glove-caption-2":"❌ 禁止使用 2","glove-caption-3":"❌ 禁止使用 3"},"en":{"rule-8":"<strong>Glove requirements:</strong> No gloves may be worn while picking, including disposable gloves, gardening gloves and any other gloves. Only fabric protective sleeves are allowed, and <span class=\"highlight\">all five fingers (including the thumb) must be completely exposed</span>, not just the fingertips.","glove-gallery-title":"❌ All three examples below are prohibited","glove-caption-1":"❌ Not allowed 1","glove-caption-2":"❌ Not allowed 2","glove-caption-3":"❌ Not allowed 3"},"ja":{"rule-8":"<strong>手袋の規定：</strong>収穫時は使い捨て手袋、園芸用手袋など、すべての手袋の着用を禁止します。布製の保護カバーのみ使用でき、<span class=\"highlight\">親指を含む5本の指を完全に露出</span>させてください。指先だけの露出は不可です。","glove-gallery-title":"❌ 以下の3枚はすべて使用禁止の例です","glove-caption-1":"❌ 使用禁止 1","glove-caption-2":"❌ 使用禁止 2","glove-caption-3":"❌ 使用禁止 3"},"ko":{"rule-8":"<strong>장갑 규정:</strong> 수확 중에는 일회용 장갑, 원예용 장갑 등 모든 장갑의 착용을 금지합니다. 천 소재 보호 커버만 사용할 수 있으며 <span class=\"highlight\">엄지를 포함한 다섯 손가락 전체가 완전히 드러나야 합니다</span>. 손끝만 드러나는 것은 허용되지 않습니다.","glove-gallery-title":"❌ 아래 세 사진은 모두 사용 금지 사례입니다","glove-caption-1":"❌ 사용 금지 1","glove-caption-2":"❌ 사용 금지 2","glove-caption-3":"❌ 사용 금지 3"}})) { Object.assign(FARM_BLOCK_TRANSLATIONS[lang] ||= {}, blocks); }

for(const [lang, blocks] of Object.entries({"zh-CN":{"glove-approved-title":"✅ 以下两张为合规布料保护套示范（完全露出所有手指）","glove-approved-1":"✅ 允许使用 1","glove-approved-2":"✅ 允许使用 2"},"en":{"glove-approved-title":"✅ Both photos show approved fabric sleeves (all fingers fully exposed)","glove-approved-1":"✅ Allowed 1","glove-approved-2":"✅ Allowed 2"},"ja":{"glove-approved-title":"✅ 以下の2枚は許可された布製保護カバーの例です（すべての指を完全に露出）","glove-approved-1":"✅ 使用可 1","glove-approved-2":"✅ 使用可 2"},"ko":{"glove-approved-title":"✅ 아래 두 사진은 허용되는 천 소재 보호 커버입니다 (모든 손가락 완전히 노출)","glove-approved-1":"✅ 사용 가능 1","glove-approved-2":"✅ 사용 가능 2"}})) Object.assign(FARM_BLOCK_TRANSLATIONS[lang] ||= {}, blocks);
function applyFarmLanguage(language) {
  if(window.__leaveSubmitting)return;
  const map=FARM_TRANSLATIONS[language] || {};
  document.documentElement.lang=language==='zh-TW'?'zh-HK':language;

  // Restore only translated regions so the embedded player can keep playing.
  const translatedRegions=Array.from(document.querySelectorAll('[data-farm-language]'));
  for(const region of translatedRegions){
    if(!FARM_ORIGINAL_HTML.has(region)) FARM_ORIGINAL_HTML.set(region,region.innerHTML);
  }
  const previousWorkDate=document.querySelector('#payroll-work-date')?.value;
  const formValues=Array.from(document.querySelectorAll('#employee-notice-forms input,#employee-notice-forms textarea,#employee-notice-forms select')).map(e=>({id:e.id,name:e.name,type:e.type,value:e.value,checked:e.checked}));
  for(const region of translatedRegions) region.innerHTML=FARM_ORIGINAL_HTML.get(region);
  if(previousWorkDate){const dateInput=document.querySelector('#payroll-work-date');if(dateInput)dateInput.value=previousWorkDate;}

  if(language!=='zh-TW'){
    const signal=document.querySelector('[data-i18n="signal-community"]');
    if(signal && SIGNAL_SECTION_TRANSLATIONS[language]){
      const media=signal.querySelector('.image-container');
      signal.innerHTML=SIGNAL_SECTION_TRANSLATIONS[language];
      const invite=document.createElement('p');
      const link=document.createElement('a');
      link.className='btn btn-map';
      link.href='https://signal.group/#CjQKIP9RNYn0IWx6Dp1_2v13DXwy92_3Bvl-sTS1JoYd720sEhCJNN4MI-Txhv-zQR92Xx7B';
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.textContent=({'en':'💬 Join the Signal Group','zh-CN':'💬 点击加入 Signal 活动群','ja':'💬 Signal グループに参加','ko':'💬 Signal 그룹 참여'})[language];
      invite.appendChild(link);
      signal.appendChild(invite);
      if(media) signal.appendChild(media);
      const caption=signal.querySelector('.image-caption');
      if(caption) caption.textContent=({'en':'📸 Signal group QR code','zh-CN':'📸 Signal 活动群二维码','ja':'📸 Signal グループのQRコード','ko':'📸 Signal 그룹 QR 코드'})[language];
    }
    const leaveSection=document.querySelector('[data-i18n="leave-section"]');
    if(leaveSection && LEAVE_SECTION_TRANSLATIONS[language]) leaveSection.innerHTML=LEAVE_SECTION_TRANSLATIONS[language];
    const blockMap=FARM_BLOCK_TRANSLATIONS[language] || {};
    document.querySelectorAll('[data-i18n]').forEach(el=>{ const v=blockMap[el.dataset.i18n]; if(v!==undefined) el.innerHTML=v; });
    // First translate complete visible blocks. textContent joins text split by
    // strong/span styling, so the full-sentence dictionary can match.
    const blocks=document.querySelectorAll('.announcement-banner,h1,header p,h2,.card li,.card p,.gallery-title,.gallery-desc,.image-caption,.farm-address,.farm-name,.btn,footer p,#translateButton');
    const entries=Object.entries(map).sort((a,b)=>b[0].length-a[0].length);
    blocks.forEach(el=>{
      if(!el.closest('[data-farm-language]'))return;
      const plain=el.textContent.trim();
      if(map[plain]!==undefined){
        // Preserve formatting only when the source is not split across child tags.
        if(el.children.length===0) el.textContent=map[plain];
        else {
          let matched=false;
          for(const [from,to] of entries){
            if(from===plain){ el.textContent=to; matched=true; break; }
          }
          if(!matched) translateTextNodes(el,map);
        }
      } else translateTextNodes(el,map);
    });
    // Catch remaining text, including Chinese split by nested formatting.
    for(const region of translatedRegions){
      translateTextNodes(region,map);
      let rendered=region.innerHTML;
      for(const [from,to] of entries){
        if(from.length>=2 && rendered.includes(from)) rendered=rendered.split(from).join(to);
      }
      region.innerHTML=rendered;
    }
  }
  // Switch the embedded payroll infographic independently of text translations.
  const payrollExample=document.querySelector('[data-payroll-example]');
  if(payrollExample){
    const supported=['en','zh-CN','ja','ko'];
    payrollExample.src=supported.includes(language)
      ? 'payroll-week-example-'+language+'.svg'
      : 'payroll-week-example.svg';
  }
  formValues.forEach(saved=>{
    const input=saved.id?document.getElementById(saved.id):Array.from(document.getElementsByName(saved.name)).find(e=>e.value===saved.value);
    if(!input)return;
    if(saved.type==='radio'||saved.type==='checkbox')input.checked=saved.checked;else input.value=saved.value;
  });
  updatePayrollCalculator(language);
  if(typeof initMissingPayReport==="function") initMissingPayReport(language);
  if(typeof initEmployeeNoticeForms==="function") initEmployeeNoticeForms(language);
  try{localStorage.setItem('farmLanguage',language);}catch{}
}
