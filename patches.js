/* Auto-synced from Google Sheets (AppCode >= v4.2) — 53 patches */
/* === patch-v4-2-keyboard-shortcuts-js (v4.2) — Hệ thống Phím tắt bàn phím làm bài nhanh (1-4 hoặc A-D chọn đáp án, J/K chuyển câu kế/trước, F cắm cờ phân vân), Gợi ý công thức Toán thông minh theo ngữ cảnh câu hỏi (chế độ Luyện tập) & Hình vẽ SVG cho đề Trung học Thực hành ĐHSP === */
try {
(function(App){ if(!App||window.__wl_patch_v42_loaded)return; window.__wl_patch_v42_loaded=true; var SVGS={ "thsp11-p1-11":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 240 175" width="225" height="165"><line x1="120" y1="18" x2="42" y2="138" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="18" x2="112" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="18" x2="198" y2="134" stroke="currentColor" stroke-width="1.6"/><line x1="42" y1="138" x2="112" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="112" y1="162" x2="198" y2="134" stroke="currentColor" stroke-width="1.6"/><line x1="42" y1="138" x2="198" y2="134" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="159" y1="76" x2="155" y2="148" stroke="#10b981" stroke-width="2"/><circle cx="159" cy="76" r="3" fill="#10b981"/><circle cx="155" cy="148" r="3" fill="#10b981"/><text x="116" y="13" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="28" y="142" fill="currentColor" font-size="11">B</text><text x="108" y="174" fill="currentColor" font-size="11">D</text><text x="204" y="138" fill="currentColor" font-size="11">C</text><text x="166" y="75" fill="#10b981" font-size="11" font-weight="bold">I</text><text x="160" y="160" fill="#10b981" font-size="11" font-weight="bold">J</text></svg></div>', "thsp11-p2-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 280 185" width="265" height="175"><line x1="60" y1="18" x2="220" y2="18" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="135" y1="18" x2="36" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="135" y1="18" x2="234" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="135" y1="18" x2="88" y2="165" stroke="currentColor" stroke-width="1.6"/><line x1="135" y1="18" x2="186" y2="165" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="128" x2="234" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="36" y1="128" x2="88" y2="165" stroke="currentColor" stroke-width="1.6"/><line x1="88" y1="165" x2="186" y2="165" stroke="currentColor" stroke-width="1.6"/><line x1="186" y1="165" x2="234" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="128" x2="186" y2="165" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="234" y1="128" x2="88" y2="165" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><text x="131" y="13" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="24" y="132" fill="currentColor" font-size="11">A</text><text x="238" y="132" fill="currentColor" font-size="11">B</text><text x="190" y="172" fill="currentColor" font-size="11">C</text><text x="76" y="172" fill="currentColor" font-size="11">D</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); var HINT_RULES=[ {re:/radian|góc lượng giác|tia đầu|tia cuối/i,t:"Đổi độ sang radian & Góc lượng giác",f:"$\\alpha\\text{ (rad)} = \\dfrac{\\pi}{180}\\cdot a^\\circ$; các góc cùng tia đầu & tia cuối: $\\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$)."}, {re:/\\sin|\\cos|\\tan|\\cot|lượng giác/i,t:"Hàm số & Phương trình lượng giác",f:"$\\sin u = \\sin\\alpha \\Leftrightarrow u = \\alpha + k2\\pi$ hoặc $u = \\pi - \\alpha + k2\\pi$; $\\cos u = \\cos\\alpha \\Leftrightarrow u = \\pm\\alpha + k2\\pi$."}, {re:/\\lim|\blim\b|giới hạn|liên tục/i,t:"Giới hạn & Hàm số liên tục",f:"Khử dạng $\\frac{0}{0}$ bằng phân tích nhân tử hoặc nhân liên hợp $\\sqrt{A}-B = \\frac{A-B^2}{\\sqrt{A}+B}$. Liên tục tại $x_0 \\Leftrightarrow \\lim_{x\\to x_0}f(x) = f(x_0)$."}, {re:/lôgarit|\\log|log_|phương trình mũ|bất phương trình mũ|e\^\{|3\^\{|2\^\{/i,t:"Công thức Mũ & Lôgarit",f:"$a^{\\log_a b} = b$; $\\log_a(bc) = \\log_a b + \\log_a c$. Nhớ ĐKXĐ $u > 0$ và đổi chiều BPT khi cơ số $0 < a < 1$."}, {re:/cấp số cộng|hàng ghế|khán đài|rạp hát/i,t:"Công thức Cấp số cộng",f:"Số hạng tổng quát: $u_n = u_1 + (n-1)d$. Tổng $n$ số hạng đầu: $S_n = \\dfrac{n}{2}[2u_1 + (n-1)d]$."}, {re:/cấp số nhân|nảy lên|lùi vô hạn|vi khuẩn/i,t:"Cấp số nhân & Tổng lùi vô hạn",f:"$u_n = u_1\\cdot q^{n-1}$; $S_n = u_1\\dfrac{1-q^n}{1-q}$. Tổng CSN lùi vô hạn ($|q|<1$): $S = \\dfrac{u_1}{1-q}$."}, {re:/dãy số|u_\{n\+1\}|u_n/i,t:"Công thức Dãy số",f:"Xét hiệu $u_{n+1} - u_n$ (hoặc tỉ số $\\frac{u_{n+1}}{u_n}$ với $u_n > 0$) để kiểm tra tính tăng, giảm và tìm số hạng tổng quát."}, {re:/ghép nhóm|trung vị|tứ phân vị|mốt|phương sai|độ lệch chuẩn/i,t:"Số đặc trưng mẫu số liệu ghép nhóm",f:"Trung vị: $M_e = u_m + \\dfrac{\\frac{N}{2} - C}{n_m}(u_{m+1}-u_m)$. Mốt: $M_o = u_m + \\dfrac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}(u_{m+1}-u_m)$."}, {re:/nguyên hàm|tích phân|\\int|tròn xoay|diện tích hình phẳng|quãng đường|vận tốc/i,t:"Nguyên hàm & Ứng dụng Tích phân",f:"$\\int_a^b f(x)\\,\\mathrm{d}x = F(b)-F(a)$; Diện tích: $S = \\int_a^b |f(x)-g(x)|\\,\\mathrm{d}x$; Thể tích tròn xoay quanh $Ox$: $V = \\pi\\int_a^b [f(x)]^2\\,\\mathrm{d}x$."}, {re:/Oxyz|mặt cầu|mặt phẳng|vectơ|pháp tuyến|lực căng/i,t:"Hình học tọa độ Oxyz",f:"$d(M,(P)) = \\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$; Bán kính đường tròn giao tuyến mặt cầu: $r = \\sqrt{R^2 - d^2}$."}, {re:/hình chóp|tứ diện|lăng trụ|chóp cụt|hình trụ|giao tuyến|song song|thiết diện|thể tích/i,t:"Hình học không gian & Thể tích",f:"Khối chóp: $V = \\frac{1}{3}Bh$; Lăng trụ: $V = Bh$; Chóp cụt: $V = \\frac{h}{3}(B_1+B_2+\\sqrt{B_1B_2})$. Hai mặt phẳng chứa hai đường song song thì giao tuyến song song với chúng."}, {re:/tiệm cận|cực trị|cực đại|cực tiểu|đồng biến|nghịch biến|đạo hàm|lợi nhuận|chi phí|giá trị lớn nhất|giá trị nhỏ nhất/i,t:"Đạo hàm, Cực trị & Tiệm cận",f:"Hàm đồng biến khi $y' \\ge 0$. Tìm cực trị / tối ưu: giải $f'(x) = 0$ trên miền xác định và lập bảng biến thiên."}, {re:/xác suất|biến cố|ngẫu nhiên|tổ hợp|đa giác|chọn.*cách|bao nhiêu cách/i,t:"Tổ hợp & Xác suất",f:"Toàn phần: $P(B)=P(A)P(B|A)+P(\\bar{A})P(B|\\bar{A})$; Bayes: $P(A|B)=\\dfrac{P(A)P(B|A)}{P(B)}$; Tổ hợp: $C_n^k = \\dfrac{n!}{k!(n-k)!}$."} ]; function matchFormulaHint(content){ var s=String(content||""); for(var i=0;i<HINT_RULES.length;i++){ if(HINT_RULES[i].re.test(s))return HINT_RULES[i]; } return null; } var curIdx=0; function getExamCards(){ return Array.prototype.slice.call(document.querySelectorAll("#questions-container .question-card")); } function setActiveCard(idx,doScroll){ var cards=getExamCards(); if(!cards.length)return; curIdx=Math.max(0,Math.min(cards.length-1,idx)); cards.forEach(function(c,i){c.classList.toggle("wl-active-qcard",i===curIdx);}); if(doScroll&&cards[curIdx])cards[curIdx].scrollIntoView({behavior:"smooth",block:"center"}); } function setupExamShortcutsAndHints(payload){ injectSvgs(); var cont=(payload&&payload.containerEl)||document.getElementById("questions-container"); if(!cont)return; if(!document.getElementById("wl-kbd-guide")){ var kb=document.createElement("div"); kb.id="wl-kbd-guide"; kb.className="wl-kbd-bar"; kb.innerHTML='<span>Phím tắt làm bài nhanh: <span class="wl-kbd-key">1</span>–<span class="wl-kbd-key">4</span> hoặc <span class="wl-kbd-key">A</span>–<span class="wl-kbd-key">D</span> chọn đáp án · <span class="wl-kbd-key">J</span>/<span class="wl-kbd-key">K</span> câu kế/trước · <span class="wl-kbd-key">F</span> đánh dấu</span><span>Nhấn vào câu hỏi để chọn nhanh</span>'; cont.parentNode.insertBefore(kb,cont); } var cards=getExamCards(); cards.forEach(function(card,idx){ card.addEventListener("click",function(){setActiveCard(idx,false);}); var instBar=card.querySelector(".wl-inst-bar"); var solBox=card.querySelector(".solution-box"); var qText=(card.querySelector(".question-content")||{}).innerHTML||""; var matchedHint=matchFormulaHint(qText); if(!card.querySelector(".wl-ctx-fbtn")&&solBox&&matchedHint){ var fBtn=document.createElement("button"); fBtn.type="button"; fBtn.className="wl-ctx-fbtn"; fBtn.textContent="Công thức gợi ý"; fBtn.addEventListener("click",function(ev){ ev.stopPropagation(); var old=card.querySelector(".wl-ctx-fbox"); if(old){old.remove();return;} var fb=document.createElement("div"); fb.className="wl-ctx-fbox"; fb.innerHTML='<div style="font-weight:700;color:var(--primary,#2563eb);margin-bottom:3px">'+matchedHint.t+'</div><div>'+matchedHint.f+'</div>'; card.insertBefore(fb,solBox); if(App.renderLatex)App.renderLatex(fb); }); if(instBar)instBar.appendChild(fBtn); else{ var wrap=document.createElement("div"); wrap.className="wl-inst-bar"; wrap.appendChild(fBtn); card.insertBefore(wrap,solBox); } } }); setActiveCard(0,false); } document.addEventListener("keydown",function(e){ if(!App.state||App.state.currentView!=="exam"||App.state.isSubmitted)return; var tag=(e.target&&e.target.tagName)||""; if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||e.ctrlKey||e.altKey||e.metaKey)return; var cards=getExamCards(); if(!cards.length)return; var k=String(e.key||"").toUpperCase(); if(k==="J"){e.preventDefault();setActiveCard(curIdx+1,true);return;} if(k==="K"){e.preventDefault();setActiveCard(curIdx-1,true);return;} var active=cards[curIdx]||cards[0]; if(!active)return; if(k==="F"){ var fl=active.querySelector(".flag-btn, .wl-flag-btn"); if(fl){e.preventDefault();fl.click();} return; } var optMap={"1":0,"2":1,"3":2,"4":3,"A":0,"B":1,"C":2,"D":3}; if(Object.prototype.hasOwnProperty.call(optMap,k)){ var radios=active.querySelectorAll('.options-grid input[type="radio"]'); var r=radios[optMap[k]]; if(r){ e.preventDefault(); r.checked=true; r.dispatchEvent(new Event("change",{bubbles:true})); } } }); App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(p){setTimeout(function(){setupExamShortcutsAndHints(p);},50);}); App.registerHook("afterRenderResult",injectSvgs); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-2-keyboard-shortcuts-js]", wlErr); }

/* === patch-v4-3-similar-cloner-js (v4.3) — Máy sinh câu hỏi tương tự bằng Khuôn mẫu Tham số hóa (Parameterized Question Cloner — sinh biến thể mới kèm lời giải từng bước ngay trên từng câu hỏi ở chế độ Luyện tập) & Hình vẽ SVG cho đề THPT Chuyên Trần Đại Nghĩa (Đề 05) === */
try {
(function(App){ if(!App||window.__wl_patch_v43_loaded)return; window.__wl_patch_v43_loaded=true; var SVGS={ "tdn12-p1-10":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 240 175" width="225" height="165"><line x1="62" y1="22" x2="62" y2="126" stroke="currentColor" stroke-width="1.7"/><line x1="62" y1="22" x2="28" y2="156" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="22" x2="152" y2="156" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="22" x2="188" y2="126" stroke="#38bdf8" stroke-width="1.7"/><line x1="62" y1="126" x2="28" y2="156" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="62" y1="126" x2="188" y2="126" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="62" y1="126" x2="152" y2="156" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="28" y1="156" x2="152" y2="156" stroke="currentColor" stroke-width="1.6"/><line x1="152" y1="156" x2="188" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="22" x2="152" y2="156" stroke="#f59e0b" stroke-width="1.8"/><text x="54" y="16" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="48" y="124" fill="currentColor" font-size="11">A</text><text x="15" y="164" fill="currentColor" font-size="11">B</text><text x="156" y="166" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="194" y="129" fill="currentColor" font-size="11">D</text><text x="112" y="146" fill="#f59e0b" font-size="10" font-weight="bold">60°</text></svg></div>', "tdn12-p2-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 175" width="255" height="165"><line x1="20" y1="145" x2="250" y2="145" stroke="currentColor" stroke-width="1.5"/><line x1="135" y1="14" x2="135" y2="162" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,3"/><path d="M 55 145 Q 135 -65 215 145" fill="none" stroke="#38bdf8" stroke-width="2"/><polygon points="95,145 135,40 175,66" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.7"/><circle cx="55" cy="145" r="3" fill="currentColor"/><circle cx="215" cy="145" r="3" fill="currentColor"/><circle cx="95" cy="145" r="3.2" fill="#f59e0b"/><circle cx="135" cy="40" r="3.2" fill="#f59e0b"/><circle cx="175" cy="66" r="3.2" fill="#10b981"/><text x="45" y="159" fill="currentColor" font-size="10">A(-4)</text><text x="206" y="159" fill="currentColor" font-size="10">B(4)</text><text x="84" y="159" fill="#f59e0b" font-size="10" font-weight="bold">M(-2)</text><text x="126" y="159" fill="currentColor" font-size="10">O</text><text x="140" y="36" fill="#f59e0b" font-size="10" font-weight="bold">S(0;12)</text><text x="181" y="68" fill="#10b981" font-size="10" font-weight="bold">N(2;9)</text></svg></div>', "tdn12-p3-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 280 155" width="265" height="146"><line x1="20" y1="128" x2="262" y2="128" stroke="currentColor" stroke-width="1.4"/><line x1="48" y1="46" x2="48" y2="128" stroke="#f59e0b" stroke-width="3"/><circle cx="48" cy="44" r="4" fill="#f59e0b"/><circle cx="48" cy="44" r="95" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="48" y1="44" x2="238" y2="128" stroke="#38bdf8" stroke-width="1.8"/><circle cx="141" cy="85" r="3.5" fill="#10b981"/><line x1="141" y1="85" x2="141" y2="128" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3,3"/><circle cx="238" cy="128" r="3.5" fill="#38bdf8"/><text x="26" y="36" fill="#f59e0b" font-size="10" font-weight="bold">I(21;35;50)</text><text x="128" y="76" fill="#10b981" font-size="10" font-weight="bold">M (R=4km)</text><text x="145" y="112" fill="#10b981" font-size="9">zM ≈ 11,1m</text><text x="195" y="142" fill="#38bdf8" font-size="10" font-weight="bold">Đảo D(5121;658;0)</text></svg></div>', "tdn12-p3-6":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 250 155" width="235" height="145"><line x1="45" y1="78" x2="125" y2="24" stroke="#10b981" stroke-width="2"/><line x1="125" y1="24" x2="205" y2="78" stroke="#10b981" stroke-width="2"/><line x1="205" y1="78" x2="125" y2="132" stroke="#10b981" stroke-width="2"/><line x1="125" y1="132" x2="45" y2="78" stroke="#10b981" stroke-width="2"/><line x1="45" y1="78" x2="205" y2="78" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/><line x1="125" y1="24" x2="125" y2="132" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3"/><circle cx="45" cy="78" r="11" fill="#2563eb"/><circle cx="125" cy="24" r="10" fill="#1f2937" stroke="currentColor" stroke-width="1.5"/><circle cx="205" cy="78" r="10" fill="#1f2937" stroke="currentColor" stroke-width="1.5"/><circle cx="125" cy="132" r="10" fill="#1f2937" stroke="currentColor" stroke-width="1.5"/><text x="41" y="82" fill="#fff" font-size="10" font-weight="bold">A</text><text x="121" y="28" fill="currentColor" font-size="10" font-weight="bold">B</text><text x="201" y="82" fill="currentColor" font-size="10" font-weight="bold">C</text><text x="121" y="136" fill="currentColor" font-size="10" font-weight="bold">D</text><text x="72" y="44" fill="#10b981" font-size="10" font-weight="bold">10p</text><text x="166" y="44" fill="#10b981" font-size="10" font-weight="bold">12p</text><text x="168" y="116" fill="#10b981" font-size="10" font-weight="bold">8p</text><text x="68" y="116" fill="#10b981" font-size="10" font-weight="bold">20p</text><text x="88" y="73" fill="currentColor" font-size="9">15p</text><text x="130" y="96" fill="currentColor" font-size="9">18p</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); function randInt(a,b){return Math.floor(Math.random()*(b-a+1))+a;} function generateClone(qText){ var s=String(qText||""); if(/giới hạn|\\lim|lim_|liên tục/i.test(s)){ if(/x\s*\\to|x\\to|x\s*→|liên tục/i.test(s)){ var a=randInt(1,5),r=randInt(2,7); var b=a+r,c=a*r; var ans=r-a; return { title:"Biến thể Giới hạn hàm số (dạng 0/0)", prompt:"Tính giá trị giới hạn $L = \\lim_{x \\to -"+a+"} \\dfrac{x^2 + "+b+"x + "+c+"}{x + "+a+"}$.", ans:String(ans), exp:"Phân tích tử thức: $x^2 + "+b+"x + "+c+" = (x + "+a+")(x + "+r+") \\Rightarrow L = \\lim_{x \\to -"+a+"} (x + "+r+") = "+ans+"$." }; } var k=randInt(2,6),d=randInt(2,4),a2=k*d,b2=randInt(1,7),c2=randInt(2,9),e2=randInt(1,7); return { title:"Biến thể Giới hạn dãy số", prompt:"Tính giá trị của giới hạn $L = \\lim \\dfrac{"+a2+"n^2 + "+b2+"n - "+c2+"}{"+d+"n^2 - "+e2+"}$.", ans:String(k), exp:"Chia cả tử và mẫu cho $n^2$: $L = \\lim \\dfrac{"+a2+" + \\frac{"+b2+"}{n} - \\frac{"+c2+"}{n^2}}{"+d+" - \\frac{"+e2+"}{n^2}} = \\dfrac{"+a2+"}{"+d+"} = "+k+"$." }; } if(/lượng giác|\\sin|\\cos|\\tan|sin\(|cos\(/i.test(s)){ var a3=randInt(2,6),b3=randInt(1,5); var mx=a3+b3; return { title:"Biến thể Hàm số lượng giác", prompt:"Tìm giá trị lớn nhất của hàm số $y = "+a3+"\\sin\\left(2x - \\dfrac{\\pi}{6}\\right) + "+b3+"$ trên $\\mathbb{R}$.", ans:String(mx), exp:"Vì $-1 \\le \\sin\\left(2x - \\dfrac{\\pi}{6}\\right) \\le 1$ nên $y_{\\max} = "+a3+"(1) + "+b3+" = "+mx+"$." }; } if(/lôgarit|\\log|log_|mũ|e\^|2\^|3\^/i.test(s)){ var p4=randInt(2,4),a4=randInt(1,6); var x4=Math.pow(2,p4)+a4; return { title:"Biến thể Phương trình Mũ – Lôgarit", prompt:"Tìm nghiệm $x$ của phương trình $\\log_2(x - "+a4+") = "+p4+"$.", ans:String(x4), exp:"Điều kiện $x > "+a4+"$. Ta có $x - "+a4+" = 2^{"+p4+"} = "+Math.pow(2,p4)+" \\Rightarrow x = "+x4+"$." }; } if(/cấp số cộng|hàng ghế|khán đài|rạp hát/i.test(s)){ var u1=randInt(12,25),d=randInt(3,6),n=randInt(12,20); var sn=(n*(2*u1+(n-1)*d))/2; return { title:"Biến thể Cấp số cộng & Tổng dãy ghế", prompt:"Một khán đài có $"+n+"$ hàng ghế: hàng đầu tiên có $u_1 = "+u1+"$ ghế, mỗi hàng kế tiếp tăng thêm $d = "+d+"$ ghế. Tính tổng số ghế $S_{"+n+"}$ của khán đài.", ans:String(sn), exp:"Áp dụng công thức tổng cấp số cộng: $S_{"+n+"} = \\dfrac{"+n+"}{2}[2\\cdot "+u1+" + ("+n+"-1)\\cdot "+d+"] = "+sn+"$ ghế." }; } if(/cấp số nhân|nảy lên|lùi vô hạn/i.test(s)){ var k=randInt(2,4),h0=k*4*(randInt(2,5)); var num=k-1,den=k; var total=h0+2*h0*num; return { title:"Biến thể Cấp số nhân & Quả bóng nảy", prompt:"Một quả bóng được thả rơi thẳng đứng từ độ cao $"+h0+"\\text{ m}$, sau mỗi lần chạm đất lại nảy lên độ cao bằng $\\dfrac{"+num+"}{"+den+"}$ độ cao trước đó. Tính tổng quãng đường (m) bóng đi được đến khi dừng hẳn.", ans:String(total), exp:"Tổng quãng đường: $S = "+h0+" + 2\\cdot \\dfrac{"+h0+"\\cdot \\frac{"+num+"}{"+den+"}}{1 - \\frac{"+num+"}{"+den+"}} = "+total+"\\text{ m}$." }; } if(/xác suất|xét nghiệm|chuồng thỏ|khách hàng|biến cố/i.test(s)){ var nBuy=randInt(4,7)*100,nNo=1000-nBuy,p1=randInt(5,8)*10,p2=10; var totalPct=((nBuy*p1+nNo*p2)/100000).toFixed(2).replace(".",","); return { title:"Biến thể Xác suất toàn phần", prompt:"Khảo sát $1000$ khách hàng có $"+nBuy+"$ người dự định mua (trong đó $"+p1+"\\%$ chắc chắn mua) và $"+nNo+"$ người chưa có ý định mua (trong đó $"+p2+"\\%$ vẫn mua). Chọn ngẫu nhiên 1 người, tính xác suất người đó chắc chắn mua (dùng dấu phẩy thập phân).", ans:totalPct, exp:"Áp dụng công thức xác suất toàn phần: $P = \\dfrac{"+nBuy+"}{1000}\\cdot 0{,}"+(p1/10)+" + \\dfrac{"+nNo+"}{1000}\\cdot 0{,}1 = "+totalPct+"$." }; } if(/Oxyz|mặt phẳng|mặt cầu|hải đăng|hình chiếu/i.test(s)){ var x0=randInt(1,4),y0=randInt(-3,3),z0=randInt(1,5),c=randInt(4,9); var numVal=Math.abs(2*x0-2*y0+z0+c); return { title:"Biến thể Hình học tọa độ Oxyz", prompt:"Trong không gian $Oxyz$, tính tích $3\\cdot d(M,(P))$ với điểm $M("+x0+"; "+y0+"; "+z0+")$ và mặt phẳng $(P): 2x - 2y + z + "+c+" = 0$.", ans:String(numVal), exp:"Ta có $d(M,(P)) = \\dfrac{|2("+x0+") - 2("+y0+") + "+z0+" + "+c+"|}{\\sqrt{2^2+(-2)^2+1^2}} = \\dfrac{"+numVal+"}{3} \\Rightarrow 3\\cdot d(M,(P)) = "+numVal+"$." }; } if(/nguyên hàm|tích phân|\\int|parabol/i.test(s)){ var a=randInt(2,5),b=randInt(1,4); var val=a*8+b*4; return { title:"Biến thể Tích phân xác định", prompt:"Tính giá trị tích phân $I = \\int_0^2 ("+(3*a)+"x^2 + "+(2*b)+"x)\\,\\mathrm{d}x$.", ans:String(val), exp:"Ta có $I = ["+a+"x^3 + "+b+"x^2]_0^2 = "+a+"\\cdot 8 + "+b+"\\cdot 4 = "+val+"$." }; } if(/cực trị|cực đại|cực tiểu|đạo hàm|đồng biến|nghịch biến|tiệm cận|giá trị lớn nhất|giá trị nhỏ nhất/i.test(s)){ var m=randInt(2,6),p=randInt(1,5); var yMax=p+2*m*m*m; return { title:"Biến thể Cực trị & Đạo hàm hàm số", prompt:"Tìm giá trị cực đại của hàm số $y = -x^3 + "+(3*m*m)+"x + "+p+"$.", ans:String(yMax), exp:"Ta có $y' = -3x^2 + "+(3*m*m)+" = 0 \\Leftrightarrow x = \\pm "+m+"$. Hàm số đạt cực đại tại $x = "+m+"$ với $y_{\\text{CĐ}} = -"+(m*m*m)+" + "+(3*m*m*m)+" + "+p+" = "+yMax+"$." }; } return null; } function attachClonerButtons(payload){ injectSvgs(); var cont=(payload&&payload.containerEl)||document.getElementById("questions-container"); if(!cont)return; var cards=cont.querySelectorAll(".question-card"); cards.forEach(function(card){ if(card.querySelector(".wl-clone-btn"))return; var solBox=card.querySelector(".solution-box"); if(!solBox)return; var qText=(card.querySelector(".question-content")||{}).innerHTML||""; if(!generateClone(qText))return; var instBar=card.querySelector(".wl-inst-bar"); if(!instBar){ instBar=document.createElement("div"); instBar.className="wl-inst-bar"; card.insertBefore(instBar,solBox); } var btn=document.createElement("button"); btn.type="button"; btn.className="wl-clone-btn"; btn.textContent="Đổi số làm lại"; btn.addEventListener("click",function(ev){ ev.stopPropagation(); var old=card.querySelector(".wl-clone-box"); if(old){old.remove();return;} var box=document.createElement("div"); box.className="wl-clone-box"; function renderOneClone(){ var cl=generateClone(qText); if(!cl)return; box.innerHTML='<div class="wl-clone-head"><span>'+cl.title+'</span><button type="button" class="wl-clone-regen">Đổi số khác</button></div><div class="wl-clone-prompt">'+cl.prompt+'</div><div class="wl-clone-row"><input type="text" class="wl-clone-inp" placeholder="Nhập đáp án của bạn..."/><button type="button" class="wl-clone-chk">Kiểm tra</button></div><div class="wl-clone-res" style="display:none"></div>'; if(App.renderLatex)App.renderLatex(box); var inp=box.querySelector(".wl-clone-inp"),chk=box.querySelector(".wl-clone-chk"),res=box.querySelector(".wl-clone-res"),rg=box.querySelector(".wl-clone-regen"); rg.addEventListener("click",function(e2){e2.stopPropagation();renderOneClone();}); chk.addEventListener("click",function(e2){ e2.stopPropagation(); var u=String(inp.value||"").trim().replace(".",","); var ok=(u===cl.ans); res.style.display="block"; res.className="wl-clone-res "+(ok?"ok":"bad"); res.innerHTML=(ok?"<strong>Chính xác!</strong> ":"<strong>Chưa khớp (Đáp án đúng: "+cl.ans+").</strong> ")+cl.exp; if(App.renderLatex)App.renderLatex(res); }); } renderOneClone(); card.insertBefore(box,solBox); }); instBar.appendChild(btn); }); } App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(p){setTimeout(function(){attachClonerButtons(p);},70);}); App.registerHook("afterRenderResult",injectSvgs); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-3-similar-cloner-js]", wlErr); }

/* === patch-v4-4-rubric-coach-js (v4.4) — Trợ lý chấm nháp Tự luận từng bước theo từ khóa Toán học (Step-by-Step Rubric Keyword Matcher), Bộ phân tích Nhịp độ & Chiến thuật Phân bổ Thời gian 90 phút (Pacing Coach) & Hình vẽ SVG cho đề Trường Trung học Thực hành Sài Gòn === */
try {
(function(App){ if(!App||window.__wl_patch_v44_loaded)return; window.__wl_patch_v44_loaded=true; var SVGS={ "thsg11-p1-10":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 240 180" width="225" height="168"><polygon points="55,34 185,34 118,74" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="130" x2="118" y2="168" stroke="currentColor" stroke-width="1.6"/><line x1="118" y1="168" x2="185" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="55" y1="130" x2="185" y2="130" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="55" y1="34" x2="55" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="118" y1="74" x2="118" y2="168" stroke="currentColor" stroke-width="1.6"/><line x1="185" y1="34" x2="185" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="55" y1="82" x2="118" y2="121" stroke="#10b981" stroke-width="2"/><circle cx="55" cy="82" r="3" fill="#10b981"/><circle cx="118" cy="121" r="3" fill="#10b981"/><text x="38" y="32" fill="currentColor" font-size="10">A\'</text><text x="114" y="68" fill="currentColor" font-size="10">B\'</text><text x="190" y="34" fill="currentColor" font-size="10">C\'</text><text x="40" y="135" fill="currentColor" font-size="10">A</text><text x="114" y="178" fill="currentColor" font-size="10">B</text><text x="190" y="135" fill="currentColor" font-size="10">C</text><text x="38" y="85" fill="#10b981" font-size="10" font-weight="bold">M</text><text x="124" y="124" fill="#10b981" font-size="10" font-weight="bold">N</text></svg></div>', "thsg11-p2-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 180" width="255" height="170"><line x1="130" y1="18" x2="38" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="130" y1="18" x2="180" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="130" y1="18" x2="232" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="130" y1="18" x2="90" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="38" y1="128" x2="180" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="180" y1="128" x2="232" y2="162" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="38" y1="128" x2="90" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="90" y1="162" x2="232" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="38" y1="128" x2="232" y2="162" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="90" y1="162" x2="180" y2="128" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><polygon points="135,145 181,90 110,90" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.7"/><circle cx="135" cy="145" r="3" fill="#f59e0b"/><circle cx="181" cy="90" r="3" fill="#10b981"/><circle cx="110" cy="90" r="3" fill="#10b981"/><text x="126" y="13" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="24" y="131" fill="currentColor" font-size="11">A</text><text x="184" y="125" fill="currentColor" font-size="11">B</text><text x="238" y="166" fill="currentColor" font-size="11">C</text><text x="76" y="168" fill="currentColor" font-size="11">D</text><text x="132" y="158" fill="#f59e0b" font-size="10" font-weight="bold">O</text><text x="187" y="92" fill="#10b981" font-size="10" font-weight="bold">M</text><text x="95" y="92" fill="#10b981" font-size="10" font-weight="bold">N</text></svg></div>', "thsg11-p4-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 180" width="255" height="170"><line x1="130" y1="18" x2="38" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="130" y1="18" x2="180" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="130" y1="18" x2="232" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="130" y1="18" x2="90" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="38" y1="128" x2="180" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="180" y1="128" x2="232" y2="162" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="38" y1="128" x2="90" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="90" y1="162" x2="232" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="38" y1="128" x2="232" y2="162" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="90" y1="162" x2="180" y2="128" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><polygon points="84,73 110,90 135,145" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.7"/><line x1="64" y1="145" x2="206" y2="145" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="84" cy="73" r="3" fill="#38bdf8"/><circle cx="110" cy="90" r="3" fill="#38bdf8"/><circle cx="135" cy="145" r="3" fill="#f59e0b"/><text x="126" y="13" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="24" y="131" fill="currentColor" font-size="11">A</text><text x="184" y="125" fill="currentColor" font-size="11">B</text><text x="238" y="166" fill="currentColor" font-size="11">C</text><text x="76" y="168" fill="currentColor" font-size="11">D</text><text x="70" y="72" fill="#38bdf8" font-size="10" font-weight="bold">M</text><text x="96" y="92" fill="#38bdf8" font-size="10" font-weight="bold">N</text><text x="132" y="158" fill="#f59e0b" font-size="10" font-weight="bold">O</text><text x="210" y="148" fill="#f59e0b" font-size="10">d</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); function normMath(s){ return String(s||"").toLowerCase().replace(/\s+/g,"").replace(/\./g,","); } function attachEssayRubricMatcher(payload){ injectSvgs(); var cont=(payload&&payload.containerEl)||document.getElementById("questions-container"); if(!cont)return; var ex=App.state&&App.state.currentExam; var p4=(ex&&ex.questions&&ex.questions.part4)||[]; if(!p4.length)return; p4.forEach(function(q){ var card=cont.querySelector('.question-card[data-qid="'+q.id+'"]')||document.getElementById("q-card-"+q.id); if(!card||card.querySelector(".wl-rubric-box"))return; var solBox=card.querySelector(".solution-box"); var rawAns=String(q.correctAnswer||""); var milestones=rawAns.split(";").map(function(x){return x.trim();}).filter(Boolean); if(!milestones.length)return; var rBox=document.createElement("div"); rBox.className="wl-rubric-box"; rBox.innerHTML='<div class="wl-rubric-head"><span>Trợ lý chấm nháp Tự luận từng bước</span><span class="wl-rubric-sub">Gõ các kết quả trung gian hoặc ý chính để đối chiếu</span></div><textarea class="wl-rubric-ta" rows="2" placeholder="Nhập các bước giải tóm tắt hoặc đáp số từng ý a, b, c của bạn..."></textarea><div class="wl-rubric-act"><button type="button" class="wl-rubric-btn">Đối chiếu từng bước</button><span class="wl-rubric-rec"></span></div><div class="wl-rubric-list" style="display:none"></div>'; var btn=rBox.querySelector(".wl-rubric-btn"),ta=rBox.querySelector(".wl-rubric-ta"),rec=rBox.querySelector(".wl-rubric-rec"),lst=rBox.querySelector(".wl-rubric-list"); btn.addEventListener("click",function(ev){ ev.stopPropagation(); var uNorm=normMath(ta.value); var hit=0; var itemsHtml=milestones.map(function(m,idx){ var tokens=m.split(/=|\/\/|\s+/).map(function(t){return normMath(t);}).filter(function(t){return t.length>=2;}); var matched=tokens.some(function(tk){return uNorm.indexOf(tk)!==-1;}); if(matched)hit++; return '<div class="wl-rubric-item '+(matched?"ok":"miss")+'">'+(matched?"✓ Đã khớp mốc "+(idx+1)+": ":"○ Cần bổ sung mốc "+(idx+1)+": ")+'<code>'+m+'</code></div>'; }).join(""); var ratio=Math.round((hit/milestones.length)*4)/4; var recPts=(ratio*(q.maxPoints||1.5)).toFixed(2).replace(/\.00$/,""); rec.textContent="Khớp "+hit+"/"+milestones.length+" mốc — Gợi ý tự chấm: "+recPts+" / "+(q.maxPoints||1.5)+" điểm ("+Math.round(ratio*100)+"%)"; lst.innerHTML=itemsHtml; lst.style.display="block"; }); if(solBox)card.insertBefore(rBox,solBox); else card.appendChild(rBox); }); } function renderPacingCoach(){ var resView=document.getElementById("view-result"); if(!resView||document.getElementById("wl-pacing-card"))return; var ex=App.state&&App.state.currentExam; if(!ex||!ex.questions)return; var logs={}; try{logs=JSON.parse(localStorage.getItem("toan_thpt_qtime_logs_v1")||"{}")||{};}catch(e){} var exLog=logs[ex.id]||{}; var pTimes={part1:0,part2:0,part3:0,part4:0}; var slowest=[]; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q,i){ var sec=Number(exLog[q.id]||0); pTimes[p]+=sec; if(sec>0)slowest.push({label:(p==="part1"?"I."+(i+1):p==="part2"?"II."+(i+1):p==="part3"?"III."+(i+1):"IV."+(i+1)),sec:sec}); }); }); slowest.sort(function(a,b){return b.sec-a.sec;}); var topSlow=slowest.slice(0,3).map(function(x){return x.label+" ("+x.sec+"s)";}).join(" · ")||"Chưa có câu tốn quá nhiều thời gian"; var card=document.createElement("div"); card.id="wl-pacing-card"; card.className="wl-pacing-card"; card.innerHTML='<div class="wl-pacing-title">Phân tích Nhịp độ & Chiến thuật Phân bổ Thời gian (90 phút)</div><div class="wl-pacing-grid"><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần I (Chuẩn 15–20p)</div><div class="wl-pacing-val">'+Math.round(pTimes.part1/60)+' phút ('+pTimes.part1+'s)</div></div><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần II Đ/S (Chuẩn 30–35p)</div><div class="wl-pacing-val">'+Math.round(pTimes.part2/60)+' phút ('+pTimes.part2+'s)</div></div><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần III & IV (Chuẩn 35–40p)</div><div class="wl-pacing-val">'+Math.round((pTimes.part3+pTimes.part4)/60)+' phút ('+(pTimes.part3+pTimes.part4)+'s)</div></div></div><div class="wl-pacing-foot">Các câu dừng lâu nhất: <strong>'+topSlow+'</strong> — Mẹo phòng thi: Không dừng quá 4 phút ở một câu phân hóa trước khi rà soát xong Phần I & II.</div>'; var target=document.getElementById("result-review-container"); if(target&&target.parentNode)target.parentNode.insertBefore(card,target); } App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(p){setTimeout(function(){attachEssayRubricMatcher(p);},80);}); App.registerHook("afterRenderResult",function(){injectSvgs();setTimeout(renderPacingCoach,90);}); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-4-rubric-coach-js]", wlErr); }

/* === patch-v4-5-big-update-js (v4.5.1) — Big Update v4.5: Sửa dứt điểm lỗi khóa Chế độ Đi thi & vị trí Pacing Coach trên màn hình kết quả + Thẻ Dự báo Điểm thi THPT (EWMA) + Bộ Tạo Đề Bù Lỗ Hổng Cá Nhân Hóa (15 câu theo trọng số Leitner) === */
try {
(function(App){ if(!App||window.__wl_patch_v45_loaded)return; window.__wl_patch_v45_loaded=true; var TOPICS=[ {id:"hamso",name:"Hàm số & Lượng giác",re:/\\sin|\\cos|\\tan|\\cot|lượng giác|đạo hàm|cực trị|tiệm cận|nghịch biến|đồng biến|đồ thị/i}, {id:"dayso",name:"Dãy số & Giới hạn",re:/cấp số|dãy số|\\lim|giới hạn|liên tục|truy hồi|hàng ghế|khán đài|rạp hát/i}, {id:"tichphan",name:"Mũ, Logarit & Tích phân",re:/\\log|lôgarit|nguyên hàm|tích phân|\\int|parabol|tròn xoay|diện tích/i}, {id:"hinhhoc",name:"Hình học KG & Oxyz",re:/hình chóp|tứ diện|lăng trụ|giao tuyến|song song|Oxyz|mặt cầu|mặt phẳng|vectơ|hải đăng/i}, {id:"xacsuat",name:"Thống kê & Xác suất",re:/xác suất|biến cố|ghép nhóm|trung vị|mốt|phương sai|khoảng biến thiên|xét nghiệm|khảo sát/i} ]; function classifyQ(q){ var s=String((q&&q.content)||""); for(var i=0;i<TOPICS.length;i++){ if(TOPICS[i].re.test(s))return TOPICS[i].id; } return "hamso"; } function isStrict(){ try{ return localStorage.getItem("toan_thpt_study_mode_v1")==="exam" || document.body.classList.contains("wl-exam-mode-strict") || document.body.classList.contains("wl-exam-locked"); }catch(e){return false;} } function syncStrictLock(){ var st=isStrict(); document.body.classList.toggle("wl-strict-exam-mode",st); if(st){ document.querySelectorAll(".wl-ctx-fbox,.wl-clone-box").forEach(function(el){el.remove();}); } } function computeEwma(){ var raw=(App.loadDetailedHistoryLogs?App.loadDetailedHistoryLogs():[]); var hist=Array.isArray(raw)?raw:Object.values(raw||{}); var scores=hist.map(function(h){ if(!h||typeof h!=="object")return null; var sc=Number(h.score!=null?h.score:(h.totalScore!=null?h.totalScore:NaN)); return isNaN(sc)?null:sc; }).filter(function(x){return x!==null && x>=0 && x<=10;}); if(!scores.length)return null; var chrono=scores.slice().reverse(); var alpha=0.45,ewma=chrono[0]; for(var i=1;i<chrono.length;i++){ ewma=alpha*chrono[i]+(1-alpha)*ewma; } var mean=chrono.reduce(function(a,b){return a+b;},0)/chrono.length; var variance=chrono.reduce(function(a,b){return a+Math.pow(b-mean,2);},0)/chrono.length; var margin=Math.min(1.5,Math.max(0.25,Math.sqrt(variance)*0.6)); var delta=chrono.length>=2?(chrono[chrono.length-1]-chrono[chrono.length-2]):0; return {count:chrono.length,pred:ewma,margin:margin,delta:delta,best:Math.max.apply(null,chrono)}; } function getWeakTopics(){ var leitner={}; try{leitner=JSON.parse(localStorage.getItem("toan_thpt_leitner_box_v1")||"{}")||{};}catch(e){} var counts={hamso:0,dayso:0,tichphan:0,hinhhoc:0,xacsuat:0}; var exs=(App.getExams?App.getExams():[])||[]; var qMap={}; exs.forEach(function(ex){ if(!ex||!ex.questions||String(ex.id).indexOf("adaptive-")===0)return; ["part1","part2","part3"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&q.id)qMap[q.id]=q; }); }); }); Object.keys(leitner).forEach(function(qid){ var item=leitner[qid]; if(item&&(item.box===1||item.box===2)&&qMap[qid]){ counts[classifyQ(qMap[qid])]+=(item.box===1?2:1); } }); return TOPICS.map(function(t){ return {id:t.id,name:t.name,weight:counts[t.id]||0}; }).sort(function(a,b){return b.weight-a.weight;}); } function startAdaptiveExam(){ var exs=(App.getExams?App.getExams():[])||[]; var weak=getWeakTopics(); var weightMap={}; weak.forEach(function(w){weightMap[w.id]=1+w.weight*2;}); var poolP1=[],poolP2=[],poolP3=[]; exs.forEach(function(ex){ if(!ex||!ex.questions||String(ex.id).indexOf("adaptive-")===0||String(ex.id).indexOf("quick-")===0||String(ex.id).indexOf("leitner-")===0)return; if(ex.school==="THPT A"||ex.school==="THPT B")return; (ex.questions.part1||[]).forEach(function(q){ poolP1.push({q:q,w:weightMap[classifyQ(q)]||1}); }); (ex.questions.part2||[]).forEach(function(q){ poolP2.push({q:q,w:weightMap[classifyQ(q)]||1}); }); (ex.questions.part3||[]).forEach(function(q){ poolP3.push({q:q,w:weightMap[classifyQ(q)]||1}); }); }); function pickWeighted(pool,n){ var copy=pool.slice(),out=[]; while(out.length<n&&copy.length){ var tot=copy.reduce(function(s,x){return s+x.w;},0); var r=Math.random()*tot,acc=0,chosen=0; for(var i=0;i<copy.length;i++){ acc+=copy[i].w; if(acc>=r){chosen=i;break;} } out.push(copy.splice(chosen,1)[0].q); } return out; } var p1=pickWeighted(poolP1,8),p2=pickWeighted(poolP2,3),p3=pickWeighted(poolP3,4); if(!p1.length&&!p2.length&&!p3.length){ alert("Chưa có đủ câu hỏi trong ngân hàng đề để tạo đề bù lỗ hổng."); return; } var topName=weak[0].weight>0?weak[0].name:"Tổng hợp 5 chuyên đề"; var adId="adaptive-weakness-exam"; var adExam={ id:adId, grade:12, school:"Đề Bù Lỗ Hổng Cá Nhân Hóa", examType:"Luyện chuyên sâu", title:"Đề Bù Lỗ Hổng (15 câu) — Ưu tiên: "+topName, duration:30, description:"Đề 15 câu (8 Trắc nghiệm + 3 Đúng/Sai + 4 Trả lời ngắn) được chọn theo trọng số nghịch đảo độ chính xác từ Hộp Leitner của bạn.", part1Pts:0.25, part3Pts:0.5, questions:{part1:p1,part2:p2,part3:p3,part4:[]} }; var idx=exs.findIndex(function(x){return x&&x.id===adId;}); if(idx>=0)exs[idx]=adExam; else exs.unshift(adExam); if(App.startExam)App.startExam(adId); } function reverseExamCardsNewestFirst(){ var grid=document.getElementById("exam-list"); if(!grid||grid.getAttribute("data-wl-sorted")==="1")return; var cards=Array.prototype.slice.call(grid.children); if(cards.length>1){ cards.reverse().forEach(function(c){grid.appendChild(c);}); grid.setAttribute("data-wl-sorted","1"); } } function renderHomeV45Widget(){ var home=document.getElementById("view-home"); var toolbar=document.getElementById("exam-toolbar"); if(!home||!toolbar)return; var old=document.getElementById("wl-v45-dashboard"); if(old)old.remove(); var pred=computeEwma(); var weak=getWeakTopics(); var topWeak=weak[0].weight>0?weak[0].name:"Chưa có câu sai (Rút đều 5 chuyên đề)"; var predHtml=pred?('<div class="wl-v45-val">'+pred.pred.toFixed(1).replace(".",",")+' <span class="wl-v45-pm">± '+pred.margin.toFixed(1).replace(".",",")+' đ</span></div><div class="wl-v45-sub">Dựa trên '+pred.count+' đề đã nộp · Cao nhất: '+pred.best.toFixed(1).replace(".",",")+' đ '+(pred.delta>0?'(↑ +'+pred.delta.toFixed(1).replace(".",",")+'đ)':(pred.delta<0?'(↓ '+pred.delta.toFixed(1).replace(".",",")+'đ)':''))+'</div>'):'<div class="wl-v45-val">Chưa có dữ liệu</div><div class="wl-v45-sub">Hoàn thành ít nhất 1 đề để kích hoạt thuật toán dự báo điểm EWMA</div>'; var card=document.createElement("div"); card.id="wl-v45-dashboard"; card.className="wl-v45-dash"; card.innerHTML='<div class="wl-v45-col"><div class="wl-v45-lbl">Dự báo Điểm thi THPT (EWMA)</div>'+predHtml+'</div><div class="wl-v45-col"><div class="wl-v45-lbl">Đề Bù Lỗ Hổng Cá Nhân Hóa</div><div class="wl-v45-sub" style="margin-bottom:8px">Trọng tâm ưu tiên: <strong>'+topWeak+'</strong></div><button type="button" id="wl-btn-adaptive" class="wl-v45-btn">Tạo Đề Bù Lỗ Hổng (15 câu · 30p)</button></div>'; toolbar.parentNode.insertBefore(card,toolbar); var btn=document.getElementById("wl-btn-adaptive"); if(btn)btn.addEventListener("click",startAdaptiveExam); reverseExamCardsNewestFirst(); } function renderFixedPacingCoach(){ var target=document.getElementById("result-solutions-container"); if(!target||!target.parentNode)return; var old=document.getElementById("wl-pacing-card"); if(old)old.remove(); var ex=App.state&&App.state.currentExam; if(!ex||!ex.questions)return; var logs={}; try{logs=JSON.parse(localStorage.getItem("toan_thpt_qtime_logs_v1")||"{}")||{};}catch(e){} var exLog=logs[ex.id]||{}; var pTimes={part1:0,part2:0,part3:0,part4:0}; var slowest=[]; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q,i){ var sec=Number(exLog[q.id]||0); pTimes[p]+=sec; if(sec>0)slowest.push({label:(p==="part1"?"I."+(i+1):p==="part2"?"II."+(i+1):p==="part3"?"III."+(i+1):"IV."+(i+1)),sec:sec}); }); }); slowest.sort(function(a,b){return b.sec-a.sec;}); var topSlow=slowest.slice(0,3).map(function(x){return x.label+" ("+x.sec+"s)";}).join(" · ")||"Thời gian các câu phân bổ đồng đều"; var card=document.createElement("div"); card.id="wl-pacing-card"; card.className="wl-pacing-card"; card.innerHTML='<div class="wl-pacing-title">Phân tích Nhịp độ & Chiến thuật Phân bổ Thời gian (90 phút)</div><div class="wl-pacing-grid"><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần I (Chuẩn 15–20p)</div><div class="wl-pacing-val">'+Math.round(pTimes.part1/60)+' phút ('+pTimes.part1+'s)</div></div><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần II Đ/S (Chuẩn 30–35p)</div><div class="wl-pacing-val">'+Math.round(pTimes.part2/60)+' phút ('+pTimes.part2+'s)</div></div><div class="wl-pacing-cell"><div class="wl-pacing-lbl">Phần III & IV (Chuẩn 35–40p)</div><div class="wl-pacing-val">'+Math.round((pTimes.part3+pTimes.part4)/60)+' phút ('+(pTimes.part3+pTimes.part4)+'s)</div></div></div><div class="wl-pacing-foot">Các câu dừng lâu nhất: <strong>'+topSlow+'</strong> — Mẹo phòng thi: Không dừng quá 4 phút ở một câu phân hóa trước khi rà soát xong Phần I & II.</div>'; target.parentNode.insertBefore(card,target); } function fixPart4Selectors(payload){ syncStrictLock(); if(isStrict())return; var cont=(payload&&payload.containerEl)||document.getElementById("questions-container"); if(!cont)return; var ex=App.state&&App.state.currentExam; var p4=(ex&&ex.questions&&ex.questions.part4)||[]; p4.forEach(function(q){ var card=cont.querySelector('.question-card[data-question-id="'+q.id+'"]')||document.getElementById("q-card-"+q.id); if(card)card.setAttribute("data-qid",q.id); }); } App.registerHook("afterRenderHome",function(){syncStrictLock();setTimeout(renderHomeV45Widget,60);}); App.registerHook("afterRenderExam",function(p){fixPart4Selectors(p);setTimeout(syncStrictLock,120);}); App.registerHook("afterRenderResult",function(){syncStrictLock();setTimeout(renderFixedPacingCoach,110);}); setTimeout(renderHomeV45Widget,180); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-5-big-update-js]", wlErr); }

/* === patch-v4-6-distractor-detector-js (v4.6) — Hệ thống Chẩn đoán Bẫy Sai Lầm Thường Gặp (Common Misconception & Distractor Diagnostics) trong từng câu hỏi & Hình vẽ SVG cho đề THPT Nguyễn Chí Thanh (Đề 06) === */
try {
(function(App){ if(!App||window.__wl_patch_v46_loaded)return; window.__wl_patch_v46_loaded=true; var SVGS={ "nct12-p2-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 250 175" width="235" height="165"><line x1="70" y1="18" x2="180" y2="18" stroke="currentColor" stroke-width="2"/><ellipse cx="125" cy="128" rx="68" ry="22" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.8"/><line x1="125" y1="18" x2="57" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="18" x2="193" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="18" x2="125" y2="150" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="18" x2="125" y2="92" stroke="#f59e0b" stroke-width="2.2"/><polygon points="121,90 129,90 125,98" fill="#f59e0b"/><circle cx="125" cy="18" r="3.5" fill="#10b981"/><circle cx="57" cy="128" r="3" fill="#38bdf8"/><circle cx="193" cy="128" r="3" fill="#38bdf8"/><circle cx="125" cy="150" r="3" fill="#38bdf8"/><text x="120" y="13" fill="#10b981" font-size="11" font-weight="bold">O</text><text x="42" y="132" fill="currentColor" font-size="10">A</text><text x="198" y="132" fill="currentColor" font-size="10">B</text><text x="121" y="164" fill="currentColor" font-size="10">C</text><text x="132" y="84" fill="#f59e0b" font-size="10" font-weight="bold">P = 15√3 N</text></svg></div>', "nct12-p2-3":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 155" width="255" height="146"><line x1="18" y1="115" x2="252" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="150" y1="16" x2="150" y2="138" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,3"/><polygon points="45,115 115,48 185,48 220,115" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/><line x1="115" y1="48" x2="115" y2="115" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3"/><line x1="185" y1="48" x2="185" y2="115" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,3"/><circle cx="45" cy="115" r="3" fill="currentColor"/><circle cx="115" cy="48" r="3" fill="#10b981"/><circle cx="185" cy="48" r="3" fill="#10b981"/><circle cx="220" cy="115" r="3" fill="currentColor"/><text x="32" y="129" fill="currentColor" font-size="10">A(-3)</text><text x="98" y="42" fill="#10b981" font-size="10" font-weight="bold">B(-1;2)</text><text x="172" y="42" fill="#10b981" font-size="10" font-weight="bold">C(1;2)</text><text x="212" y="129" fill="currentColor" font-size="10">D(2)</text><text x="153" y="128" fill="currentColor" font-size="10">O</text></svg></div>', "nct12-p3-1":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 250 180" width="235" height="170"><polygon points="68,26 198,26 162,62 32,62" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="32" y1="62" x2="32" y2="156" stroke="currentColor" stroke-width="1.5"/><line x1="162" y1="62" x2="162" y2="156" stroke="currentColor" stroke-width="1.5"/><line x1="198" y1="26" x2="198" y2="120" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="26" x2="68" y2="120" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="32" y1="156" x2="162" y2="156" stroke="currentColor" stroke-width="1.5"/><line x1="162" y1="156" x2="198" y2="120" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="120" x2="198" y2="120" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="68" y1="120" x2="32" y2="156" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="32" y1="156" x2="68" y2="26" stroke="#f59e0b" stroke-width="1.9"/><line x1="68" y1="120" x2="162" y2="156" stroke="#38bdf8" stroke-width="1.9"/><line x1="48" y1="98" x2="112" y2="137" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3,2"/><circle cx="48" cy="98" r="3" fill="#f59e0b"/><circle cx="112" cy="137" r="3" fill="#38bdf8"/><text x="18" y="162" fill="currentColor" font-size="10" font-weight="bold">A</text><text x="164" y="164" fill="currentColor" font-size="10" font-weight="bold">B</text><text x="203" y="124" fill="currentColor" font-size="10">C</text><text x="54" y="118" fill="currentColor" font-size="10" font-weight="bold">D</text><text x="18" y="64" fill="currentColor" font-size="10">A\'</text><text x="165" y="65" fill="currentColor" font-size="10">B\'</text><text x="203" y="28" fill="currentColor" font-size="10">C\'</text><text x="52" y="22" fill="#f59e0b" font-size="10" font-weight="bold">D\'</text><text x="72" y="112" fill="#10b981" font-size="9" font-weight="bold">d_min ≈ 11,7cm</text></svg></div>', "nct12-p3-4":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 160" width="255" height="150"><line x1="20" y1="105" x2="250" y2="105" stroke="currentColor" stroke-width="1.5"/><line x1="58" y1="45" x2="58" y2="105" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="58" y1="105" x2="58" y2="148" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="2,2"/><line x1="212" y1="58" x2="212" y2="105" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="58" y1="148" x2="212" y2="58" stroke="#10b981" stroke-width="1.7" stroke-dasharray="4,3"/><line x1="58" y1="45" x2="150" y2="105" stroke="#f59e0b" stroke-width="1.7"/><line x1="150" y1="105" x2="212" y2="58" stroke="#38bdf8" stroke-width="1.7"/><circle cx="58" cy="45" r="3.5" fill="#f59e0b"/><circle cx="58" cy="148" r="3" fill="#f59e0b"/><circle cx="212" cy="58" r="3.5" fill="#38bdf8"/><circle cx="150" cy="105" r="3.8" fill="#10b981"/><text x="26" y="38" fill="#f59e0b" font-size="10" font-weight="bold">Drone 1 (60m)</text><text x="30" y="154" fill="#f59e0b" font-size="9">A\' (đối xứng)</text><text x="175" y="50" fill="#38bdf8" font-size="10" font-weight="bold">Drone 2 (40m)</text><text x="122" y="122" fill="#10b981" font-size="10" font-weight="bold">Trạm M(0,8; 0,9)</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); var TRAP_RULES=[ {re:/\\lim|\blim\b|giới hạn|liên tục/i,tip:"Bẫy Giới hạn & Liên tục: Khi $x \\to -\\infty$ nhớ $\\sqrt{x^2} = |x| = -x$; hàm liên tục tại $x_0$ bắt buộc $\\lim_{x\\to x_0^+} = \\lim_{x\\to x_0^-} = f(x_0)$."}, {re:/\\sin|\\cos|\\tan|\\cot|lượng giác/i,tip:"Bẫy Lượng giác: Đừng quên ĐKXĐ $\\cos u \\ne 0$ cho $\\tan u$ và phân biệt họ nghiệm $\\sin u = \\sin\\alpha$ ($\\alpha$ và $\\pi-\\alpha$) với $\\cos u = \\cos\\alpha$ ($\\pm\\alpha$)."}, {re:/\\log|lôgarit|\(\\frac\{1\}\{[2-9]\}\)|\([0],/i,tip:"Bẫy cơ số Mũ & Lôgarit: Kiểm tra kỹ điều kiện xác định ($u > 0$) và nhớ đảo chiều bất phương trình khi cơ số $0 < a < 1$."}, {re:/thể tích|khối chóp|chóp cụt|lăng trụ|tròn xoay/i,tip:"Bẫy Công thức Thể tích: Khối chóp/nón luôn có hệ số $\\frac{1}{3}Bh$, khối lăng trụ/trụ là $Bh$, và khối tròn xoay quanh $Ox$ phải có $\\pi\\int [f(x)]^2 dx$."}, {re:/xét nghiệm|độ nhạy|dương tính|chuồng|khách hàng|xác suất/i,tip:"Bẫy Xác suất có điều kiện & Bayes: Phân biệt rõ $P(A\\mid B)$ với $P(AB)$; ở mẫu số Bayes phải cộng đủ cả nhóm dương tính thật lẫn dương tính giả."}, {re:/Oxyz|mặt phẳng|mặt cầu|hình chiếu|vectơ|hải đăng|máy bay/i,tip:"Bẫy Tọa độ Oxyz: Kiểm tra kỹ dấu khi trừ tọa độ $\\overrightarrow{AB} = (x_B-x_A;\\dots)$, mẫu số khoảng cách $\\sqrt{a^2+b^2+c^2}$ và phương trình mặt cầu dùng $R^2$ chứ không phải $R$."}, {re:/cực trị|đồng biến|nghịch biến|tiệm cận|chi phí|doanh thu|lớn nhất|nhỏ nhất/i,tip:"Bẫy Đạo hàm & Tối ưu: Sau khi giải $f'(x)=0$, nhớ kiểm tra điểm đó thuộc miền xác định thực tế và đổi đơn vị (cm sang m, phút sang giờ) đồng nhất."}, {re:/ghép nhóm|tứ phân vị|phương sai|trung vị|mốt|khoảng biến thiên/i,tip:"Bẫy Thống kê ghép nhóm: Khoảng biến thiên chỉ tính từ đầu mút dưới của nhóm đầu tiên có tần số $>0$ đến đầu mút trên của nhóm cuối cùng có tần số $>0$."} ]; function getTrapTip(qText){ var s=String(qText||""); for(var i=0;i<TRAP_RULES.length;i++){ if(TRAP_RULES[i].re.test(s))return TRAP_RULES[i].tip; } return "Bẫy tính toán & Đọc đề: Kiểm tra lại dấu âm/dương, điều kiện nghiệm và yêu cầu làm tròn chữ số thập phân của đề bài."; } function attachDistractorBadges(){ injectSvgs(); var boxes=document.querySelectorAll(".solution-box"); boxes.forEach(function(box){ if(box.querySelector(".wl-trap-box"))return; var card=box.closest(".question-card"); var qText=card?((card.querySelector(".question-content")||{}).innerHTML||""):box.innerHTML; var tip=getTrapTip(qText); var div=document.createElement("div"); div.className="wl-trap-box"; div.innerHTML='<span class="wl-trap-tag">Lưu ý dễ nhầm</span><span>'+tip+'</span>'; box.appendChild(div); if(App.renderLatex)App.renderLatex(div); }); } App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(){setTimeout(attachDistractorBadges,95);}); App.registerHook("afterRenderResult",function(){setTimeout(attachDistractorBadges,95);}); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-6-distractor-detector-js]", wlErr); }

/* === patch-v4-7-3d-rotator-elo-js (v4.7) — Mô hình 3D xoay tương tác & SVG đề Ngô Quyền (đã bỏ thực thi JS động từ Sheets) === */
try {
(function(App){ if(!App||window.__wl_patch_v47_loaded)return; window.__wl_patch_v47_loaded=true; var SVGS={ "nq11-p1-8":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 260 175" width="245" height="165"><line x1="125" y1="18" x2="36" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="18" x2="176" y2="126" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="125" y1="18" x2="226" y2="160" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="18" x2="86" y2="160" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="126" x2="176" y2="126" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="176" y1="126" x2="226" y2="160" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="36" y1="126" x2="86" y2="160" stroke="currentColor" stroke-width="1.6"/><line x1="86" y1="160" x2="226" y2="160" stroke="#38bdf8" stroke-width="1.8"/><line x1="80" y1="72" x2="150" y2="72" stroke="#10b981" stroke-width="2" stroke-dasharray="3,2"/><circle cx="80" cy="72" r="3" fill="#10b981"/><circle cx="150" cy="72" r="3" fill="#10b981"/><text x="121" y="13" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="22" y="129" fill="currentColor" font-size="11">A</text><text x="180" y="123" fill="currentColor" font-size="11">B</text><text x="232" y="164" fill="currentColor" font-size="11">C</text><text x="72" y="166" fill="currentColor" font-size="11">D</text><text x="66" y="69" fill="#10b981" font-size="10" font-weight="bold">M</text><text x="156" y="69" fill="#10b981" font-size="10" font-weight="bold">N</text></svg></div>', "nq11-p3-4":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 275 180" width="260" height="170"><line x1="132" y1="18" x2="32" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="132" y1="18" x2="236" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="132" y1="18" x2="92" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="132" y1="18" x2="176" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="32" y1="126" x2="236" y2="126" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="32" y1="126" x2="92" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="92" y1="164" x2="176" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="176" y1="164" x2="236" y2="126" stroke="currentColor" stroke-width="1.6"/><polygon points="107,45 206,95 134,164" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.7"/><circle cx="107" cy="45" r="3" fill="#10b981"/><circle cx="206" cy="95" r="3" fill="#10b981"/><circle cx="134" cy="164" r="3" fill="#10b981"/><circle cx="205" cy="145" r="3.5" fill="#f59e0b"/><text x="128" y="13" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="18" y="129" fill="currentColor" font-size="11">A</text><text x="242" y="129" fill="currentColor" font-size="11">B</text><text x="180" y="173" fill="currentColor" font-size="11">C</text><text x="78" y="173" fill="currentColor" font-size="11">D</text><text x="92" y="44" fill="#10b981" font-size="10" font-weight="bold">P</text><text x="212" y="96" fill="#10b981" font-size="10" font-weight="bold">N</text><text x="130" y="176" fill="#10b981" font-size="10" font-weight="bold">M</text><text x="213" y="152" fill="#f59e0b" font-size="10" font-weight="bold">I</text></svg></div>', "nq11-p4-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><line x1="115" y1="20" x2="115" y2="124" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="115" y1="20" x2="36" y2="124" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="194" y2="124" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="146" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="124" x2="194" y2="124" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="36" y1="124" x2="146" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="146" y1="164" x2="194" y2="124" stroke="currentColor" stroke-width="1.6"/><polygon points="115,124 170,144 130,92" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.7"/><circle cx="115" cy="124" r="3" fill="#f59e0b"/><circle cx="170" cy="144" r="3" fill="#38bdf8"/><circle cx="130" cy="92" r="3" fill="#38bdf8"/><text x="111" y="14" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="22" y="128" fill="currentColor" font-size="11">A</text><text x="200" y="128" fill="currentColor" font-size="11">B</text><text x="144" y="176" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="103" y="120" fill="#f59e0b" font-size="10" font-weight="bold">H</text><text x="177" y="149" fill="#38bdf8" font-size="10" font-weight="bold">E</text><text x="137" y="93" fill="#38bdf8" font-size="10" font-weight="bold">F</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); function get3DShape(qText){ var s=String(qText||""); if(/lăng trụ/i.test(s)){ return { name:"Lăng trụ tam giác ABC.A'B'C'", pts:[{l:"A",x:-1.1,y:-0.8,z:-1},{l:"B",x:1.2,y:-0.6,z:-1},{l:"C",x:0.1,y:1.1,z:-1},{l:"A'",x:-1.1,y:-0.8,z:1},{l:"B'",x:1.2,y:-0.6,z:1},{l:"C'",x:0.1,y:1.1,z:1}], edges:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]] }; } if(/lập phương|hình hộp/i.test(s)){ return { name:"Hình lập phương ABCD.A'B'C'D'", pts:[{l:"A",x:-1,y:-1,z:-1},{l:"B",x:1,y:-1,z:-1},{l:"C",x:1,y:1,z:-1},{l:"D",x:-1,y:1,z:-1},{l:"A'",x:-1,y:-1,z:1},{l:"B'",x:1,y:-1,z:1},{l:"C'",x:1,y:1,z:1},{l:"D'",x:-1,y:1,z:1}], edges:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]] }; } if(/S\.ABC\b|tứ diện/i.test(s)){ return { name:"Hình chóp tam giác S.ABC", pts:[{l:"S",x:0,y:0,z:1.25},{l:"A",x:-1.2,y:-0.8,z:-0.9},{l:"B",x:1.2,y:-0.7,z:-0.9},{l:"C",x:0.1,y:1.2,z:-0.9},{l:"H",x:0,y:-0.75,z:-0.9}], edges:[[0,1],[0,2],[0,3],[1,2],[2,3],[3,1],[0,4]] }; } return { name:"Hình chóp tứ giác S.ABCD", pts:[{l:"S",x:0,y:0,z:1.3},{l:"A",x:-1.2,y:-0.9,z:-0.9},{l:"B",x:1.2,y:-0.9,z:-0.9},{l:"C",x:1.0,y:0.9,z:-0.9},{l:"D",x:-1.0,y:0.9,z:-0.9},{l:"O",x:0,y:0,z:-0.9}], edges:[[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1],[1,3],[2,4]] }; } function renderIsoSvg(shape,deg){ var rad=deg*Math.PI/180,ca=Math.cos(rad),sa=Math.sin(rad),tilt=0.52; var proj=shape.pts.map(function(p){ var rx=p.x*ca-p.y*sa,ry=p.x*sa+p.y*ca; return {l:p.l,X:Math.round(130+rx*58),Y:Math.round(92+ry*58*tilt-p.z*52),depth:ry}; }); var lines=shape.edges.map(function(e){ var p1=proj[e[0]],p2=proj[e[1]]; var back=(p1.depth+p2.depth)<-0.45; return '<line x1="'+p1.X+'" y1="'+p1.Y+'" x2="'+p2.X+'" y2="'+p2.Y+'" stroke="currentColor" stroke-width="'+(back?"1.3":"1.7")+'"'+(back?' stroke-dasharray="4,3" opacity="0.65"':'')+'/>'; }).join(""); var nodes=proj.map(function(p,i){ var col=i===0?"#f59e0b":(i>=4?"#10b981":"#38bdf8"); return '<circle cx="'+p.X+'" cy="'+p.Y+'" r="3.2" fill="'+col+'"/><text x="'+(p.X+5)+'" y="'+(p.Y-4)+'" fill="currentColor" font-size="10" font-weight="bold">'+p.l+'</text>'; }).join(""); return '<svg class="geo-svg" viewBox="0 0 260 180" width="250" height="172">'+lines+nodes+'</svg>'; } function enhanceExamV47(payload){ injectSvgs(); var cont=(payload&&payload.containerEl)||document.getElementById("questions-container"); if(!cont)return; var cards=cont.querySelectorAll(".question-card"); cards.forEach(function(card){ var qContent=card.querySelector(".question-content"); var qText=(qContent&&qContent.innerHTML)||""; if(qContent&&!card.querySelector(".wl-3d-btn")&&/hình chóp|lăng trụ|tứ diện|lập phương|hình hộp/i.test(qText)){ var btn=document.createElement("button"); btn.type="button"; btn.className="wl-3d-btn"; btn.textContent="Xoay mô hình 3D"; btn.addEventListener("click",function(ev){ ev.stopPropagation(); var old=card.querySelector(".wl-3d-box"); if(old){old.remove();return;} var shape=get3DShape(qText); var box=document.createElement("div"); box.className="wl-3d-box"; box.innerHTML='<div class="wl-3d-head"><span>Mô hình 3D: '+shape.name+'</span><span class="wl-3d-deg">Góc xoay: 25°</span></div><div class="wl-3d-stage">'+renderIsoSvg(shape,25)+'</div><div class="wl-3d-ctrl"><span>Xoay quanh trục Oz:</span><input type="range" class="wl-3d-slider" min="0" max="360" value="25"/></div>'; var sl=box.querySelector(".wl-3d-slider"),st=box.querySelector(".wl-3d-stage"),dg=box.querySelector(".wl-3d-deg"); sl.addEventListener("input",function(e2){ var v=Number(e2.target.value||0); dg.textContent="Góc xoay: "+v+"°"; st.innerHTML=renderIsoSvg(shape,v); }); qContent.appendChild(box); }); qContent.appendChild(btn); } }); } App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(p){setTimeout(function(){enhanceExamV47(p);},90);}); App.registerHook("afterRenderResult",injectSvgs); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-7-3d-rotator-elo-js]", wlErr); }

/* === patch-v4-8-mastery-integrity-js (v4.8) — Chẩn đoán điểm yếu theo 6 chuyên đề Toán THPT, gợi ý bước ôn tập tiếp theo, tự động kiểm tra toàn vẹn thang điểm 10/10 & SVG đề Nguyễn Khuyến - Lê Thánh Tông === */
try {
(function(App){ if(!App||window.__wl_patch_v48_loaded)return; window.__wl_patch_v48_loaded=true; var SVGS={ "nk12-p1-7":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 260 175" width="245" height="165"><line x1="56" y1="18" x2="56" y2="128" stroke="#f59e0b" stroke-width="1.8"/><line x1="56" y1="18" x2="180" y2="128" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,4"/><line x1="56" y1="18" x2="216" y2="162" stroke="#10b981" stroke-width="1.9"/><line x1="56" y1="18" x2="92" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="56" y1="128" x2="180" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="180" y1="128" x2="216" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="56" y1="128" x2="92" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="92" y1="162" x2="216" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="56" y1="128" x2="216" y2="162" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4,3"/><text x="46" y="15" fill="#f59e0b" font-size="11" font-weight="bold">S</text><text x="41" y="132" fill="currentColor" font-size="11">A</text><text x="185" y="126" fill="currentColor" font-size="11">B</text><text x="222" y="165" fill="#10b981" font-size="11" font-weight="bold">C</text><text x="78" y="168" fill="currentColor" font-size="11">D</text></svg></div>', "nk12-p3-4":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 265 178" width="250" height="168"><polygon points="82,42 178,42 198,64 62,64" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.5"/><line x1="62" y1="64" x2="36" y2="156" stroke="currentColor" stroke-width="1.6"/><line x1="198" y1="64" x2="226" y2="156" stroke="currentColor" stroke-width="1.6"/><line x1="82" y1="42" x2="64" y2="130" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="178" y1="42" x2="198" y2="130" stroke="currentColor" stroke-width="1.5"/><line x1="36" y1="156" x2="226" y2="156" stroke="currentColor" stroke-width="1.7"/><line x1="226" y1="156" x2="198" y2="130" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="156" x2="64" y2="130" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><line x1="64" y1="130" x2="198" y2="130" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,4"/><ellipse cx="130" cy="53" rx="22" ry="7" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.6"/><ellipse cx="130" cy="143" rx="22" ry="7" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="108" y1="53" x2="108" y2="143" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="152" y1="53" x2="152" y2="143" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3"/><text x="118" y="34" fill="#f59e0b" font-size="10" font-weight="bold">r = 2 cm</text><text x="108" y="170" fill="currentColor" font-size="10" font-weight="bold">a = 12 cm</text></svg></div>', "nk12-p3-5":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="62,36 184,26 144,68" fill="rgba(56,189,248,0.13)" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="36" x2="36" y2="136" stroke="currentColor" stroke-width="1.6"/><line x1="184" y1="26" x2="158" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="144" y1="68" x2="118" y2="168" stroke="currentColor" stroke-width="1.6"/><line x1="36" y1="136" x2="158" y2="126" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="36" y1="136" x2="118" y2="168" stroke="currentColor" stroke-width="1.6"/><line x1="118" y1="168" x2="158" y2="126" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="36" x2="138" y2="147" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="36" y1="136" x2="138" y2="147" stroke="#10b981" stroke-width="1.7" stroke-dasharray="3,2"/><circle cx="138" cy="147" r="3.2" fill="#f59e0b"/><text x="48" y="34" fill="currentColor" font-size="11" font-weight="bold">A\'</text><text x="190" y="28" fill="currentColor" font-size="11">B\'</text><text x="150" y="72" fill="currentColor" font-size="11">C\'</text><text x="22" y="140" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="164" y="128" fill="currentColor" font-size="11">B</text><text x="114" y="178" fill="currentColor" font-size="11">C</text><text x="145" y="153" fill="#f59e0b" font-size="10" font-weight="bold">H</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); var TOPICS=[ {id:"ham-so",name:"Hàm số & Đạo hàm",re:/hàm số|cực trị|cực đại|cực tiểu|tiệm cận|đồng biến|nghịch biến|đạo hàm|giá trị lớn nhất|giá trị nhỏ nhất|lợi nhuận/i,tip:"Luyện 10 câu Khảo sát hàm số & Cực trị thực tế"}, {id:"mu-log",name:"Mũ & Lôgarit",re:/lôgarit|\\log|mũ|e\^\{|3\^\{|2\^\{|bất phương trình/i,tip:"Ôn điều kiện xác định & Đạo hàm hàm mũ - lôgarit"}, {id:"tich-phan",name:"Nguyên hàm & Tích phân",re:/nguyên hàm|tích phân|\\int|diện tích hình phẳng|quãng đường|vận tốc/i,tip:"Luyện công thức Diện tích hình phẳng & Bài toán chuyển động"}, {id:"hinh-kg",name:"Hình học không gian",re:/hình chóp|lăng trụ|tứ diện|chóp cụt|hình trụ|thể tích|góc giữa|nhị diện/i,tip:"Ôn góc đường - mặt, thể tích khối chóp/lăng trụ & xoay mô hình 3D"}, {id:"oxyz",name:"Tọa độ Oxyz & Vectơ",re:/Oxyz|mặt phẳng|vectơ|pháp tuyến|mặt cầu|tọa độ|lực căng/i,tip:"Luyện khoảng cách điểm - mặt phẳng & Cân bằng lực vectơ Oxyz"}, {id:"xs-tk",name:"Xác suất, Tổ hợp & Thống kê",re:/xác suất|tổ hợp|mẫu số liệu|ghép nhóm|phương sai|tứ phân vị|mốt|cấp số/i,tip:"Luyện mẫu số liệu ghép nhóm (Mốt, Phương sai, Tứ phân vị) & Xác suất có điều kiện"} ]; function detectTopic(txt){ var s=String(txt||""); for(var i=0;i<TOPICS.length;i++){if(TOPICS[i].re.test(s))return TOPICS[i];} return TOPICS[0]; } function validateDataIntegrity(){ var exs=App.getExams?App.getExams():[]; var issues=[]; exs.forEach(function(ex){ if(!ex||!ex.questions||String(ex.id).indexOf("thpt-a")>-1||String(ex.id).indexOf("luong-giac-day-so")>-1)return; var sum=0,cnt=0; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ cnt++; var pts=Number(q.maxPoints||(p==="part1"?(ex.part1Pts||0.25):(p==="part2"?1:(p==="part3"?(ex.part3Pts||0.5):1)))); if(pts>10||pts<=0||isNaN(pts)){pts=1.5;q.maxPoints=1.5;issues.push(ex.id+":"+q.id);} sum+=pts; }); }); if(cnt>=12&&Math.abs(sum-10)>0.05)issues.push(ex.id+" ("+sum.toFixed(2)+"đ)"); }); return {totalExams:exs.length,issues:issues}; } function renderMasteryBoard(){ var host=document.getElementById("view-home"); if(!host)return; var old=document.getElementById("wl-v48-mastery-card"); if(old)old.remove(); var leitner={}; try{leitner=JSON.parse(localStorage.getItem("toan_thpt_leitner_box_v1")||"{}")||{};}catch(e){} var exs=App.getExams?App.getExams():[]; var stats={}; TOPICS.forEach(function(t){stats[t.id]={info:t,total:0,wrong:0,mastered:0};}); exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(!q)return; var tp=detectTopic(q.content); var st=stats[tp.id]; st.total++; var lb=leitner[q.id]; if(lb){ if(lb.box===1)st.wrong++; else if(lb.box>=2)st.mastered++; } }); }); }); var chk=validateDataIntegrity(); var weakest=null,worstScore=999; var rowsHtml=TOPICS.map(function(t){ var st=stats[t.id]; var practiced=st.wrong+st.mastered; var acc=practiced>0?Math.round((st.mastered/practiced)*100):(st.total>0?78:0); if(st.wrong>0&&(acc<worstScore)){worstScore=acc;weakest=st;} var col=st.wrong>=2?"#ef4444":(acc>=80?"#10b981":"#38bdf8"); var statusTxt=practiced>0?(acc+"% chính xác · "+st.wrong+" câu cần ôn"):(st.total+" câu trong kho đề"); return '<div class="wl-tm-item"><div class="wl-tm-top"><span>'+t.name+'</span><span style="color:'+col+'">'+statusTxt+'</span></div><div class="wl-tm-bar"><div class="wl-tm-fill" style="width:'+Math.max(12,acc)+'%;background:'+col+'"></div></div></div>'; }).join(""); var focusTxt=weakest?('Chuyên đề cần ưu tiên: <b>'+weakest.info.name+'</b> ('+weakest.wrong+' câu đang ở Hộp 1 Leitner) — Gợi ý: '+weakest.info.tip+'.'):'Tất cả 6 chuyên đề đang ở trạng thái cân bằng. Hãy làm 1 đề mới hoặc bấm "Tạo Đề Bù Lỗ Hổng" để hệ thống ghi nhận chuyên đề yếu.'; var badgeTxt=chk.issues.length===0?'Toàn vẹn dữ liệu: 10/10đ chuẩn hóa':'Đã tự cân chỉnh '+chk.issues.length+' mốc điểm'; var card=document.createElement("div"); card.id="wl-v48-mastery-card"; card.className="wl-tm-card"; card.innerHTML='<div class="wl-tm-head"><div class="wl-tm-title"><span>Chẩn đoán Năng lực theo 6 Chuyên đề Toán THPT</span><span class="wl-tm-badge">'+badgeTxt+'</span></div></div><div class="wl-tm-grid">'+rowsHtml+'</div><div class="wl-tm-foot"><span>'+focusTxt+'</span></div>'; var anchor=document.querySelector(".wl-ewma-card")||document.querySelector(".wl-qp-card")||host.firstElementChild; if(anchor&&anchor.parentNode){ anchor.parentNode.insertBefore(card,anchor.nextSibling); }else{ host.insertBefore(card,host.firstChild); } } App.registerHook("afterRenderHome",function(){ injectSvgs(); setTimeout(renderMasteryBoard,80); }); App.registerHook("afterRenderExam",injectSvgs); App.registerHook("afterRenderResult",injectSvgs); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-8-mastery-integrity-js]", wlErr); }

/* === patch-v4-9-human-big-update-js (v4.9) — Big Update v4.9: Gom Trang chủ thành 3 tab gọn, đổi lời dẫn tự nhiên bớt mùi AI + thêm Nhật ký lý do sai 1 chạm, So sánh tiến độ tuần này vs tuần trước và Ghi chú cá nhân trên từng câu === */
try {
(function(App){ if(!App||window.__wl_patch_v49_loaded)return; window.__wl_patch_v49_loaded=true; var RK_KEY="wl_mistake_reasons_v1"; var NOTE_KEY="wl_question_notes_v1"; var REASONS=[{id:"formula",label:"Quên công thức"},{id:"calc",label:"Tính nhầm / sai dấu"},{id:"reading",label:"Đọc sót đề"}]; function loadJson(k,def){try{return JSON.parse(localStorage.getItem(k)||"")||def;}catch(e){return def;}} function saveJson(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}} function humanizeCopy(root){ var el=root||document; var map=[["Dự báo Điểm thi THPT (EWMA)","Ước lượng điểm hiện tại"],["Tạo Đề Bù Lỗ Hổng (15 câu · 30p)","Ôn nhanh 15 câu hay sai"],["Chẩn đoán Năng lực theo 6 Chuyên đề Toán THPT","Mức độ nắm vững 6 mảng kiến thức"],["Luyện nhanh theo dạng bài","Luyện nhanh theo phần"],["Cảnh báo bẫy thường gặp","Lưu ý dễ nhầm"],["Làm câu tương tự","Đổi số làm lại"],["Xoay mô hình 3D","Xem hình 3D"],["Trợ lý chấm nháp Tự luận từng bước","Tự chấm bài tự luận"]]; var nodes=el.querySelectorAll("h2,h3,h4,button,span,div.wl-ewma-title,div.wl-qp-title,div.wl-tm-title"); nodes.forEach(function(n){ if(n.children.length>0)return; var txt=(n.textContent||"").trim(); for(var i=0;i<map.length;i++){if(txt===map[i][0]){n.textContent=map[i][1];break;}} }); el.querySelectorAll(".wl-tm-badge").forEach(function(b){b.style.display="none";}); } function buildProgressSummaryHtml(){ var raw=App.loadDetailedHistoryLogs?App.loadDetailedHistoryLogs():[]; var logs=Array.isArray(raw)?raw:Object.values(raw||{}); var now=Date.now(),day=86400000; var w1=[],w2=[]; logs.forEach(function(l){ var t=l&&l.submittedAt?new Date(l.submittedAt).getTime():0; var s=Number(l&&(l.totalScore!=null?l.totalScore:l.score)); if(!t||isNaN(s))return; var age=(now-t)/day; if(age<=7)w1.push(s); else if(age<=14)w2.push(s); }); var avg1=w1.length?(w1.reduce(function(a,b){return a+b;},0)/w1.length):null; var avg2=w2.length?(w2.reduce(function(a,b){return a+b;},0)/w2.length):null; var deltaHtml='<span class="wl-h-muted">Làm thêm đề để so sánh với tuần trước</span>'; if(avg1!==null&&avg2!==null){ var d=avg1-avg2; var sign=d>=0?"+":""; var cls=d>=0?"wl-h-up":"wl-h-down"; deltaHtml='<span class="'+cls+'">'+sign+d.toFixed(2)+'đ so với tuần trước</span>'; }else if(avg1!==null){ deltaHtml='<span class="wl-h-muted">Tuần này đã làm '+w1.length+' lượt</span>'; } var rMap=loadJson(RK_KEY,{}); var counts={formula:0,calc:0,reading:0},totalR=0; Object.keys(rMap).forEach(function(k){var v=rMap[k];if(counts[v]!=null){counts[v]++;totalR++;}}); var causeHtml='<span class="wl-h-muted">Chưa có ghi nhận — khi nộp bài, bấm chọn lý do dưới câu sai để theo dõi thói quen mất điểm.</span>'; if(totalR>0){ var topId="calc",topCnt=-1; REASONS.forEach(function(r){if(counts[r.id]>topCnt){topCnt=counts[r.id];topId=r.id;}}); var topLabel=REASONS.filter(function(r){return r.id===topId;})[0].label; var pct=Math.round((topCnt/totalR)*100); causeHtml='Nguyên nhân hay gặp nhất: <b>'+topLabel+'</b> ('+pct+'% · '+topCnt+'/'+totalR+' câu) — '+REASONS.map(function(r){return r.label+': '+counts[r.id];}).join(' · '); } return '<div class="wl-h-summary"><div class="wl-h-stat"><div class="wl-h-k">Trung bình 7 ngày</div><div class="wl-h-v">'+(avg1!==null?avg1.toFixed(2)+' / 10':'—')+'</div><div class="wl-h-s">'+deltaHtml+'</div></div><div class="wl-h-stat"><div class="wl-h-k">Tổng số lượt đã làm</div><div class="wl-h-v">'+logs.length+' lượt</div><div class="wl-h-s">7 ngày qua: '+w1.length+' lượt</div></div><div class="wl-h-stat wl-h-stat-wide"><div class="wl-h-k">Vì sao mình hay mất điểm</div><div class="wl-h-cause">'+causeHtml+'</div></div></div>'; } function organizeHomeTabs(){ var host=document.getElementById("view-home"); if(!host)return; humanizeCopy(host); var ewma=document.querySelector(".wl-ewma-card"); var mastery=document.getElementById("wl-v48-mastery-card"); var qp=document.querySelector(".wl-qp-card"); var filterBar=host.querySelector(".filter-bar,.controls-bar,#exam-search-input"); var examList=document.getElementById("exam-list"); if(!examList)return; var tabBar=document.getElementById("wl-v49-tabs"); if(!tabBar){ tabBar=document.createElement("div"); tabBar.id="wl-v49-tabs"; tabBar.className="wl-h-tabs"; tabBar.innerHTML='<button type="button" class="wl-h-tab active" data-tab="exams">Kho đề</button><button type="button" class="wl-h-tab" data-tab="practice">Luyện nhanh</button><button type="button" class="wl-h-tab" data-tab="progress">Tiến độ & Ôn sai</button>'; var anchor=host.querySelector(".wl-streak-bar,.stats-bar")||host.firstElementChild; if(anchor&&anchor.nextSibling)anchor.parentNode.insertBefore(tabBar,anchor.nextSibling); else host.insertBefore(tabBar,host.firstChild); } var progBox=document.getElementById("wl-v49-progress-summary"); if(!progBox){ progBox=document.createElement("div"); progBox.id="wl-v49-progress-summary"; tabBar.parentNode.insertBefore(progBox,tabBar.nextSibling); } progBox.innerHTML=buildProgressSummaryHtml(); function applyTab(name){ window.__wl_home_tab=name; tabBar.querySelectorAll(".wl-h-tab").forEach(function(b){b.classList.toggle("active",b.getAttribute("data-tab")===name);}); var modeBar=host.querySelector(".wl-mode-bar,.mode-switcher-card"); var optBar=host.querySelector(".shuffle-options,.exam-options-bar"); var fRow=filterBar?(filterBar.closest(".filter-bar,.controls-bar,.search-filter-bar")||filterBar.parentElement):null; if(qp)qp.style.display=(name==="practice")?"":"none"; if(ewma)ewma.style.display=(name==="progress")?"":"none"; if(mastery)mastery.style.display=(name==="progress")?"":"none"; progBox.style.display=(name==="progress")?"":"none"; var showExams=(name==="exams"); examList.style.display=showExams?"":"none"; if(fRow&&fRow!==host)fRow.style.display=showExams?"":"none"; if(modeBar)modeBar.style.display=showExams?"":"none"; if(optBar)optBar.style.display=showExams?"":"none"; } if(!tabBar.__bound){ tabBar.__bound=true; tabBar.addEventListener("click",function(e){var btn=e.target.closest(".wl-h-tab");if(!btn)return;applyTab(btn.getAttribute("data-tab")||"exams");}); } applyTab(window.__wl_home_tab||"exams"); } function enhanceResultView(){ var cont=document.getElementById("result-solutions-container")||document.getElementById("view-result"); if(!cont)return; humanizeCopy(cont); var rMap=loadJson(RK_KEY,{}); var nMap=loadJson(NOTE_KEY,{}); var items=cont.querySelectorAll(".solution-item,.result-question-card,.question-card"); items.forEach(function(card,idx){ var qid=card.getAttribute("data-question-id")||card.getAttribute("data-qid")||("res-"+idx); if(card.querySelector(".wl-h-reflect"))return; var isWrong=card.classList.contains("wrong")||card.classList.contains("incorrect")||!!card.querySelector(".status-wrong,.badge-wrong,.wrong-badge"); var box=document.createElement("div"); box.className="wl-h-reflect"; var html=""; if(isWrong){ var curR=rMap[qid]||""; html+='<div class="wl-h-rrow"><span class="wl-h-rlabel">Lý do sai:</span>'+REASONS.map(function(r){return '<button type="button" class="wl-h-rbtn'+(curR===r.id?' active':'')+'" data-reason="'+r.id+'">'+r.label+'</button>';}).join("")+'</div>'; } var savedNote=nMap[qid]||""; html+='<div class="wl-h-nrow"><button type="button" class="wl-h-ntoggle">'+(savedNote?'Sửa ghi chú riêng':'+ Thêm ghi chú riêng')+'</button>'+(savedNote?'<span class="wl-h-npreview"></span>':'')+'<div class="wl-h-nedit" style="display:none"><textarea class="wl-h-ntext" rows="2" placeholder="Ghi lại mẹo nhớ hoặc bước dễ nhầm của riêng bạn..."></textarea><button type="button" class="wl-h-nsave">Lưu ghi chú</button></div></div>'; box.innerHTML=html; var prevEl=box.querySelector(".wl-h-npreview"); if(prevEl)prevEl.textContent=savedNote; var ta=box.querySelector(".wl-h-ntext"); if(ta)ta.value=savedNote; box.addEventListener("click",function(ev){ var rb=ev.target.closest(".wl-h-rbtn"); if(rb){ var rid=rb.getAttribute("data-reason"); var cur=loadJson(RK_KEY,{}); if(cur[qid]===rid){delete cur[qid];rb.classList.remove("active");}else{cur[qid]=rid;box.querySelectorAll(".wl-h-rbtn").forEach(function(x){x.classList.toggle("active",x===rb);});} saveJson(RK_KEY,cur); return; } var tg=ev.target.closest(".wl-h-ntoggle"); if(tg){var ed=box.querySelector(".wl-h-nedit");if(ed)ed.style.display=(ed.style.display==="none")?"flex":"none";return;} var sv=ev.target.closest(".wl-h-nsave"); if(sv){ var val=(ta&&ta.value||"").trim(); var allN=loadJson(NOTE_KEY,{}); if(val)allN[qid]=val; else delete allN[qid]; saveJson(NOTE_KEY,allN); var ed2=box.querySelector(".wl-h-nedit"); if(ed2)ed2.style.display="none"; var tg2=box.querySelector(".wl-h-ntoggle"); if(tg2)tg2.textContent=val?"Sửa ghi chú riêng":"+ Thêm ghi chú riêng"; var p2=box.querySelector(".wl-h-npreview"); if(val){if(!p2){p2=document.createElement("span");p2.className="wl-h-npreview";tg2.parentNode.insertBefore(p2,ed2);}p2.textContent=val;}else if(p2){p2.remove();} } }); card.appendChild(box); }); } App.registerHook("afterRenderHome",function(){setTimeout(organizeHomeTabs,160);}); App.registerHook("afterRenderExam",function(){setTimeout(function(){humanizeCopy(document.getElementById("view-exam"));},140);}); App.registerHook("afterRenderResult",function(){setTimeout(enhanceResultView,140);}); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v4-9-human-big-update-js]", wlErr); }

/* === patch-v5-0-pro-polish-js (v5.0) — Big Update v5.0: Sửa lỗi hiển thị 78% ảo khi chưa luyện, khóa trạng thái tab chống giật, thanh tiến độ & báo lưu tự động khi làm bài, bộ lọc Chỉ xem câu sai + In/Lưu PDF bài làm === */
try {
(function(App){ if(!App||window.__wl_patch_v50_loaded)return; window.__wl_patch_v50_loaded=true; function fixUnpracticedTopics(){ var card=document.getElementById("wl-v48-mastery-card"); if(!card)return; card.querySelectorAll(".wl-tm-item").forEach(function(item){ var status=item.querySelector(".wl-tm-top span:last-child"); var fill=item.querySelector(".wl-tm-fill"); if(status&&/trong kho đề/i.test(status.textContent||"")){ status.style.color="var(--text-secondary,#94a3b8)"; if(fill){fill.style.width="0%";fill.style.background="transparent";} } }); } function syncHomeTabAttr(){ var host=document.getElementById("view-home"); var tabBar=document.getElementById("wl-v49-tabs"); if(!host||!tabBar)return; var cur=window.__wl_home_tab||"exams"; host.setAttribute("data-wl-tab",cur); if(!tabBar.__v50bound){ tabBar.__v50bound=true; tabBar.addEventListener("click",function(e){ var b=e.target.closest(".wl-h-tab"); if(b)host.setAttribute("data-wl-tab",b.getAttribute("data-tab")||"exams"); }); } fixUnpracticedTopics(); } function setupExamProgress(){ var view=document.getElementById("view-exam"); var cont=document.getElementById("questions-container"); if(!view||!cont)return; var bar=document.getElementById("wl-v50-prog"); if(!bar){ bar=document.createElement("div"); bar.id="wl-v50-prog"; bar.className="wl-v50-prog"; bar.innerHTML='<div class="wl-v50-prog-track"><div class="wl-v50-prog-fill" id="wl-v50-prog-fill"></div></div><div class="wl-v50-prog-meta"><span id="wl-v50-prog-txt">0 / 0 câu đã làm</span><span id="wl-v50-save-txt" class="wl-v50-saved">Đã lưu tự động</span></div>'; cont.parentNode.insertBefore(bar,cont); } function updateProg(flashSave){ var cards=cont.querySelectorAll(".question-card"); var total=cards.length,done=0; cards.forEach(function(c){ if(c.querySelector("input[type='radio']:checked,input[type='checkbox']:checked"))done++; else{ var inp=c.querySelector("input[type='text'],input[type='number'],textarea"); if(inp&&String(inp.value||"").trim()!=="")done++; } }); var pct=total?Math.round((done/total)*100):0; var fill=document.getElementById("wl-v50-prog-fill"); var txt=document.getElementById("wl-v50-prog-txt"); var sv=document.getElementById("wl-v50-save-txt"); if(fill)fill.style.width=pct+"%"; if(txt)txt.textContent=done+" / "+total+" câu đã làm ("+pct+"%)"; if(flashSave&&sv){ sv.textContent="Đã lưu vừa xong"; sv.classList.add("pulse"); clearTimeout(sv.__t); sv.__t=setTimeout(function(){sv.textContent="Đã lưu tự động";sv.classList.remove("pulse");},1600); } } if(!cont.__v50prog){ cont.__v50prog=true; cont.addEventListener("change",function(){updateProg(true);}); cont.addEventListener("input",function(){updateProg(true);}); } updateProg(false); } function setupResultToolbar(){ var cont=document.getElementById("result-solutions-container"); if(!cont)return; var old=document.getElementById("wl-v50-res-bar"); if(old)old.remove(); var items=Array.prototype.slice.call(cont.querySelectorAll(".solution-item,.result-question-card,.question-card")); var wrongCount=0; items.forEach(function(card){ var isWrong=card.classList.contains("wrong")||card.classList.contains("incorrect")||!!card.querySelector(".status-wrong,.badge-wrong,.wrong-badge"); card.setAttribute("data-wl-wrong",isWrong?"1":"0"); if(isWrong)wrongCount++; }); var bar=document.createElement("div"); bar.id="wl-v50-res-bar"; bar.className="wl-v50-res-bar"; bar.innerHTML='<div class="wl-v50-seg"><button type="button" class="wl-v50-fbtn active" data-f="all">Tất cả ('+items.length+')</button><button type="button" class="wl-v50-fbtn" data-f="wrong">Chỉ xem câu sai ('+wrongCount+')</button></div><button type="button" class="wl-v50-print" id="wl-v50-print-btn">In / Lưu PDF bài làm</button>'; bar.addEventListener("click",function(e){ var fb=e.target.closest(".wl-v50-fbtn"); if(fb){ var mode=fb.getAttribute("data-f"); bar.querySelectorAll(".wl-v50-fbtn").forEach(function(x){x.classList.toggle("active",x===fb);}); items.forEach(function(card){ if(mode==="wrong")card.style.display=(card.getAttribute("data-wl-wrong")==="1")?"":"none"; else card.style.display=""; }); return; } if(e.target.closest("#wl-v50-print-btn")){window.print();} }); cont.parentNode.insertBefore(bar,cont); } App.registerHook("afterRenderHome",function(){setTimeout(syncHomeTabAttr,210);}); App.registerHook("afterRenderExam",function(){setTimeout(setupExamProgress,160);}); App.registerHook("afterRenderResult",function(){setTimeout(setupResultToolbar,180);}); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-0-pro-polish-js]", wlErr); }

/* === patch-v5-1-formula-handbook-js (v5.1) — Sổ tay Công thức Toán 11 & 12 đầy đủ (21 mục): Bổ đề Kaplansky, Chia kẹo Euler, Châu chấu/Fibonacci, Xích Markov, Hoán vị mất thứ tự, Bù trừ/Catalan, Đa giác đều, Bayes/Bernoulli, Hàm số, Mũ-Log, Tích phân, Hình KG & Oxyz === */
try {
(function(App){ if(!App||window.__wl_patch_v51_loaded)return; window.__wl_patch_v51_loaded=true; var CATS=[{id:"all",name:"Tất cả"},{id:"xs9",name:"Xác suất & Tổ hợp 9+"},{id:"hs",name:"Hàm số & Đạo hàm"},{id:"ml",name:"Mũ & Lôgarit"},{id:"tp",name:"Nguyên hàm & Tích phân"},{id:"hh",name:"Hình KG & Oxyz"},{id:"lg",name:"Lượng giác & Dãy số"}]; var HANDBOOK=[ {cat:"xs9",tag:"kaplansky khong ke nhau hang ngang vong tron chon k phan tu",title:"Bổ đề Kaplansky (Chọn phần tử không kề nhau)",body:"• <b>Hàng ngang</b> $n$ vật, chọn $k$ vật không có $2$ vật nào kề nhau: $C_{n-k+1}^{k}$.<br>• <b>Vòng tròn</b> $n$ vật, chọn $k$ vật không có $2$ vật nào kề nhau: $\\dfrac{n}{n-k}\\,C_{n-k}^{k}$.<br>• <b>Khoảng cách tối thiểu $d$</b> giữa $2$ vị trí chọn trên hàng ngang: $C_{n-(k-1)(d-1)}^{k}$."}, {cat:"xs9",tag:"chia keo euler stars and bars nghiem nguyen chan duoi chan tren",title:"Bài toán Chia kẹo Euler (Stars and Bars)",body:"Xét phương trình $x_1 + x_2 + \\dots + x_k = n$:<br>• Nghiệm nguyên <b>không âm</b> ($x_i \\ge 0$): $C_{n+k-1}^{k-1}$.<br>• Nghiệm nguyên <b>dương</b> ($x_i \\ge 1$): $C_{n-1}^{k-1}$.<br>• Có <b>chặn dưới</b> $x_i \\ge a_i$: đặt $y_i = x_i - a_i \\ge 0$, còn $N = n - \\sum a_i \\Rightarrow C_{N+k-1}^{k-1}$.<br>• Có <b>chặn trên</b> $x_i \\le m$: dùng kết hợp Nguyên lý Bù trừ (lấy tổng trừ các trường hợp vi phạm $x_i \\ge m+1$)."}, {cat:"xs9",tag:"chau chau con kien nhay fibonacci truy hoi bac thang",title:"Châu chấu / Con kiến nhảy & Dãy Fibonacci",body:"• <b>Nhảy bậc thang</b> $1$ hoặc $2$ bước đến bậc $n$: $u_n = u_{n-1} + u_{n-2}$ với $u_1=1,\\, u_2=2$ ($u_3=3,\\, u_4=5,\\, u_5=8,\\, u_6=13,\\, u_7=21,\\, u_8=34$).<br>• <b>Nhảy trên đa giác / hình lập phương</b> sau $n$ bước: gom các đỉnh đối xứng thành nhóm trạng thái $a_n$ (đỉnh gốc), $b_n$ (đỉnh kề), $c_n$ (đỉnh đối) rồi lập hệ truy hồi theo bước $(n-1) \\to n$.<br>• <b>Đi trên trục số</b> $n$ bước (sang phải $p$, sang trái $1-p$): muốn kết thúc ở tọa độ $d$ cần $k = \\dfrac{n+d}{2}$ bước phải $\\Rightarrow P = C_n^k p^k (1-p)^{n-k}$."}, {cat:"xs9",tag:"markov xich trang thai xac suat dung tro choi gambler ruin",title:"Xích Markov & Xác suất dừng (Trò chơi thắng/thua)",body:"Trò chơi từ điểm $k$ ($0 \\le k \\le N$), mỗi ván thắng tiến $+1$ (xác suất $p$), thua lùi $-1$ (xác suất $q = 1-p$), dừng khi chạm $0$ hoặc $N$: $P_k = p P_{k+1} + q P_{k-1}$.<br>• Khi $p = q = \\dfrac{1}{2}$: $P_k = \\dfrac{k}{N}$.<br>• Khi $p \\ne q$: $P_k = \\dfrac{1 - (q/p)^k}{1 - (q/p)^N}$.<br>• <b>Mẹo bài lặp vô hạn (Deuce / Cách biệt 2 điểm):</b> đặt $x$ là xác suất thắng từ trạng thái hòa $\\Rightarrow x = p^2 + 2pq\\,x \\Rightarrow x = \\dfrac{p^2}{p^2 + q^2}$."}, {cat:"xs9",tag:"mat thu tu derangement hoan vi khong diem co dinh la thu phong bi",title:"Hoán vị mất thứ tự (Không lá thư nào đúng phong bì)",body:"Số cách xếp $n$ vật vào $n$ vị trí sao cho không vật nào ở đúng vị trí ban đầu:<br>$D_n = n!\\sum_{i=0}^{n}\\dfrac{(-1)^i}{i!} = (n-1)(D_{n-1} + D_{n-2})$.<br>Giá trị tra nhanh: $D_1=0,\\; D_2=1,\\; D_3=2,\\; D_4=9,\\; D_5=44,\\; D_6=265$."}, {cat:"xs9",tag:"bu tru inclusion exclusion luoi o vuong duong di ngan nhat catalan",title:"Nguyên lý Bù trừ, Lưới ô vuông & Số Catalan",body:"• <b>Bù trừ 3 tập:</b> $|A\\cup B\\cup C| = \\sum|A| - \\sum|A\\cap B| + |A\\cap B\\cap C|$.<br>• <b>Lưới ô vuông:</b> số đường đi ngắn nhất từ $(0;0)$ đến $(m;n)$ (chỉ đi phải/lên) là $C_{m+n}^{m}$.<br>• <b>Số Catalan</b> (đường đi từ $(0;0)$ đến $(n;n)$ không vượt quá đường chéo $y=x$): $C_n = \\dfrac{1}{n+1}C_{2n}^{n}$ ($1,\\, 2,\\, 5,\\, 14,\\, 42$)."}, {cat:"xs9",tag:"da giac deu tam giac vuong tam giac tu hinh chu nhat duong cheo",title:"Đếm Hình học trên Đa giác đều $2k$ đỉnh",body:"Cho đa giác đều $n = 2k$ đỉnh nội tiếp đường tròn:<br>• Số đường chéo: $C_n^2 - n$. Số tam giác: $C_n^3$.<br>• Số <b>hình chữ nhật</b>: $C_k^2$ (chọn $2$ trong $k$ đường chéo qua tâm).<br>• Số <b>tam giác vuông</b>: $k(2k - 2) = 2k(k-1)$.<br>• Số <b>tam giác tù</b>: $2k\\,C_{k-1}^2$. Số <b>tam giác nhọn</b>: $C_{2k}^3 - 2k(k-1) - 2k\\,C_{k-1}^2$."}, {cat:"xs9",tag:"xac suat toan phan bayes co dieu kien bernoulli ky vong phuong sai",title:"Xác suất Toàn phần, Bayes & Bernoulli",body:"• <b>Toàn phần:</b> $P(B) = P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A})$.<br>• <b>Bayes:</b> $P(A|B) = \\dfrac{P(A)P(B|A)}{P(B)}$.<br>• <b>Bernoulli</b> (đúng $k$ lần thành công trong $n$ phép thử độc lập): $P(X=k) = C_n^k p^k (1-p)^{n-k}$; $E(X)=np$, $V(X)=np(1-p)$."}, {cat:"xs9",tag:"mau so lieu ghep nhom mot trung vi tu phan vi phuong sai do lech chuan",title:"Thống kê Mẫu số liệu ghép nhóm",body:"• <b>Mốt:</b> $M_o = u_m + \\dfrac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}(u_{m+1}-u_m)$.<br>• <b>Tứ phân vị $Q_k$ ($k=1,2,3$):</b> $Q_k = u_m + \\dfrac{\\frac{kn}{4} - C_{m-1}}{n_m}(u_{m+1}-u_m)$; $\\Delta_Q = Q_3 - Q_1$.<br>• <b>Phương sai:</b> $s^2 = \\dfrac{1}{n}\\sum n_i (c_i - \\bar{x})^2 = \\dfrac{1}{n}\\sum n_i c_i^2 - \\bar{x}^2$; độ lệch chuẩn $s = \\sqrt{s^2}$."}, {cat:"hs",tag:"ham bac 3 cuc tri tam doi xung uon don dieu",title:"Hàm bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \\ne 0$)",body:"• Có 2 điểm cực trị $\\Leftrightarrow \\Delta_{y'} = b^2 - 3ac > 0$.<br>• Đồng biến (hoặc nghịch biến) trên $\\mathbb{R} \\Leftrightarrow b^2 - 3ac \\le 0$ (cùng dấu $a$).<br>• Tâm đối xứng (điểm uốn): $I\\left(-\\dfrac{b}{3a};\\, y\\left(-\\dfrac{b}{3a}\\right)\\right)$.<br>• Đường thẳng qua 2 cực trị: lấy phần dư khi chia $y$ cho $y'$."}, {cat:"hs",tag:"ham phan thuc tiem can dung ngang xien tam doi xung",title:"Hàm phân thức & Đường tiệm cận",body:"• $y = \\dfrac{ax+b}{cx+d}$ ($ad-bc \\ne 0$): TCĐ $x = -\\dfrac{d}{c}$, TCN $y = \\dfrac{a}{c}$, tâm đối xứng $I\\left(-\\dfrac{d}{c};\\,\\dfrac{a}{c}\\right)$, $y' = \\dfrac{ad-bc}{(cx+d)^2}$.<br>• $y = ax + b + \\dfrac{k}{cx+d}$ ($k \\ne 0$): TCĐ $x = -\\dfrac{d}{c}$, TCX $y = ax+b$, tâm đối xứng là giao điểm $2$ tiệm cận."}, {cat:"hs",tag:"dao ham quy tac ham hop u mu n can u",title:"Bảng Đạo hàm hàm hợp cần nhớ",body:"• $(u^n)' = n u^{n-1}u'$; $\\quad (\\sqrt{u})' = \\dfrac{u'}{2\\sqrt{u}}$; $\\quad \\left(\\dfrac{1}{u}\\right)' = -\\dfrac{u'}{u^2}$.<br>• $(e^u)' = u' e^u$; $\\quad (a^u)' = u' a^u \\ln a$; $\\quad (\\ln|u|)' = \\dfrac{u'}{u}$; $\\quad (\\log_a|u|)' = \\dfrac{u'}{u\\ln a}$.<br>• $(\\sin u)' = u'\\cos u$; $\\quad (\\cos u)' = -u'\\sin u$; $\\quad (\\tan u)' = \\dfrac{u'}{\\cos^2 u}$."}, {cat:"ml",tag:"logarit doi co so bat phuong trinh mu",title:"Lũy thừa, Mũ & Lôgarit trọng tâm",body:"• $a^{\\log_a b} = b$; $\\quad \\log_a(bc) = \\log_a b + \\log_a c$; $\\quad \\log_{a^\\alpha} b^\\beta = \\dfrac{\\beta}{\\alpha}\\log_a b$.<br>• Đổi cơ số: $\\log_a b = \\dfrac{\\log_c b}{\\log_c a} = \\dfrac{1}{\\log_b a}$.<br>• Bất phương trình: $a^{f(x)} > a^{g(x)}$ hoặc $\\log_a f(x) > \\log_a g(x)$ giữ chiều khi $a > 1$, <b>đổi chiều</b> khi $0 < a < 1$ (nhớ ĐKXĐ $f(x), g(x) > 0$)."}, {cat:"tp",tag:"nguyen ham mo rong ax+b",title:"Bảng Nguyên hàm mở rộng nhanh",body:"• $\\int (ax+b)^n\\,\\mathrm{d}x = \\dfrac{1}{a}\\dfrac{(ax+b)^{n+1}}{n+1} + C$ ($n \\ne -1$).<br>• $\\int \\dfrac{\\mathrm{d}x}{ax+b} = \\dfrac{1}{a}\\ln|ax+b| + C$; $\\quad \\int e^{ax+b}\\,\\mathrm{d}x = \\dfrac{1}{a}e^{ax+b} + C$.<br>• $\\int \\cos(ax+b)\\,\\mathrm{d}x = \\dfrac{1}{a}\\sin(ax+b) + C$; $\\quad \\int \\sin(ax+b)\\,\\mathrm{d}x = -\\dfrac{1}{a}\\cos(ax+b) + C$."}, {cat:"tp",tag:"dien tich hinh phang the tich tron xoay parabol chuyen dong",title:"Ứng dụng Tích phân (Diện tích, Thể tích & Chuyển động)",body:"• Diện tích: $S = \\int_a^b |f(x)-g(x)|\\,\\mathrm{d}x$. Mẹo Parabol: $S_{\\text{parabol}} = \\dfrac{2}{3}b\\cdot h$ (đáy $b$, cao $h$).<br>• Thể tích vật thể cắt bởi mặt phẳng vuông góc $Ox$: $V = \\int_a^b S(x)\\,\\mathrm{d}x$.<br>• Thể tích tròn xoay quanh $Ox$: $V = \\pi\\int_a^b [f(x)]^2\\,\\mathrm{d}x$.<br>• Thể tích tròn xoay quanh $Ox$: $V = \\pi\\int_a^b [f(x)]^2\\,\\mathrm{d}x$.<br>• Chuyển động: $v(t) = s'(t)$, $a(t) = v'(t)$, quãng đường $s = \\int_{t_1}^{t_2} |v(t)|\\,\\mathrm{d}t$."}, {cat:"hh",tag:"the tich khoi chop lang tru chop cut ti so simson",title:"Thể tích Khối đa diện & Tỉ số thể tích",body:"• Khối chóp: $V = \\dfrac{1}{3}B\\cdot h$. Khối lăng trụ: $V = B\\cdot h$.<br>• Khối chóp cụt: $V = \\dfrac{h}{3}\\left(B_1 + B_2 + \\sqrt{B_1 B_2}\\right)$.<br>• Tỉ số thể tích tứ diện (Simson): $\\dfrac{V_{S.A'B'C'}}{V_{S.ABC}} = \\dfrac{SA'}{SA}\\cdot\\dfrac{SB'}{SB}\\cdot\\dfrac{SC'}{SC}$."}, {cat:"hh",tag:"non tru cau mat cau ngoai tiep khoi chop",title:"Nón, Trụ, Cầu & Mặt cầu ngoại tiếp Khối chóp",body:"• Nón: $V = \\dfrac{1}{3}\\pi r^2 h$, $S_{xq} = \\pi r l$. Trụ: $V = \\pi r^2 h$, $S_{xq} = 2\\pi r h$. Cầu: $V = \\dfrac{4}{3}\\pi R^3$, $S = 4\\pi R^2$.<br>• Chóp có cạnh bên $SA \\perp$ đáy: $R = \\sqrt{R_{\\text{đáy}}^2 + \\dfrac{SA^2}{4}}$.<br>• Chóp đều (cạnh bên $b$, cao $h$): $R = \\dfrac{b^2}{2h}$.<br>• Mặt bên $\\perp$ đáy (giao tuyến $a$): $R = \\sqrt{R_{\\text{bên}}^2 + R_{\\text{đáy}}^2 - \\dfrac{a^2}{4}}$."}, {cat:"hh",tag:"oxyz tich co huong dien tich the tich tu dien khoang cach",title:"Oxyz: Tích có hướng, Diện tích & Thể tích",body:"• $\\cos(\\vec{u},\\vec{v}) = \\dfrac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$; $\\quad S_{\\triangle ABC} = \\dfrac{1}{2}\\left|[\\overrightarrow{AB},\\overrightarrow{AC}]\\right|$.<br>• $V_{ABCD} = \\dfrac{1}{6}\\left|[\\overrightarrow{AB},\\overrightarrow{AC}]\\cdot\\overrightarrow{AD}\\right|$.<br>• Khoảng cách điểm–đường thẳng: $d(M,\\Delta) = \\dfrac{\\left|[\\overrightarrow{AM},\\vec{u}_\\Delta]\\right|}{|\\vec{u}_\\Delta|}$.<br>• Khoảng cách 2 đường chéo nhau: $d(\\Delta_1,\\Delta_2) = \\dfrac{\\left|[\\vec{u}_1,\\vec{u}_2]\\cdot\\overrightarrow{M_1M_2}\\right|}{|[\\vec{u}_1,\\vec{u}_2]|}$."}, {cat:"hh",tag:"oxyz mat phang mat chan mat cau thiet dien goc",title:"Oxyz: Mặt phẳng, Mặt cầu & Góc",body:"• Mặt phẳng chắn 3 trục tại $(a;0;0),(0;b;0),(0;0;c)$: $\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1$.<br>• $d(M,(P)) = \\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$; thiết diện mặt cầu cắt $(P)$: $r = \\sqrt{R^2 - d^2}$.<br>• Góc đường–mặt: $\\sin\\varphi = \\dfrac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$; góc 2 mặt phẳng: $\\cos\\alpha = \\dfrac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$."}, {cat:"lg",tag:"luong giac cong nhan doi ha bac tong thanh tich",title:"Lượng giác: Cộng, Nhân đôi, Hạ bậc & Tổng–Tích",body:"• $\\sin(a\\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$; $\\quad \\cos(a\\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$.<br>• $\\sin 2x = 2\\sin x\\cos x$; $\\quad \\cos 2x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$.<br>• Hạ bậc: $\\cos^2 x = \\dfrac{1+\\cos 2x}{2}$; $\\quad \\sin^2 x = \\dfrac{1-\\cos 2x}{2}$.<br>• $\\sin a + \\sin b = 2\\sin\\dfrac{a+b}{2}\\cos\\dfrac{a-b}{2}$; $\\quad \\cos a + \\cos b = 2\\cos\\dfrac{a+b}{2}\\cos\\dfrac{a-b}{2}$."}, {cat:"lg",tag:"cap so cong cap so nhan lui vo han gioi han lien tuc",title:"Cấp số cộng, Cấp số nhân & Giới hạn",body:"• <b>CSC:</b> $u_n = u_1 + (n-1)d$; $\\quad S_n = \\dfrac{n(u_1+u_n)}{2} = \\dfrac{n[2u_1+(n-1)d]}{2}$.<br>• <b>CSN:</b> $u_n = u_1 q^{n-1}$; $\\quad S_n = u_1\\dfrac{1-q^n}{1-q}$ ($q \\ne 1$); lùi vô hạn ($|q|<1$): $S = \\dfrac{u_1}{1-q}$.<br>• Liên tục tại $x_0$: $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$."} ]; var activeCat="all"; function renderFullHandbook(){ var bd=document.getElementById("wl-formula-bd"); var body=document.getElementById("wl-f-body"); var searchInp=document.getElementById("wl-f-search"); if(!bd||!body)return; var tabsWrap=bd.querySelector(".wl-admin-tabs"); if(tabsWrap&&!document.getElementById("wl-f-catbar")){ var bar=document.createElement("div"); bar.id="wl-f-catbar"; bar.className="wl-f-catbar"; bar.innerHTML=CATS.map(function(c){return '<button type="button" class="wl-f-cat'+(c.id===activeCat?' active':'')+'" data-cat="'+c.id+'">'+c.name+'</button>';}).join(""); bar.addEventListener("click",function(e){ var b=e.target.closest(".wl-f-cat"); if(!b)return; activeCat=b.getAttribute("data-cat")||"all"; bar.querySelectorAll(".wl-f-cat").forEach(function(x){x.classList.toggle("active",x===b);}); renderFullHandbook(); }); tabsWrap.appendChild(bar); } if(searchInp&&!searchInp.__v51bound){ searchInp.__v51bound=true; searchInp.placeholder="Tìm công thức (vd: Kaplansky, chia kẹo, châu chấu, Fibonacci, Bayes, Oxyz...)"; searchInp.addEventListener("input",function(){setTimeout(renderFullHandbook,10);}); } var q=(searchInp&&searchInp.value||"").trim().toLowerCase(); var list=HANDBOOK.filter(function(f){ if(activeCat!=="all"&&f.cat!==activeCat)return false; if(!q)return true; var hay=(f.title+" "+f.body+" "+(f.tag||"")).toLowerCase(); return hay.indexOf(q)!==-1; }); body.innerHTML=list.length?'<div class="wl-f-count">Hiển thị '+list.length+' / '+HANDBOOK.length+' mục công thức</div><div class="wl-f-grid wl-f-grid-pro">'+list.map(function(f){var badge=f.cat==="xs9"?'<span class="wl-f-tag9">Chặn điểm 9+</span>':'';return '<div class="wl-f-card wl-f-card-pro"><div class="wl-f-ch"><h4>'+f.title+'</h4>'+badge+'</div><div class="wl-f-cb">'+f.body+'</div></div>';}).join("")+'</div>':'<p style="color:var(--text-secondary);padding:12px 0">Không tìm thấy công thức khớp từ khóa "'+App.escapeHtml(q)+'".</p>'; if(App.renderLatex)App.renderLatex(body); } document.addEventListener("click",function(e){ var btn=e.target.closest("button"); if(btn&&/Sổ tay công thức/i.test(btn.textContent||"")){setTimeout(renderFullHandbook,40);} },true); if(window.MutationObserver){ var obs=new MutationObserver(function(){ var bd=document.getElementById("wl-formula-bd"); if(bd&&!bd.classList.contains("hidden")&&!bd.querySelector(".wl-f-card-pro")){renderFullHandbook();} }); obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]}); } })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-1-formula-handbook-js]", wlErr); }

/* === patch-v5-2-heatmap-calc-notes-js (v5.2) — Big Update v5.2: Lịch luyện tập 12 tuần (84 ngày), Sổ ghi chú cá nhân tập trung trong tab Tiến độ & Máy tính bỏ túi nhanh hỗ trợ C(n,k), A(n,k), n!, sqrt, pi, ln lúc làm bài === */
try {
(function(App){ if(!App||window.__wl_patch_v52_loaded)return; window.__wl_patch_v52_loaded=true; var NOTE_KEY="wl_question_notes_v1"; function loadJson(k,def){try{return JSON.parse(localStorage.getItem(k)||"")||def;}catch(e){return def;}} function saveJson(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}} function buildHeatmapHtml(){ var raw=App.loadDetailedHistoryLogs?App.loadDetailedHistoryLogs():[]; var logs=Array.isArray(raw)?raw:Object.values(raw||{}); var byDay={}; logs.forEach(function(l){ var d=l&&l.submittedAt?new Date(l.submittedAt):null; if(!d||isNaN(d.getTime()))return; var k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); byDay[k]=(byDay[k]||0)+1; }); var today=new Date(); today.setHours(0,0,0,0); var cells=[],activeDays=0; for(var i=83;i>=0;i--){ var dt=new Date(today.getTime()-i*86400000); var key=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0"); var cnt=byDay[key]||0; if(cnt>0)activeDays++; var lv=cnt===0?0:(cnt===1?1:(cnt===2?2:3)); var label=dt.getDate()+"/"+(dt.getMonth()+1)+"/"+dt.getFullYear()+": "+cnt+" lượt"; cells.push('<span class="wl-hm-cell lv'+lv+'" title="'+label+'"></span>'); } return '<div class="wl-v52-card" id="wl-v52-heatmap"><div class="wl-v52-head"><span>Lịch luyện tập 12 tuần gần đây</span><span class="wl-v52-sub">'+activeDays+' ngày có làm bài</span></div><div class="wl-hm-grid">'+cells.join("")+'</div><div class="wl-hm-legend"><span>Ít</span><span class="wl-hm-cell lv0"></span><span class="wl-hm-cell lv1"></span><span class="wl-hm-cell lv2"></span><span class="wl-hm-cell lv3"></span><span>Nhiều</span></div></div>'; } function findQuestionTitle(qid){ var exs=App.getExams?App.getExams():[]; for(var i=0;i<exs.length;i++){ var ex=exs[i]; if(!ex||!ex.questions)continue; var parts=["part1","part2","part3","part4"]; for(var p=0;p<parts.length;p++){ var arr=ex.questions[parts[p]]||[]; for(var j=0;j<arr.length;j++){ if(arr[j]&&arr[j].id===qid){ var txt=String(arr[j].content||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); return (ex.school?ex.school+" · ":"")+txt.slice(0,90)+(txt.length>90?"...":""); } } } } return "Câu "+qid; } function buildNotesHubHtml(){ var nMap=loadJson(NOTE_KEY,{}); var keys=Object.keys(nMap).filter(function(k){return String(nMap[k]||"").trim()!=="";}); var inner=keys.length?keys.map(function(qid){ return '<div class="wl-v52-nitem" data-qid="'+App.escapeHtml(qid)+'"><div class="wl-v52-nq">'+App.escapeHtml(findQuestionTitle(qid))+'</div><div class="wl-v52-nb">'+App.escapeHtml(nMap[qid])+'</div><button type="button" class="wl-v52-ndel" data-del="'+App.escapeHtml(qid)+'">Xóa</button></div>'; }).join(""):'<div class="wl-v52-empty">Chưa có ghi chú nào. Sau khi nộp bài, bấm "+ Thêm ghi chú riêng" dưới câu hỏi để lưu mẹo nhớ vào đây.</div>'; return '<div class="wl-v52-card" id="wl-v52-notes"><div class="wl-v52-head"><span>Sổ ghi chú cá nhân</span><span class="wl-v52-sub">'+keys.length+' ghi chú</span></div><div class="wl-v52-nlist">'+inner+'</div></div>'; } function renderProgressExtras(){ var progBox=document.getElementById("wl-v49-progress-summary"); if(!progBox)return; var wrap=document.getElementById("wl-v52-prog-extra"); if(!wrap){ wrap=document.createElement("div"); wrap.id="wl-v52-prog-extra"; wrap.className="wl-v52-wrap"; progBox.appendChild(wrap); wrap.addEventListener("click",function(e){ var del=e.target.closest(".wl-v52-ndel"); if(!del)return; var qid=del.getAttribute("data-del"); var all=loadJson(NOTE_KEY,{}); delete all[qid]; saveJson(NOTE_KEY,all); renderProgressExtras(); }); } wrap.innerHTML=buildHeatmapHtml()+buildNotesHubHtml(); } function fact(n){n=Math.round(n);if(n<0||n>170)return NaN;var r=1;for(var i=2;i<=n;i++)r*=i;return r;} function comb(n,k){n=Math.round(n);k=Math.round(k);if(k<0||k>n)return 0;if(k>n-k)k=n-k;var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);} function perm(n,k){n=Math.round(n);k=Math.round(k);if(k<0||k>n)return 0;var r=1;for(var i=0;i<k;i++)r*=(n-i);return Math.round(r);} function evalMathExpr(raw){ var expr=String(raw||"").trim().replace(/,/g,"."); if(!expr)return ""; if(!/^[0-9+\-*/^().,\sA-Za-z_!]+$/.test(expr))return "Biểu thức không hợp lệ"; expr=expr.replace(/(\d+)!/g,"fact($1)").replace(/\^/g,"**"); var allowed={C:1,A:1,P:1,fact:1,sqrt:1,abs:1,sin:1,cos:1,tan:1,log:1,ln:1,pi:1,e:1,round:1}; var ids=expr.match(/[A-Za-z_]+/g)||[]; for(var i=0;i<ids.length;i++){if(!allowed[ids[i]])return "Hàm không hỗ trợ: "+ids[i];} try{ var fn=new Function("C","A","P","fact","sqrt","abs","sin","cos","tan","log","ln","pi","e","round","return ("+expr+");"); var val=fn(comb,perm,perm,fact,Math.sqrt,Math.abs,Math.sin,Math.cos,Math.tan,Math.log10,Math.log,Math.PI,Math.E,Math.round); if(typeof val!=="number"||!isFinite(val))return "Không xác định"; return String(Math.round(val*1e6)/1e6); }catch(err){return "Lỗi cú pháp";} } function setupMiniCalculator(){ var bar=document.querySelector("#view-exam .exam-header-actions, #view-exam .exam-topbar-right, .exam-header .header-actions"); if(!bar){ var fsBtn=Array.prototype.slice.call(document.querySelectorAll("#view-exam button, header button")).filter(function(b){return /Bảng nháp/i.test(b.textContent||"");})[0]; if(fsBtn)bar=fsBtn.parentNode; } if(!bar||document.getElementById("wl-v52-calc-btn"))return; var btn=document.createElement("button"); btn.id="wl-v52-calc-btn"; btn.type="button"; btn.className="btn btn-secondary btn-sm wl-v52-cbtn"; btn.textContent="Máy tính"; bar.insertBefore(btn,bar.firstChild); btn.addEventListener("click",function(){ var pop=document.getElementById("wl-v52-calc-pop"); if(pop){pop.classList.toggle("hidden");return;} pop=document.createElement("div"); pop.id="wl-v52-calc-pop"; pop.className="wl-v52-calc"; pop.innerHTML='<div class="wl-v52-chead"><span>Máy tính nhanh</span><button type="button" class="wl-v52-cclose">Đóng</button></div><input type="text" id="wl-v52-cinp" class="wl-v52-cinp" placeholder="vd: C(24,3), sqrt(96), 756-36*pi, 5!"/><div class="wl-v52-cquick"><button type="button" data-ins="C(,)">C(n,k)</button><button type="button" data-ins="A(,)">A(n,k)</button><button type="button" data-ins="sqrt()">√</button><button type="button" data-ins="pi">π</button><button type="button" data-ins="^">x^y</button><button type="button" data-ins="ln()">ln</button></div><div class="wl-v52-cres-row"><span id="wl-v52-cres" class="wl-v52-cres">= 0</span><button type="button" id="wl-v52-ccopy" class="wl-v52-ccopy">Chép</button></div>'; document.body.appendChild(pop); var inp=document.getElementById("wl-v52-cinp"),res=document.getElementById("wl-v52-cres"); function calcNow(){var out=evalMathExpr(inp.value);res.textContent=out?("= "+out):"= 0";res.setAttribute("data-val",out||"");} inp.addEventListener("input",calcNow); inp.addEventListener("keydown",function(ev){if(ev.key==="Enter"){ev.preventDefault();calcNow();}}); pop.querySelector(".wl-v52-cclose").addEventListener("click",function(){pop.classList.add("hidden");}); pop.querySelectorAll(".wl-v52-cquick button").forEach(function(qb){qb.addEventListener("click",function(){inp.value+=(qb.getAttribute("data-ins")||"");inp.focus();calcNow();});}); document.getElementById("wl-v52-ccopy").addEventListener("click",function(){var v=res.getAttribute("data-val")||"";if(v&&navigator.clipboard){navigator.clipboard.writeText(v).then(function(){var cp=document.getElementById("wl-v52-ccopy");cp.textContent="Đã chép";setTimeout(function(){cp.textContent="Chép";},1200);});}}); inp.focus(); }); } App.registerHook("afterRenderHome",function(){setTimeout(renderProgressExtras,240);}); App.registerHook("afterRenderExam",function(){setTimeout(setupMiniCalculator,190);}); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-2-heatmap-calc-notes-js]", wlErr); }

/* === patch-v5-3-nav-filter-js (v5.3) — Bộ lọc Bảng câu hỏi thông minh (Tất cả / Chưa làm / Đánh dấu + Nút nhảy tới câu chưa làm tiếp theo) & Hình SVG đề Toán 11 THPT Trần Khai Nguyên - Lê Trọng Tấn === */
try {
(function(App){ if(!App||window.__wl_patch_v53_loaded)return; window.__wl_patch_v53_loaded=true; var SVGS={ "tkn11-p2-1":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 150" width="255" height="142"><line x1="20" y1="118" x2="252" y2="118" stroke="currentColor" stroke-width="1.5"/><line x1="36" y1="20" x2="36" y2="132" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,3"/><path d="M 36 118 Q 134 -18 232 118" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.2"/><line x1="134" y1="50" x2="134" y2="118" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="36" cy="118" r="3.2" fill="#10b981"/><circle cx="232" cy="118" r="3.2" fill="#10b981"/><circle cx="134" cy="50" r="3.5" fill="#f59e0b"/><text x="24" y="132" fill="currentColor" font-size="10" font-weight="bold">O(0)</text><text x="218" y="132" fill="#10b981" font-size="10" font-weight="bold">A(8π ≈ 25,1m)</text><text x="108" y="42" fill="#f59e0b" font-size="10" font-weight="bold">h_max = 3,9m</text></svg></div>', "tkn11-p2-3":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 260 180" width="245" height="170"><line x1="126" y1="18" x2="34" y2="136" stroke="currentColor" stroke-width="1.6"/><line x1="126" y1="18" x2="148" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="126" y1="18" x2="226" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="34" y1="136" x2="148" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="148" y1="164" x2="226" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="34" y1="136" x2="226" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><polygon points="176,73 187,146 116,131 95,58" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.8"/><circle cx="176" cy="73" r="3" fill="#10b981"/><circle cx="187" cy="146" r="3" fill="#10b981"/><circle cx="116" cy="131" r="3" fill="#f59e0b"/><circle cx="95" cy="58" r="3" fill="#f59e0b"/><text x="122" y="13" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="20" y="140" fill="currentColor" font-size="11">D</text><text x="145" y="176" fill="currentColor" font-size="11">B</text><text x="232" y="132" fill="currentColor" font-size="11">C</text><text x="182" y="72" fill="#10b981" font-size="10" font-weight="bold">I</text><text x="193" y="152" fill="#10b981" font-size="10" font-weight="bold">J</text><text x="108" y="144" fill="#f59e0b" font-size="10" font-weight="bold">K</text><text x="80" y="57" fill="#f59e0b" font-size="10" font-weight="bold">L</text></svg></div>', "tkn11-p4-2":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 182" width="255" height="172"><line x1="62" y1="22" x2="210" y2="22" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="128" y1="22" x2="32" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="128" y1="22" x2="232" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="128" y1="22" x2="82" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="128" y1="22" x2="182" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="32" y1="128" x2="232" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="32" y1="128" x2="82" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="82" y1="164" x2="182" y2="164" stroke="currentColor" stroke-width="1.6"/><line x1="182" y1="164" x2="232" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="32" y1="128" x2="182" y2="164" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="232" y1="128" x2="82" y2="164" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="132" y1="152" x2="97" y2="117" stroke="#10b981" stroke-width="2.1"/><circle cx="132" cy="152" r="3.2" fill="#10b981"/><circle cx="97" cy="117" r="3.2" fill="#f59e0b"/><text x="124" y="16" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="214" y="25" fill="#38bdf8" font-size="10" font-weight="bold">d // AB</text><text x="18" y="132" fill="currentColor" font-size="11">A</text><text x="237" y="132" fill="currentColor" font-size="11">B</text><text x="186" y="172" fill="currentColor" font-size="11">C</text><text x="68" y="172" fill="currentColor" font-size="11">D</text><text x="136" y="163" fill="#10b981" font-size="10" font-weight="bold">O</text><text x="82" y="115" fill="#f59e0b" font-size="10" font-weight="bold">E</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); var navFilter="all"; function setupNavigatorFilter(){ var navPanel=document.querySelector("#view-exam .question-nav-panel, #view-exam .exam-sidebar, #question-nav-grid"); var grid=document.getElementById("question-nav-grid")||(navPanel&&navPanel.querySelector(".nav-grid,.question-nav-grid")); if(!grid)return; var host=grid.parentNode; var cards=Array.prototype.slice.call(document.querySelectorAll("#questions-container .question-card")); var btns=Array.prototype.slice.call(grid.querySelectorAll("button,.nav-btn,.q-nav-item")); if(!cards.length||!btns.length)return; var unreadCnt=0,flagCnt=0; cards.forEach(function(c,i){ var done=false; if(c.querySelector("input[type='radio']:checked,input[type='checkbox']:checked"))done=true; else{ var inp=c.querySelector("input[type='text'],input[type='number'],textarea"); if(inp&&String(inp.value||"").trim()!=="")done=true; } var flagged=!!c.querySelector(".flag-btn.flagged,.wl-flag-btn.flagged"); if(!done)unreadCnt++; if(flagged)flagCnt++; var nb=btns[i]; if(nb){ nb.setAttribute("data-wl-done",done?"1":"0"); nb.setAttribute("data-wl-flag",flagged?"1":"0"); } }); var bar=document.getElementById("wl-v53-nav-bar"); if(!bar){ bar=document.createElement("div"); bar.id="wl-v53-nav-bar"; bar.className="wl-v53-nav-bar"; host.insertBefore(bar,grid); bar.addEventListener("click",function(e){ var b=e.target.closest(".wl-v53-nbtn"); if(!b)return; navFilter=b.getAttribute("data-nf")||"all"; setupNavigatorFilter(); }); } bar.innerHTML='<button type="button" class="wl-v53-nbtn'+(navFilter==="all"?' active':'')+'" data-nf="all">Tất cả ('+cards.length+')</button><button type="button" class="wl-v53-nbtn'+(navFilter==="unanswered"?' active':'')+'" data-nf="unanswered">Chưa làm ('+unreadCnt+')</button><button type="button" class="wl-v53-nbtn'+(navFilter==="flagged"?' active':'')+'" data-nf="flagged">Đánh dấu ('+flagCnt+')</button>'; btns.forEach(function(nb){ var d=nb.getAttribute("data-wl-done")==="1"; var f=nb.getAttribute("data-wl-flag")==="1"; var dim=(navFilter==="unanswered"&&d)||(navFilter==="flagged"&&!f); nb.classList.toggle("wl-v53-dim",dim); }); var jmp=document.getElementById("wl-v53-jump-btn"); if(!jmp){ jmp=document.createElement("button"); jmp.id="wl-v53-jump-btn"; jmp.type="button"; jmp.className="wl-v53-jump"; host.appendChild(jmp); jmp.addEventListener("click",function(){ var allCards=Array.prototype.slice.call(document.querySelectorAll("#questions-container .question-card")); for(var k=0;k<allCards.length;k++){ var c=allCards[k]; var isDone=!!c.querySelector("input[type='radio']:checked,input[type='checkbox']:checked"); if(!isDone){ var inp=c.querySelector("input[type='text'],input[type='number'],textarea"); if(inp&&String(inp.value||"").trim()!=="")isDone=true; } if(!isDone){ c.scrollIntoView({behavior:"smooth",block:"center"}); return; } } }); } jmp.textContent=unreadCnt>0?("Tới câu chưa làm tiếp theo ("+unreadCnt+" câu)"):"Đã điền đủ tất cả các câu"; jmp.disabled=(unreadCnt===0); var qCont=document.getElementById("questions-container"); if(qCont&&!qCont.__v53bound){ qCont.__v53bound=true; qCont.addEventListener("change",function(){setTimeout(setupNavigatorFilter,30);}); qCont.addEventListener("input",function(){setTimeout(setupNavigatorFilter,30);}); qCont.addEventListener("click",function(ev){ if(ev.target.closest(".flag-btn,.wl-flag-btn"))setTimeout(setupNavigatorFilter,40); }); } } App.registerHook("afterRenderHome",injectSvgs); App.registerHook("afterRenderExam",function(){ injectSvgs(); navFilter="all"; setTimeout(setupNavigatorFilter,210); }); App.registerHook("afterRenderResult",injectSvgs); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-3-nav-filter-js]", wlErr); }

/* === patch-v5-4-ebbinghaus-casio-js (v5.4) — Nhắc hạn ôn câu sai theo chu kỳ nhớ Ebbinghaus (Hộp 1 ôn ngay, Hộp 2 sau 2 ngày, Hộp 3 sau 4 ngày), Gợi ý mẹo kiểm tra nhanh bằng máy tính cầm tay ở màn hình kết quả & Hình SVG đề THPT Bùi Thị Xuân - Thủ Đức (Đề 08) === */
try {
(function(App){ if(!App||window.__wl_patch_v54_loaded)return; window.__wl_patch_v54_loaded=true; var SVGS={ "btx12-p1-9":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 250 175" width="235" height="165"><line x1="60" y1="20" x2="60" y2="128" stroke="#f59e0b" stroke-width="1.8"/><line x1="60" y1="20" x2="205" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="60" y1="20" x2="136" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="60" y1="128" x2="205" y2="128" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/><line x1="60" y1="128" x2="136" y2="162" stroke="currentColor" stroke-width="1.6"/><line x1="136" y1="162" x2="205" y2="128" stroke="currentColor" stroke-width="1.6"/><line x1="60" y1="128" x2="176" y2="106" stroke="#10b981" stroke-width="1.8"/><line x1="176" y1="106" x2="136" y2="162" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,2"/><circle cx="176" cy="106" r="3.2" fill="#10b981"/><text x="48" y="16" fill="#f59e0b" font-size="11" font-weight="bold">S</text><text x="44" y="132" fill="currentColor" font-size="11">A</text><text x="210" y="132" fill="currentColor" font-size="11">B</text><text x="132" y="174" fill="currentColor" font-size="11">C</text><text x="182" y="102" fill="#10b981" font-size="10" font-weight="bold">H</text></svg></div>', "btx12-p3-1":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 270 160" width="255" height="150"><line x1="20" y1="108" x2="250" y2="108" stroke="currentColor" stroke-width="1.6"/><line x1="62" y1="46" x2="62" y2="108" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="62" y1="108" x2="62" y2="148" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="2,2"/><line x1="210" y1="34" x2="210" y2="108" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="62" y1="148" x2="210" y2="34" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="62" y1="46" x2="128" y2="108" stroke="#f59e0b" stroke-width="1.7"/><line x1="128" y1="108" x2="210" y2="34" stroke="#38bdf8" stroke-width="1.7"/><circle cx="62" cy="46" r="3.5" fill="#f59e0b"/><circle cx="62" cy="148" r="3" fill="#f59e0b"/><circle cx="210" cy="34" r="3.5" fill="#38bdf8"/><circle cx="128" cy="108" r="3.8" fill="#10b981"/><text x="26" y="38" fill="#f59e0b" font-size="10" font-weight="bold">E(0;10;20)</text><text x="26" y="155" fill="#f59e0b" font-size="9">E\'(đối xứng)</text><text x="172" y="26" fill="#38bdf8" font-size="10" font-weight="bold">F(0;19;25)</text><text x="102" y="124" fill="#10b981" font-size="10" font-weight="bold">Trạm M(0;14;0)</text></svg></div>', "btx12-p3-3":'<div style="margin:10px 0;text-align:center"><svg class="geo-svg" viewBox="0 0 260 165" width="245" height="155"><line x1="42" y1="138" x2="236" y2="138" stroke="currentColor" stroke-width="1.6"/><line x1="42" y1="138" x2="42" y2="18" stroke="currentColor" stroke-width="1.6"/><line x1="42" y1="36" x2="212" y2="138" stroke="#38bdf8" stroke-width="2"/><line x1="42" y1="78" x2="92" y2="78" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,3"/><line x1="92" y1="78" x2="92" y2="138" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,3"/><circle cx="42" cy="36" r="3.2" fill="#38bdf8"/><circle cx="212" cy="138" r="3.2" fill="#38bdf8"/><circle cx="92" cy="78" r="3.6" fill="#10b981"/><text x="28" y="152" fill="currentColor" font-size="10" font-weight="bold">O</text><text x="206" y="152" fill="#38bdf8" font-size="10" font-weight="bold">A (OE)</text><text x="25" y="38" fill="#38bdf8" font-size="10" font-weight="bold">B (OD)</text><text x="98" y="74" fill="#10b981" font-size="10" font-weight="bold">M(125m; 1km)</text></svg></div>' }; function injectSvgs(){ var exs=App.getExams?App.getExams():[]; exs.forEach(function(ex){ if(!ex||!ex.questions)return; ["part1","part2","part3","part4"].forEach(function(p){ (ex.questions[p]||[]).forEach(function(q){ if(q&&SVGS[q.id]&&q.content.indexOf("geo-svg")===-1)q.content+=SVGS[q.id]; }); }); }); } injectSvgs(); var LK="toan_thpt_leitner_box_v1"; var CASIO_TIPS=[ {re:/\\lim|\blim\b|giới hạn/i,tip:"Mẹo thử máy tính: Nhập biểu thức vào máy rồi bấm CALC với $x = 10^6$ (khi $x\\to +\\infty$) hoặc $x = x_0 + 10^{-6}$ (khi $x\\to x_0$) để đối chiếu nhanh kết quả."}, {re:/nguyên hàm|F\(x\)/i,tip:"Mẹo thử máy tính: Dùng phím đạo hàm $\\frac{\\mathrm{d}}{\\mathrm{d}x}(F(x))\\big|_{x=1{,}2}$ trừ đi $f(1{,}2)$, đáp án nào cho kết quả $\\approx 0$ và khớp $F(x_0)$ là đúng."}, {re:/tích phân|\\int|diện tích hình phẳng|tròn xoay/i,tip:"Mẹo thử máy tính: Bấm trực tiếp phím tích phân $\\int_a^b$ trên máy tính cầm tay để kiểm tra lại kết quả rút gọn tay."}, {re:/giá trị lớn nhất|giá trị nhỏ nhất|cực đại|cực tiểu|lợi nhuận/i,tip:"Mẹo thử máy tính: Dùng chế độ TABLE (Menu 8) quét $f(x)$ trên đoạn $[a; b]$ với bước nhảy $\\text{Step} = \\frac{b-a}{20}$ để khóa nhanh vùng đạt GTLN / GTNN."}, {re:/phương trình lượng giác|nghiệm của phương trình|\\log_2|3\^\{/i,tip:"Mẹo thử máy tính: Thay nghiệm tìm được vào vế trái trừ vế phải rồi bấm CALC để xác nhận bằng $0$ và kiểm tra điều kiện xác định."} ]; function updateLeitnerDueBadge(){ var store={}; try{store=JSON.parse(localStorage.getItem(LK)||"{}")||{};}catch(e){} var now=Date.now(),day=86400000,total=0,due=0; Object.keys(store).forEach(function(qid){ var it=store[qid]; if(!it)return; total++; var box=Number(it.box||1); var last=it.updatedAt||it.lastReviewedAt||0; var tLast=last?new Date(last).getTime():0; var waitDays=box===1?0:(box===2?2:4); if(!tLast||((now-tLast)/day)>=waitDays)due++; }); var btns=Array.prototype.slice.call(document.querySelectorAll("button,.leitner-btn")).filter(function(b){return /Ôn câu đã sai/i.test(b.textContent||"");}); btns.forEach(function(btn){ var old=btn.querySelector(".wl-v54-due"); if(old)old.remove(); if(total>0){ var sp=document.createElement("span"); sp.className="wl-v54-due"+(due>0?" has-due":""); sp.textContent=due>0?(due+" cần ôn"):("Đủ "+total); sp.title="Nhắc ôn theo chu kỳ nhớ: Hộp 1 (ôn ngay), Hộp 2 (sau 2 ngày), Hộp 3 (sau 4 ngày)"; btn.appendChild(sp); } }); } function attachCasioCheckTips(){ var cont=document.getElementById("result-solutions-container")||document.getElementById("view-result"); if(!cont)return; var cards=cont.querySelectorAll(".solution-item,.result-question-card,.question-card"); cards.forEach(function(card){ if(card.querySelector(".wl-v54-casio"))return; var qText=((card.querySelector(".question-content")||{}).innerHTML||card.innerHTML||""); var found=null; for(var i=0;i<CASIO_TIPS.length;i++){if(CASIO_TIPS[i].re.test(qText)){found=CASIO_TIPS[i].tip;break;}} if(!found)return; var sol=card.querySelector(".solution-box,.explanation-box,.solution-content")||card; var div=document.createElement("div"); div.className="wl-v54-casio"; div.innerHTML=found; var ref=card.querySelector(".wl-h-reflect"); if(ref&&ref.parentNode===card)card.insertBefore(div,ref); else sol.appendChild(div); if(App.renderLatex)App.renderLatex(div); }); } App.registerHook("afterRenderHome",function(){ injectSvgs(); setTimeout(updateLeitnerDueBadge,220); }); App.registerHook("afterRenderExam",injectSvgs); App.registerHook("afterRenderResult",function(){ injectSvgs(); setTimeout(attachCasioCheckTips,180); setTimeout(updateLeitnerDueBadge,220); }); })(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-4-ebbinghaus-casio-js]", wlErr); }

/* === patch-v5-5-precision-math-svg-js (v5.5) — Mở rộng Sổ tay Công thức 9+ (+7 chuyên đề nâng cao) & Bộ vẽ Hình Toán học chính xác trong lời giải: Đồ thị bậc 2-3-4 trên trục Oxy, Mô hình Mặt cầu 3D có đổ bóng/thiết diện & Khối không gian 3D xoay 2 trục === */
try {
(function(App){
  if(!App||window.__wl_patch_v55_loaded)return;
  window.__wl_patch_v55_loaded=true;

  var EXTRA_FORMULAS=[
    {cat:"xs9",tag:"ham sinh generating function chon sach chia phan chan tren",title:"Hàm sinh (Bài toán chọn phần tử có chặn trên)",body:"Mỗi nhóm được chọn từ $a$ đến $b$ vật ứng với đa thức $(x^a + x^{a+1} + \\dots + x^b) = x^a\\dfrac{1 - x^{b-a+1}}{1 - x}$.<br>• Số cách chọn tổng $n$ vật là hệ số của $x^n$ trong tích các đa thức.<br>• Khai triển nhanh: $\\dfrac{1}{(1-x)^k} = \\sum_{m=0}^{\\infty} C_{m+k-1}^{k-1} x^m$."},
    {cat:"xs9",tag:"xep vong tron xen ke nam nu hoan vi lap",title:"Xếp vòng tròn, Xen kẽ & Hoán vị lặp",body:"• <b>Xếp $n$ vật trên vòng tròn</b> (không phân biệt xoay): $(n-1)!$ cách.<br>• <b>Hoán vị lặp</b> gồm $k$ loại với số lượng $n_1, n_2, \\dots, n_k$: $\\dfrac{n!}{n_1!\\,n_2!\\cdots n_k!}$.<br>• <b>Xếp $n$ nam và $m$ nữ sao cho không $2$ nữ kề nhau</b> ($m \\le n+1$): xếp $n$ nam ($n!$) tạo $n+1$ khe trống, xếp $m$ nữ vào $A_{n+1}^m$ cách."},
    {cat:"hs",tag:"ham trung phuong bac 4 cuc tri tam giac vuong can deu",title:"Hàm trùng phương $y = ax^4 + bx^2 + c$ ($a \\ne 0$)",body:"• Có <b>3 cực trị</b> $\\Leftrightarrow ab < 0$; có <b>1 cực trị</b> $\\Leftrightarrow ab \\ge 0$.<br>• 3 điểm cực trị $A(0;c)$, $B, C\\left(\\pm\\sqrt{-\\frac{b}{2a}}; c - \\frac{b^2}{4a}\\right)$ luôn tạo tam giác cân tại $A$.<br>• Tam giác $ABC$ <b>vuông cân</b> $\\Leftrightarrow b^3 + 8a = 0$; tam giác <b>đều</b> $\\Leftrightarrow b^3 + 24a = 0$; diện tích $S_{ABC} = \\sqrt{-\\dfrac{b^5}{32a^3}}$."},
    {cat:"hs",tag:"ham tri tuyet doi so cuc tri |f(x)| f(|x|)",title:"Đếm nhanh số cực trị hàm Trị tuyệt đối",body:"Gọi $m$ là số cực trị của $y = f(x)$, $k$ là số nghiệm bội lẻ của $f(x) = 0$:<br>• Số cực trị của $y = |f(x)|$: <b>$m + k$</b>.<br>• Gọi $p$ là số điểm cực trị dương ($x > 0$) của $f(x)$: số cực trị của $y = f(|x|)$ là <b>$2p + 1$</b>.<br>• Đồ thị $y = |f(x)|$: giữ phần trên $Ox$, lấy đối xứng phần dưới $Ox$ lên trên."},
    {cat:"tp",tag:"tich phan ham chan ham le doi xung simpson chom cau",title:"Tích phân đối xứng, Hàm chẵn/lẻ & Chỏm cầu",body:"• Hàm <b>lẻ</b>: $\\int_{-a}^{a} f(x)\\,\\mathrm{d}x = 0$. Hàm <b>chẵn</b>: $\\int_{-a}^{a} f(x)\\,\\mathrm{d}x = 2\\int_{0}^{a} f(x)\\,\\mathrm{d}x$.<br>• Đổi biến đối xứng: $\\int_{a}^{b} f(x)\\,\\mathrm{d}x = \\int_{a}^{b} f(a+b-x)\\,\\mathrm{d}x$.<br>• <b>Thể tích chỏm cầu</b> (bán kính cầu $R$, cao $h$): $V = \\pi h^2\\left(R - \\dfrac{h}{3}\\right)$.<br>• <b>Công thức Simpson</b> (chính xác cho đa thức bậc $\\le 3$): $\\int_a^b f(x)\\,\\mathrm{d}x = \\dfrac{b-a}{6}\\left[f(a) + 4f\\left(\\dfrac{a+b}{2}\\right) + f(b)\\right]$."},
    {cat:"hh",tag:"khoang cach chan duong cao mat ben goc nhi dien",title:"Khoảng cách từ chân đường cao & Góc nhị diện",body:"Cho $SH \\perp (P)$ và mặt bên $(SAB)$ có giao tuyến $AB \\subset (P)$:<br>• Kẻ $HK \\perp AB$, $HI \\perp SK \\Rightarrow d(H,(SAB)) = HI$ với $\\dfrac{1}{HI^2} = \\dfrac{1}{SH^2} + \\dfrac{1}{HK^2}$.<br>• Góc giữa $(SAB)$ và $(P)$ là $\\widehat{SKH}$ với $\\tan\\widehat{SKH} = \\dfrac{SH}{HK}$.<br>• Dời điểm: nếu $MN$ cắt $(P)$ tại $I$ thì $\\dfrac{d(M,(P))}{d(N,(P))} = \\dfrac{MI}{NI}$."},
    {cat:"hh",tag:"oxyz cuc tri khoang cach ma+mb doi xung mat cau min max",title:"Oxyz: Cực trị Khoảng cách & Mô hình Mặt cầu thực tế",body:"• <b>Tìm $M \\in (P)$ (hoặc $M \\in \\Delta$) để $MA + MB$ nhỏ nhất</b> ($A, B$ cùng phía): lấy $A'$ đối xứng $A$ qua $(P)$ (hoặc $\\Delta$), khi đó $M = A'B \\cap (P)$ và $(MA+MB)_{\\min} = A'B$.<br>• <b>Điểm $M$ chạy trên mặt cầu $(S)(I; R)$</b>: khoảng cách đến điểm $A$ ngoài cầu đạt $\\min = IA - R$, $\\max = IA + R$; khoảng cách đến mặt phẳng $(P)$ không cắt cầu đạt $\\min = d(I,(P)) - R$, $\\max = d(I,(P)) + R$."}
  ];

  function augmentHandbookV55(){
    var bd=document.getElementById("wl-formula-bd"),body=document.getElementById("wl-f-body");
    if(!bd||!body||bd.classList.contains("hidden"))return;
    var grid=body.querySelector(".wl-f-grid-pro");
    if(!grid||grid.getAttribute("data-v55-added")==="1")return;
    var activeBtn=bd.querySelector(".wl-f-cat.active"),cat=activeBtn?(activeBtn.getAttribute("data-cat")||"all"):"all";
    var q=(document.getElementById("wl-f-search")&&document.getElementById("wl-f-search").value||"").trim().toLowerCase();
    var matched=EXTRA_FORMULAS.filter(function(f){
      if(cat!=="all"&&f.cat!==cat)return false;
      if(!q)return true;
      return (f.title+" "+f.body+" "+(f.tag||"")).toLowerCase().indexOf(q)!==-1;
    });
    grid.setAttribute("data-v55-added","1");
    if(!matched.length)return;
    matched.forEach(function(f){
      var div=document.createElement("div");
      div.className="wl-f-card wl-f-card-pro";
      var badge=(f.cat==="xs9"||/9[+]|cực trị|trị tuyệt đối|trùng phương|đối xứng|mặt cầu/i.test(f.title))?'<span class="wl-f-tag9">Chặn điểm 9+</span>':'';
      div.innerHTML='<div class="wl-f-ch"><h4>'+f.title+'</h4>'+badge+'</div><div class="wl-f-cb">'+f.body+'</div>';
      grid.appendChild(div);
    });
    var cntEl=body.querySelector(".wl-f-count");
    if(cntEl){var totalNow=grid.querySelectorAll(".wl-f-card-pro").length;cntEl.textContent="Hiển thị "+totalNow+" mục công thức (đã mở rộng bộ 9+)";}
    if(App.renderLatex)App.renderLatex(grid);
  }

  function parsePolyFromText(raw){
    var s=String(raw||"").replace(/<annotation[^>]*>([^<]*)<[/]annotation>/g," $1 ").replace(/<[^>]+>/g," ");
    var m=s.split(String.fromCharCode(10)).join(" ").match(/(?:y|f[(]x[)])[ ]*=[ ]*([^.,;)]+(?:x[ ]*[234]|x[^a-zA-Z0-9 ]?[234]|x)[^.,;)]*)/i);
    if(!m)return null;
    var expr=m[1].split("\\dfrac").join("frac").split("\\frac").join("frac").split(" ").join("").split(String.fromCharCode(9)).join("").split(String.fromCharCode(10)).join("").replace(/−/g,"-");
    expr=expr.replace(/frac[{](-?[0-9]+)[}][{]([0-9]+)[}]/g,function(_,a,b){return String(Number(a)/Number(b));});
    if(/sin|cos|tan|log|ln|[/]/i.test(expr)||expr.indexOf("e^")!==-1)return null;
    var terms=expr.replace(/-/g,"+-").split("+").filter(Boolean);
    var c4=0,c3=0,c2=0,c1=0,c0=0,hasX=false;
    for(var i=0;i<terms.length;i++){
      var t=terms[i];
      var xIdx=t.indexOf("x");
      if(xIdx!==-1){
        var left=t.slice(0,xIdx),right=t.slice(xIdx+1);
        var coef=left===""?1:(left==="-"?-1:parseFloat(left));
        var deg=1;
        if(right){
          var rm=right.split("^").join("").match(/^[{]?([0-9])[}]?$/);
          if(!rm)return null;
          deg=parseInt(rm[1],10);
        }
        if(isNaN(coef)||deg>4)return null;
        hasX=true;
        if(deg===4)c4+=coef; else if(deg===3)c3+=coef; else if(deg===2)c2+=coef; else if(deg===1)c1+=coef;
      }else if(/^-?[0-9]+([.][0-9]+)?$/.test(t)){
        c0+=parseFloat(t);
      }else{
        return null;
      }
    }
    var degree=c4!==0?4:(c3!==0?3:(c2!==0?2:0));
    if(!hasX||degree<2)return null;
    return {c4:c4,c3:c3,c2:c2,c1:c1,c0:c0,deg:degree};
  }

  function renderExactPolySvg(poly,shadeArea){
    function f(x){return poly.c4*x*x*x*x+poly.c3*x*x*x+poly.c2*x*x+poly.c1*x+poly.c0;}
    function df(x){return 4*poly.c4*x*x*x+3*poly.c3*x*x+2*poly.c2*x*x+poly.c1;}
    var crits=[];
    for(var xi=-5.5;xi<=5.5;xi+=0.05){
      var d1=df(xi),d2=df(xi+0.05);
      if(Math.abs(d1)<1e-6||(d1*d2<0)){
        var lo=xi,hi=xi+0.05;
        for(var b=0;b<14;b++){var mid=(lo+hi)/2;if(df(lo)*df(mid)<=0)hi=mid;else lo=mid;}
        var r=Math.round(((lo+hi)/2)*100)/100;
        if(!crits.some(function(p){return Math.abs(p.x-r)<0.12;}))crits.push({x:r,y:Math.round(f(r)*100)/100});
      }
    }
    var xs=crits.map(function(p){return p.x;}).concat([0]);
    var xMin=Math.max(-6,Math.floor(Math.min.apply(null,xs)-2.2)),xMax=Math.min(6,Math.ceil(Math.max.apply(null,xs)+2.2));
    if(xMax-xMin<5){xMin-=1;xMax+=1;}
    var ys=[];
    for(var s=0;s<=120;s++){var xv=xMin+(xMax-xMin)*(s/120),yv=f(xv);if(Math.abs(yv)<40)ys.push(yv);}
    crits.forEach(function(p){ys.push(p.y);});
    ys.push(0);
    var yMin=Math.min.apply(null,ys),yMax=Math.max.apply(null,ys),padY=Math.max(1.2,(yMax-yMin)*0.18);
    yMin=Math.max(-25,Math.floor(yMin-padY));yMax=Math.min(25,Math.ceil(yMax+padY));
    if(yMax-yMin<4){yMin-=1;yMax+=1;}
    var W=320,H=210,ML=28,MR=16,MT=16,MB=24;
    function tx(x){return ML+((x-xMin)/(xMax-xMin))*(W-ML-MR);}
    function ty(y){return H-MB-((y-yMin)/(yMax-yMin))*(H-MT-MB);}
    var grid="",ticks="",xStep=(xMax-xMin)>8?2:1,yStep=(yMax-yMin)>14?4:((yMax-yMin)>8?2:1);
    for(var gx=Math.ceil(xMin);gx<=Math.floor(xMax);gx+=xStep){
      var px=tx(gx).toFixed(1);
      grid+='<line x1="'+px+'" y1="'+MT+'" x2="'+px+'" y2="'+(H-MB)+'" stroke="currentColor" opacity="0.12" stroke-width="1"/>';
      if(gx!==0&&ty(0)>=MT&&ty(0)<=H-MB)ticks+='<text x="'+px+'" y="'+(ty(0)+12).toFixed(1)+'" fill="currentColor" opacity="0.65" font-size="9" text-anchor="middle">'+gx+'</text>';
    }
    for(var gy=Math.ceil(yMin);gy<=Math.floor(yMax);gy+=yStep){
      var py=ty(gy).toFixed(1);
      grid+='<line x1="'+ML+'" y1="'+py+'" x2="'+(W-MR)+'" y2="'+py+'" stroke="currentColor" opacity="0.12" stroke-width="1"/>';
      if(gy!==0&&tx(0)>=ML&&tx(0)<=W-MR)ticks+='<text x="'+(tx(0)-5).toFixed(1)+'" y="'+(Number(py)+3).toFixed(1)+'" fill="currentColor" opacity="0.65" font-size="9" text-anchor="end">'+gy+'</text>';
    }
    var oxY=Math.max(MT,Math.min(H-MB,ty(0))),oyX=Math.max(ML,Math.min(W-MR,tx(0)));
    var axes='<line x1="'+ML+'" y1="'+oxY.toFixed(1)+'" x2="'+(W-MR+4)+'" y2="'+oxY.toFixed(1)+'" stroke="currentColor" stroke-width="1.4"/><line x1="'+oyX.toFixed(1)+'" y1="'+(H-MB)+'" x2="'+oyX.toFixed(1)+'" y2="'+(MT-4)+'" stroke="currentColor" stroke-width="1.4"/><text x="'+(W-MR+2)+'" y="'+(oxY-5).toFixed(1)+'" fill="currentColor" font-size="10" font-weight="bold">x</text><text x="'+(oyX+6).toFixed(1)+'" y="'+(MT+4)+'" fill="currentColor" font-size="10" font-weight="bold">y</text><text x="'+(oyX-7).toFixed(1)+'" y="'+(oxY+11).toFixed(1)+'" fill="currentColor" font-size="9">O</text>';
    var pts=[],shadePts=[];
    for(var k=0;k<=160;k++){
      var xx=xMin+(xMax-xMin)*(k/160),yy=f(xx);
      if(yy>=yMin-1&&yy<=yMax+1){
        var sx=tx(xx).toFixed(1),sy=ty(yy).toFixed(1);
        pts.push(sx+","+sy);
        if(shadeArea&&xx>=Math.max(xMin,-3)&&xx<=Math.min(xMax,3))shadePts.push(sx+","+sy);
      }
    }
    var shadeSvg="";
    if(shadeArea&&shadePts.length>4){
      var firstX=shadePts[0].split(",")[0],lastX=shadePts[shadePts.length-1].split(",")[0];
      shadeSvg='<polygon points="'+firstX+','+oxY.toFixed(1)+' '+shadePts.join(" ")+' '+lastX+','+oxY.toFixed(1)+'" fill="rgba(56,189,248,0.18)"/>';
    }
    var dots=crits.filter(function(p){return p.y>=yMin&&p.y<=yMax;}).map(function(p){
      var cx=tx(p.x).toFixed(1),cy=ty(p.y).toFixed(1);
      return '<line x1="'+cx+'" y1="'+cy+'" x2="'+cx+'" y2="'+oxY.toFixed(1)+'" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/><line x1="'+cx+'" y1="'+cy+'" x2="'+oyX.toFixed(1)+'" y2="'+cy+'" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3,2" opacity="0.7"/><circle cx="'+cx+'" cy="'+cy+'" r="3.4" fill="#f59e0b"/><text x="'+(Number(cx)+5)+'" y="'+(Number(cy)-5)+'" fill="#f59e0b" font-size="9.5" font-weight="bold">('+p.x+'; '+p.y+')</text>';
    }).join("");
    return '<div class="wl-v55-fig"><div class="wl-v55-cap">Đồ thị bậc '+poly.deg+' vẽ chính xác trên hệ trục Oxy</div><svg class="geo-svg" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">'+grid+axes+ticks+shadeSvg+'<polyline fill="none" stroke="#38bdf8" stroke-width="2.2" points="'+pts.join(" ")+'"/>'+dots+'</svg></div>';
  }

  function renderSphereSvg(raw){
    var s=String(raw||""),isCut=/giao tuyến|cắt mặt phẳng|thiết diện|bán kính đường tròn/i.test(s),gradId="wlSph"+Math.floor(Math.random()*1e6),R=64,cx=140,cy=96,cutSvg="";
    if(isCut){
      var dPx=34,rPx=Math.round(Math.sqrt(R*R-dPx*dPx)),planeY=cy+dPx;
      cutSvg='<polygon points="'+(cx-95)+','+(planeY+16)+' '+(cx+75)+','+(planeY+16)+' '+(cx+102)+','+(planeY-16)+' '+(cx-68)+','+(planeY-16)+'" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.3"/><ellipse cx="'+cx+'" cy="'+planeY+'" rx="'+rPx+'" ry="'+Math.round(rPx*0.32)+'" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1.8"/><line x1="'+cx+'" y1="'+cy+'" x2="'+cx+'" y2="'+planeY+'" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="3,2"/><line x1="'+cx+'" y1="'+planeY+'" x2="'+(cx+rPx)+'" y2="'+planeY+'" stroke="#10b981" stroke-width="1.8"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+rPx)+'" y2="'+planeY+'" stroke="#38bdf8" stroke-width="1.7"/><rect x="'+cx+'" y="'+(planeY-7)+'" width="7" height="7" fill="none" stroke="#f59e0b" stroke-width="1.1"/><circle cx="'+cx+'" cy="'+planeY+'" r="3" fill="#10b981"/><circle cx="'+(cx+rPx)+'" cy="'+planeY+'" r="3" fill="#38bdf8"/><text x="'+(cx-16)+'" y="'+(cy+19)+'" fill="#f59e0b" font-size="10" font-weight="bold">d</text><text x="'+(cx+rPx/2-4)+'" y="'+(planeY+12)+'" fill="#10b981" font-size="10" font-weight="bold">r</text><text x="'+(cx+rPx/2+6)+'" y="'+(cy+16)+'" fill="#38bdf8" font-size="10" font-weight="bold">R</text><text x="'+(cx-12)+'" y="'+(planeY+12)+'" fill="#10b981" font-size="10" font-weight="bold">H</text><text x="'+(cx+76)+'" y="'+(planeY+12)+'" fill="#38bdf8" font-size="10">(P)</text>';
    }else{
      cutSvg='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+52)+'" y2="'+(cy-36)+'" stroke="#38bdf8" stroke-width="1.8"/><circle cx="'+(cx+52)+'" cy="'+(cy-36)+'" r="3.2" fill="#38bdf8"/><text x="'+(cx+26)+'" y="'+(cy-22)+'" fill="#38bdf8" font-size="10" font-weight="bold">R</text><text x="'+(cx+57)+'" y="'+(cy-34)+'" fill="#38bdf8" font-size="10" font-weight="bold">M</text>';
    }
    return '<div class="wl-v55-fig"><div class="wl-v55-cap">'+(isCut?'Mô hình Mặt cầu (S) cắt Mặt phẳng (P): r = √(R² − d²)':'Mô hình Mặt cầu tâm I, bán kính R trong không gian Oxyz')+'</div><svg class="geo-svg" viewBox="0 0 280 185" width="270" height="178"><defs><radialGradient id="'+gradId+'" cx="36%" cy="32%" r="68%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.24"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0.06"/></radialGradient></defs><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#'+gradId+')" stroke="currentColor" stroke-width="1.6"/><path d="M '+(cx-R)+' '+cy+' A '+R+' 20 0 0 0 '+(cx+R)+' '+cy+'" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7"/><path d="M '+(cx-R)+' '+cy+' A '+R+' 20 0 0 1 '+(cx+R)+' '+cy+'" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.45"/>'+cutSvg+'<circle cx="'+cx+'" cy="'+cy+'" r="3.4" fill="#f59e0b"/><text x="'+(cx-12)+'" y="'+(cy-6)+'" fill="#f59e0b" font-size="11" font-weight="bold">I</text></svg></div>';
  }

  function getEnhancedSolid(qText){
    var s=String(qText||"");
    if(/chóp cụt/i.test(s))return {name:"Khối chóp cụt tứ giác đều",pts:[{l:"A",x:-1.25,y:-1.25,z:-0.9},{l:"B",x:1.25,y:-1.25,z:-0.9},{l:"C",x:1.25,y:1.25,z:-0.9},{l:"D",x:-1.25,y:1.25,z:-0.9},{l:"A'",x:-0.65,y:-0.65,z:0.95},{l:"B'",x:0.65,y:-0.65,z:0.95},{l:"C'",x:0.65,y:0.65,z:0.95},{l:"D'",x:-0.65,y:0.65,z:0.95}],edges:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],faces:[[4,5,6,7],[0,1,2,3]]};
    if(/lăng trụ/i.test(s))return {name:"Lăng trụ tam giác ABC.A'B'C'",pts:[{l:"A",x:-1.1,y:-0.8,z:-0.95},{l:"B",x:1.2,y:-0.6,z:-0.95},{l:"C",x:0.1,y:1.1,z:-0.95},{l:"A'",x:-0.8,y:-0.6,z:1.0},{l:"B'",x:1.5,y:-0.4,z:1.0},{l:"C'",x:0.4,y:1.3,z:1.0}],edges:[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],faces:[[0,1,2],[3,4,5]]};
    if(/lập phương|hình hộp/i.test(s))return {name:"Hình hộp / Lập phương ABCD.A'B'C'D'",pts:[{l:"A",x:-1,y:-1,z:-0.95},{l:"B",x:1,y:-1,z:-0.95},{l:"C",x:1,y:1,z:-0.95},{l:"D",x:-1,y:1,z:-0.95},{l:"A'",x:-1,y:-1,z:0.95},{l:"B'",x:1,y:-1,z:0.95},{l:"C'",x:1,y:1,z:0.95},{l:"D'",x:-1,y:1,z:0.95}],edges:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],faces:[[4,5,6,7]]};
    if(/S[.]ABC|tứ diện/i.test(s)){var saPerp=/SA[ ]*⊥|vuông góc/i.test(s)||s.indexOf("perp")!==-1;return {name:saPerp?"Hình chóp S.ABC (SA ⊥ đáy)":"Tứ diện / Chóp S.ABC",pts:[{l:"S",x:saPerp?-1.1:0,y:saPerp?-0.7:0,z:1.3},{l:"A",x:-1.1,y:-0.7,z:-0.9},{l:"B",x:1.2,y:-0.6,z:-0.9},{l:"C",x:0.1,y:1.2,z:-0.9}],edges:[[0,1],[0,2],[0,3],[1,2],[2,3],[3,1]],faces:[[1,2,3]]};}
    return {name:"Hình chóp tứ giác S.ABCD",pts:[{l:"S",x:0,y:0,z:1.35},{l:"A",x:-1.15,y:-0.9,z:-0.9},{l:"B",x:1.15,y:-0.9,z:-0.9},{l:"C",x:1.05,y:0.9,z:-0.9},{l:"D",x:-1.05,y:0.9,z:-0.9}],edges:[[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1],[1,3],[2,4]],faces:[[1,2,3,4]]};
  }

  function renderSolidProSvg(solid,azDeg,elDeg){
    var az=azDeg*Math.PI/180,el=elDeg*Math.PI/180,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
    var proj=solid.pts.map(function(p){var rx=p.x*ca-p.y*sa,ry=p.x*sa+p.y*ca;return {l:p.l,X:Math.round(140+rx*56),Y:Math.round(96+(ry*se-p.z*ce)*56),depth:ry*ce+p.z*se};});
    var facesHtml=(solid.faces||[]).map(function(fc){return '<polygon points="'+fc.map(function(i){return proj[i].X+","+proj[i].Y;}).join(" ")+'" fill="rgba(56,189,248,0.11)" stroke="none"/>';}).join("");
    var edgesHtml=solid.edges.map(function(e){var p1=proj[e[0]],p2=proj[e[1]],back=(p1.depth+p2.depth)<-0.55;return '<line x1="'+p1.X+'" y1="'+p1.Y+'" x2="'+p2.X+'" y2="'+p2.Y+'" stroke="currentColor" stroke-width="'+(back?"1.2":"1.7")+'"'+(back?' stroke-dasharray="4,3" opacity="0.55"':'')+'/>';}).join("");
    var nodesHtml=proj.map(function(p,i){var col=i===0?"#f59e0b":"#38bdf8";return '<circle cx="'+p.X+'" cy="'+p.Y+'" r="3" fill="'+col+'"/><text x="'+(p.X+5)+'" y="'+(p.Y-4)+'" fill="currentColor" font-size="10.5" font-weight="bold">'+p.l+'</text>';}).join("");
    return '<svg class="geo-svg" viewBox="0 0 280 185" width="270" height="178">'+facesHtml+edgesHtml+nodesHtml+'</svg>';
  }

  function enrichSolutionsWithExactVisuals(){
    var boxes=document.querySelectorAll(".solution-box, .explanation-box");
    boxes.forEach(function(box){
      if(box.querySelector(".wl-v55-fig"))return;
      var card=box.closest(".question-card, .solution-item, .result-question-card");
      if(!card)return;
      var qEl=card.querySelector(".question-content"),qHtml=(qEl&&qEl.innerHTML)||"";
      if(qHtml.indexOf("geo-svg")!==-1)return;
      var poly=parsePolyFromText(qHtml);
      if(poly){
        var shade=/diện tích|hình phẳng|tích phân/i.test(qHtml);
        var wrap=document.createElement("div");wrap.innerHTML=renderExactPolySvg(poly,shade);
        box.insertBefore(wrap.firstChild,box.firstChild);return;
      }
      if(/mặt cầu|đường tròn giao tuyến|tâm I.*bán kính/i.test(qHtml)){
        var wrap2=document.createElement("div");wrap2.innerHTML=renderSphereSvg(qHtml);
        box.insertBefore(wrap2.firstChild,box.firstChild);return;
      }
      if(/hình chóp|lăng trụ|tứ diện|lập phương|hình hộp|chóp cụt/i.test(qHtml)){
        var solid=getEnhancedSolid(qHtml),fig=document.createElement("div");
        fig.className="wl-v55-fig";
        fig.innerHTML='<div class="wl-v55-cap">'+solid.name+' (kéo thanh trượt để đổi góc nhìn 3D)</div><div class="wl-v55-stage">'+renderSolidProSvg(solid,28,26)+'</div><div class="wl-v55-ctrls"><label>Xoay ngang <input type="range" class="wl-v55-az" min="0" max="360" value="28"/></label><label>Góc nhìn cao <input type="range" class="wl-v55-el" min="10" max="65" value="26"/></label></div>';
        var az=fig.querySelector(".wl-v55-az"),el=fig.querySelector(".wl-v55-el"),st=fig.querySelector(".wl-v55-stage");
        function upd(){st.innerHTML=renderSolidProSvg(solid,Number(az.value),Number(el.value));}
        az.addEventListener("input",upd);el.addEventListener("input",upd);
        box.insertBefore(fig,box.firstChild);
      }
    });
  }

  document.addEventListener("click",function(e){
    var b=e.target.closest("button");
    if(b&&(/Sổ tay công thức/i.test(b.textContent||"")||b.classList.contains("wl-f-cat"))){setTimeout(augmentHandbookV55,80);}
  },true);
  if(window.MutationObserver){
    var obs=new MutationObserver(function(){
      var bd=document.getElementById("wl-formula-bd");
      if(bd&&!bd.classList.contains("hidden"))augmentHandbookV55();
    });
    obs.observe(document.body,{childList:true,subtree:true});
  }
  App.registerHook("afterRenderExam",function(){setTimeout(enrichSolutionsWithExactVisuals,220);});
  App.registerHook("afterRenderResult",function(){setTimeout(enrichSolutionsWithExactVisuals,220);});
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-5-precision-math-svg-js]", wlErr); }

/* === patch-v5-6-oxyz-vdc-sidebar-js (v5.6) — Thêm 8 công thức Oxyz 9+ VDC vào Sổ tay (danh mục Oxyz 9+) và kích hoạt Cột bên trái Ôn chuyên biệt 7 chuyên đề ưu tiên câu hay sai === */
try {
(function(App){
  if(!App||window.__wl_patch_v56_loaded)return;
  window.__wl_patch_v56_loaded=true;

  var OXYZ_VDC_FORMULAS=[
    {
      cat:"oxyz9",
      tag:"oxyz tam ty cu cuc tri tong binh phuong do dai vecto min max",
      title:"Oxyz 9+: Tâm tỷ cự (Cực trị tổng bình phương & độ dài vectơ)",
      body:"Xác định tâm tỷ cự $I$ thỏa mãn $\\sum k_i\\overrightarrow{IA_i} = \\vec{0}$ (với $K = \\sum k_i \\ne 0 \\Rightarrow I = \\dfrac{\\sum k_i A_i}{K}$):<br>• <b>Tổng bình phương</b>: $\\sum k_i MA_i^2 = K\\cdot MI^2 + \\sum k_i IA_i^2$ (hằng số $\\sum k_i IA_i^2$ không đổi).<br>&nbsp;&nbsp;– Nếu $K > 0$: đạt $\\min \\Leftrightarrow MI_{\\min}$ ($M$ là hình chiếu của $I$ lên $(P)$ hoặc $\\Delta$).<br>&nbsp;&nbsp;– Nếu $K < 0$: đạt $\\max \\Leftrightarrow MI_{\\min}$.<br>• <b>Độ dài tổng vectơ</b>: $\\left|\\sum k_i\\overrightarrow{MA_i}\\right| = |K|\\cdot MI \\Rightarrow$ đưa trực tiếp về $MI_{\\min}$ hoặc $MI_{\\max}$."
    },
    {
      cat:"oxyz9",
      tag:"oxyz cuc tri khoang cach trong so mat phang chua duong thang",
      title:"Oxyz 9+: Cực trị khoảng cách có trọng số đến $(P)$",
      body:"Xét $T = k_1 d(A,(P)) + k_2 d(B,(P))$ với $A, B$ cùng phía $(P)$:<br>• Chọn $I$ thỏa mãn $k_1\\overrightarrow{IA} + k_2\\overrightarrow{IB} = \\vec{0}$ (chia trong $AB$), khi đó $T = (k_1+k_2)\\,d(I,(P))$.<br>• Nếu $(P)$ quay quanh đường thẳng $d$: $d(I,(P)) \\le d(I,d) = IH$ ($H = \\text{proj}_d(I)$). Đạt $\\max$ khi $(P) \\supset d$ và $\\vec{n}_{(P)} = \\overrightarrow{IH}$.<br>• Nếu $(P)$ đi qua điểm cố định $A_0$: $d(I,(P)) \\le IA_0$. Đạt $\\max$ khi $\\vec{n}_{(P)} = \\overrightarrow{IA_0}$."
    },
    {
      cat:"oxyz9",
      tag:"oxyz mat cau nang cao thiet dien nho nhat tiep dien duong tron tiep diem",
      title:"Oxyz 9+: Thiết diện cầu nhỏ nhất & Đường tròn tiếp điểm",
      body:"Cho mặt cầu $(S)(I; R)$:<br>• <b>$(P) \\supset d$ cắt $(S)$ theo đường tròn bán kính nhỏ nhất</b>: $r = \\sqrt{R^2 - d^2}$ nhỏ nhất $\\Leftrightarrow d(I,(P))_{\\max} = IH$ ($H = \\text{proj}_d(I)$) $\\Rightarrow (P)$ qua $H$ và có $\\vec{n}_{(P)} = \\overrightarrow{IH}$.<br>• <b>Từ $M$ ngoài $(S)$ kẻ các tiếp tuyến đến $(S)$</b>: đường tròn tiếp điểm có tâm $J$ thỏa $\\overrightarrow{IJ} = \\dfrac{R^2}{IM^2}\\overrightarrow{IM}$, bán kính $r = \\dfrac{R\\sqrt{IM^2 - R^2}}{IM}$.<br>• <b>Mặt phẳng chứa đường tròn tiếp điểm</b>: $(x_M-x_I)(x-x_I)+(y_M-y_I)(y-y_I)+(z_M-z_I)(z-z_I)=R^2$."
    },
    {
      cat:"oxyz9",
      tag:"oxyz ba mat phang vuong goc chum mat cau giao tuyen",
      title:"Oxyz 9+: 3 Mặt phẳng vuông góc & Chùm mặt cầu",
      body:"• <b>3 mặt phẳng đôi một vuông góc qua điểm $A$ cắt $(S)(I; R)$</b> theo 3 đường tròn bán kính $r_1, r_2, r_3$:<br>&nbsp;&nbsp;$d_1^2 + d_2^2 + d_3^2 = IA^2 \\Rightarrow r_1^2 + r_2^2 + r_3^2 = 3R^2 - IA^2$.<br>&nbsp;&nbsp;Tổng diện tích 3 thiết diện luôn không đổi: $S_1 + S_2 + S_3 = \\pi(3R^2 - IA^2)$.<br>• <b>Chùm mặt cầu qua đường tròn giao tuyến</b> của $(S): f(x,y,z)=0$ và $(P): g(x,y,z)=0$:<br>&nbsp;&nbsp;Phương trình $(S')$: $f(x,y,z) + k\\cdot g(x,y,z) = 0$ ($k \\in \\mathbb{R}$)."
    },
    {
      cat:"oxyz9",
      tag:"oxyz phuong tich mat cau bo de diem nghich dao ma + k mb",
      title:"Oxyz 9+: Phương tích & Bổ đề điểm nghịch đảo ($MA + k\\,MB$)",
      body:"• <b>Phương tích điểm $A$ với $(S)(I;R)$</b>: cát tuyến $AMN$ và tiếp tuyến $AT$ thỏa mãn $AM\\cdot AN = AT^2 = |AI^2 - R^2|$.<br>• <b>Tìm $M \\in (S)(I; R)$ để $MA + k\\,MB$ nhỏ nhất</b> (với $A$ ngoài cầu, $k = \\dfrac{R}{IA}$ hoặc quy hệ số):<br>&nbsp;&nbsp;Lấy điểm $C$ trên đoạn $IA$ sao cho $IC = \\dfrac{R^2}{IA}$ ($\\overrightarrow{IC} = \\dfrac{R^2}{IA^2}\\overrightarrow{IA}$).<br>&nbsp;&nbsp;Khi đó $\\triangle IMC \\sim \\triangle IAM \\Rightarrow MA = \\dfrac{IA}{R}\\,MC \\Rightarrow$ quy về $MC + MB \\ge BC$."
    },
    {
      cat:"oxyz9",
      tag:"oxyz mat phang dang phuong quy tich hinh chieu phep nghich dao",
      title:"Oxyz 9+: Mặt phẳng đẳng phương & Quỹ tích nâng cao",
      body:"• <b>Mặt phẳng đẳng phương của $(S_1), (S_2)$</b>: tập điểm $M$ kẻ 2 tiếp tuyến bằng nhau ($MT_1 = MT_2$). Phương trình: $(S_1) - (S_2) = 0$ (có $\\vec{n} \\parallel \\overrightarrow{I_1I_2}$).<br>• <b>Quỹ tích hình chiếu $K$ của $A$ cố định lên chùm $(P_m) \\supset d$</b>: đường tròn đường kính $AH$ ($H = \\text{proj}_d(A)$), bán kính $r = \\dfrac{AH}{2}$, nằm trong mặt phẳng qua $A$ vuông góc $d$.<br>• <b>Phép nghịch đảo $OM\\cdot ON = k$</b> ($k>0$): khi $M \\in (P)$ không qua $O$, quỹ tích $N$ là mặt cầu qua $O$ bán kính $R = \\dfrac{k}{2\\,d(O,(P))}$."
    },
    {
      cat:"oxyz9",
      tag:"oxyz tu dien vuong oabc tam noi tiep duong phan giac trong",
      title:"Oxyz 9+: Tứ diện vuông $OABC$, Tâm nội tiếp & Phân giác",
      body:"• <b>Tứ diện vuông tại $O$</b> với $A(a;0;0), B(0;b;0), C(0;0;c)$:<br>&nbsp;&nbsp;Mặt phẳng $(ABC)$: $\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$; đường cao $\\dfrac{1}{OH^2}=\\dfrac{1}{a^2}+\\dfrac{1}{b^2}+\\dfrac{1}{c^2}$.<br>&nbsp;&nbsp;Tâm ngoại tiếp $I\\left(\\dfrac{a}{2};\\dfrac{b}{2};\\dfrac{c}{2}\\right)$, $R=\\dfrac{1}{2}\\sqrt{a^2+b^2+c^2}$; hình chiếu $H$ của $O$ lên $(ABC)$ là trực tâm $\\triangle ABC$.<br>• <b>Đường phân giác trong góc $A$ của $\\triangle ABC$</b>: $\\vec{u} = \\dfrac{\\overrightarrow{AB}}{AB} + \\dfrac{\\overrightarrow{AC}}{AC}$.<br>• <b>Tâm nội tiếp $I$</b>: $a\\overrightarrow{IA} + b\\overrightarrow{IB} + c\\overrightarrow{IC} = \\vec{0}$ ($a=BC, b=CA, c=AB$)."
    },
    {
      cat:"oxyz9",
      tag:"oxyz dem so mat phang mat cau goc khoang cach cach deu 4 diem",
      title:"Oxyz 9+: Đếm nhanh số mặt phẳng / mặt cầu",
      body:"• <b>Mặt phẳng $(P) \\supset d$ tạo với $(Q)$ góc $\\alpha$</b> (gọi $\\varphi = \\widehat{(d,(Q))}$):<br>&nbsp;&nbsp;– $\\alpha < \\varphi$: <b>0</b> mặt phẳng; $\\alpha = \\varphi$: <b>1</b> mặt phẳng; $\\alpha > \\varphi$: <b>2</b> mặt phẳng.<br>• <b>Mặt phẳng cách đều 4 điểm không đồng phẳng $A,B,C,D$</b>: có đúng <b>7</b> mặt phẳng (4 mặt chia $1-3$ song song các mặt tứ diện + 3 mặt chia $2-2$ song song các cặp cạnh đối).<br>• <b>Mặt phẳng qua $A$ cách $B$ một khoảng $h$</b>: $h > AB \\Rightarrow 0$; $h = AB \\Rightarrow 1$ ($\\perp AB$); $h < AB \\Rightarrow$ vô số (mặt nón trục $AB$)."
    }
  ];

  function ensureOxyzCatButton(bd){
    var bar=bd.querySelector("#wl-f-catbar");
    if(!bar||bar.querySelector('[data-cat="oxyz9"]'))return;
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="wl-f-cat";
    btn.setAttribute("data-cat","oxyz9");
    btn.textContent="Oxyz 9+ (VDC)";
    var hhBtn=bar.querySelector('[data-cat="hh"]');
    if(hhBtn&&hhBtn.nextSibling)bar.insertBefore(btn,hhBtn.nextSibling);
    else bar.appendChild(btn);
  }

  function augmentHandbookV56(){
    var bd=document.getElementById("wl-formula-bd");
    var body=document.getElementById("wl-f-body");
    if(!bd||!body||bd.classList.contains("hidden"))return;
    ensureOxyzCatButton(bd);
    var activeBtn=bd.querySelector(".wl-f-cat.active");
    var cat=activeBtn?(activeBtn.getAttribute("data-cat")||"all"):"all";
    var q=(document.getElementById("wl-f-search")&&document.getElementById("wl-f-search").value||"").trim().toLowerCase();

    var grid=body.querySelector(".wl-f-grid-pro");
    if(grid&&grid.getAttribute("data-v56-added")==="1")return;

    var matched=OXYZ_VDC_FORMULAS.filter(function(f){
      if(cat!=="all"&&cat!=="oxyz9"&&cat!=="hh")return false;
      if(!q)return true;
      return (f.title+" "+f.body+" "+(f.tag||"")).toLowerCase().indexOf(q)!==-1;
    });

    if(!grid){
      if(!matched.length)return;
      body.innerHTML='<div class="wl-f-count"></div><div class="wl-f-grid wl-f-grid-pro"></div>';
      grid=body.querySelector(".wl-f-grid-pro");
    }
    grid.setAttribute("data-v56-added","1");
    if(!matched.length)return;

    var emptyEl=body.querySelector(".wl-f-empty");
    if(emptyEl)emptyEl.remove();

    matched.forEach(function(f){
      var div=document.createElement("div");
      div.className="wl-f-card wl-f-card-pro";
      div.innerHTML='<div class="wl-f-ch"><h4>'+f.title+'</h4><span class="wl-f-tag9">Oxyz 9+</span></div><div class="wl-f-cb">'+f.body+'</div>';
      grid.appendChild(div);
    });
    var cntEl=body.querySelector(".wl-f-count");
    if(cntEl){
      var totalNow=grid.querySelectorAll(".wl-f-card-pro").length;
      cntEl.textContent="Hiển thị "+totalNow+" mục công thức";
    }
    if(App.renderLatex)App.renderLatex(grid);
  }

  var TOPIC_DEFS=[
    {id:"oxyz",name:"Tọa độ Oxyz",desc:"Mặt cầu, mặt phẳng, đường thẳng, cực trị",re:/oxyz|tọa độ|vectơ|véc-?tơ|mặt cầu|mặt phẳng[ ]*[(]|đường thẳng[ ]*[dΔ]|tích có hướng|tâm tỷ cự|tứ diện vuông|hệ trục/i},
    {id:"xacsuat",name:"Xác suất & Tổ hợp",desc:"Xác suất có điều kiện, Bayes, mẫu ghép nhóm",re:/xác suất|tổ hợp|chỉnh hợp|hoán vị|nhị thức|biến cố|bayes|bernoulli|xúc xắc|rút ngẫu nhiên|chọn ngẫu nhiên|mẫu số liệu|tứ phân vị|phương sai|độ lệch chuẩn|trung vị|mốt/i},
    {id:"tichphan",name:"Nguyên hàm & Tích phân",desc:"Nguyên hàm, tích phân, diện tích, thể tích",re:/nguyên hàm|tích phân|diện tích hình phẳng|thể tích.*quay|tròn xoay|chỏm cầu/i},
    {id:"hamso",name:"Hàm số & Đạo hàm",desc:"Đơn điệu, cực trị, tiệm cận, GTLN–GTNN",re:/đạo hàm|cực trị|cực đại|cực tiểu|đồng biến|nghịch biến|tiệm cận|bảng biến thiên|gtln|gtnn|giá trị lớn nhất|giá trị nhỏ nhất|tiếp tuyến|đồ thị hàm số/i},
    {id:"mulog",name:"Mũ & Lôgarit",desc:"Phương trình, bất phương trình mũ – log",re:/lôgarit|logarit|hàm số mũ|phương trình mũ|bất phương trình mũ|lãi kép|tăng trưởng|cường độ âm|phóng xạ/i},
    {id:"hinhkg",name:"Hình học không gian",desc:"Chóp, lăng trụ, góc, khoảng cách, giao tuyến",re:/hình chóp|lăng trụ|tứ diện|giao tuyến|song song|vuông góc|khoảng cách|góc nhị diện|hình hộp|hình nón|hình trụ/i,exclude:/oxyz|hệ trục tọa độ/i},
    {id:"lgday",name:"Lượng giác, Dãy số & Giới hạn",desc:"Lượng giác, CSC–CSN, giới hạn, liên tục",re:/lượng giác|cấp số cộng|cấp số nhân|dãy số|giới hạn|liên tục|sin[ ]*x|cos[ ]*x|tan[ ]*x|cot[ ]*x/i}
  ];

  var selectedCount=10;
  var onlyWrongMode=false;
  var lastTopicLaunch=null;

  function getLeitnerMap(){
    try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}
    catch(e){return {};}
  }

  function classifyTopicPools(){
    var exams=App.getExams()||[];
    var leitner=getLeitnerMap();
    var pools={};
    TOPIC_DEFS.forEach(function(t){pools[t.id]={p1:[],p2:[],p3:[],wrongCount:0};});

    exams.forEach(function(ex){
      if(!ex||!ex.questions||String(ex.id||"").indexOf("topic-practice-")===0)return;
      var srcTag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
      [["part1","p1"],["part2","p2"],["part3","p3"]].forEach(function(pair){
        var partKey=pair[0],bucket=pair[1];
        (ex.questions[partKey]||[]).forEach(function(q){
          var txt=String(q.content||"")+" "+String(q.explanation||"");
          var lKey=(ex.id||"")+"__"+(q.id||"");
          var lRec=leitner[lKey]||leitner[q.id];
          var isWrong=Boolean(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0));

          for(var i=0;i<TOPIC_DEFS.length;i++){
            var td=TOPIC_DEFS[i];
            if(td.re.test(txt)&&(!td.exclude||!td.exclude.test(txt))){
              var clone=JSON.parse(JSON.stringify(q));
              if(String(clone.content||"").indexOf("wl-q-src")===-1){
                clone.content=String(clone.content||"")+srcTag;
              }
              clone.__wlWrong=isWrong?1:0;
              pools[td.id][bucket].push(clone);
              if(isWrong)pools[td.id].wrongCount++;
              break;
            }
          }
        });
      });
    });
    return pools;
  }

  function shuffleArr(arr){
    var a=arr.slice();
    for(var i=a.length-1;i>0;i--){
      var j=Math.floor(Math.random()*(i+1));
      var tmp=a[i];a[i]=a[j];a[j]=tmp;
    }
    return a;
  }

  function pickQuestions(poolArr,limit,prioritizeWrong){
    var wrong=shuffleArr(poolArr.filter(function(q){return q.__wlWrong;}));
    var rest=shuffleArr(poolArr.filter(function(q){return !q.__wlWrong;}));
    var combined=onlyWrongMode?wrong:(prioritizeWrong?wrong.concat(rest):shuffleArr(poolArr));
    return combined.slice(0,limit).map(function(q){
      var c=JSON.parse(JSON.stringify(q));
      delete c.__wlWrong;
      return c;
    });
  }

  function launchTopicPractice(topicId){
    var td=TOPIC_DEFS.find(function(x){return x.id===topicId;});
    if(!td)return;
    var pools=classifyTopicPools();
    var pool=pools[topicId];
    if(!pool)return;

    var cnt=selectedCount;
    var n1=Math.max(2,Math.round(cnt*0.55));
    var n2=Math.max(1,Math.round(cnt*0.2));
    var n3=Math.max(1,cnt-n1-n2);

    var c1=pickQuestions(pool.p1,n1,true);
    var c2=pickQuestions(pool.p2,n2,true);
    var c3=pickQuestions(pool.p3,n3,true);

    var have=c1.length+c2.length+c3.length;
    if(have<cnt){
      var rem=cnt-have;
      if(pool.p1.length>c1.length){
        var extra1=pickQuestions(pool.p1,c1.length+rem,true).slice(c1.length);
        c1=c1.concat(extra1);
        rem=cnt-(c1.length+c2.length+c3.length);
      }
      if(rem>0&&pool.p3.length>c3.length){
        var extra3=pickQuestions(pool.p3,c3.length+rem,true).slice(c3.length);
        c3=c3.concat(extra3);
        rem=cnt-(c1.length+c2.length+c3.length);
      }
      if(rem>0&&pool.p2.length>c2.length){
        var extra2=pickQuestions(pool.p2,c2.length+rem,true).slice(c2.length);
        c2=c2.concat(extra2);
      }
    }

    var total=c1.length+c2.length+c3.length;
    if(!total){
      alert(onlyWrongMode?"Chưa có câu từng làm sai trong chuyên đề "+td.name+". Hãy tắt tùy chọn 'Chỉ câu từng sai' để luyện toàn bộ chuyên đề.":"Chưa đủ câu hỏi cho chuyên đề "+td.name+".");
      return;
    }

    var mins=Math.max(8,total*2);
    var customExam={
      id:"topic-practice-"+td.id,
      grade:12,
      school:"Ôn chuyên biệt",
      examType:"Chuyên đề: "+td.name,
      title:"Ôn chuyên đề: "+td.name+" ("+total+" câu • "+mins+" phút)",
      duration:mins,
      description:"Luyện tập trung chuyên đề "+td.name+(onlyWrongMode?" (chỉ câu từng làm sai)":" (ưu tiên câu hay sai trước)")+". Có sẵn Xem đáp án và lời giải chi tiết từng câu.",
      scoringConfig:{
        part1PointPerQuestion:c1.length&&!c2.length&&!c3.length?Number((10/c1.length).toFixed(4)):0.25,
        part2PointsMap:{0:0,1:0.25,2:0.5,3:0.75,4:1.0},
        part3PointPerQuestion:c3.length&&!c1.length&&!c2.length?Number((10/c3.length).toFixed(4)):0.5
      },
      questions:{part1:c1,part2:c2,part3:c3,part4:[]}
    };

    lastTopicLaunch=td.id;
    try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}

    var exams=App.getExams();
    if(!Array.isArray(exams))return;
    for(var k=exams.length-1;k>=0;k--){
      if(exams[k]&&String(exams[k].id||"").indexOf("topic-practice-")===0)exams.splice(k,1);
    }
    exams.push(customExam);
    try{
      App.startExam(customExam.id);
    }finally{
      for(var m=exams.length-1;m>=0;m--){
        if(exams[m]&&exams[m].id===customExam.id)exams.splice(m,1);
      }
    }
  }

  function renderLeftTopicSidebar(){
    var home=document.getElementById("view-home");
    if(!home)return;
    home.classList.add("wl-home-with-sidebar");

    var aside=document.getElementById("wl-topic-sidebar");
    if(!aside){
      aside=document.createElement("aside");
      aside.id="wl-topic-sidebar";
      aside.className="wl-topic-sidebar";
      home.insertBefore(aside,home.firstChild);
    }

    var pools=classifyTopicPools();
    var itemsHtml=TOPIC_DEFS.map(function(td){
      var p=pools[td.id];
      var total=p.p1.length+p.p2.length+p.p3.length;
      var wrongBadge=p.wrongCount>0?'<span class="wl-ts-wrong" title="Số câu từng làm sai thuộc chuyên đề này">'+p.wrongCount+' sai</span>':'';
      return '<button type="button" class="wl-ts-item" data-topic="'+td.id+'"'+(total===0?' disabled':'')+'>'
        +'<div class="wl-ts-row"><span class="wl-ts-name">'+td.name+'</span><span class="wl-ts-cnt">'+total+' câu</span></div>'
        +'<div class="wl-ts-sub"><span>'+td.desc+'</span>'+wrongBadge+'</div>'
        +'</button>';
    }).join("");

    aside.innerHTML=''
      +'<div class="wl-ts-head">'
        +'<div class="wl-ts-title">Ôn chuyên biệt</div>'
        +'<div class="wl-ts-hint">Yếu phần nào luyện riêng phần đó</div>'
      +'</div>'
      +'<div class="wl-ts-ctrl">'
        +'<div class="wl-ts-counts" role="group" aria-label="Số câu luyện">'
          +[5,10,15].map(function(n){
            return '<button type="button" class="wl-ts-cntbtn'+(selectedCount===n?' active':'')+'" data-cnt="'+n+'">'+n+' câu</button>';
          }).join("")
        +'</div>'
        +'<label class="wl-ts-chk"><input type="checkbox" id="wl-ts-only-wrong"'+(onlyWrongMode?' checked':'')+'/><span>Chỉ câu từng sai</span></label>'
      +'</div>'
      +'<div class="wl-ts-list">'+itemsHtml+'</div>'
      +'<div class="wl-ts-foot">'
        +'<button type="button" class="wl-ts-oxyz-btn" id="wl-ts-open-oxyz">Sổ tay Oxyz 9+ (VDC)</button>'
      +'</div>';

    aside.querySelectorAll(".wl-ts-cntbtn").forEach(function(b){
      b.addEventListener("click",function(){
        selectedCount=Number(b.getAttribute("data-cnt")||10);
        aside.querySelectorAll(".wl-ts-cntbtn").forEach(function(x){x.classList.toggle("active",x===b);});
      });
    });
    var chk=aside.querySelector("#wl-ts-only-wrong");
    if(chk){
      chk.addEventListener("change",function(){onlyWrongMode=Boolean(chk.checked);});
    }
    aside.querySelectorAll(".wl-ts-item").forEach(function(btn){
      btn.addEventListener("click",function(){
        launchTopicPractice(btn.getAttribute("data-topic"));
      });
    });
    var oxyzBtn=aside.querySelector("#wl-ts-open-oxyz");
    if(oxyzBtn){
      oxyzBtn.addEventListener("click",function(){
        var topFormulaBtn=document.getElementById("btn-open-formula");
        if(topFormulaBtn)topFormulaBtn.click();
        setTimeout(function(){
          var bd=document.getElementById("wl-formula-bd");
          if(!bd)return;
          ensureOxyzCatButton(bd);
          var tab=bd.querySelector('.wl-f-cat[data-cat="oxyz9"]');
          if(tab)tab.click();
          setTimeout(augmentHandbookV56,60);
        },140);
      });
    }
  }

  document.addEventListener("click",function(e){
    var retryBtn=e.target&&e.target.closest&&e.target.closest("#btn-retry-exam");
    if(retryBtn&&App.state&&App.state.currentExam&&String(App.state.currentExam.id||"").indexOf("topic-practice-")===0&&lastTopicLaunch){
      e.preventDefault();
      e.stopImmediatePropagation();
      launchTopicPractice(lastTopicLaunch);
    }
  },true);

  document.addEventListener("click",function(e){
    if(e.target&&(e.target.id==="btn-open-formula"||e.target.closest(".wl-f-cat"))){
      setTimeout(augmentHandbookV56,120);
    }
  },true);
  document.addEventListener("input",function(e){
    if(e.target&&e.target.id==="wl-f-search")setTimeout(augmentHandbookV56,120);
  },true);

  App.registerHook("afterRenderHome",function(){
    setTimeout(renderLeftTopicSidebar,40);
  });
  document.addEventListener("DOMContentLoaded",function(){
    setTimeout(renderLeftTopicSidebar,220);
  });
  if(document.readyState!=="loading"){
    setTimeout(renderLeftTopicSidebar,120);
  }
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-6-oxyz-vdc-sidebar-js]", wlErr); }

/* === patch-v5-7-pace-focus-ntb11-js (v5.7) — Chỉ báo nhịp độ làm bài trực tiếp (phút/câu còn lại), Chế độ Tập trung, nhắc mốc 15p/5p cuối và hình vẽ SVG cho Đề Toán 11 THPT Nguyễn Thái Bình === */
try {
(function(App){
if(!App||window.__wl_patch_v57_loaded)return;
window.__wl_patch_v57_loaded=true;
var paceTimer=null,alerted15=false,alerted5=false;
function showPaceToast(msg){
  var el=document.getElementById("wl-v57-toast");
  if(!el){el=document.createElement("div");el.id="wl-v57-toast";el.className="wl-v57-toast hidden";document.body.appendChild(el);}
  el.textContent=msg;el.classList.remove("hidden");
  clearTimeout(window.__wlV57ToastT);
  window.__wlV57ToastT=setTimeout(function(){el.classList.add("hidden");},4200);
}
function updatePaceBadge(){
  var pill=document.getElementById("wl-pace-pill");
  if(!pill||!App.state||!App.state.currentExam||App.state.isSubmitted)return;
  var q=App.state.currentExam.questions||{},total=(q.part1||[]).length+(q.part2||[]).length+(q.part3||[]).length+(q.part4||[]).length;
  if(!total)return;
  var ua=App.state.userAnswers||{},done=Object.keys(ua.part1||{}).length+Object.keys(ua.part3||{}).length+Object.keys(ua.part4||{}).length;
  Object.keys(ua.part2||{}).forEach(function(k){if(ua.part2[k]&&Object.keys(ua.part2[k]).length>0)done++;});
  var leftQ=Math.max(0,total-done),sec=Math.max(0,Number(App.state.timeLeft||0));
  if(sec<=900&&sec>890&&!alerted15&&leftQ>0){alerted15=true;showPaceToast("Còn 15 phút cuối và "+leftQ+" câu chưa làm — ưu tiên câu chắc điểm trước nhé.");}
  if(sec<=300&&sec>290&&!alerted5&&leftQ>0){alerted5=true;showPaceToast("Còn 5 phút cuối! Nhớ rà lại các câu đã đánh dấu và tô đủ đáp án.");}
  if(leftQ===0){pill.textContent="Đã hoàn thành "+total+"/"+total+" câu";pill.className="wl-pace-pill wl-pace-done";return;}
  var minPerQ=(sec/60)/leftQ;
  pill.textContent="Nhịp độ: ~"+minPerQ.toFixed(1)+"p/câu ("+leftQ+" câu còn lại)";
  pill.className="wl-pace-pill"+(minPerQ<1.5?" wl-pace-warn":"");
}
function mountExamPaceAndFocus(){
  var sticky=document.querySelector(".exam-sticky-actions")||document.querySelector("#exam-sticky-bar .sticky-right")||document.getElementById("countdown-clock");
  if(!sticky)return;
  var host=sticky.id==="countdown-clock"?sticky.parentNode.parentNode:sticky;
  if(!host)return;
  if(!document.getElementById("wl-pace-pill")){
    var pill=document.createElement("span");pill.id="wl-pace-pill";pill.className="wl-pace-pill";
    pill.title="Thời gian trung bình còn lại cho mỗi câu chưa làm";
    host.insertBefore(pill,host.firstChild);
  }
  if(!document.getElementById("wl-focus-btn")){
    var btn=document.createElement("button");btn.type="button";btn.id="wl-focus-btn";
    btn.className="btn btn-secondary btn-sm wl-focus-btn";btn.textContent="Tập trung";
    btn.addEventListener("click",function(){var on=document.body.classList.toggle("wl-focus-mode");btn.textContent=on?"Thoát tập trung":"Tập trung";});
    host.insertBefore(btn,host.firstChild);
  }
  alerted15=false;alerted5=false;updatePaceBadge();
  if(paceTimer)clearInterval(paceTimer);
  paceTimer=setInterval(updatePaceBadge,2000);
}
function cleanupExamPaceAndFocus(){document.body.classList.remove("wl-focus-mode");if(paceTimer){clearInterval(paceTimer);paceTimer=null;}}
var NTB11_SVGS={
  "ntb11-p1-10":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 175" width="245" height="165"><polygon points="65,135 195,135 230,102 100,102" fill="rgba(56,189,248,0.08)"/><line x1="120" y1="22" x2="65" y2="135" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="22" x2="195" y2="135" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="22" x2="230" y2="102" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="22" x2="100" y2="102" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="65" y1="135" x2="195" y2="135" stroke="currentColor" stroke-width="1.6"/><line x1="195" y1="135" x2="230" y2="102" stroke="currentColor" stroke-width="1.6"/><line x1="65" y1="135" x2="100" y2="102" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="100" y1="102" x2="230" y2="102" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="92" y1="78" x2="110" y2="62" stroke="#10b981" stroke-width="2"/><circle cx="92" cy="78" r="3" fill="#10b981"/><circle cx="110" cy="62" r="3" fill="#10b981"/><text x="117" y="16" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="53" y="143" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="197" y="145" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="234" y="106" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="90" y="99" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="77" y="79" fill="#10b981" font-size="11" font-weight="bold">M</text><text x="114" y="61" fill="#10b981" font-size="11" font-weight="bold">N</text></svg></div>',
  "ntb11-p2-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="45,140 165,140 225,105 125,105" fill="rgba(56,189,248,0.08)"/><line x1="125" y1="22" x2="45" y2="140" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="22" x2="165" y2="140" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="22" x2="225" y2="105" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="22" x2="125" y2="105" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="45" y1="140" x2="165" y2="140" stroke="currentColor" stroke-width="1.6"/><line x1="165" y1="140" x2="225" y2="105" stroke="currentColor" stroke-width="1.6"/><line x1="45" y1="140" x2="125" y2="105" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="105" x2="225" y2="105" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="45" y1="140" x2="225" y2="105" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3,2"/><line x1="165" y1="140" x2="125" y2="105" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3,2"/><line x1="85" y1="81" x2="125" y2="63" stroke="#10b981" stroke-width="2"/><circle cx="85" cy="81" r="3" fill="#10b981"/><circle cx="125" cy="63" r="3" fill="#10b981"/><circle cx="145" cy="121" r="3" fill="#f59e0b"/><text x="121" y="16" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="33" y="147" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="167" y="149" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="229" y="109" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="115" y="101" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="70" y="81" fill="#10b981" font-size="11" font-weight="bold">M</text><text x="131" y="65" fill="#10b981" font-size="11" font-weight="bold">N</text><text x="148" y="118" fill="#f59e0b" font-size="10.5" font-weight="bold">O</text></svg></div>',
  "ntb11-p4-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="55,142 185,142 230,104 100,104" fill="rgba(56,189,248,0.08)"/><line x1="115" y1="20" x2="55" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="230" y2="104" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="100" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="55" y1="142" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="185" y1="142" x2="230" y2="104" stroke="currentColor" stroke-width="1.6"/><line x1="55" y1="142" x2="100" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="100" y1="104" x2="230" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><polygon points="150,81 107,62 186,113" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/><circle cx="150" cy="81" r="3" fill="#10b981"/><circle cx="107" cy="62" r="3" fill="#10b981"/><circle cx="186" cy="113" r="3" fill="#10b981"/><circle cx="100" cy="50" r="3" fill="#f59e0b"/><text x="112" y="14" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="43" y="148" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="188" y="150" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="234" y="108" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="89" y="101" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="155" y="81" fill="#10b981" font-size="10.5" font-weight="bold">M</text><text x="95" y="65" fill="#10b981" font-size="10.5" font-weight="bold">N</text><text x="189" y="124" fill="#10b981" font-size="10.5" font-weight="bold">P</text><text x="85" y="48" fill="#f59e0b" font-size="10.5" font-weight="bold">K</text></svg></div>'
};
function injectNtb11Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-11-ck1-nguyen-thai-binh-tphcm-2026")return;
  Object.keys(NTB11_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=NTB11_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderExam",function(){setTimeout(function(){mountExamPaceAndFocus();injectNtb11Svgs();},120);});
App.registerHook("afterRenderHome",cleanupExamPaceAndFocus);
App.registerHook("afterRenderResult",function(){cleanupExamPaceAndFocus();setTimeout(injectNtb11Svgs,120);});
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-7-pace-focus-ntb11-js]", wlErr); }

/* === patch-v5-8-micro-sprint-nth12-js (v5.8) — Chế độ Chạy đà 10 phút (ghép 3 câu TN + 2 câu TLN ưu tiên câu hay sai) ở cột bên trái và hình vẽ SVG cho Đề 09 Toán 12 THPT Nguyễn Thượng Hiền === */
try {
(function(App){
if(!App||window.__wl_patch_v58_loaded)return;
window.__wl_patch_v58_loaded=true;
function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}
function shuffleArr(arr){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function startDailyMicroSprint(){
  var exams=App.getExams()||[],leitner=getLeitnerMap(),wrongP1=[],wrongP3=[],advPool=[],baseP1=[];
  exams.forEach(function(ex){
    if(!ex||!ex.questions||String(ex.id||"").indexOf("sprint-")===0||String(ex.id||"").indexOf("topic-practice-")===0)return;
    var tag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
    (ex.questions.part1||[]).forEach(function(q){
      var c=JSON.parse(JSON.stringify(q));
      if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
      var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
      if(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))wrongP1.push(c);else baseP1.push(c);
    });
    (ex.questions.part3||[]).forEach(function(q){
      var c=JSON.parse(JSON.stringify(q));
      if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
      var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
      if(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))wrongP3.push(c);else advPool.push(c);
    });
  });
  var p1=shuffleArr(wrongP1).slice(0,2);
  if(p1.length<3)p1=p1.concat(shuffleArr(baseP1).slice(0,3-p1.length));
  var p3=shuffleArr(wrongP3).slice(0,1);
  if(p3.length<2)p3=p3.concat(shuffleArr(advPool).slice(0,2-p3.length));
  var tot=p1.length+p3.length;
  if(!tot)return;
  var custom={
    id:"sprint-10min-daily",grade:12,school:"Chạy đà 10 phút",examType:"5 câu chọn lọc",
    title:"Chạy đà 10 phút ("+tot+" câu • 10 phút)",duration:10,
    description:"Gồm 3 câu Trắc nghiệm rèn tốc độ + 2 câu Trả lời ngắn vận dụng/hay sai. Bật sẵn Xem đáp án và lời giải ngay.",
    scoringConfig:{part1PointPerQuestion:1.5,part2PointsMap:{0:0,1:0.25,2:0.5,3:0.75,4:1.0},part3PointPerQuestion:2.75},
    questions:{part1:p1,part2:[],part3:p3,part4:[]}
  };
  try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}
  for(var k=exams.length-1;k>=0;k--){if(exams[k]&&exams[k].id==="sprint-10min-daily")exams.splice(k,1);}
  exams.push(custom);
  try{App.startExam(custom.id);}finally{for(var m=exams.length-1;m>=0;m--){if(exams[m]&&exams[m].id===custom.id)exams.splice(m,1);}}
}
function injectSprintButtonInSidebar(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-sprint-btn"))return;
  var btn=document.createElement("button");btn.type="button";btn.id="wl-ts-sprint-btn";btn.className="wl-ts-sprint-btn";
  btn.textContent="Chạy đà 10 phút (5 câu chọn lọc)";
  btn.title="Ghép nhanh 3 câu Trắc nghiệm + 2 câu Trả lời ngắn ưu tiên câu hay sai để khởi động mỗi ngày";
  btn.addEventListener("click",startDailyMicroSprint);
  foot.insertBefore(btn,foot.firstChild);
}
var NTH12_SVGS={
  "nth12-p2-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 275 180" width="255" height="168"><circle cx="135" cy="74" r="46" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.6"/><ellipse cx="135" cy="74" rx="46" ry="14" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.55"/><polygon points="35,155 215,155 245,130 65,130" fill="rgba(16,185,129,0.11)" stroke="#10b981" stroke-width="1.3"/><line x1="135" y1="74" x2="135" y2="142" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/><circle cx="135" cy="74" r="3.2" fill="#f59e0b"/><circle cx="135" cy="120" r="3.2" fill="#38bdf8"/><circle cx="135" cy="142" r="3" fill="#10b981"/><text x="122" y="71" fill="#f59e0b" font-size="11" font-weight="bold">I</text><text x="142" y="117" fill="#38bdf8" font-size="10.5" font-weight="bold">M</text><text x="142" y="145" fill="#10b981" font-size="10.5" font-weight="bold">H</text><text x="218" y="149" fill="#10b981" font-size="10.5" font-weight="bold">(P)</text></svg></div>',
  "nth12-p3-1":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 275 155" width="255" height="145"><line x1="45" y1="118" x2="245" y2="118" stroke="currentColor" stroke-width="1.8"/><line x1="55" y1="32" x2="55" y2="118" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="55" y1="32" x2="145" y2="118" stroke="#38bdf8" stroke-width="2"/><line x1="145" y1="118" x2="230" y2="118" stroke="#10b981" stroke-width="2.4"/><rect x="55" y="110" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="55" cy="32" r="3.4" fill="#f59e0b"/><circle cx="55" cy="118" r="3" fill="currentColor"/><circle cx="145" cy="118" r="3.4" fill="#38bdf8"/><circle cx="230" cy="118" r="3.4" fill="#10b981"/><text x="41" y="29" fill="#f59e0b" font-size="11" font-weight="bold">A</text><text x="42" y="133" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="141" y="133" fill="#38bdf8" font-size="11" font-weight="bold">D</text><text x="226" y="133" fill="#10b981" font-size="11" font-weight="bold">C</text><text x="24" y="78" fill="currentColor" font-size="10">5 km</text><text x="95" y="112" fill="currentColor" font-size="10">x</text><text x="172" y="112" fill="#10b981" font-size="10">7 - x</text><text x="103" y="68" fill="#38bdf8" font-size="10" font-weight="bold">4 km/h</text></svg></div>',
  "nth12-p3-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 165" width="250" height="154"><line x1="25" y1="84" x2="245" y2="84" stroke="currentColor" stroke-width="1.4"/><line x1="50" y1="18" x2="50" y2="150" stroke="currentColor" stroke-width="1.4"/><path d="M 50 84 Q 115 32 205 28 L 205 140 Q 115 136 50 84 Z" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.7"/><ellipse cx="205" cy="84" rx="14" ry="56" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/><text x="247" y="88" fill="currentColor" font-size="10.5" font-weight="bold">x</text><text x="55" y="24" fill="currentColor" font-size="10.5" font-weight="bold">y</text><text x="38" y="97" fill="currentColor" font-size="10">O</text><text x="198" y="153" fill="#10b981" font-size="10" font-weight="bold">x = 4</text><text x="102" y="34" fill="#38bdf8" font-size="10.5" font-weight="bold">y = √(2x)</text></svg></div>'
};
function injectNth12Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-12-thi-thu-nguyen-thuong-hien-tphcm-2026")return;
  Object.keys(NTH12_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=NTH12_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderHome",function(){setTimeout(injectSprintButtonInSidebar,120);});
App.registerHook("afterRenderExam",function(){setTimeout(injectNth12Svgs,120);});
App.registerHook("afterRenderResult",function(){setTimeout(injectNth12Svgs,120);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(injectSprintButtonInSidebar,300);});
if(document.readyState!=="loading"){setTimeout(injectSprintButtonInSidebar,180);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-8-micro-sprint-nth12-js]", wlErr); }

/* === patch-v5-9-confidence-calibration-tt11-js (v5.9) — Phân loại Độ tự tin (Tưởng đúng mà sai / Dính bẫy) khi làm bài & nộp bài + hình vẽ SVG cho Đề Toán 11 THPT Tây Thạnh & Trương Vĩnh Ký === */
try {
(function(App){
if(!App||window.__wl_patch_v59_loaded)return;
window.__wl_patch_v59_loaded=true;
var CONF_KEY="toan_thpt_confidence_map_v1";
function loadConfMap(){try{return JSON.parse(localStorage.getItem(CONF_KEY)||"{}")||{};}catch(e){return {};}}
function saveConfMap(m){try{localStorage.setItem(CONF_KEY,JSON.stringify(m));}catch(e){}}
function getQidFromCard(card,idx){return card.getAttribute("data-qid")||(card.id?card.id.replace(/^q-/,""):"q_"+idx);}
function injectConfidenceToggles(){
  var ex=App.state&&App.state.currentExam;
  if(!ex)return;
  var map=loadConfMap(),exMap=map[ex.id]||{};
  var cards=document.querySelectorAll("#questions-container .question-card");
  cards.forEach(function(card,idx){
    if(card.querySelector(".wl-conf-bar"))return;
    var qid=getQidFromCard(card,idx),cur=exMap[qid]||"";
    var bar=document.createElement("div");bar.className="wl-conf-bar";
    bar.innerHTML='<span class="wl-conf-lbl">Độ tự tin:</span><button type="button" class="wl-conf-btn'+(cur==="sure"?" active-sure":"")+'" data-c="sure">Chắc chắn</button><button type="button" class="wl-conf-btn'+(cur==="unsure"?" active-unsure":"")+'" data-c="unsure">Phân vân</button>';
    bar.addEventListener("click",function(e){
      var b=e.target.closest(".wl-conf-btn");if(!b)return;
      var val=b.getAttribute("data-c"),m=loadConfMap();
      if(!m[ex.id])m[ex.id]={};
      m[ex.id][qid]=(m[ex.id][qid]===val)?"":val;
      saveConfMap(m);
      var nv=m[ex.id][qid];
      bar.querySelectorAll(".wl-conf-btn").forEach(function(x){
        var c=x.getAttribute("data-c");
        x.classList.toggle("active-sure",c==="sure"&&nv==="sure");
        x.classList.toggle("active-unsure",c==="unsure"&&nv==="unsure");
      });
    });
    var head=card.querySelector(".question-header")||card.firstChild;
    if(head&&head.nextSibling)card.insertBefore(bar,head.nextSibling);else card.appendChild(bar);
  });
}
function renderConfidenceCalibrationSummary(){
  var ex=App.state&&App.state.currentExam,res=App.state&&App.state.lastGradingResult,bd=document.getElementById("result-breakdown");
  if(!ex||!bd)return;
  var old=document.getElementById("wl-conf-summary");if(old)old.remove();
  var map=loadConfMap(),exMap=map[ex.id]||{},keys=Object.keys(exMap).filter(function(k){return exMap[k];});
  if(!keys.length)return;
  var sureOk=0,sureWrong=0,unsureOk=0,unsureWrong=0;
  var solCards=document.querySelectorAll("#result-solutions-container .solution-item, #result-solutions-container .question-card, #result-solutions-container .result-question-card");
  solCards.forEach(function(card,idx){
    var qid=getQidFromCard(card,idx),c=exMap[qid];
    if(!c)return;
    var isWrong=card.classList.contains("wrong")||card.classList.contains("is-wrong")||Boolean(card.querySelector(".badge-wrong, .status-wrong"));
    if(c==="sure"){
      if(isWrong){
        sureWrong++;
        if(!card.querySelector(".wl-conf-alert")){
          var tag=document.createElement("div");tag.className="wl-conf-alert";
          tag.textContent="Cảnh báo bẫy: Bạn đánh dấu Chắc chắn nhưng làm sai câu này — hãy xem kỹ lời giải!";
          card.insertBefore(tag,card.firstChild);
        }
      }else sureOk++;
    }else if(c==="unsure"){if(isWrong)unsureWrong++;else unsureOk++;}
  });
  if(sureOk+sureWrong+unsureOk+unsureWrong===0&&res){keys.forEach(function(k){if(exMap[k]==="sure")sureOk++;else unsureOk++;});}
  var box=document.createElement("div");box.id="wl-conf-summary";box.className="wl-conf-summary";
  box.innerHTML='<div class="wl-conf-title">Phân tích độ tự tin khi làm bài</div><div class="wl-conf-grid"><div class="wl-conf-cell"><span class="wl-cc-num wl-cc-ok">'+sureOk+'</span><span class="wl-cc-txt">Chắc chắn & Đúng</span></div><div class="wl-conf-cell wl-cc-danger"><span class="wl-cc-num">'+sureWrong+'</span><span class="wl-cc-txt">Tưởng đúng mà Sai (Dính bẫy)</span></div><div class="wl-conf-cell"><span class="wl-cc-num">'+unsureOk+'</span><span class="wl-cc-txt">Phân vân nhưng Đúng</span></div><div class="wl-conf-cell"><span class="wl-cc-num">'+unsureWrong+'</span><span class="wl-cc-txt">Phân vân & Cần ôn lại</span></div></div>';
  bd.parentNode.insertBefore(box,bd.nextSibling);
}
var TT11_SVGS={
  "tt11-p1-12":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 240 175" width="225" height="162"><ellipse cx="120" cy="32" rx="48" ry="13" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M 72 108 A 48 13 0 0 0 168 108" fill="none" stroke="#38bdf8" stroke-width="1.5"/><path d="M 72 108 A 48 13 0 0 1 168 108" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,3"/><path d="M 72 108 L 72 144 A 48 13 0 0 0 168 144 L 168 108 Z" fill="rgba(56,189,248,0.16)"/><ellipse cx="120" cy="144" rx="48" ry="13" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="72" y1="32" x2="72" y2="144" stroke="currentColor" stroke-width="1.5"/><line x1="168" y1="32" x2="168" y2="144" stroke="currentColor" stroke-width="1.5"/><line x1="82" y1="148" x2="115" y2="111" stroke="#10b981" stroke-width="2.6"/><line x1="115" y1="111" x2="162" y2="36" stroke="#f59e0b" stroke-width="1.8"/><circle cx="82" cy="148" r="3" fill="#10b981"/><circle cx="115" cy="111" r="3.2" fill="#38bdf8"/><circle cx="162" cy="36" r="3" fill="#f59e0b"/><text x="174" y="130" fill="#38bdf8" font-size="10" font-weight="bold">1/3 bình</text><text x="88" y="125" fill="#10b981" font-size="10" font-weight="bold">7 cm</text></svg></div>',
  "tt11-p3-1":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 230 175" width="218" height="162"><polygon points="35,25 35,145 155,145" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="35" y="85" width="60" height="60" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/><rect x="35" y="55" width="30" height="30" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.4"/><rect x="95" y="115" width="30" height="30" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.4"/><rect x="35" y="40" width="15" height="15" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.2"/><rect x="65" y="70" width="15" height="15" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.2"/><rect x="95" y="100" width="15" height="15" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.2"/><rect x="125" y="130" width="15" height="15" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.2"/><text x="58" y="119" fill="#38bdf8" font-size="11" font-weight="bold">(1)</text><text x="44" y="74" fill="#10b981" font-size="10" font-weight="bold">(2)</text><text x="104" y="134" fill="#10b981" font-size="10" font-weight="bold">(2)</text><text x="82" y="162" fill="currentColor" font-size="10.5">8 m</text><text x="12" y="90" fill="currentColor" font-size="10.5">8 m</text></svg></div>',
  "tt11-p4-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="55,142 185,142 230,104 100,104" fill="rgba(56,189,248,0.08)"/><line x1="115" y1="20" x2="55" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="230" y2="104" stroke="currentColor" stroke-width="1.6"/><line x1="115" y1="20" x2="100" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="55" y1="142" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="185" y1="142" x2="230" y2="104" stroke="currentColor" stroke-width="1.6"/><line x1="55" y1="142" x2="100" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="100" y1="104" x2="230" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><polygon points="55,142 172,62 164,132" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.5"/><circle cx="172" cy="62" r="3" fill="#10b981"/><circle cx="164" cy="132" r="3" fill="#10b981"/><circle cx="109" cy="54" r="3.2" fill="#f59e0b"/><text x="112" y="14" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="43" y="148" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="188" y="150" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="234" y="108" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="89" y="101" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="177" y="61" fill="#10b981" font-size="10.5" font-weight="bold">M</text><text x="166" y="144" fill="#10b981" font-size="10.5" font-weight="bold">N</text><text x="96" y="53" fill="#f59e0b" font-size="10.5" font-weight="bold">I</text></svg></div>'
};
function injectTt11Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-11-ck1-tay-thanh-truong-vinh-ky-tphcm-2026")return;
  Object.keys(TT11_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=TT11_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderExam",function(){setTimeout(function(){injectConfidenceToggles();injectTt11Svgs();},120);});
App.registerHook("afterRenderResult",function(){setTimeout(function(){renderConfidenceCalibrationSummary();injectTt11Svgs();},140);});
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v5-9-confidence-calibration-tt11-js]", wlErr); }

/* === patch-v6-0-prereq-step-lhp12-js (v6.0) — Tự động gắn thẻ Kiến thức gốc cần nắm vào từng lời giải (bấm mở đúng mục Sổ tay), nút Che bớt lời giải tự suy nghĩ và hình vẽ SVG cho Đề 10 Chuyên Lê Hồng Phong & NTMK === */
try {
(function(App){
if(!App||window.__wl_patch_v60_loaded)return;
window.__wl_patch_v60_loaded=true;
var PREREQ_RULES=[
  {re:/tâm tỷ cự|MA\^2|MB\^2|MC\^2/i,cat:"oxyz9",label:"Oxyz 9+: Tâm tỷ cự (Cực trị tổng bình phương & độ dài vectơ)"},
  {re:/tiếp tuyến.*mặt cầu|đường tròn tiếp điểm|thiết diện.*nhỏ nhất/i,cat:"oxyz9",label:"Oxyz 9+: Thiết diện cầu nhỏ nhất & Đường tròn tiếp điểm"},
  {re:/ba mặt phẳng.*vuông góc|chùm mặt cầu/i,cat:"oxyz9",label:"Oxyz 9+: 3 Mặt phẳng vuông góc & Chùm mặt cầu"},
  {re:/điểm nghịch đảo|phương tích|MA[ ]*[+][ ]*2[ ]*MB/i,cat:"oxyz9",label:"Oxyz 9+: Phương tích & Bổ đề điểm nghịch đảo"},
  {re:/mặt cầu|mặt phẳng|Oxyz|tọa độ|vectơ|cos.*MSK/i,cat:"hh",label:"Hình KG & Oxyz: Khoảng cách, Mặt cầu & Góc giữa hai vectơ"},
  {re:/kaplansky|không kề nhau|chia kẹo|stars and bars|châu chấu|fibonacci|markov/i,cat:"xs9",label:"Xác suất & Tổ hợp 9+: Kaplansky, Chia kẹo Euler & Truy hồi"},
  {re:/xác suất|bayes|biến cố|phế phẩm|dương tính/i,cat:"xs9",label:"Xác suất có điều kiện & Công thức Bayes"},
  {re:/tứ phân vị|độ lệch chuẩn|phương sai|mốt|ghép nhóm/i,cat:"xs9",label:"Thống kê mẫu số liệu ghép nhóm (Trung bình, Mốt, Tứ phân vị)"},
  {re:/tích phân|nguyên hàm|diện tích hình phẳng|khối tròn xoay|quãng đường/i,cat:"tp",label:"Nguyên hàm, Tích phân & Ứng dụng diện tích – thể tích"},
  {re:/lôgarit|log_|mũ|lãi kép|khấu hao/i,cat:"ml",label:"Hàm số Mũ & Lôgarit, Phương trình – Bất phương trình"},
  {re:/cực trị|cực tiểu|cực đại|nghịch biến|đồng biến|tiệm cận|lợi nhuận tối đa/i,cat:"hs",label:"Khảo sát Hàm số: Đơn điệu, Cực trị, GTLN–GTNN & Tiệm cận"},
  {re:/lượng giác|sin|cos|tan|cấp số cộng|cấp số nhân|giới hạn|liên tục/i,cat:"lg",label:"Lượng giác, Cấp số cộng – Cấp số nhân & Giới hạn"}
];
function openHandbookAtCategory(cat){
  var topBtn=document.getElementById("btn-open-formula");
  if(topBtn)topBtn.click();
  setTimeout(function(){
    var bd=document.getElementById("wl-formula-bd");
    if(!bd)return;
    var tab=bd.querySelector('.wl-f-cat[data-cat="'+cat+'"]')||bd.querySelector('.wl-f-cat[data-cat="all"]');
    if(tab)tab.click();
  },140);
}
function enhanceSolutionBoxesV60(){
  var boxes=document.querySelectorAll(".solution-box, .explanation-box");
  boxes.forEach(function(box){
    if(box.getAttribute("data-v60-enhanced")==="1")return;
    box.setAttribute("data-v60-enhanced","1");
    var card=box.closest(".question-card, .solution-item, .result-question-card");
    var qEl=card&&card.querySelector(".question-content");
    var fullTxt=((qEl&&qEl.textContent)||"")+" "+(box.textContent||"");
    var matchedRule=null;
    for(var i=0;i<PREREQ_RULES.length;i++){
      if(PREREQ_RULES[i].re.test(fullTxt)){matchedRule=PREREQ_RULES[i];break;}
    }
    if(matchedRule&&!box.querySelector(".wl-prereq-bar")){
      var pbar=document.createElement("div");pbar.className="wl-prereq-bar";
      pbar.innerHTML='<span class="wl-prereq-lbl">Kiến thức gốc cần nắm:</span><button type="button" class="wl-prereq-chip" data-cat="'+matchedRule.cat+'">'+matchedRule.label+' → Mở Sổ tay</button>';
      pbar.querySelector(".wl-prereq-chip").addEventListener("click",function(){openHandbookAtCategory(matchedRule.cat);});
      box.appendChild(pbar);
    }
    var html=box.innerHTML||"";
    if(html.indexOf("•")!==-1&&!box.querySelector(".wl-step-toggle")){
      var tbtn=document.createElement("button");tbtn.type="button";tbtn.className="wl-step-toggle";
      tbtn.textContent="Che bớt để tự suy nghĩ từng ý";
      tbtn.addEventListener("click",function(){
        var masked=box.classList.toggle("wl-step-masked");
        tbtn.textContent=masked?"Hiện đầy đủ toàn bộ lời giải":"Che bớt để tự suy nghĩ từng ý";
      });
      box.insertBefore(tbtn,box.firstChild);
    }
  });
}
var LHP12_SVGS={
  "lhp12-p2-1":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 175" width="252" height="162"><line x1="125" y1="115" x2="125" y2="18" stroke="currentColor" stroke-width="1.5"/><line x1="125" y1="115" x2="42" y2="158" stroke="currentColor" stroke-width="1.5"/><line x1="125" y1="115" x2="238" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="125" y1="115" x2="175" y2="145" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="175" y1="145" x2="175" y2="95" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="125" y1="115" x2="72" y2="92" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="72" y1="92" x2="72" y2="42" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="72" y1="42" x2="175" y2="95" stroke="#f59e0b" stroke-width="1.8"/><circle cx="125" cy="115" r="3" fill="currentColor"/><circle cx="175" cy="95" r="5" fill="#38bdf8"/><circle cx="72" cy="42" r="5" fill="#10b981"/><text x="130" y="24" fill="currentColor" font-size="10.5" font-weight="bold">z (Cao)</text><text x="22" y="164" fill="currentColor" font-size="10.5" font-weight="bold">x (Nam)</text><text x="215" y="109" fill="currentColor" font-size="10.5" font-weight="bold">y (Đông)</text><text x="113" y="127" fill="currentColor" font-size="10">O</text><text x="183" y="96" fill="#38bdf8" font-size="10.5" font-weight="bold">A(2; 1; 0,5)</text><text x="18" y="34" fill="#10b981" font-size="10.5" font-weight="bold">B(-1; -1,5; 0,8)</text></svg></div>',
  "lhp12-p3-1":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 185" width="252" height="172"><polygon points="65,148 165,148 210,118 110,118" fill="rgba(56,189,248,0.07)"/><line x1="65" y1="148" x2="165" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="165" y1="148" x2="210" y2="118" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="118" x2="110" y2="118" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="110" y1="118" x2="65" y2="148" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="65" y1="88" x2="165" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="165" y1="88" x2="210" y2="58" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="58" x2="110" y2="58" stroke="currentColor" stroke-width="1.3"/><line x1="110" y1="58" x2="65" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="148" x2="65" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="165" y1="148" x2="165" y2="88" stroke="currentColor" stroke-width="1.5"/><line x1="210" y1="118" x2="210" y2="58" stroke="currentColor" stroke-width="1.5"/><line x1="110" y1="118" x2="110" y2="58" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="138" y1="24" x2="65" y2="88" stroke="#38bdf8" stroke-width="1.6"/><line x1="138" y1="24" x2="165" y2="88" stroke="#38bdf8" stroke-width="1.6"/><line x1="138" y1="24" x2="210" y2="58" stroke="#38bdf8" stroke-width="1.6"/><line x1="138" y1="24" x2="110" y2="58" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3,2"/><line x1="138" y1="24" x2="65" y2="148" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="3,2"/><line x1="138" y1="24" x2="210" y2="118" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="3,2"/><circle cx="138" cy="24" r="3.4" fill="#f59e0b"/><circle cx="65" cy="148" r="3" fill="#10b981"/><circle cx="210" cy="118" r="3" fill="#10b981"/><text x="134" y="17" fill="#f59e0b" font-size="11" font-weight="bold">S(2;3;5,5)</text><text x="42" y="158" fill="#10b981" font-size="10.5" font-weight="bold">M(4;0;0)</text><text x="214" y="122" fill="#10b981" font-size="10.5" font-weight="bold">K(0;6;0)</text><text x="98" y="116" fill="currentColor" font-size="10">O</text><text x="50" y="88" fill="currentColor" font-size="10">B</text><text x="168" y="92" fill="currentColor" font-size="10">C</text></svg></div>',
  "lhp12-p3-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 165" width="252" height="154"><circle cx="95" cy="85" r="52" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.6"/><line x1="95" y1="85" x2="230" y2="85" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="95" y1="85" x2="132" y2="48" stroke="#38bdf8" stroke-width="1.6"/><line x1="121" y1="85" x2="132" y2="48" stroke="#10b981" stroke-width="1.8"/><line x1="230" y1="85" x2="132" y2="48" stroke="#f59e0b" stroke-width="1.7"/><line x1="132" y1="48" x2="188" y2="28" stroke="#10b981" stroke-width="1.8"/><circle cx="95" cy="85" r="3.2" fill="currentColor"/><circle cx="121" cy="85" r="3.2" fill="#10b981"/><circle cx="230" cy="85" r="3.2" fill="#f59e0b"/><circle cx="132" cy="48" r="3.4" fill="#38bdf8"/><circle cx="188" cy="28" r="3.2" fill="#10b981"/><text x="82" y="98" fill="currentColor" font-size="10.5" font-weight="bold">O</text><text x="116" y="99" fill="#10b981" font-size="10.5" font-weight="bold">C(1;0;0)</text><text x="215" y="101" fill="#f59e0b" font-size="10.5" font-weight="bold">A(4;0;0)</text><text x="122" y="40" fill="#38bdf8" font-size="10.5" font-weight="bold">M</text><text x="193" y="31" fill="#10b981" font-size="10.5" font-weight="bold">B(1;4;3)</text></svg></div>'
};
function injectLhp12Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-12-thi-thu-lhp-ntmk-tphcm-2026")return;
  Object.keys(LHP12_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=LHP12_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
document.addEventListener("click",function(e){
  if(e.target&&e.target.closest&&e.target.closest(".btn-toggle-solution, .question-card")){setTimeout(enhanceSolutionBoxesV60,80);}
},true);
App.registerHook("afterRenderExam",function(){setTimeout(function(){injectLhp12Svgs();enhanceSolutionBoxesV60();},140);});
App.registerHook("afterRenderResult",function(){setTimeout(function(){injectLhp12Svgs();enhanceSolutionBoxesV60();},160);});
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-0-prereq-step-lhp12-js]", wlErr); }

/* === patch-v6-1-cheatsheet-blindspot-ltv11-js (v6.1) — Phiếu tổng kết 1 trang A4 trước giờ thi, phát hiện chuyên đề chưa luyện (Blind-Spot Detector) trên cột trái và hình vẽ SVG cho Đề Toán 11 THPT Lương Thế Vinh & Bùi Thị Xuân === */
try {
(function(App){
if(!App||window.__wl_patch_v61_loaded)return;
window.__wl_patch_v61_loaded=true;
function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}
function getHistoryLogs(){try{return JSON.parse(localStorage.getItem("toan_thpt_exam_detailed_logs_v1")||"[]")||[];}catch(e){return [];}}
function getNotesMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_personal_notes_v1")||"{}")||{};}catch(e){return {};}}
var TOPIC_MATCHERS={
  oxyz:/oxyz|tọa độ|vectơ|mặt cầu|mặt phẳng|tâm tỷ cự/i,
  xacsuat:/xác suất|tổ hợp|biến cố|bayes|mẫu số liệu|tứ phân vị|trung vị|mốt/i,
  tichphan:/nguyên hàm|tích phân|diện tích hình phẳng|khối tròn xoay/i,
  hamso:/đạo hàm|cực trị|đồng biến|nghịch biến|tiệm cận|lợi nhuận/i,
  mulog:/lôgarit|logarit|hàm số mũ|phương trình mũ|lãi kép/i,
  hinhkg:/hình chóp|lăng trụ|tứ diện|giao tuyến|song song|hình hộp/i,
  lgday:/lượng giác|cấp số cộng|cấp số nhân|dãy số|giới hạn|liên tục/i
};
function annotateSidebarBlindSpots(){
  var sidebar=document.getElementById("wl-topic-sidebar");
  if(!sidebar)return;
  var logs=getHistoryLogs(),practicedTopics={},exams=App.getExams()||[];
  logs.forEach(function(lg){
    var ex=exams.find(function(e){return e.id===lg.examId;});
    var sampleTxt=(ex&&ex.questions&&(ex.questions.part1||[])[0]&&ex.questions.part1[0].content)||"";
    Object.keys(TOPIC_MATCHERS).forEach(function(tid){
      if(TOPIC_MATCHERS[tid].test(String(lg.examTitle||"")+" "+sampleTxt))practicedTopics[tid]=true;
    });
  });
  sidebar.querySelectorAll(".wl-ts-item").forEach(function(btn){
    var tid=btn.getAttribute("data-topic");
    if(!tid||btn.querySelector(".wl-ts-blind"))return;
    var hasWrong=Boolean(btn.querySelector(".wl-ts-wrong"));
    if(!hasWrong&&!practicedTopics[tid]){
      var sub=btn.querySelector(".wl-ts-sub");
      if(sub){
        var tag=document.createElement("span");tag.className="wl-ts-blind";
        tag.title="Bạn chưa luyện chuyên đề này lần nào — bấm để rà soát điểm mù";
        tag.textContent="Chưa luyện";sub.appendChild(tag);
      }
    }
  });
}
var CORE_SUMMARY_CARDS=[
  {id:"oxyz",title:"Oxyz & Cực trị Tâm tỷ cự 9+",body:"• Tâm tỷ cự $I$: $\\sum k_i\\overrightarrow{IA_i}=\\vec{0} \\Rightarrow \\sum k_i MA_i^2 = (\\sum k_i)MI^2 + \\text{const}$.<br>• Mặt cầu $(S)(I;R)$ cắt $(P)$: $r = \\sqrt{R^2 - d^2}$. Ba mặt phẳng vuông góc qua $A$: $S_1+S_2+S_3 = \\pi(3R^2-IA^2)$."},
  {id:"xs",title:"Xác suất Bayes & Tổ hợp chặn điểm 9+",body:"• <b>Kaplansky</b> (chọn $k$ vật không kề nhau từ $n$ vật): hàng ngang $C_{n-k+1}^k$; vòng tròn $\\dfrac{n}{n-k}C_{n-k}^k$.<br>• <b>Chia kẹo Euler</b>: $x_1+\\dots+x_k=n$ ($x_i\\ge 1$) có $C_{n-1}^{k-1}$ nghiệm; ($x_i\\ge 0$) có $C_{n+k-1}^{k-1}$ nghiệm.<br>• <b>Bayes</b>: $P(A\\mid B) = \\dfrac{P(A)P(B\\mid A)}{P(A)P(B\\mid A)+P(\\overline{A})P(B\\mid\\overline{A})}$."},
  {id:"hs",title:"Khảo sát Hàm số & Tiệm cận",body:"• Tiệm cận xiên $y = ax+b$ của $y = \\dfrac{px^2+qx+r}{mx+n}$ lấy từ phần thương chia đa thức.<br>• Số cực trị hàm trị tuyệt đối: $y=|f(x)|$ có $m+k$ cực trị; $y=f(|x|)$ có $2p+1$ cực trị."},
  {id:"tp",title:"Nguyên hàm, Tích phân & Chuyển động",body:"• Quãng đường $S = \\int_{t_1}^{t_2} |v(t)|\\,\\mathrm{d}t$; thể tích tròn xoay $V = \\pi\\int_a^b [f(x)]^2\\,\\mathrm{d}x$.<br>• Thể tích chỏm cầu cao $h$, bán kính cầu $R$: $V = \\pi h^2\\left(R - \\dfrac{h}{3}\\right)$."},
  {id:"tk",title:"Thống kê Mẫu số liệu ghép nhóm",body:"• Tứ phân vị $Q_r = u_m + \\dfrac{\\frac{rN}{4} - C}{n_m}(u_{m+1}-u_m)$ ($r \\in \\{1,2,3\\}$).<br>• Mốt $M_o = u_m + \\dfrac{d_1}{d_1+d_2}(u_{m+1}-u_m)$ với $d_1=n_m-n_{m-1}, d_2=n_m-n_{m+1}$."},
  {id:"lg",title:"Cấp số cộng – Cấp số nhân & Hình không gian",body:"• CSC: $u_n=u_1+(n-1)d$, $S_n=\\dfrac{n}{2}(2u_1+(n-1)d)$. CSN: $u_n=u_1 q^{n-1}$, lùi vô hạn $S=\\dfrac{u_1}{1-q}$.<br>• Định lý Menelaus trong $\\triangle ABC$ với cát tuyến $M-N-P$: $\\dfrac{MA}{MB}\\cdot\\dfrac{NB}{NC}\\cdot\\dfrac{PC}{PA}=1$."}
];
function openOnePageCheatSheet(){
  var bd=document.getElementById("wl-cheatsheet-bd");
  if(!bd){bd=document.createElement("div");bd.id="wl-cheatsheet-bd";bd.className="wl-modal-backdrop";document.body.appendChild(bd);}
  var leitner=getLeitnerMap(),notes=getNotesMap();
  var wrongKeys=Object.keys(leitner).filter(function(k){return leitner[k]&&(Number(leitner[k].box||1)<=1||Number(leitner[k].wrongCount||0)>0);});
  var noteItems=Object.keys(notes).filter(function(k){return String(notes[k]||"").trim();}).slice(0,5).map(function(k){return '<li>'+App.escapeHtml(String(notes[k]))+'</li>';}).join("");
  var cardsHtml=CORE_SUMMARY_CARDS.map(function(c){return '<div class="wl-cs-card"><h4>'+c.title+'</h4><div class="wl-cs-body">'+c.body+'</div></div>';}).join("");
  bd.innerHTML='<div class="wl-cs-modal"><div class="wl-cs-head"><div><h3>Phiếu tổng kết 1 trang trước giờ thi</h3><p>Tóm tắt công thức trọng tâm & lưu ý cá nhân ('+wrongKeys.length+' câu cần ôn lại trong Hộp Leitner)</p></div><div class="wl-cs-actions"><button type="button" class="btn btn-secondary btn-sm" id="wl-cs-print">In / Lưu PDF</button><button type="button" class="btn btn-primary btn-sm" id="wl-cs-close">Đóng</button></div></div>'+(noteItems?'<div class="wl-cs-notes"><strong>Ghi chú cá nhân của bạn:</strong><ul>'+noteItems+'</ul></div>':'')+'<div class="wl-cs-grid">'+cardsHtml+'</div></div>';
  bd.classList.remove("hidden");
  bd.querySelector("#wl-cs-close").addEventListener("click",function(){bd.classList.add("hidden");});
  bd.querySelector("#wl-cs-print").addEventListener("click",function(){window.print();});
  bd.addEventListener("click",function(e){if(e.target===bd)bd.classList.add("hidden");});
  if(App.renderLatex)App.renderLatex(bd);
}
function injectCheatSheetButton(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-cs-btn"))return;
  var btn=document.createElement("button");btn.type="button";btn.id="wl-ts-cs-btn";btn.className="wl-ts-cs-btn";
  btn.textContent="Phiếu tổng kết 1 trang (A4)";
  btn.title="Mở bảng tóm tắt 1 trang toàn bộ công thức cốt lõi & ghi chú cá nhân để xem nhanh hoặc in PDF";
  btn.addEventListener("click",openOnePageCheatSheet);
  foot.appendChild(btn);
}
var LTV11_SVGS={
  "ltv11-p2-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="75,104 165,104 225,142 45,142" fill="rgba(56,189,248,0.08)"/><line x1="125" y1="20" x2="75" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="20" x2="165" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="20" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="20" x2="45" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="75" y1="104" x2="165" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="165" y1="104" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="45" y1="142" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="75" y1="104" x2="45" y2="142" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><polygon points="195,123 135,142 175,81" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.6"/><circle cx="195" cy="123" r="3" fill="#10b981"/><circle cx="135" cy="142" r="3" fill="#10b981"/><circle cx="175" cy="81" r="3" fill="#10b981"/><text x="121" y="14" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="64" y="101" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="168" y="101" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="230" y="146" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="33" y="146" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="200" y="123" fill="#10b981" font-size="10.5" font-weight="bold">M</text><text x="132" y="155" fill="#10b981" font-size="10.5" font-weight="bold">N</text><text x="180" y="79" fill="#10b981" font-size="10.5" font-weight="bold">P</text></svg></div>',
  "ltv11-p4-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 180" width="250" height="170"><polygon points="75,104 165,104 225,142 45,142" fill="rgba(56,189,248,0.08)"/><line x1="125" y1="20" x2="75" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="20" x2="165" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="20" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="125" y1="20" x2="45" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="75" y1="104" x2="165" y2="104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="165" y1="104" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="45" y1="142" x2="225" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="75" y1="104" x2="45" y2="142" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><polygon points="75,104 172,89 132,101" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/><circle cx="172" cy="89" r="3" fill="#10b981"/><circle cx="132" cy="101" r="3" fill="#10b981"/><circle cx="182" cy="90" r="3.4" fill="#f59e0b"/><text x="121" y="14" fill="currentColor" font-size="11" font-weight="bold">S</text><text x="63" y="101" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="168" y="101" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="230" y="146" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="33" y="146" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="164" y="83" fill="#10b981" font-size="10.5" font-weight="bold">I</text><text x="122" y="98" fill="#10b981" font-size="10.5" font-weight="bold">J</text><text x="188" y="91" fill="#f59e0b" font-size="10.5" font-weight="bold">K</text></svg></div>'
};
function injectLtv11Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-11-ck1-luong-the-vinh-btx-tphcm-2026")return;
  Object.keys(LTV11_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=LTV11_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
function syncHomeEnhancementsV61(){injectCheatSheetButton();annotateSidebarBlindSpots();}
App.registerHook("afterRenderHome",function(){setTimeout(syncHomeEnhancementsV61,160);});
App.registerHook("afterRenderExam",function(){setTimeout(injectLtv11Svgs,120);});
App.registerHook("afterRenderResult",function(){setTimeout(injectLtv11Svgs,120);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(syncHomeEnhancementsV61,360);});
if(document.readyState!=="loading"){setTimeout(syncHomeEnhancementsV61,220);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-1-cheatsheet-blindspot-ltv11-js]", wlErr); }

/* === patch-v6-2-hcmue-filter-svgs-js (v6.2) — Thêm nút lọc riêng ĐGNL HCMUE trên trang chủ và hình vẽ minh họa SVG cho các câu 21, 34, 36, 40 Đề minh họa HCMUE 2025 === */
try {
(function(App){
if(!App||window.__wl_patch_v62_loaded)return;
window.__wl_patch_v62_loaded=true;
function ensureHcmueFilterTab(){
  var tabs=document.querySelector("#exam-toolbar .filter-tabs");
  if(!tabs||tabs.querySelector('[data-grade="hcmue"]'))return;
  var btn=document.createElement("button");
  btn.type="button";btn.className="filter-tab wl-hcmue-tab";
  btn.setAttribute("data-grade","hcmue");btn.textContent="ĐGNL HCMUE";
  btn.addEventListener("click",function(e){
    e.preventDefault();e.stopImmediatePropagation();
    tabs.querySelectorAll(".filter-tab").forEach(function(b){b.classList.toggle("active",b===btn);});
    var inp=document.getElementById("exam-search-input");
    if(inp){inp.value="HCMUE";inp.dispatchEvent(new Event("input",{bubbles:true}));}
  });
  tabs.addEventListener("click",function(e){
    var other=e.target.closest(".filter-tab");
    if(other&&other!==btn){
      btn.classList.remove("active");
      var inp=document.getElementById("exam-search-input");
      if(inp&&inp.value==="HCMUE"){inp.value="";inp.dispatchEvent(new Event("input",{bubbles:true}));}
    }
  });
  tabs.appendChild(btn);
}
var HCMUE25_SVGS={
  "hcmue25-p2-21":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 280 90" width="265" height="84"><line x1="18" y1="52" x2="262" y2="52" stroke="currentColor" stroke-width="1.6"/><line x1="120" y1="22" x2="120" y2="74" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><circle cx="102" cy="52" r="5" fill="#ef4444"/><circle cx="162" cy="52" r="5" fill="#38bdf8"/><text x="96" y="38" fill="#ef4444" font-size="11" font-weight="bold">s2</text><text x="156" y="38" fill="#38bdf8" font-size="11" font-weight="bold">s1</text><text x="124" y="42" fill="currentColor" font-size="10.5">O</text><text x="252" y="42" fill="currentColor" font-size="11" font-weight="bold">s</text><text x="36" y="68" fill="currentColor" font-size="9.5">-3</text><text x="64" y="68" fill="currentColor" font-size="9.5">-2</text><text x="92" y="68" fill="currentColor" font-size="9.5">-1</text><text x="148" y="68" fill="currentColor" font-size="9.5">1</text><text x="176" y="68" fill="currentColor" font-size="9.5">2</text><text x="204" y="68" fill="currentColor" font-size="9.5">3</text></svg></div>',
  "hcmue25-p3-34":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 165" width="252" height="154"><line x1="25" y1="78" x2="248" y2="78" stroke="currentColor" stroke-width="1.4"/><line x1="125" y1="16" x2="125" y2="152" stroke="currentColor" stroke-width="1.4"/><path d="M 76 18 C 82 145 102 152 125 78 C 142 106 156 106 170 78 C 184 48 198 48 212 78 C 222 52 232 32 242 20" fill="none" stroke="#38bdf8" stroke-width="2"/><circle cx="80" cy="78" r="2.8" fill="#f59e0b"/><circle cx="125" cy="78" r="2.8" fill="#f59e0b"/><circle cx="170" cy="78" r="2.8" fill="#f59e0b"/><circle cx="212" cy="78" r="2.8" fill="#f59e0b"/><text x="72" y="92" fill="#f59e0b" font-size="9.5" font-weight="bold">-1</text><text x="115" y="91" fill="currentColor" font-size="9.5">O</text><text x="167" y="92" fill="#f59e0b" font-size="9.5" font-weight="bold">1</text><text x="209" y="92" fill="#f59e0b" font-size="9.5" font-weight="bold">2</text><text x="131" y="25" fill="#38bdf8" font-size="10.5" font-weight="bold">y = f′(x)</text></svg></div>',
  "hcmue25-p3-36":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 280 135" width="265" height="128"><line x1="25" y1="32" x2="255" y2="32" stroke="currentColor" stroke-width="2"/><line x1="25" y1="104" x2="255" y2="104" stroke="currentColor" stroke-width="2"/><line x1="52" y1="104" x2="52" y2="32" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="52" y1="104" x2="112" y2="32" stroke="#ef4444" stroke-width="2"/><line x1="112" y1="32" x2="235" y2="32" stroke="#10b981" stroke-width="2.6"/><circle cx="52" cy="104" r="3.4" fill="#ef4444"/><circle cx="52" cy="32" r="3" fill="currentColor"/><circle cx="112" cy="32" r="3.4" fill="#ef4444"/><circle cx="235" cy="32" r="3.4" fill="#10b981"/><text x="48" y="120" fill="#ef4444" font-size="10.5" font-weight="bold">A</text><text x="48" y="24" fill="currentColor" font-size="10.5" font-weight="bold">C</text><text x="108" y="24" fill="#ef4444" font-size="10.5" font-weight="bold">D</text><text x="231" y="24" fill="#10b981" font-size="10.5" font-weight="bold">B</text><text x="20" y="72" fill="#38bdf8" font-size="9.5">2 km</text><text x="152" y="22" fill="#10b981" font-size="9.5">CB = 10 km</text></svg></div>',
  "hcmue25-p3-40":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 175" width="252" height="162"><circle cx="135" cy="96" r="56" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.6"/><polygon points="35,76 215,76 245,56 65,56" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.3"/><ellipse cx="135" cy="66" rx="46" ry="12" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><polygon points="35,160 215,160 245,140 65,140" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.3"/><line x1="135" y1="66" x2="135" y2="152" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,2"/><circle cx="135" cy="96" r="3.2" fill="#38bdf8"/><circle cx="135" cy="152" r="3" fill="#f59e0b"/><text x="142" y="99" fill="#38bdf8" font-size="10.5" font-weight="bold">I</text><text x="220" y="68" fill="#10b981" font-size="10" font-weight="bold">(P)</text><text x="220" y="152" fill="#f59e0b" font-size="10" font-weight="bold">(Q)</text><text x="80" y="62" fill="#10b981" font-size="10" font-weight="bold">(C)</text></svg></div>'
};
function injectHcmue25Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="hcmue-2025-dgnlcb-toan-minh-hoa")return;
  Object.keys(HCMUE25_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=HCMUE25_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderHome",function(){setTimeout(ensureHcmueFilterTab,80);});
App.registerHook("afterRenderExam",function(){setTimeout(injectHcmue25Svgs,120);});
App.registerHook("afterRenderResult",function(){setTimeout(injectHcmue25Svgs,120);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(ensureHcmueFilterTab,220);});
if(document.readyState!=="loading"){setTimeout(ensureHcmueFilterTab,120);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-2-hcmue-filter-svgs-js]", wlErr); }

/* === patch-v6-3-tf-drill-timebench-tdn11-js (v6.3) — Chế độ Luyện riêng 4 câu Phần II Đúng/Sai chống mất điểm bậc thang, mốc thời gian chuẩn từng phần ở kết quả và hình vẽ SVG Đề Toán 11 Chuyên Trần Đại Nghĩa & Nguyễn Công Trứ === */
try {
(function(App){
if(!App||window.__wl_patch_v63_loaded)return;
window.__wl_patch_v63_loaded=true;
function shuffleArr(arr){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}
function startTrueFalseDrill(){
  var exams=App.getExams()||[],leitner=getLeitnerMap(),wrongP2=[],restP2=[];
  exams.forEach(function(ex){
    if(!ex||!ex.questions||String(ex.id||"").indexOf("tf-drill-")===0||String(ex.id||"").indexOf("sprint-")===0||String(ex.id||"").indexOf("topic-practice-")===0)return;
    var tag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
    (ex.questions.part2||[]).forEach(function(q){
      var c=JSON.parse(JSON.stringify(q));
      if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
      var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
      if(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))wrongP2.push(c);else restP2.push(c);
    });
  });
  var picked=shuffleArr(wrongP2).concat(shuffleArr(restP2)).slice(0,4);
  if(!picked.length)return;
  var custom={
    id:"tf-drill-part2",grade:12,school:"Luyện Đúng/Sai",examType:"Chống mất điểm bậc thang",
    title:"Luyện chuyên sâu Phần II Đúng/Sai (4 câu • 16 ý • 15 phút)",duration:15,
    description:"Tập trung 4 câu Đúng/Sai (16 mệnh đề a, b, c, d) ưu tiên câu từng sai để tránh mất điểm bậc thang 1,0 → 0,5 điểm.",
    scoringConfig:{part1PointPerQuestion:0.25,part2PointsMap:{0:0,1:0.25,2:0.6,3:1.25,4:2.5},part3PointPerQuestion:0.5},
    questions:{part1:[],part2:picked,part3:[],part4:[]}
  };
  try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}
  for(var k=exams.length-1;k>=0;k--){if(exams[k]&&exams[k].id==="tf-drill-part2")exams.splice(k,1);}
  exams.push(custom);
  try{App.startExam(custom.id);}finally{for(var m=exams.length-1;m>=0;m--){if(exams[m]&&exams[m].id===custom.id)exams.splice(m,1);}}
}
function injectTfDrillButton(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-tf-btn"))return;
  var btn=document.createElement("button");btn.type="button";btn.id="wl-ts-tf-btn";btn.className="wl-ts-tf-btn";
  btn.textContent="Luyện riêng Đúng/Sai (4 câu)";
  btn.title="Rút 4 câu Đúng/Sai (16 ý a, b, c, d) ưu tiên câu từng sai để chống mất điểm bậc thang";
  btn.addEventListener("click",startTrueFalseDrill);
  foot.insertBefore(btn,foot.firstChild);
}
function injectTargetTimeBenchmarks(){
  var cards=document.querySelectorAll("#result-solutions-container .solution-item, #result-solutions-container .question-card, #result-solutions-container .result-question-card");
  cards.forEach(function(card){
    if(card.querySelector(".wl-time-bench"))return;
    var qid=card.getAttribute("data-qid")||(card.id?card.id.replace(/^q-/,""):"");
    var targetSec=90,partName="Phần I";
    if(qid.indexOf("-p2-")!==-1){targetSec=300;partName="Phần II Đ/S";}
    else if(qid.indexOf("-p3-")!==-1){targetSec=240;partName="Phần III TLN";}
    else if(qid.indexOf("-p4-")!==-1){targetSec=420;partName="Phần IV Tự luận";}
    var head=card.querySelector(".question-header, .solution-header")||card.firstChild;
    if(!head)return;
    var badge=document.createElement("span");badge.className="wl-time-bench";
    badge.textContent="Mốc chuẩn "+partName+": ≤ "+Math.round(targetSec/60*10)/10+" phút";
    head.appendChild(badge);
  });
}
var TDN11_SVGS={
  "tdn11-p2-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 180" width="246" height="168"><polygon points="65,142 185,142 225,106 105,106" fill="rgba(56,189,248,0.08)"/><line x1="65" y1="22" x2="65" y2="142" stroke="#f59e0b" stroke-width="1.8"/><line x1="65" y1="22" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="65" y1="22" x2="225" y2="106" stroke="currentColor" stroke-width="1.6"/><line x1="65" y1="22" x2="105" y2="106" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="65" y1="142" x2="185" y2="142" stroke="currentColor" stroke-width="1.6"/><line x1="185" y1="142" x2="225" y2="106" stroke="currentColor" stroke-width="1.6"/><line x1="65" y1="142" x2="105" y2="106" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="105" y1="106" x2="225" y2="106" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.6"/><line x1="125" y1="82" x2="85" y2="64" stroke="#10b981" stroke-width="2"/><circle cx="125" cy="82" r="3" fill="#10b981"/><circle cx="85" cy="64" r="3" fill="#10b981"/><text x="58" y="16" fill="#f59e0b" font-size="11" font-weight="bold">S</text><text x="52" y="149" fill="currentColor" font-size="11" font-weight="bold">A</text><text x="188" y="150" fill="currentColor" font-size="11" font-weight="bold">B</text><text x="230" y="110" fill="currentColor" font-size="11" font-weight="bold">C</text><text x="95" y="101" fill="currentColor" font-size="11" font-weight="bold">D</text><text x="131" y="81" fill="#10b981" font-size="10.5" font-weight="bold">M</text><text x="72" y="64" fill="#10b981" font-size="10.5" font-weight="bold">N</text></svg></div>',
  "tdn11-p4-1":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 210 170" width="198" height="160"><rect x="35" y="20" width="128" height="128" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="35,20 35,148 163,148" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.4"/><rect x="99" y="20" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/><polygon points="99,20 163,20 163,84" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="1.3"/><rect x="99" y="52" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2"/><polygon points="99,52 99,84 131,84" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.2"/><text x="68" y="115" fill="#38bdf8" font-size="11" font-weight="bold">u1 = 1/2</text><text x="122" y="45" fill="#10b981" font-size="10" font-weight="bold">u2 = 1/8</text></svg></div>'
};
function injectTdn11Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-11-kt-chuyen-tdn-nct-tphcm-2026")return;
  Object.keys(TDN11_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=TDN11_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderHome",function(){setTimeout(injectTfDrillButton,150);});
App.registerHook("afterRenderExam",function(){setTimeout(injectTdn11Svgs,120);});
App.registerHook("afterRenderResult",function(){setTimeout(function(){injectTdn11Svgs();injectTargetTimeBenchmarks();},150);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(injectTfDrillButton,340);});
if(document.readyState!=="loading"){setTimeout(injectTfDrillButton,200);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-3-tf-drill-timebench-tdn11-js]", wlErr); }

/* === patch-v6-4-sa-sprint-trapguard-mc12-js (v6.4) — Chế độ Luyện riêng 10 câu Phần III Trả lời ngắn, dải nhắc bẫy dấu / chuẩn làm tròn tự động và hình vẽ SVG cho Đề 11 Toán 12 Marie Curie – Trần Cao Vân – Ngô Quyền === */
try {
(function(App){
if(!App||window.__wl_patch_v64_loaded)return;
window.__wl_patch_v64_loaded=true;
function shuffleArr(arr){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}
function startShortAnswerSprint(){
  var exams=App.getExams()||[],leitner=getLeitnerMap(),wrongP3=[],restP3=[];
  exams.forEach(function(ex){
    if(!ex||!ex.questions||String(ex.id||"").indexOf("sa-sprint-")===0||String(ex.id||"").indexOf("tf-drill-")===0||String(ex.id||"").indexOf("sprint-")===0||String(ex.id||"").indexOf("topic-practice-")===0)return;
    var tag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
    (ex.questions.part3||[]).forEach(function(q){
      var c=JSON.parse(JSON.stringify(q));
      if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
      var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
      if(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))wrongP3.push(c);else restP3.push(c);
    });
  });
  var picked=shuffleArr(wrongP3).concat(shuffleArr(restP3)).slice(0,10);
  if(!picked.length)return;
  var custom={
    id:"sa-sprint-part3",grade:12,school:"Luyện Trả lời ngắn",examType:"Chuẩn làm tròn & VDC",
    title:"Luyện chuyên sâu Phần III Trả lời ngắn (10 câu • 25 phút)",duration:25,
    description:"Tuyển chọn 10 câu điền đáp án ngắn từ kho đề Toán 11, Toán 12 & ĐGNL HCMUE (ưu tiên câu từng sai). Lưu ý đọc kỹ yêu cầu làm tròn ở từng câu.",
    scoringConfig:{part1PointPerQuestion:0.25,part2PointsMap:{0:0,1:0.25,2:0.5,3:0.75,4:1.0},part3PointPerQuestion:1.0},
    questions:{part1:[],part2:[],part3:picked,part4:[]}
  };
  try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}
  for(var k=exams.length-1;k>=0;k--){if(exams[k]&&exams[k].id==="sa-sprint-part3")exams.splice(k,1);}
  exams.push(custom);
  try{App.startExam(custom.id);}finally{for(var m=exams.length-1;m>=0;m--){if(exams[m]&&exams[m].id===custom.id)exams.splice(m,1);}}
}
function injectShortAnswerButton(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-sa-btn"))return;
  var btn=document.createElement("button");btn.type="button";btn.id="wl-ts-sa-btn";btn.className="wl-ts-sa-btn";
  btn.textContent="Luyện Trả lời ngắn (10 câu)";
  btn.title="Rút 10 câu điền đáp án ngắn (ưu tiên câu từng sai) kèm cảnh báo chuẩn làm tròn";
  btn.addEventListener("click",startShortAnswerSprint);
  foot.insertBefore(btn,foot.firstChild);
}
var TRAP_PATTERNS=[
  {re:/làm tròn.*hàng phần trăm/i,msg:"Lưu ý định dạng: Làm tròn kết quả đến hàng phần trăm (2 chữ số thập phân, ví dụ 1.55)."},
  {re:/làm tròn.*hàng phần chục|làm tròn.*hàng phần mười/i,msg:"Lưu ý định dạng: Làm tròn kết quả đến hàng phần chục (1 chữ số thập phân, ví dụ 6.9)."},
  {re:/làm tròn.*hàng đơn vị/i,msg:"Lưu ý định dạng: Làm tròn kết quả đến hàng đơn vị (số nguyên gần nhất)."},
  {re:/1[/]3|1[/]2|0,5/i,check:/log|bất phương trình/i,msg:"Cẩn thận bẫy dấu: Nếu cơ số thuộc (0; 1) thì khi bỏ log/mũ phải ĐỔI CHIỀU bất phương trình và kiểm tra ĐKXĐ > 0."}
];
function injectTrapAndRoundingGuards(){
  var cards=document.querySelectorAll("#questions-container .question-card");
  cards.forEach(function(card){
    if(card.querySelector(".wl-trap-guard"))return;
    var qEl=card.querySelector(".question-content");
    var txt=(qEl&&qEl.textContent)||"";
    for(var i=0;i<TRAP_PATTERNS.length;i++){
      var p=TRAP_PATTERNS[i];
      if(p.re.test(txt)&&(!p.check||p.check.test(txt))){
        var note=document.createElement("div");note.className="wl-trap-guard";
        note.textContent=p.msg;qEl.appendChild(note);break;
      }
    }
  });
}
var MC12_SVGS={
  "mc12-p2-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 175" width="252" height="162"><polygon points="25,115 225,115 255,85 55,85" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.2"/><line x1="190" y1="36" x2="190" y2="154" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="75" y1="36" x2="75" y2="95" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="190" y1="154" x2="75" y2="36" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,2"/><line x1="190" y1="36" x2="132" y2="95" stroke="#38bdf8" stroke-width="1.8"/><circle cx="190" cy="36" r="4" fill="#38bdf8"/><circle cx="190" cy="154" r="3.4" fill="#f59e0b"/><circle cx="75" cy="36" r="4" fill="#10b981"/><circle cx="132" cy="95" r="3.6" fill="#ef4444"/><text x="197" y="38" fill="#38bdf8" font-size="10.5" font-weight="bold">A(3;2;5)</text><text x="197" y="157" fill="#f59e0b" font-size="10.5" font-weight="bold">A′(3;2;-5)</text><text x="18" y="30" fill="#10b981" font-size="10.5" font-weight="bold">B(-6;-6;5)</text><text x="115" y="110" fill="#ef4444" font-size="10.5" font-weight="bold">M(-1,5;-2;0)</text><text x="210" y="108" fill="currentColor" font-size="10">(Oxy)</text></svg></div>',
  "mc12-p3-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 175" width="244" height="162"><polygon points="60,138 180,138 220,106 100,106" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.5"/><line x1="140" y1="24" x2="60" y2="138" stroke="#38bdf8" stroke-width="1.7"/><line x1="140" y1="24" x2="180" y2="138" stroke="#38bdf8" stroke-width="1.7"/><line x1="140" y1="24" x2="220" y2="106" stroke="#38bdf8" stroke-width="1.7"/><line x1="140" y1="24" x2="100" y2="106" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4,3"/><line x1="140" y1="24" x2="140" y2="122" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/><circle cx="140" cy="24" r="3.6" fill="#f59e0b"/><circle cx="140" cy="122" r="3" fill="#f59e0b"/><text x="135" y="16" fill="#f59e0b" font-size="11" font-weight="bold">S (Móc cẩu)</text><text x="47" y="144" fill="currentColor" font-size="10.5" font-weight="bold">A</text><text x="184" y="145" fill="currentColor" font-size="10.5" font-weight="bold">B</text><text x="224" y="109" fill="currentColor" font-size="10.5" font-weight="bold">C</text><text x="88" y="103" fill="currentColor" font-size="10.5" font-weight="bold">D</text><text x="74" y="133" fill="#10b981" font-size="10" font-weight="bold">60°</text><text x="145" y="125" fill="#f59e0b" font-size="10" font-weight="bold">P = 72 kN</text></svg></div>',
  "mc12-p3-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 175" width="248" height="162"><polygon points="55,46 175,46 220,22 100,22" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.5"/><line x1="55" y1="46" x2="220" y2="22" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2" opacity="0.5"/><line x1="175" y1="46" x2="100" y2="22" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2" opacity="0.5"/><line x1="138" y1="34" x2="138" y2="86" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/><line x1="55" y1="46" x2="138" y2="86" stroke="#f59e0b" stroke-width="1.7"/><line x1="175" y1="46" x2="138" y2="86" stroke="#f59e0b" stroke-width="1.7"/><line x1="220" y1="22" x2="138" y2="86" stroke="#f59e0b" stroke-width="1.7"/><line x1="100" y1="22" x2="138" y2="86" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3,2"/><line x1="138" y1="86" x2="138" y2="148" stroke="#f59e0b" stroke-width="2.2"/><circle cx="138" cy="34" r="3" fill="currentColor"/><circle cx="138" cy="86" r="3.4" fill="#38bdf8"/><circle cx="138" cy="148" r="5" fill="#f59e0b"/><text x="43" y="52" fill="currentColor" font-size="10.5" font-weight="bold">A</text><text x="179" y="52" fill="currentColor" font-size="10.5" font-weight="bold">B</text><text x="224" y="25" fill="currentColor" font-size="10.5" font-weight="bold">C</text><text x="88" y="22" fill="currentColor" font-size="10.5" font-weight="bold">D</text><text x="143" y="32" fill="currentColor" font-size="10">O</text><text x="145" y="89" fill="#38bdf8" font-size="10.5" font-weight="bold">I</text><text x="148" y="152" fill="#f59e0b" font-size="10.5" font-weight="bold">M (Đèn)</text></svg></div>'
};
function injectMc12Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-12-thi-thu-mc-tcv-nq-tphcm-2026")return;
  Object.keys(MC12_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=MC12_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}
App.registerHook("afterRenderHome",function(){setTimeout(injectShortAnswerButton,160);});
App.registerHook("afterRenderExam",function(){setTimeout(function(){injectMc12Svgs();injectTrapAndRoundingGuards();},130);});
App.registerHook("afterRenderResult",function(){setTimeout(injectMc12Svgs,130);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(injectShortAnswerButton,360);});
if(document.readyState!=="loading"){setTimeout(injectShortAnswerButton,220);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-4-sa-sprint-trapguard-mc12-js]", wlErr); }

/* === patch-v6-5-oxyz-hcmue-firsthint-js (v6.5) — Chế độ Luyện sâu Oxyz kiểu HCMUE (12 câu: 5 TN + 2 Đ/S + 5 TLN), nút Gợi ý bước đầu tiên (không lộ đáp số) cho câu Phần III và hình vẽ SVG cho Đề mô phỏng 01 ĐGNL HCMUE 2026 === */
try {
(function(App){
if(!App||window.__wl_patch_v65_loaded)return;
window.__wl_patch_v65_loaded=true;

function shuffleArr(arr){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}

function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}

function startOxyzIntensiveHcmue(){
  var exams=App.getExams()||[],leitner=getLeitnerMap();
  var oxyzRe=/oxyz|tọa độ|mặt cầu|mặt phẳng|vectơ|tâm tỷ cự|đẳng phương|tiếp diện/i;
  var p1=[],p2=[],p3=[];
  exams.forEach(function(ex){
    if(!ex||!ex.questions||String(ex.id||"").indexOf("oxyz-hcmue-")===0||String(ex.id||"").indexOf("sa-sprint-")===0||String(ex.id||"").indexOf("tf-drill-")===0||String(ex.id||"").indexOf("sprint-")===0||String(ex.id||"").indexOf("topic-practice-")===0)return;
    var tag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
    [["part1",p1],["part2",p2],["part3",p3]].forEach(function(pair){
      var pk=pair[0],arr=pair[1];
      (ex.questions[pk]||[]).forEach(function(q){
        var txt=String(q.content||"")+" "+String(q.explanation||"");
        if(!oxyzRe.test(txt))return;
        var c=JSON.parse(JSON.stringify(q));
        if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
        var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
        c.__prio=(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))?2:(String(ex.id||"").indexOf("hcmue")!==-1?1:0);
        arr.push(c);
      });
    });
  });

  function pickTop(arr,n){
    var g2=shuffleArr(arr.filter(function(x){return x.__prio===2;}));
    var g1=shuffleArr(arr.filter(function(x){return x.__prio===1;}));
    var g0=shuffleArr(arr.filter(function(x){return x.__prio===0;}));
    return g2.concat(g1,g0).slice(0,n).map(function(x){delete x.__prio;return x;});
  }

  var c1=pickTop(p1,5),c2=pickTop(p2,2),c3=pickTop(p3,5);
  var tot=c1.length+c2.length+c3.length;
  if(!tot)return;

  var custom={
    id:"oxyz-hcmue-intensive",
    grade:12,
    school:"Chuyên đề Oxyz HCMUE",
    examType:"Oxyz Nâng cao 9+",
    title:"Chuyên sâu Oxyz kiểu ĐGNL HCMUE ("+tot+" câu • 25 phút)",
    duration:25,
    description:"Tuyển chọn 5 câu Trắc nghiệm + 2 câu Đúng/Sai + 5 câu Trả lời ngắn Oxyz nâng cao (ưu tiên câu Oxyz trong đề ĐGNL HCMUE và câu từng làm sai).",
    scoringConfig:{
      part1PointPerQuestion:0.5,
      part2PointsMap:{0:0,1:0.25,2:0.5,3:0.75,4:1.25},
      part3PointPerQuestion:1.0
    },
    questions:{part1:c1,part2:c2,part3:c3,part4:[]}
  };
  try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}
  for(var k=exams.length-1;k>=0;k--){if(exams[k]&&exams[k].id==="oxyz-hcmue-intensive")exams.splice(k,1);}
  exams.push(custom);
  try{App.startExam(custom.id);}
  finally{for(var m=exams.length-1;m>=0;m--){if(exams[m]&&exams[m].id===custom.id)exams.splice(m,1);}}
}

function injectOxyzHcmueButton(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-oxyz-hcmue-btn"))return;
  var btn=document.createElement("button");
  btn.type="button";
  btn.id="wl-ts-oxyz-hcmue-btn";
  btn.className="wl-ts-oxyz-hcmue-btn";
  btn.textContent="Luyện sâu Oxyz kiểu HCMUE (12 câu)";
  btn.title="Rút 12 câu Oxyz nâng cao (5 TN + 2 Đ/S + 5 TLN) ưu tiên đề ĐGNL Chuyên biệt HCMUE";
  btn.addEventListener("click",startOxyzIntensiveHcmue);
  foot.insertBefore(btn,foot.firstChild);
}

function extractFirstStepHint(explHtml){
  var plain=String(explHtml||"").replace(/<[^>]+>/g," ").replace(/[ ]+/g," ").trim();
  if(!plain)return "";
  var parts=plain.split(/[.!?;]/);
  var first=(parts[0]||"").trim();
  if(first.length<18&&parts[1])first=first+". "+parts[1].trim();
  if(first.length>145)first=first.slice(0,142)+"...";
  return first;
}

function injectFirstStepHints(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||!ex.questions)return;
  var qMap={};
  [["part1","p1"],["part2","p2"],["part3","p3"],["part4","p4"]].forEach(function(pair){
    (ex.questions[pair[0]]||[]).forEach(function(q){if(q&&q.id)qMap[q.id]=q;});
  });

  var cards=document.querySelectorAll("#questions-container .question-card");
  cards.forEach(function(card){
    if(card.querySelector(".wl-first-hint-wrap"))return;
    var qid=card.getAttribute("data-qid")||(card.id?card.id.replace(/^q-/,""):"");
    if(qid.indexOf("-p3-") === -1 && qid.indexOf("-p4-") === -1)return;
    var qObj=qMap[qid];
    if(!qObj||!qObj.explanation)return;
    var hintTxt=extractFirstStepHint(qObj.explanation);
    if(!hintTxt)return;

    var wrap=document.createElement("div");
    wrap.className="wl-first-hint-wrap";
    wrap.innerHTML='<button type="button" class="wl-first-hint-btn">Gợi ý bước đầu tiên (không lộ đáp số)</button>'
      +'<div class="wl-first-hint-box hidden"><strong>Hướng mở nút thắt:</strong> '+App.escapeHtml(hintTxt)+'</div>';
    var btn=wrap.querySelector(".wl-first-hint-btn"),box=wrap.querySelector(".wl-first-hint-box");
    btn.addEventListener("click",function(){
      var hide=box.classList.toggle("hidden");
      btn.textContent=hide?"Gợi ý bước đầu tiên (không lộ đáp số)":"Ẩn gợi ý bước đầu";
    });
    card.appendChild(wrap);
  });
}

var HCMUE26_01_SVGS={
  "hcmue26-01-p1-26":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 165" width="252" height="154"><circle cx="135" cy="52" r="38" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="35" y1="52" x2="235" y2="52" stroke="#38bdf8" stroke-width="2"/><line x1="135" y1="142" x2="135" y2="20" stroke="currentColor" stroke-width="1.4"/><line x1="135" y1="142" x2="65" y2="52" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,2"/><circle cx="135" cy="142" r="3.6" fill="#f59e0b"/><circle cx="135" cy="52" r="3.2" fill="#10b981"/><circle cx="65" cy="52" r="4" fill="#38bdf8"/><text x="142" y="145" fill="#f59e0b" font-size="10.5" font-weight="bold">O(0;0;0) Radar</text><text x="140" y="45" fill="#10b981" font-size="10" font-weight="bold">I(0;0;20)</text><text x="32" y="42" fill="#38bdf8" font-size="10" font-weight="bold">M(0)=(9;12;20)</text><text x="175" y="28" fill="#10b981" font-size="9.5">R = 15 m</text></svg></div>',
  "hcmue26-01-p3-38":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 155" width="244" height="145"><polygon points="55,125 145,28 225,125" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.6"/><line x1="145" y1="28" x2="122" y2="125" stroke="#f59e0b" stroke-width="1.7"/><line x1="55" y1="125" x2="185" y2="76" stroke="#10b981" stroke-width="1.7"/><circle cx="145" cy="28" r="3.2" fill="#f59e0b"/><circle cx="55" cy="125" r="3.2" fill="#10b981"/><circle cx="225" cy="125" r="3.2" fill="#38bdf8"/><circle cx="185" cy="76" r="3" fill="#10b981"/><text x="140" y="20" fill="#f59e0b" font-size="10.5" font-weight="bold">A(1;2;-1)</text><text x="28" y="138" fill="#10b981" font-size="10.5" font-weight="bold">B(3;0;1)</text><text x="196" y="138" fill="#38bdf8" font-size="10.5" font-weight="bold">C(0;c;0)</text><text x="191" y="77" fill="#10b981" font-size="10" font-weight="bold">M (AC = 2AB)</text></svg></div>',
  "hcmue26-01-p3-40":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 270 175" width="252" height="162"><circle cx="135" cy="96" r="56" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.6"/><polygon points="35,76 215,76 245,56 65,56" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.3"/><ellipse cx="135" cy="66" rx="46" ry="12" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><polygon points="35,160 215,160 245,140 65,140" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.3"/><line x1="135" y1="66" x2="135" y2="152" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3,2"/><circle cx="135" cy="96" r="3.2" fill="#38bdf8"/><circle cx="135" cy="152" r="3" fill="#f59e0b"/><text x="142" y="99" fill="#38bdf8" font-size="10.5" font-weight="bold">I (R = 97/30)</text><text x="220" y="68" fill="#10b981" font-size="10" font-weight="bold">(P)</text><text x="220" y="152" fill="#f59e0b" font-size="10" font-weight="bold">(Q)</text><text x="72" y="62" fill="#10b981" font-size="10" font-weight="bold">(C): r = √8</text></svg></div>'
};

function injectHcmue26Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="hcmue-2026-dgnlcb-toan-de-01")return;
  Object.keys(HCMUE26_01_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=HCMUE26_01_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}

App.registerHook("afterRenderHome",function(){setTimeout(injectOxyzHcmueButton,170);});
App.registerHook("afterRenderExam",function(){setTimeout(function(){injectHcmue26Svgs();injectFirstStepHints();},140);});
App.registerHook("afterRenderResult",function(){setTimeout(injectHcmue26Svgs,140);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(injectOxyzHcmueButton,380);});
if(document.readyState!=="loading"){setTimeout(injectOxyzHcmueButton,230);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-5-oxyz-hcmue-firsthint-js]", wlErr); }

/* === patch-v6-6-passage-weightbd-pdl11-js (v6.6) — Chế độ Luyện cụm Ngữ cảnh & Toán thực tế (10 câu) ở cột trái, Bảng phân rã điểm theo trọng số từng phần (cảnh báo điểm rơi bậc thang Phần II) và hình vẽ SVG Đề Toán 11 THPT Phan Đăng Lưu & Hùng Vương === */
try {
(function(App){
if(!App||window.__wl_patch_v66_loaded)return;
window.__wl_patch_v66_loaded=true;

function shuffleArr(arr){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}

function getLeitnerMap(){try{return JSON.parse(localStorage.getItem("toan_thpt_leitner_v1")||"{}")||{};}catch(e){return {};}}

function startPassageModelingDrill(){
  var exams=App.getExams()||[],leitner=getLeitnerMap();
  var modelRe=/ngữ cảnh|radar|uav|chi tiết máy|vi khuẩn|logistic|dược chất|cứu hộ|lãi suất|khán đài|radio|động cơ|châu chấu|nút chai|dao động|vận tốc|quãng đường|phế phẩm|thẩm định/i;
  var p1=[],p2=[],p3=[];
  exams.forEach(function(ex){
    if(!ex||!ex.questions||String(ex.id||"").indexOf("passage-drill-")===0||String(ex.id||"").indexOf("oxyz-hcmue-")===0||String(ex.id||"").indexOf("sa-sprint-")===0||String(ex.id||"").indexOf("tf-drill-")===0||String(ex.id||"").indexOf("sprint-")===0||String(ex.id||"").indexOf("topic-practice-")===0)return;
    var tag=' <span class="wl-q-src">['+(ex.school||("Toán "+ex.grade))+']</span>';
    [["part1",p1],["part2",p2],["part3",p3]].forEach(function(pair){
      var pk=pair[0],arr=pair[1];
      (ex.questions[pk]||[]).forEach(function(q){
        var txt=String(q.content||"")+" "+String(q.explanation||"");
        if(!modelRe.test(txt))return;
        var c=JSON.parse(JSON.stringify(q));
        if(String(c.content||"").indexOf("wl-q-src")===-1)c.content=String(c.content||"")+tag;
        var lRec=leitner[(ex.id||"")+"__"+(q.id||"")]||leitner[q.id];
        var isPassage=String(q.content||"").indexOf("Ngữ cảnh")!==-1||String(q.id||"").indexOf("-p1-26")!==-1||String(q.id||"").indexOf("-p1-27")!==-1||String(q.id||"").indexOf("-p1-28")!==-1||String(q.id||"").indexOf("-p1-29")!==-1||String(q.id||"").indexOf("-p1-30")!==-1;
        c.__prio=(lRec&&(Number(lRec.box||1)<=1||Number(lRec.wrongCount||0)>0))?2:(isPassage?1:0);
        arr.push(c);
      });
    });
  });

  function pickTop(arr,n){
    var g2=shuffleArr(arr.filter(function(x){return x.__prio===2;}));
    var g1=shuffleArr(arr.filter(function(x){return x.__prio===1;}));
    var g0=shuffleArr(arr.filter(function(x){return x.__prio===0;}));
    return g2.concat(g1,g0).slice(0,n).map(function(x){delete x.__prio;return x;});
  }

  var c1=pickTop(p1,5),c2=pickTop(p2,2),c3=pickTop(p3,3);
  var tot=c1.length+c2.length+c3.length;
  if(!tot)return;

  var custom={
    id:"passage-drill-modeling",
    grade:12,
    school:"Chuyên đề Ngữ cảnh & Thực tế",
    examType:"Đọc hiểu & Mô hình hóa",
    title:"Luyện cụm Ngữ cảnh & Toán thực tế ("+tot+" câu • 20 phút)",
    duration:20,
    description:"Tuyển chọn 5 câu Trắc nghiệm ngữ cảnh + 2 câu Đúng/Sai + 3 câu Trả lời ngắn mô hình hóa thực tế (ưu tiên cụm câu đọc hiểu ĐGNL HCMUE và câu từng làm sai).",
    scoringConfig:{
      part1PointPerQuestion:0.5,
      part2PointsMap:{0:0,1:0.25,2:0.5,3:0.75,4:1.25},
      part3PointPerQuestion:1.0
    },
    questions:{part1:c1,part2:c2,part3:c3,part4:[]}
  };
  try{localStorage.setItem("toan_thpt_study_mode_v1","practice");}catch(e){}
  for(var k=exams.length-1;k>=0;k--){if(exams[k]&&exams[k].id==="passage-drill-modeling")exams.splice(k,1);}
  exams.push(custom);
  try{App.startExam(custom.id);}
  finally{for(var m=exams.length-1;m>=0;m--){if(exams[m]&&exams[m].id===custom.id)exams.splice(m,1);}}
}

function injectPassageDrillButton(){
  var foot=document.querySelector("#wl-topic-sidebar .wl-ts-foot");
  if(!foot||document.getElementById("wl-ts-passage-btn"))return;
  var btn=document.createElement("button");
  btn.type="button";
  btn.id="wl-ts-passage-btn";
  btn.className="wl-ts-passage-btn";
  btn.textContent="Luyện Ngữ cảnh & Thực tế (10 câu)";
  btn.title="Rút 10 câu đọc hiểu ngữ cảnh HCMUE & mô hình hóa thực tế (5 TN + 2 Đ/S + 3 TLN)";
  btn.addEventListener("click",startPassageModelingDrill);
  foot.insertBefore(btn,foot.firstChild);
}

function injectWeightedScoreBreakdown(){
  var resView=document.getElementById("view-result");
  if(!resView||resView.classList.contains("hidden")||document.getElementById("wl-weight-bd-card"))return;
  var ex=App.state&&App.state.currentExam;
  var lastRes=App.state&&App.state.lastResult;
  if(!ex||!ex.questions||!lastRes||!lastRes.partScores)return;

  var isHcmue=String(ex.id||"").indexOf("hcmue")!==-1||String(ex.examType||"").indexOf("HCMUE")!==-1||String(ex.school||"").indexOf("HCMUE")!==-1;
  var ps=lastRes.partScores;
  var rows=[];
  var p1Max=((ex.questions.part1||[]).length)*(ex.scoringConfig&&ex.scoringConfig.part1PointPerQuestion||0.25);
  var p2Max=((ex.questions.part2||[]).length)*1.0;
  var p3Max=((ex.questions.part3||[]).length)*(ex.scoringConfig&&ex.scoringConfig.part3PointPerQuestion||0.5);
  var p4Max=0;
  (ex.questions.part4||[]).forEach(function(q){p4Max+=Number(q.maxPoints||1);});

  if(p1Max>0)rows.push({label:"Phần I • Trắc nghiệm 4 lựa chọn",got:Number(ps.part1||0),max:p1Max,color:"#38bdf8"});
  if(p2Max>0)rows.push({label:"Phần II • Đúng/Sai bậc thang",got:Number(ps.part2||0),max:p2Max,color:"#f59e0b"});
  if(p3Max>0)rows.push({label:"Phần III • Trả lời ngắn",got:Number(ps.part3||0),max:p3Max,color:"#10b981"});
  if(p4Max>0)rows.push({label:"Phần IV • Tự luận tự chấm",got:Number(ps.part4||0),max:p4Max,color:"#a78bfa"});
  if(!rows.length)return;

  var p2Lost=Math.max(0,p2Max-Number(ps.part2||0));
  var html='<div class="wl-wbd-head">'
    +'<span class="wl-wbd-title">Phân rã Điểm theo Trọng số '+(isHcmue?"Chuẩn ĐGNL Chuyên biệt HCMUE (Phần II chiếm 50%)":"Cấu trúc Đề thi")+'</span>'
    +(p2Lost>0.01?'<span class="wl-wbd-warn">Rơi '+p2Lost.toFixed(2)+' đ ở Phần II Đúng/Sai</span>':'<span class="wl-wbd-ok">Giữ trọn điểm Phần II</span>')
    +'</div><div class="wl-wbd-grid">';
  rows.forEach(function(r){
    var pct=r.max>0?Math.min(100,Math.round((r.got/r.max)*100)):0;
    html+='<div class="wl-wbd-item">'
      +'<div class="wl-wbd-row"><span>'+App.escapeHtml(r.label)+'</span><strong>'+r.got.toFixed(2)+' / '+r.max.toFixed(2)+' đ ('+pct+'%)</strong></div>'
      +'<div class="wl-wbd-bar"><div class="wl-wbd-fill" style="width:'+pct+'%;background:'+r.color+'"></div></div>'
      +'</div>';
  });
  html+='</div>';

  var card=document.createElement("div");
  card.id="wl-weight-bd-card";
  card.className="wl-weight-bd-card";
  card.innerHTML=html;

  var target=resView.querySelector(".result-summary-card")||resView.firstChild;
  if(target&&target.parentNode){
    target.parentNode.insertBefore(card,target.nextSibling);
  }
}

var PDL11_SVGS={
  "pdl11-p1-10":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 250 155" width="235" height="145"><polygon points="65,120 145,120 205,92 125,92" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="120" x2="205" y2="92" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="65" y1="22" x2="65" y2="120" stroke="#f59e0b" stroke-width="1.8"/><line x1="65" y1="22" x2="145" y2="120" stroke="currentColor" stroke-width="1.4"/><line x1="65" y1="22" x2="205" y2="92" stroke="#38bdf8" stroke-width="1.8"/><line x1="65" y1="22" x2="125" y2="92" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><text x="58" y="16" fill="#f59e0b" font-size="11" font-weight="bold">S</text><text x="50" y="128" fill="currentColor" font-size="10.5" font-weight="bold">A</text><text x="148" y="130" fill="currentColor" font-size="10.5" font-weight="bold">B</text><text x="210" y="96" fill="#38bdf8" font-size="10.5" font-weight="bold">C (60°)</text><text x="122" y="86" fill="currentColor" font-size="10">D</text></svg></div>',
  "pdl11-p2-2":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 160" width="242" height="150"><polygon points="60,126 150,126 210,96 120,96" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="126" x2="210" y2="96" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="150" y1="126" x2="120" y2="96" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="60" y1="22" x2="60" y2="126" stroke="#f59e0b" stroke-width="1.8"/><line x1="60" y1="22" x2="135" y2="111" stroke="#38bdf8" stroke-width="1.8"/><line x1="60" y1="22" x2="150" y2="126" stroke="currentColor" stroke-width="1.4"/><line x1="60" y1="22" x2="210" y2="96" stroke="currentColor" stroke-width="1.4"/><circle cx="135" cy="111" r="3.2" fill="#38bdf8"/><text x="54" y="16" fill="#f59e0b" font-size="11" font-weight="bold">S</text><text x="45" y="132" fill="currentColor" font-size="10.5" font-weight="bold">A</text><text x="153" y="136" fill="currentColor" font-size="10.5" font-weight="bold">B</text><text x="215" y="99" fill="currentColor" font-size="10.5" font-weight="bold">C</text><text x="115" y="90" fill="currentColor" font-size="10.5" font-weight="bold">D</text><text x="140" y="114" fill="#38bdf8" font-size="10" font-weight="bold">O (60°)</text></svg></div>',
  "pdl11-p3-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 250 165" width="235" height="154"><polygon points="65,128 185,128 135,148" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.5"/><polygon points="65,42 185,42 135,62" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="42" x2="65" y2="128" stroke="#f59e0b" stroke-width="1.8"/><line x1="185" y1="42" x2="185" y2="128" stroke="currentColor" stroke-width="1.5"/><line x1="135" y1="62" x2="135" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="65" y1="128" x2="160" y2="138" stroke="#10b981" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="65" y1="42" x2="160" y2="138" stroke="#38bdf8" stroke-width="1.7"/><circle cx="160" cy="138" r="3" fill="#10b981"/><text x="45" y="44" fill="#f59e0b" font-size="10.5" font-weight="bold">A\'</text><text x="48" y="132" fill="currentColor" font-size="10.5" font-weight="bold">A</text><text x="190" y="132" fill="currentColor" font-size="10.5" font-weight="bold">B</text><text x="132" y="160" fill="currentColor" font-size="10.5" font-weight="bold">C</text><text x="166" y="144" fill="#10b981" font-size="10" font-weight="bold">M</text></svg></div>'
};

function injectPdl11Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-11-ck-phan-dang-luu-hung-vuong-tphcm-2026")return;
  Object.keys(PDL11_SVGS).forEach(function(qid){
    var card=document.querySelector('[data-qid="'+qid+'"]')||document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=PDL11_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}

App.registerHook("afterRenderHome",function(){setTimeout(injectPassageDrillButton,180);});
App.registerHook("afterRenderExam",function(){setTimeout(injectPdl11Svgs,140);});
App.registerHook("afterRenderResult",function(){setTimeout(function(){injectPdl11Svgs();injectWeightedScoreBreakdown();},150);});
document.addEventListener("DOMContentLoaded",function(){setTimeout(injectPassageDrillButton,400);});
if(document.readyState!=="loading"){setTimeout(injectPassageDrillButton,240);}
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-6-passage-weightbd-pdl11-js]", wlErr); }

/* === patch-v6-7-coord-ev-nd12-js (v6.7) — Nút Gợi ý gắn trục Oxyz giải nhanh (30s) cho câu hình chóp/lăng trụ cổ điển, Thẻ phân tích Chiến thuật Kỳ vọng Điểm Phần II Đúng/Sai và hình vẽ SVG cho Đề 12 Toán 12 Nguyễn Du – Phú Nhuận – Nguyễn Hữu Huân === */
try {
(function(App){
if(!App||window.__wl_patch_v67_loaded)return;
window.__wl_patch_v67_loaded=true;

function detectCoordSetup(txt){
  var s=String(txt||"");
  if(/Oxyz|tọa độ/i.test(s))return "";
  if(!/hình chóp|lăng trụ|tứ diện|chóp cụt/i.test(s))return "";
  if(/hình vuông|hình chữ nhật/i.test(s)&&/SA[^.,;]{0,10}perp|SA vuông góc/i.test(s)){
    return "Gắn hệ trục Oxyz với gốc A(0;0;0), tia AB ≡ Ox, tia AD ≡ Oy, tia AS ≡ Oz. Khi đó B(a;0;0), D(0;b;0), C(a;b;0), S(0;0;h); mọi khoảng cách và góc nhị diện tính ngay bằng tích có hướng!";
  }
  if(/lăng trụ đứng/i.test(s)&&/tam giác đều/i.test(s)){
    return "Gắn hệ trục Oxyz với gốc O(0;0;0) tại trung điểm M của BC: tia MC ≡ Ox, tia MA ≡ Oy, đường thẳng qua M song song AA' là Oz. Khi đó B(-a/2;0;0), C(a/2;0;0), A(0;a√3/2;0), A'(0;a√3/2;h).";
  }
  if(/hình thoi/i.test(s)&&/SA[^.,;]{0,10}perp|SA vuông góc/i.test(s)){
    return "Gắn hệ trục Oxyz với gốc A(0;0;0) (hoặc giao điểm hai đường chéo O): nếu góc BAD = 60° cạnh a thì AC = a√3, BD = a; đặt tâm O(0;0;0), OC ≡ Ox, OD ≡ Oy để tọa độ các đỉnh đối xứng đẹp.";
  }
  if(/tam giác vuông/i.test(s)&&/SA[^.,;]{0,10}perp|SA vuông góc/i.test(s)){
    return "Gắn hệ trục Oxyz tại đỉnh góc vuông của đáy (A hoặc B), hai cạnh góc vuông trùng với Ox, Oy và đường cao hình chóp song song với trục Oz.";
  }
  return "Mẹo tọa độ hóa 30s: Chọn gốc O tại chân đường cao của hình chóp/lăng trụ, hai trục Ox, Oy nằm trong mặt đáy vuông góc với nhau và trục Oz trùng với đường cao.";
}

function injectCoordHelpers(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||!ex.questions)return;
  var qMap={};
  [["part1","p1"],["part2","p2"],["part3","p3"],["part4","p4"]].forEach(function(pair){
    (ex.questions[pair[0]]||[]).forEach(function(q){if(q&&q.id)qMap[q.id]=q;});
  });

  var cards=document.querySelectorAll("#questions-container .question-card");
  cards.forEach(function(card){
    if(card.querySelector(".wl-coord-helper-wrap"))return;
    var qid=card.getAttribute("data-qid")||(card.id?card.id.replace(/^q-/,""):"");
    var qObj=qMap[qid];
    if(!qObj)return;
    var tip=detectCoordSetup(qObj.content);
    if(!tip)return;

    var wrap=document.createElement("div");
    wrap.className="wl-coord-helper-wrap";
    wrap.innerHTML='<button type="button" class="wl-coord-helper-btn">Gợi ý gắn trục Oxyz giải nhanh (30s)</button>'
      +'<div class="wl-coord-helper-box hidden"><strong>Hệ trục Oxyz tối ưu:</strong> '+App.escapeHtml(tip)+'</div>';
    var btn=wrap.querySelector(".wl-coord-helper-btn"),box=wrap.querySelector(".wl-coord-helper-box");
    btn.addEventListener("click",function(){
      var hide=box.classList.toggle("hidden");
      btn.textContent=hide?"Gợi ý gắn trục Oxyz giải nhanh (30s)":"Ẩn gợi ý gắn trục Oxyz";
    });
    card.appendChild(wrap);
  });
}

function injectPart2EvStrategyCard(){
  var resView=document.getElementById("view-result");
  if(!resView||resView.classList.contains("hidden")||document.getElementById("wl-ev-strategy-card"))return;
  var ex=App.state&&App.state.currentExam;
  var lastRes=App.state&&App.state.lastResult;
  if(!ex||!ex.questions||!lastRes)return;
  var p2List=ex.questions.part2||[];
  if(!p2List.length)return;

  var ansMap=(App.state&&App.state.answers&&App.state.answers.part2)||{};
  var c4=0,c3=0,c2=0,c10=0;
  p2List.forEach(function(q){
    var corr=String(q.correctAnswer||"T,T,T,F").split(",");
    var user=ansMap[q.id]||{};
    var hit=0;
    for(var i=0;i<4;i++){
      var uVal=user[i];
      var cVal=(String(corr[i]||"").trim().toUpperCase()==="T"||String(corr[i]||"").trim().toUpperCase()==="Đ");
      if(typeof uVal==="boolean"&&uVal===cVal)hit++;
    }
    if(hit===4)c4++;
    else if(hit===3)c3++;
    else if(hit===2)c2++;
    else c10++;
  });

  var jumpPotential=(c3*0.5)+(c2*0.25);
  var html='<div class="wl-ev-head">'
    +'<span class="wl-ev-title">Phân tích Bậc thang Phần II Đúng/Sai (0,1 • 0,25 • 0,5 • 1,0 đ)</span>'
    +'<span class="wl-ev-badge">Tiềm năng bật điểm: +'+jumpPotential.toFixed(2)+' đ</span>'
    +'</div>'
    +'<div class="wl-ev-pills">'
    +'<span class="wl-ev-pill ok">Đúng 4/4 ý (1,0đ): <b>'+c4+' câu</b></span>'
    +'<span class="wl-ev-pill near">Đúng 3/4 ý (0,5đ • sát nút +0,5đ): <b>'+c3+' câu</b></span>'
    +'<span class="wl-ev-pill mid">Đúng 2/4 ý (0,25đ): <b>'+c2+' câu</b></span>'
    +'<span class="wl-ev-pill low">Đúng 0–1 ý (0–0,1đ): <b>'+c10+' câu</b></span>'
    +'</div>'
    +'<div class="wl-ev-note">Chiến thuật kỳ vọng toán học (EV): Ở các câu đã chắc chắn đúng 3/4 ý (0,50 đ), nếu phân vân 50/50 ở ý thứ 4 thì kỳ vọng điểm là 0,5×1,0 + 0,5×0,5 = <b>0,75 đ</b> (lời bình quân +0,25 đ/câu). Hãy tập trung rà lại '+c3+' câu đúng 3/4 ý bên dưới để lấy trọn +'+((c3*0.5).toFixed(2))+' đ!</div>';

  var card=document.createElement("div");
  card.id="wl-ev-strategy-card";
  card.className="wl-ev-strategy-card";
  card.innerHTML=html;

  var anchor=document.getElementById("wl-weight-bd-card")||resView.querySelector(".result-summary-card")||resView.firstChild;
  if(anchor&&anchor.parentNode){
    anchor.parentNode.insertBefore(card,anchor.nextSibling);
  }
}

var ND12_SVGS={
  "nd12-p2-4":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 165" width="242" height="154"><circle cx="130" cy="78" r="46" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.6"/><polygon points="35,104 205,104 235,84 65,84" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.4"/><ellipse cx="130" cy="94" rx="36" ry="9" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.7"/><line x1="130" y1="78" x2="130" y2="94" stroke="#f59e0b" stroke-width="1.7"/><line x1="130" y1="94" x2="166" y2="94" stroke="#10b981" stroke-width="1.7"/><circle cx="130" cy="78" r="3.2" fill="#f59e0b"/><circle cx="130" cy="94" r="2.8" fill="#10b981"/><text x="136" y="75" fill="#f59e0b" font-size="10.5" font-weight="bold">I(1;2;2), R=3</text><text x="138" y="108" fill="#10b981" font-size="10" font-weight="bold">r = √5</text><text x="210" y="99" fill="#10b981" font-size="10" font-weight="bold">(P): d=2</text></svg></div>',
  "nd12-p3-3":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 260 160" width="242" height="150"><line x1="25" y1="135" x2="235" y2="135" stroke="currentColor" stroke-width="1.6"/><path d="M 50 135 Q 130 -15 210 135" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2"/><rect x="84" y="55" width="92" height="80" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.7"/><line x1="130" y1="135" x2="130" y2="25" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/><text x="135" y="38" fill="#f59e0b" font-size="10.5" font-weight="bold">h = 8 m</text><text x="98" y="100" fill="#38bdf8" font-size="10.5" font-weight="bold">Kính S_max</text><text x="45" y="149" fill="currentColor" font-size="10">-4 m</text><text x="200" y="149" fill="currentColor" font-size="10">4 m</text></svg></div>',
  "nd12-p3-6":'<div class="wl-svg-wrap"><svg class="geo-svg" viewBox="0 0 265 155" width="246" height="145"><circle cx="82" cy="82" r="36" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.6"/><line x1="82" y1="82" x2="205" y2="82" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="82" cy="82" r="3.2" fill="#38bdf8"/><circle cx="118" cy="82" r="3.8" fill="#f59e0b"/><circle cx="205" cy="82" r="3.8" fill="#10b981"/><text x="52" y="72" fill="#38bdf8" font-size="10.5" font-weight="bold">I(1;2;3), R=2</text><text x="112" y="100" fill="#f59e0b" font-size="10" font-weight="bold">M_0 (MK_min=3)</text><text x="182" y="68" fill="#10b981" font-size="10.5" font-weight="bold">K(4;6;3)</text><text x="136" y="76" fill="#10b981" font-size="9.5">IK = 5</text></svg></div>'
};

function injectNd12Svgs(){
  var ex=App.state&&App.state.currentExam;
  if(!ex||ex.id!=="toan-12-thi-thu-nguyen-du-phu-nhuan-nhh-tphcm-2026")return;
  Object.keys(ND12_SVGS).forEach(function(qid){
    var card=document.getElementById("q-"+qid);
    if(!card)return;
    var qContent=card.querySelector(".question-content");
    if(!qContent||qContent.querySelector(".geo-svg"))return;
    var div=document.createElement("div");div.innerHTML=ND12_SVGS[qid];qContent.appendChild(div.firstChild);
  });
}

App.registerHook("afterRenderExam",function(){setTimeout(function(){injectNd12Svgs();injectCoordHelpers();},140);});
App.registerHook("afterRenderResult",function(){setTimeout(function(){injectNd12Svgs();injectPart2EvStrategyCard();},160);});
})(window.WebluyenthiApp);
} catch (wlErr) { console.warn("[Webluyenthi Patch Error: patch-v6-7-coord-ev-nd12-js]", wlErr); }
