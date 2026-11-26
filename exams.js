const EXAMS_DATA = [
  {
    "id": "toan-11-gk1-thpt-a",
    "grade": 11,
    "school": "THPT A",
    "examType": "Giữa kỳ 1",
    "title": "Đề kiểm tra Giữa kỳ 1 - Trường THPT A",
    "duration": 60,
    "description": "Ôn tập Hàm số lượng giác, Phương trình lượng giác cơ bản, Dãy số và Cấp số cộng.",
    "scoringConfig": {
      "part1PointPerQuestion": 0.25,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "thpt-a-p1-q1",
          "content": "Tập xác định của hàm số $y = \\tan\\left(2x - \\frac{\\pi}{3}\\right)$ là:",
          "options": [
            "$D = \\mathbb{R} \\setminus \\left\\{\\frac{5\\pi}{12} + k\\pi, k \\in \\mathbb{Z}\\right\\}$",
            "$D = \\mathbb{R} \\setminus \\left\\{\\frac{5\\pi}{12} + \\frac{k\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$",
            "$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{6} + \\frac{k\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$",
            "$D = \\mathbb{R} \\setminus \\left\\{\\frac{5\\pi}{6} + k\\pi, k \\in \\mathbb{Z}\\right\\}$"
          ],
          "correctIndex": 1,
          "explanation": "Hàm số $\\tan u$ xác định khi $\\cos u \\neq 0 \\Leftrightarrow u \\neq \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$).<br>Áp dụng với $u = 2x - \\frac{\\pi}{3}$: $2x - \\frac{\\pi}{3} \\neq \\frac{\\pi}{2} + k\\pi \\Leftrightarrow 2x \\neq \\frac{5\\pi}{6} + k\\pi \\Leftrightarrow x \\neq \\frac{5\\pi}{12} + \\frac{k\\pi}{2}$ ($k \\in \\mathbb{Z}$)."
        },
        {
          "id": "thpt-a-p1-q2",
          "content": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -2$ và công sai $d = 3$. Giá trị của $u_{10}$ bằng:",
          "options": [
            "$25$",
            "$28$",
            "$-32$",
            "$22$"
          ],
          "correctIndex": 0,
          "explanation": "Công thức số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d$.<br>Thay $u_1 = -2$, $d = 3$ và $n = 10$, ta được: $u_{10} = -2 + (10 - 1) \\cdot 3 = -2 + 27 = 25$."
        }
      ],
      "part2": [
        {
          "id": "thpt-a-p2-q1",
          "content": "Cho phương trình lượng giác $\\sin\\left(x + \\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$ (*). Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Phương trình (*) tương đương với $x + \\frac{\\pi}{4} = \\frac{\\pi}{4} + k2\\pi$ hoặc $x + \\frac{\\pi}{4} = \\frac{3\\pi}{4} + k2\\pi$ ($k \\in \\mathbb{Z}$).",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Họ nghiệm của phương trình (*) là $x = k2\\pi$ và $x = \\frac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$).",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Trên khoảng $(0; \\pi)$, phương trình (*) có đúng $2$ nghiệm.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Tổng các nghiệm của phương trình (*) thuộc đoạn $[0; \\pi]$ bằng $\\frac{\\pi}{2}$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $\\sin u = \\sin \\frac{\\pi}{4} \\Leftrightarrow u = \\frac{\\pi}{4} + k2\\pi$ hoặc $u = \\pi - \\frac{\\pi}{4} + k2\\pi = \\frac{3\\pi}{4} + k2\\pi$.<br>b) Đúng: Trừ $\\frac{\\pi}{4}$ hai vế ta có $x = k2\\pi$ và $x = \\frac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$).<br>c) Sai: Trên $(0; \\pi)$, chỉ có duy nhất nghiệm $x = \\frac{\\pi}{2}$.<br>d) Đúng: Các nghiệm trên $[0; \\pi]$ gồm $x = 0$ và $x = \\frac{\\pi}{2}$, tổng bằng $\\frac{\\pi}{2}$."
        }
      ],
      "part3": [
        {
          "id": "thpt-a-p3-q1",
          "content": "Một dãy số $(u_n)$ được xác định bởi $u_1 = 1$ và $u_{n+1} = u_n + 2n + 1$ với mọi $n \\ge 1$. Tính giá trị của $u_{15}$.",
          "correctAnswer": "225",
          "explanation": "Ta có $u_{15} - u_1 = 3 + 5 + \\dots + 29 = \\frac{(3 + 29) \\cdot 14}{2} = 224$.<br>Suy ra $u_{15} = 1 + 224 = 225$."
        }
      ]
    }
  },
  {
    "id": "toan-11-on-tap-luong-giac-day-so",
    "grade": 11,
    "school": "THPT B",
    "examType": "Ôn tập",
    "title": "Đề ôn tập Lượng giác & Dãy số - Trường B",
    "duration": 45,
    "description": "Đề luyện tập chuyên sâu về công thức lượng giác, cấp số nhân và dãy số tăng/giảm.",
    "scoringConfig": {
      "part1PointPerQuestion": 0.25,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "truong-b-p1-q1",
          "content": "Cho $\\sin \\alpha = \\frac{3}{5}$ với $\\frac{\\pi}{2} < \\alpha < \\pi$. Giá trị của $\\cos \\alpha$ là:",
          "options": [
            "$\\frac{4}{5}$",
            "$-\\frac{4}{5}$",
            "$\\frac{16}{25}$",
            "$-\\frac{16}{25}$"
          ],
          "correctIndex": 1,
          "explanation": "Ta có $\\cos^2 \\alpha = 1 - \\frac{9}{25} = \\frac{16}{25}$. Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos \\alpha = -\\frac{4}{5}$."
        },
        {
          "id": "truong-b-p1-q2",
          "content": "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = -3$. Số hạng thứ $4$ của cấp số nhân là:",
          "options": [
            "$-54$",
            "$54$",
            "$-18$",
            "$18$"
          ],
          "correctIndex": 0,
          "explanation": "Ta có $u_4 = u_1 \\cdot q^3 = 2 \\cdot (-3)^3 = -54$."
        }
      ],
      "part2": [
        {
          "id": "truong-b-p2-q1",
          "content": "Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\frac{2n - 1}{n + 1}$ với $n \\in \\mathbb{N}^*$. Xét tính đúng sai của các nhận định sau:",
          "statements": [
            {
              "id": "a",
              "text": "Số hạng thứ $3$ của dãy số là $u_3 = \\frac{5}{4}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Hiệu $u_{n+1} - u_n = \\frac{3}{(n+2)(n+1)}$ với mọi $n \\ge 1$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Dãy số $(u_n)$ là dãy số giảm.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Dãy số $(u_n)$ bị chặn trên bởi số $2$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $u_3 = \\frac{5}{4}$.<br>b) Đúng: $u_{n+1} - u_n = \\frac{3}{(n+2)(n+1)}$.<br>c) Sai: Hiệu dương nên $(u_n)$ là dãy số tăng.<br>d) Đúng: $u_n = 2 - \\frac{3}{n+1} < 2$."
        }
      ],
      "part3": [
        {
          "id": "truong-b-p3-q1",
          "content": "Biết $\\cos 2x = -\\frac{7}{25}$ và $\\frac{\\pi}{2} < 2x < \\pi$. Tính giá trị của biểu thức $P = 25\\cos x$.",
          "correctAnswer": "15",
          "explanation": "Từ $2\\cos^2 x - 1 = -\\frac{7}{25} \\Rightarrow \\cos^2 x = \\frac{9}{25}$. Vì $\\frac{\\pi}{4} < x < \\frac{\\pi}{2}$ nên $\\cos x = \\frac{3}{5} \\Rightarrow P = 15$."
        }
      ]
    }
  },
  {
    "id": "toan-11-ck1-ntmk-tphcm-2025-2026",
    "grade": 11,
    "school": "THPT Nguyễn Thị Minh Khai (TP.HCM)",
    "examType": "Cuối kỳ 1",
    "sourceLabel": "Tham khảo cấu trúc & bài toán từ TOANMATH.com",
    "sourceUrl": "https://toanmath.com/2026/01/de-hoc-ki-1-toan-11-nam-2025-2026-truong-thpt-nguyen-thi-minh-khai-tp-hcm.html",
    "title": "Đề Cuối kỳ 1 Toán 11 — THPT Nguyễn Thị Minh Khai (TP.HCM)",
    "duration": 90,
    "description": "Đúng cấu trúc đề kiểm tra Cuối kỳ 1 năm học 2025–2026 trường THPT Nguyễn Thị Minh Khai (TP.HCM): 8 câu Trắc nghiệm 4 lựa chọn (4,0đ), 2 câu Đúng/Sai (2,0đ) và 2 câu Tự luận (4,0đ, kèm biểu điểm tự chấm).",
    "scoringConfig": {
      "part1PointPerQuestion": 0.5,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "ntmk-11-p1-q1",
          "content": "Nghiệm của phương trình $\\sin 2x = \\frac{1}{2}$ là:",
          "options": [
            "$x = \\frac{\\pi}{12} + k\\pi$ hoặc $x = \\frac{5\\pi}{12} + k\\pi$ ($k \\in \\mathbb{Z}$)",
            "$x = \\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\frac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
            "$x = \\frac{\\pi}{12} + k2\\pi$ hoặc $x = \\frac{5\\pi}{12} + k2\\pi$ ($k \\in \\mathbb{Z}$)",
            "$x = \\frac{\\pi}{6} + k\\pi$ hoặc $x = -\\frac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$)"
          ],
          "correctIndex": 0,
          "explanation": "Ta có $\\sin 2x = \\frac{1}{2} = \\sin\\frac{\\pi}{6} \\Leftrightarrow 2x = \\frac{\\pi}{6} + k2\\pi$ hoặc $2x = \\frac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$).<br>Chia hai vế cho $2$ được $x = \\frac{\\pi}{12} + k\\pi$ hoặc $x = \\frac{5\\pi}{12} + k\\pi$ ($k \\in \\mathbb{Z}$)."
        },
        {
          "id": "ntmk-11-p1-q2",
          "content": "Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và $u_5 = 15$. Công sai $d$ của cấp số cộng đó bằng:",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 1,
          "explanation": "Ta có $u_5 = u_1 + 4d \\Rightarrow 15 = 3 + 4d \\Rightarrow d = 3$."
        },
        {
          "id": "ntmk-11-p1-q3",
          "content": "Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Tổng $4$ số hạng đầu tiên của cấp số nhân là:",
          "options": [
            "$54$",
            "$80$",
            "$82$",
            "$160$"
          ],
          "correctIndex": 1,
          "explanation": "Áp dụng công thức $S_4 = u_1 \\cdot \\frac{q^4 - 1}{q - 1} = 2 \\cdot \\frac{3^4 - 1}{3 - 1} = 81 - 1 = 80$."
        },
        {
          "id": "ntmk-11-p1-q4",
          "content": "Giá trị của giới hạn $\\lim \\frac{3n - 2}{n + 5}$ bằng:",
          "options": [
            "$-\\frac{2}{5}$",
            "$0$",
            "$3$",
            "$+\\infty$"
          ],
          "correctIndex": 2,
          "explanation": "Chia cả tử và mẫu cho $n$: $\\lim \\frac{3 - \\frac{2}{n}}{1 + \\frac{5}{n}} = \\frac{3}{1} = 3$."
        },
        {
          "id": "ntmk-11-p1-q5",
          "content": "Giá trị của giới hạn $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$ bằng:",
          "options": [
            "$0$",
            "$2$",
            "$4$",
            "$+\\infty$"
          ],
          "correctIndex": 2,
          "explanation": "Với $x \\neq 2$, $\\frac{x^2 - 4}{x - 2} = \\frac{(x - 2)(x + 2)}{x - 2} = x + 2$.<br>Suy ra $\\lim_{x \\to 2}(x + 2) = 4$."
        },
        {
          "id": "ntmk-11-p1-q6",
          "content": "Hình chóp ngũ giác có tổng số cạnh (gồm cả cạnh đáy và cạnh bên) bằng bao nhiêu?",
          "options": [
            "$6$",
            "$8$",
            "$10$",
            "$12$"
          ],
          "correctIndex": 2,
          "explanation": "Hình chóp ngũ giác có $5$ cạnh đáy và $5$ cạnh bên, nên tổng số cạnh là $5 + 5 = 10$."
        },
        {
          "id": "ntmk-11-p1-q7",
          "content": "Thống kê thời gian tự học (phút) của $20$ học sinh cho bảng ghép nhóm: $[10; 20)$ có $4$ bạn, $[20; 30)$ có $6$ bạn, $[30; 40)$ có $10$ bạn. Số trung bình cộng của mẫu số liệu ghép nhóm trên là:",
          "options": [
            "$25$",
            "$27$",
            "$28$",
            "$30$"
          ],
          "correctIndex": 2,
          "explanation": "Giá trị đại diện các nhóm lần lượt là $15, 25, 35$.<br>Số trung bình: $\\bar{x} = \\frac{15 \\cdot 4 + 25 \\cdot 6 + 35 \\cdot 10}{20} = \\frac{60 + 150 + 350}{20} = \\frac{560}{20} = 28$."
        },
        {
          "id": "ntmk-11-p1-q8",
          "content": "Tính giới hạn $L = \\lim_{x \\to +\\infty} \\frac{2x^2 - x + 1}{x^2 + 3}$.",
          "options": [
            "$L = 0$",
            "$L = 1$",
            "$L = 2$",
            "$L = \\frac{1}{3}$"
          ],
          "correctIndex": 2,
          "explanation": "Chia cả tử và mẫu cho $x^2$: $L = \\lim_{x \\to +\\infty} \\frac{2 - \\frac{1}{x} + \\frac{1}{x^2}}{1 + \\frac{3}{x^2}} = 2$."
        }
      ],
      "part2": [
        {
          "id": "ntmk-11-p2-q1",
          "content": "Do nhu cầu đi lại của gia đình, anh An tích góp tiền mua một chiếc ôtô điện VinFast trị giá $1{,}259$ tỉ đồng thành hai đợt:<br>• <b>Đợt 1:</b> Tháng thứ nhất tích góp $a$ triệu đồng, mỗi tháng sau nhiều hơn tháng ngay trước $2$ triệu đồng; đến tháng thứ $10$ số tiền tích góp trong tháng đó là $21$ triệu đồng. Hết đợt 1, anh An tích góp được tổng cộng $624$ triệu đồng.<br>• <b>Đợt 2:</b> Với số tiền còn lại, anh tích góp tháng đầu là $5$ triệu đồng và mỗi tháng tiếp theo gấp đôi tháng ngay trước nó.<br>Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Đợt 1 là một cấp số cộng có công sai $d = 2$ (triệu đồng) và số hạng đầu $u_1 = 3$ (triệu đồng).",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Đợt 2 là một cấp số nhân có số hạng đầu $v_1 = 5$ (triệu đồng) và công bội $q = 2$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Anh An tích góp hết đợt 1 trong đúng $25$ tháng.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Để đủ tiền mua ôtô thì anh An cần tích góp ít nhất $31$ tháng.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $u_{10} = a + 9d = 21 \\Rightarrow a + 18 = 21 \\Rightarrow u_1 = a = 3$ triệu đồng.<br>b) Đúng: Tháng đầu $v_1 = 5$ triệu, mỗi tháng sau gấp đôi nên $q = 2$.<br>c) Sai: Tổng $n$ tháng đợt 1 là $S_n = \\frac{n}{2}[2 \\cdot 3 + (n - 1) \\cdot 2] = n(n + 2) = 624 \\Leftrightarrow n^2 + 2n - 624 = 0 \\Rightarrow n = 24$ tháng (không phải $25$).<br>d) Đúng: Số tiền còn lại là $1259 - 624 = 635$ triệu. Đợt 2 sau $k$ tháng có $T_k = 5(2^k - 1) \\ge 635 \\Leftrightarrow 2^k \\ge 128 = 2^7 \\Rightarrow k \\ge 7$. Tổng cộng ít nhất $24 + 7 = 31$ tháng."
        },
        {
          "id": "ntmk-11-p2-q2",
          "content": "Phỏng vấn $100$ học sinh về thời gian (đơn vị: giờ) sử dụng mạng xã hội trong một ngày, ta thu được bảng số liệu ghép nhóm:<br>• $[0; 1)$: $8$ HS &nbsp;|&nbsp; $[1; 2)$: $12$ HS &nbsp;|&nbsp; $[2; 3)$: $16$ HS &nbsp;|&nbsp; $[3; 4)$: $34$ HS &nbsp;|&nbsp; $[4; 5)$: $20$ HS &nbsp;|&nbsp; $[5; 6)$: $10$ HS.<br>Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Ước lượng thời gian trung bình học sinh sử dụng mạng xã hội trong một ngày là $3{,}26$ giờ.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Có đúng $36$ học sinh sử dụng mạng xã hội ít hơn $3$ giờ mỗi ngày.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Mốt của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) là $3{,}56$ giờ.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Ước lượng có khoảng $75\\%$ học sinh sử dụng mạng xã hội không quá $4{,}5$ giờ mỗi ngày.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $\\bar{x} = \\frac{0{,}5\\cdot 8 + 1{,}5\\cdot 12 + 2{,}5\\cdot 16 + 3{,}5\\cdot 34 + 4{,}5\\cdot 20 + 5{,}5\\cdot 10}{100} = \\frac{326}{100} = 3{,}26$ (giờ).<br>b) Đúng: Số học sinh dùng ít hơn $3$ giờ là $8 + 12 + 16 = 36$ học sinh.<br>c) Đúng: Nhóm chứa mốt là $[3; 4)$ ($n_m = 34$). $M_o = 3 + \\frac{34 - 16}{(34 - 16) + (34 - 20)} \\cdot 1 = 3 + \\frac{18}{32} = 3{,}5625 \\approx 3{,}56$ (giờ).<br>d) Sai: Tứ phân vị thứ ba $Q_3$ thuộc nhóm $[4; 5)$ (vì $8+12+16+34 = 70 < 75 \\le 90$). $Q_3 = 4 + \\frac{75 - 70}{20} \\cdot 1 = 4{,}25$ (giờ), không phải $4{,}5$ giờ."
        }
      ],
      "part3": [],
      "part4": [
        {
          "id": "ntmk-11-p4-q1",
          "maxPoints": 1.5,
          "content": "<b>(1,5 điểm)</b> Giải các bài toán sau:<br>a) Tính giới hạn $I = \\lim \\left(\\sqrt{4n^2 + 6n} - 2n\\right)$.<br>b) Tìm giá trị tham số thực $a$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 5x + 6}{x - 2} & \\text{khi } x \\neq 2 \\\\ 2a + 1 & \\text{khi } x = 2 \\end{cases}$ liên tục tại điểm $x = 2$.",
          "explanation": "<b>a) (0,75 điểm):</b> Nhân và chia cho biểu thức liên hợp:<br>$I = \\lim \\frac{(4n^2 + 6n) - 4n^2}{\\sqrt{4n^2 + 6n} + 2n} = \\lim \\frac{6n}{n\\left(\\sqrt{4 + \\frac{6}{n}} + 2\\right)} = \\lim \\frac{6}{\\sqrt{4 + \\frac{6}{n}} + 2} = \\frac{6}{2 + 2} = \\frac{3}{2}$.<br><br><b>b) (0,75 điểm):</b><br>• Tập xác định $D = \\mathbb{R}$, chứa $x_0 = 2$. Giá trị $f(2) = 2a + 1$.<br>• $\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{x - 2} = \\lim_{x \\to 2} (x - 3) = -1$.<br>• Hàm số liên tục tại $x = 2 \\Leftrightarrow \\lim_{x \\to 2} f(x) = f(2) \\Leftrightarrow 2a + 1 = -1 \\Leftrightarrow a = -1$."
        },
        {
          "id": "ntmk-11-p4-q2",
          "maxPoints": 2.5,
          "content": "<b>(2,5 điểm — Trích đề HK1 THPT Nguyễn Thị Minh Khai TP.HCM)</b> Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB = 2DC$. Gọi $M$ là điểm thuộc cạnh $AB$ sao cho $AM = 2MB$.<br>a) Tìm giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.<br>b) Gọi $O$ là giao điểm của $AC$ và $BD$. Chứng minh $OM \\parallel (SBC)$.<br>c) Gọi $G$ là trọng tâm tam giác $SAC$. Gọi $K$ là giao điểm của đường thẳng $MG$ với mặt phẳng $(SBD)$. Chứng minh diện tích của tam giác $OMG$ bằng diện tích của tam giác $OKG$.<figure class=\"geo-figure\"><svg viewBox=\"0 0 420 260\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hình chóp S.ABCD đáy hình thang\">\n  <!-- Nét đứt bên trong / khuất -->\n  <line x1=\"70\" y1=\"185\" x2=\"350\" y2=\"185\" class=\"geo-dashed\" />\n  <line x1=\"70\" y1=\"185\" x2=\"275\" y2=\"230\" class=\"geo-dashed-accent\" />\n  <line x1=\"350\" y1=\"185\" x2=\"135\" y2=\"230\" class=\"geo-dashed-accent\" />\n  <line x1=\"185\" y1=\"30\" x2=\"220\" y2=\"207\" class=\"geo-dashed\" />\n  <line x1=\"257\" y1=\"185\" x2=\"208\" y2=\"213\" class=\"geo-dashed-highlight\" />\n  <line x1=\"257\" y1=\"185\" x2=\"180\" y2=\"142\" class=\"geo-dashed-highlight\" />\n  <!-- Nét liền nhìn thấy -->\n  <line x1=\"185\" y1=\"30\" x2=\"70\" y2=\"185\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"30\" x2=\"350\" y2=\"185\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"30\" x2=\"135\" y2=\"230\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"30\" x2=\"275\" y2=\"230\" class=\"geo-solid\" />\n  <line x1=\"70\" y1=\"185\" x2=\"135\" y2=\"230\" class=\"geo-solid\" />\n  <line x1=\"135\" y1=\"230\" x2=\"275\" y2=\"230\" class=\"geo-solid\" />\n  <line x1=\"275\" y1=\"230\" x2=\"350\" y2=\"185\" class=\"geo-solid\" />\n  <!-- Giao tuyến Sx // AB -->\n  <line x1=\"100\" y1=\"30\" x2=\"290\" y2=\"30\" class=\"geo-dashed-highlight\" />\n  <!-- Các đỉnh -->\n  <circle cx=\"185\" cy=\"30\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"70\" cy=\"185\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"350\" cy=\"185\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"135\" cy=\"230\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"275\" cy=\"230\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"257\" cy=\"185\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"208\" cy=\"213\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"180\" cy=\"142\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"180\" y=\"20\" class=\"geo-label\">S</text>\n  <text x=\"295\" y=\"34\" class=\"geo-label-accent\">x (Sx // AB)</text>\n  <text x=\"52\" y=\"188\" class=\"geo-label\">A</text>\n  <text x=\"358\" y=\"188\" class=\"geo-label\">B</text>\n  <text x=\"122\" y=\"246\" class=\"geo-label\">D</text>\n  <text x=\"282\" y=\"246\" class=\"geo-label\">C</text>\n  <text x=\"252\" y=\"175\" class=\"geo-label-accent\">M</text>\n  <text x=\"204\" y=\"226\" class=\"geo-label-accent\">O</text>\n  <text x=\"163\" y=\"140\" class=\"geo-label-accent\">G</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Chóp S.ABCD có đáy hình thang AB // CD (AB = 2CD), điểm M trên AB (AM = 2MB), giao điểm O = AC ∩ BD và trọng tâm G của △SAC.</figcaption></figure>",
          "explanation": "<b>a) (0,75 điểm):</b><br>• Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$, đồng thời $AB \\subset (SAB)$, $CD \\subset (SCD)$ và $AB \\parallel CD$.<br>• Suy ra giao tuyến $(SAB) \\cap (SCD)$ là đường thẳng $Sx$ đi qua $S$ và song song với $AB$ (và $CD$).<br><br><b>b) (0,75 điểm):</b><br>• Trong hình thang $ABCD$ ($AB \\parallel CD$), theo định lí Thalès ta có $\\dfrac{OA}{OC} = \\dfrac{AB}{CD} = 2 \\Rightarrow \\dfrac{AO}{AC} = \\dfrac{2}{3}$.<br>• Lại có $AM = 2MB \\Rightarrow \\dfrac{AM}{AB} = \\dfrac{2}{3}$.<br>• Xét $\\triangle ABC$ có $\\dfrac{AO}{AC} = \\dfrac{AM}{AB} = \\dfrac{2}{3} \\Rightarrow OM \\parallel BC$. Vì $BC \\subset (SBC)$ và $OM \\not\\subset (SBC)$ nên $OM \\parallel (SBC)$.<br><br><b>c) (1,0 điểm):</b><br>• Gọi $E$ là trung điểm $AC$. Vì $G$ là trọng tâm $\\triangle SAC$ nên $G \\in SE$ và $\\dfrac{GS}{GE} = 2$.<br>• Trong mặt phẳng $(ABCD)$, gọi $P = ME \\cap BD$. Khi đó $SP = (SME) \\cap (SBD)$, suy ra $K = MG \\cap SP$.<br>• Trong đáy $ABCD$, do $AB \\parallel CD$, $AB = 2CD$, $AM = 2MB$ và $E$ là trung điểm $AC$, tính tỷ số giao điểm $P = ME \\cap BD$ cho ra $\\overrightarrow{MP} = 4\\overrightarrow{ME}$, suy ra $\\dfrac{ME}{MP} = \\dfrac{1}{4}$ và $\\dfrac{EP}{EM} = 3$.<br>• Áp dụng định lí Menelaus cho $\\triangle SEP$ với cát tuyến $M - G - K$:<br>$\\dfrac{ME}{MP} \\cdot \\dfrac{KP}{KS} \\cdot \\dfrac{GS}{GE} = 1 \\Rightarrow \\dfrac{1}{4} \\cdot \\dfrac{KP}{KS} \\cdot 2 = 1 \\Rightarrow \\dfrac{KP}{KS} = 2 \\Rightarrow \\dfrac{SK}{SP} = \\dfrac{1}{3}$.<br>• Áp dụng định lí Menelaus cho $\\triangle MKP$ với cát tuyến $S - G - E$:<br>$\\dfrac{SK}{SP} \\cdot \\dfrac{EP}{EM} \\cdot \\dfrac{GM}{GK} = 1 \\Rightarrow \\dfrac{1}{3} \\cdot 3 \\cdot \\dfrac{GM}{GK} = 1 \\Rightarrow GM = GK$.<br>• Vậy $G$ là trung điểm của đoạn $MK$. Hai tam giác $\\triangle OMG$ và $\\triangle OKG$ có chung đường cao hạ từ $O$ xuống $MK$ và đáy $GM = GK$, suy ra $S_{\\triangle OMG} = S_{\\triangle OKG}$ (đpcm)."
        }
      ]
    }
  },
  {
    "id": "toan-12-chuan-thpt-de-01",
    "grade": 12,
    "school": "Chuẩn Bộ GD&ĐT (90 phút)",
    "examType": "Thi thử THPT",
    "title": "Đề luyện thi Tốt nghiệp THPT Toán 12 — Chuẩn cấu trúc mới (Đề 01)",
    "duration": 90,
    "description": "Đủ 22 câu chuẩn cấu trúc đề thi Tốt nghiệp THPT mới (90 phút, 10 điểm): 12 câu Trắc nghiệm (3đ), 4 câu Đúng/Sai thực tế & tổng hợp (4đ), 6 câu Trả lời ngắn phân hóa (3đ).",
    "scoringConfig": {
      "part1PointPerQuestion": 0.25,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "t12-d1-p1-q1",
          "content": "Hàm số $y = x^3 - 3x^2 + 2$ nghịch biến trên khoảng nào dưới đây?",
          "options": [
            "$(-\\infty; 0)$",
            "$(0; 2)$",
            "$(2; +\\infty)$",
            "$(-2; 0)$"
          ],
          "correctIndex": 1,
          "explanation": "Ta có $y' = 3x^2 - 6x = 3x(x - 2)$. Cho $y' < 0 \\Leftrightarrow 0 < x < 2$. Vậy hàm số nghịch biến trên $(0; 2)$."
        },
        {
          "id": "t12-d1-p1-q2",
          "content": "Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x - 1}{x + 1}$ có phương trình là:",
          "options": [
            "$y = -1$",
            "$y = 1$",
            "$y = 2$",
            "$x = -1$"
          ],
          "correctIndex": 2,
          "explanation": "Ta có $\\lim_{x \\to \\pm\\infty} \\frac{2x - 1}{x + 1} = 2$, nên tiệm cận ngang là $y = 2$."
        },
        {
          "id": "t12-d1-p1-q3",
          "content": "Giá trị nhỏ nhất của hàm số $y = x^4 - 2x^2 + 3$ trên đoạn $[0; 2]$ bằng:",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$11$"
          ],
          "correctIndex": 1,
          "explanation": "$y' = 4x^3 - 4x = 0 \\Leftrightarrow x \\in \\{0; 1\\}$ trên $[0; 2]$. Tính $y(0) = 3$, $y(1) = 2$, $y(2) = 11$. Vậy $\\min_{[0;2]} y = 2$."
        },
        {
          "id": "t12-d1-p1-q4",
          "content": "Họ tất cả các nguyên hàm của hàm số $f(x) = 3x^2 + 2x$ là:",
          "options": [
            "$x^3 + x^2 + C$",
            "$6x + 2 + C$",
            "$3x^3 + 2x^2 + C$",
            "$\\frac{x^3}{3} + x^2 + C$"
          ],
          "correctIndex": 0,
          "explanation": "Ta có $\\int (3x^2 + 2x)\\,dx = x^3 + x^2 + C$."
        },
        {
          "id": "t12-d1-p1-q5",
          "content": "Giá trị của tích phân $I = \\int_0^2 (3x^2 + 1)\\,dx$ bằng:",
          "options": [
            "$8$",
            "$9$",
            "$10$",
            "$12$"
          ],
          "correctIndex": 2,
          "explanation": "$I = \\left.(x^3 + x)\\right|_0^2 = (8 + 2) - 0 = 10$."
        },
        {
          "id": "t12-d1-p1-q6",
          "content": "Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(3; 4; -1)$. Tọa độ trung điểm của đoạn thẳng $AB$ là:",
          "options": [
            "$(2; 1; 1)$",
            "$(4; 2; 2)$",
            "$(1; 3; -2)$",
            "$(2; -1; 1)$"
          ],
          "correctIndex": 0,
          "explanation": "Tọa độ trung điểm là $\\left(\\frac{1+3}{2}; \\frac{-2+4}{2}; \\frac{3-1}{2}\\right) = (2; 1; 1)$."
        },
        {
          "id": "t12-d1-p1-q7",
          "content": "Trong không gian $Oxyz$, một vectơ pháp tuyến của mặt phẳng $(P): 2x - 3y + z - 5 = 0$ là:",
          "options": [
            "$\\vec{n} = (2; 3; 1)$",
            "$\\vec{n} = (2; -3; 1)$",
            "$\\vec{n} = (2; -3; -5)$",
            "$\\vec{n} = (-3; 1; -5)$"
          ],
          "correctIndex": 1,
          "explanation": "Mặt phẳng $Ax + By + Cz + D = 0$ có một vectơ pháp tuyến là $(A; B; C) = (2; -3; 1)$."
        },
        {
          "id": "t12-d1-p1-q8",
          "content": "Trong không gian $Oxyz$, bán kính của mặt cầu $(S): (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$ bằng:",
          "options": [
            "$2$",
            "$4$",
            "$8$",
            "$16$"
          ],
          "correctIndex": 1,
          "explanation": "Mặt cầu có $R^2 = 16 \\Rightarrow R = 4$."
        },
        {
          "id": "t12-d1-p1-q9",
          "content": "Trong không gian $Oxyz$, cho $\\vec{u} = (1; -2; 3)$ và $\\vec{v} = (2; 1; -1)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:",
          "options": [
            "$-3$",
            "$3$",
            "$7$",
            "$-1$"
          ],
          "correctIndex": 0,
          "explanation": "$\\vec{u} \\cdot \\vec{v} = 1 \\cdot 2 + (-2) \\cdot 1 + 3 \\cdot (-1) = 2 - 2 - 3 = -3$."
        },
        {
          "id": "t12-d1-p1-q10",
          "content": "Cho mẫu số liệu ghép nhóm có các nhóm là $[10; 20), [20; 30), [30; 40), [40; 50)$ (đều có tần số dương). Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng:",
          "options": [
            "$10$",
            "$30$",
            "$40$",
            "$50$"
          ],
          "correctIndex": 2,
          "explanation": "Khoảng biến thiên $R = u_{m+1} - u_1 = 50 - 10 = 40$."
        },
        {
          "id": "t12-d1-p1-q11",
          "content": "Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}6$ và $P(A \\cap B) = 0{,}24$. Xác suất có điều kiện $P(B \\mid A)$ bằng:",
          "options": [
            "$0{,}144$",
            "$0{,}36$",
            "$0{,}4$",
            "$0{,}84$"
          ],
          "correctIndex": 2,
          "explanation": "Ta có $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}24}{0{,}6} = 0{,}4$."
        },
        {
          "id": "t12-d1-p1-q12",
          "content": "Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi $y = x$, trục $Ox$, $x = 0$ và $x = 3$ quanh trục $Ox$ là:",
          "options": [
            "$3\\pi$",
            "$6\\pi$",
            "$9\\pi$",
            "$27\\pi$"
          ],
          "correctIndex": 2,
          "explanation": "$V = \\pi \\int_0^3 x^2\\,dx = \\pi \\left.\\frac{x^3}{3}\\right|_0^3 = 9\\pi$."
        }
      ],
      "part2": [
        {
          "id": "t12-d1-p2-q1",
          "content": "Một chất điểm chuyển động thẳng theo phương trình $s(t) = -t^3 + 9t^2 + 21t$ (mét), với $t \\ge 0$ tính bằng giây. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Vận tốc ban đầu của chất điểm tại thời điểm $t = 0$ là $21\\text{ m/s}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Gia tốc của chất điểm triệt tiêu tại thời điểm $t = 3$ giây.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Vận tốc lớn nhất của chất điểm trong $8$ giây đầu tiên là $45\\text{ m/s}$.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Quãng đường chất điểm đi được trong $3$ giây đầu tiên là $117\\text{ m}$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $v(t) = s'(t) = -3t^2 + 18t + 21 \\Rightarrow v(0) = 21\\text{ m/s}$.<br>b) Đúng: $a(t) = v'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3$.<br>c) Sai: Vận tốc đạt cực đại tại $t = 3$ với $v(3) = -27 + 54 + 21 = 48\\text{ m/s}$.<br>d) Đúng: Trên $[0; 3]$, $v(t) > 0$ nên quãng đường là $s(3) - s(0) = -27 + 81 + 63 = 117\\text{ m}$."
        },
        {
          "id": "t12-d1-p2-q2",
          "content": "Cho hàm số $f(x) = x^2 - 4x + 3$. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Hàm số $F(x) = \\frac{x^3}{3} - 2x^2 + 3x$ là một nguyên hàm của $f(x)$ trên $\\mathbb{R}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Tích phân $\\int_0^3 f(x)\\,dx = 0$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục $Ox$ và hai đường thẳng $x = 1, x = 3$ bằng $\\frac{4}{3}$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Tích phân $\\int_0^4 |f(x)|\\,dx = \\frac{8}{3}$.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $F'(x) = x^2 - 4x + 3 = f(x)$.<br>b) Đúng: $F(3) - F(0) = (9 - 18 + 9) - 0 = 0$.<br>c) Đúng: Trên $[1; 3]$, $f(x) \\le 0$ nên $S = -(F(3) - F(1)) = -\\left(0 - \\frac{4}{3}\\right) = \\frac{4}{3}$.<br>d) Sai: $\\int_0^4 |f(x)|\\,dx = \\int_0^1 f(x)\\,dx - \\int_1^3 f(x)\\,dx + \\int_3^4 f(x)\\,dx = \\frac{4}{3} + \\frac{4}{3} + \\frac{4}{3} = 4$."
        },
        {
          "id": "t12-d1-p2-q3",
          "content": "Trong không gian $Oxyz$, cho hai điểm $A(1; 0; 2)$, $B(3; 2; 0)$ và mặt phẳng $(P): x + y + z - 6 = 0$. Xét tính đúng sai của các mệnh đề sau:<figure class=\"geo-figure\"><svg viewBox=\"0 0 380 225\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Mặt cầu đường kính AB và mặt phẳng (P)\">\n  <!-- Mặt phẳng (P) -->\n  <polygon points=\"40,195 270,195 335,145 105,145\" class=\"geo-plane-fill\" />\n  <!-- Mặt cầu tâm M -->\n  <circle cx=\"185\" cy=\"82\" r=\"52\" class=\"geo-sphere-outline\" />\n  <ellipse cx=\"185\" cy=\"82\" rx=\"52\" ry=\"18\" class=\"geo-dashed\" fill=\"none\" />\n  <!-- Đường kính AB -->\n  <line x1=\"138\" y1=\"104\" x2=\"232\" y2=\"60\" class=\"geo-solid-accent\" />\n  <!-- Khoảng cách từ A đến (P) -->\n  <line x1=\"138\" y1=\"104\" x2=\"138\" y2=\"172\" class=\"geo-dashed-highlight\" />\n  <polyline points=\"138,163 146,163 146,172\" fill=\"none\" class=\"geo-solid-accent\" />\n  <!-- Các điểm -->\n  <circle cx=\"138\" cy=\"104\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"232\" cy=\"60\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"185\" cy=\"82\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"138\" cy=\"172\" r=\"3\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"112\" y=\"102\" class=\"geo-label\">A(1;0;2)</text>\n  <text x=\"238\" y=\"58\" class=\"geo-label\">B(3;2;0)</text>\n  <text x=\"188\" y=\"96\" class=\"geo-label-accent\">M(2;1;1)</text>\n  <text x=\"144\" y=\"142\" class=\"geo-label-accent\">d(A,(P)) = √3</text>\n  <text x=\"275\" y=\"185\" class=\"geo-label\">(P): x+y+z-6=0</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Mặt cầu đường kính AB có tâm M(2; 1; 1), bán kính R = √3 và khoảng cách từ A đến mặt phẳng (P).</figcaption></figure>",
          "statements": [
            {
              "id": "a",
              "text": "Độ dài đoạn thẳng $AB$ bằng $2\\sqrt{3}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Trung điểm $M$ của đoạn thẳng $AB$ nằm trên mặt phẳng $(P)$.",
              "isTrue": false
            },
            {
              "id": "c",
              "text": "Khoảng cách từ điểm $A$ đến mặt phẳng $(P)$ bằng $\\sqrt{3}$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Mặt cầu đường kính $AB$ có phương trình $(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 3$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $\\overrightarrow{AB} = (2; 2; -2) \\Rightarrow AB = \\sqrt{4 + 4 + 4} = 2\\sqrt{3}$.<br>b) Sai: $M(2; 1; 1)$, thay vào $(P)$ được $2 + 1 + 1 - 6 = -2 \\neq 0$.<br>c) Đúng: $d(A, (P)) = \\frac{|1 + 0 + 2 - 6|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3}$.<br>d) Đúng: Tâm $M(2; 1; 1)$, bán kính $R = \\frac{AB}{2} = \\sqrt{3} \\Rightarrow R^2 = 3$."
        },
        {
          "id": "t12-d1-p2-q4",
          "content": "Một nhà máy lắp ráp linh kiện có hai dây chuyền: Dây chuyền I sản xuất $60\\%$ tổng sản phẩm với tỷ lệ lỗi $2\\%$; Dây chuyền II sản xuất $40\\%$ tổng sản phẩm với tỷ lệ lỗi $5\\%$. Chọn ngẫu nhiên một sản phẩm của nhà máy. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Xác suất để sản phẩm được chọn do dây chuyền I sản xuất là $0{,}6$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Xác suất để sản phẩm bị lỗi, biết rằng nó do dây chuyền II sản xuất, là $0{,}05$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Xác suất để sản phẩm được chọn bị lỗi là $0{,}032$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Biết rằng sản phẩm được chọn bị lỗi, xác suất để sản phẩm đó thuộc dây chuyền I là $0{,}625$.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $P(I) = 0{,}6$.<br>b) Đúng: $P(E \\mid II) = 0{,}05$.<br>c) Đúng: Theo công thức xác suất toàn phần, $P(E) = 0{,}6 \\cdot 0{,}02 + 0{,}4 \\cdot 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$.<br>d) Sai: Theo công thức Bayes, $P(I \\mid E) = \\frac{0{,}012}{0{,}032} = 0{,}375$ (còn $0{,}625$ là của dây chuyền II)."
        }
      ],
      "part3": [
        {
          "id": "t12-d1-p3-q1",
          "content": "Một xưởng sản xuất bán mỗi sản phẩm với giá $p(x) = 200 - 2x$ (nghìn đồng) khi sản xuất $x$ sản phẩm mỗi ngày, với tổng chi phí sản xuất là $C(x) = 40x + 500$ (nghìn đồng). Hỏi mỗi ngày xưởng cần sản xuất bao nhiêu sản phẩm để lợi nhuận đạt lớn nhất?",
          "correctAnswer": "40",
          "explanation": "Lợi nhuận $L(x) = x(200 - 2x) - (40x + 500) = -2x^2 + 160x - 500$.<br>Ta có $L'(x) = -4x + 160 = 0 \\Leftrightarrow x = 40$ (sản phẩm)."
        },
        {
          "id": "t12-d1-p3-q2",
          "content": "Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và chiều cao bằng $4$. Tính thể tích khối chóp $S.ABCD$.<figure class=\"geo-figure\"><svg viewBox=\"0 0 380 245\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hình chóp tứ giác đều S.ABCD\">\n  <!-- Cạnh khuất nét đứt -->\n  <line x1=\"115\" y1=\"168\" x2=\"70\" y2=\"212\" class=\"geo-dashed\" />\n  <line x1=\"115\" y1=\"168\" x2=\"295\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"185\" y1=\"28\" x2=\"115\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"70\" y1=\"212\" x2=\"295\" y2=\"168\" class=\"geo-dashed-accent\" />\n  <line x1=\"115\" y1=\"168\" x2=\"250\" y2=\"212\" class=\"geo-dashed-accent\" />\n  <line x1=\"185\" y1=\"28\" x2=\"183\" y2=\"190\" class=\"geo-dashed-highlight\" />\n  <!-- Ký hiệu góc vuông tại O -->\n  <polyline points=\"183,178 194,178 194,190\" fill=\"none\" class=\"geo-solid-accent\" />\n  <!-- Cạnh nhìn thấy -->\n  <line x1=\"185\" y1=\"28\" x2=\"70\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <line x1=\"70\" y1=\"212\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"250\" y1=\"212\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <!-- Đỉnh -->\n  <circle cx=\"185\" cy=\"28\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"115\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"70\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"250\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"295\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"183\" cy=\"190\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"180\" y=\"19\" class=\"geo-label\">S</text>\n  <text x=\"100\" y=\"164\" class=\"geo-label\">A</text>\n  <text x=\"53\" y=\"220\" class=\"geo-label\">D</text>\n  <text x=\"255\" y=\"224\" class=\"geo-label\">C</text>\n  <text x=\"303\" y=\"172\" class=\"geo-label\">B</text>\n  <text x=\"176\" y=\"206\" class=\"geo-label-accent\">O</text>\n  <text x=\"190\" y=\"115\" class=\"geo-label-accent\">h = 4</text>\n  <text x=\"148\" y=\"228\" class=\"geo-label-accent\">a = 6</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Hình chóp tứ giác đều S.ABCD có tâm đáy O, chiều cao SO = 4 và cạnh đáy a = 6.</figcaption></figure>",
          "correctAnswer": "48",
          "explanation": "Diện tích đáy hình vuông là $S_{ABCD} = 6^2 = 36$.<br>Thể tích $V = \\frac{1}{3} \\cdot S_{ABCD} \\cdot h = \\frac{1}{3} \\cdot 36 \\cdot 4 = 48$."
        },
        {
          "id": "t12-d1-p3-q3",
          "content": "Một ô tô đang chạy với vận tốc $20\\text{ m/s}$ thì người lái đạp phanh; từ thời điểm đó ô tô chuyển động chậm dần đều với gia tốc $a = -4\\text{ m/s}^2$. Tính quãng đường (đơn vị: mét) ô tô đi thêm được kể từ lúc đạp phanh cho đến khi dừng hẳn.",
          "correctAnswer": "50",
          "explanation": "Vận tốc sau khi phanh: $v(t) = 20 - 4t$. Xe dừng hẳn khi $v(t) = 0 \\Leftrightarrow t = 5\\text{ (s)}$.<br>Quãng đường: $S = \\int_0^5 (20 - 4t)\\,dt = \\left.(20t - 2t^2)\\right|_0^5 = 100 - 50 = 50\\text{ (m)}$."
        },
        {
          "id": "t12-d1-p3-q4",
          "content": "Trong không gian $Oxyz$ (mỗi đơn vị trên trục tọa độ tương ứng $10\\text{ m}$ thực tế), một thiết bị bay không người lái bay thẳng từ vị trí $A(1; 2; 3)$ đến vị trí $B(5; 5; 3)$. Tính quãng đường thực tế (đơn vị: mét) thiết bị đã bay.",
          "correctAnswer": "50",
          "explanation": "Độ dài $AB = \\sqrt{(5-1)^2 + (5-2)^2 + (3-3)^2} = \\sqrt{16 + 9} = 5$ đơn vị.<br>Quãng đường thực tế là $5 \\cdot 10 = 50\\text{ (m)}$."
        },
        {
          "id": "t12-d1-p3-q5",
          "content": "Một cổng chào có hình dạng một parabol với bề rộng chân cổng bằng $6\\text{ m}$ và chiều cao lớn nhất ở đỉnh cổng bằng $4{,}5\\text{ m}$. Tính diện tích (đơn vị: $\\text{m}^2$) phần không gian bên trong cổng.<figure class=\"geo-figure\"><svg viewBox=\"0 0 360 220\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cổng chào hình Parabol\">\n  <!-- Miền diện tích tô mờ -->\n  <path d=\"M 70 180 Q 180 -30 290 180 Z\" class=\"geo-area-fill\" />\n  <!-- Trục tọa độ Ox, Oy -->\n  <line x1=\"30\" y1=\"180\" x2=\"335\" y2=\"180\" class=\"geo-axis\" />\n  <line x1=\"180\" y1=\"200\" x2=\"180\" y2=\"20\" class=\"geo-axis\" />\n  <!-- Đường cong Parabol -->\n  <path d=\"M 70 180 Q 180 -30 290 180\" fill=\"none\" class=\"geo-curve\" />\n  <!-- Điểm đặc biệt -->\n  <circle cx=\"70\" cy=\"180\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"290\" cy=\"180\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"180\" cy=\"75\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"186\" y=\"28\" class=\"geo-label\">y</text>\n  <text x=\"326\" y=\"173\" class=\"geo-label\">x</text>\n  <text x=\"167\" y=\"196\" class=\"geo-label\">O</text>\n  <text x=\"58\" y=\"197\" class=\"geo-label-accent\">-3</text>\n  <text x=\"285\" y=\"197\" class=\"geo-label-accent\">3</text>\n  <text x=\"188\" y=\"72\" class=\"geo-label-accent\">4,5 m</text>\n  <text x=\"135\" y=\"145\" class=\"geo-label-accent\">Rộng 6 m</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Cổng chào hình Parabol y = 4,5 - 0,5x² có chân rộng 6 m (từ -3 đến 3) và đỉnh cao 4,5 m.</figcaption></figure>",
          "correctAnswer": "18",
          "explanation": "Chọn hệ trục tọa độ sao cho parabol có đỉnh $(0; 4{,}5)$ và đi qua $(\\pm 3; 0)$: $y = 4{,}5 - 0{,}5x^2$.<br>Diện tích $S = \\int_{-3}^3 (4{,}5 - 0{,}5x^2)\\,dx = 2\\left(4{,}5 \\cdot 3 - \\frac{0{,}5 \\cdot 27}{3}\\right) = 2(13{,}5 - 4{,}5) = 18\\text{ (m}^2)$."
        },
        {
          "id": "t12-d1-p3-q6",
          "content": "Một xạ thủ bắn độc lập $2$ phát đạn vào bia, xác suất bắn trúng đích ở phát thứ nhất và phát thứ hai lần lượt là $0{,}7$ và $0{,}6$. Biết rằng xạ thủ đã bắn trúng ít nhất $1$ phát, tính xác suất để xạ thủ bắn trúng cả $2$ phát (làm tròn kết quả đến hàng phần trăm).",
          "correctAnswer": "0.48",
          "explanation": "Gọi $A$ là biến cố trúng cả $2$ phát, $B$ là biến cố trúng ít nhất $1$ phát.<br>$P(A) = 0{,}7 \\cdot 0{,}6 = 0{,}42$; $P(B) = 1 - 0{,}3 \\cdot 0{,}4 = 0{,}88$.<br>Vì $A \\subset B$ nên $P(A \\mid B) = \\frac{P(A)}{P(B)} = \\frac{0{,}42}{0{,}88} = \\frac{21}{44} \\approx 0{,}48$."
        }
      ]
    }
  },
  {
    "id": "toan-11-ck1-chuyen-le-hong-phong-tphcm-2025-2026",
    "grade": 11,
    "school": "THPT Chuyên Lê Hồng Phong (TP.HCM)",
    "examType": "Cuối kỳ 1",
    "sourceLabel": "Tham khảo cấu trúc & câu hỏi trích dẫn từ TOANMATH.com",
    "sourceUrl": "https://toanmath.com/2025/12/de-cuoi-ky-1-toan-11-nam-2025-2026-truong-chuyen-le-hong-phong-tp-hcm.html",
    "title": "Đề Cuối kỳ 1 Toán 11 — THPT Chuyên Lê Hồng Phong (TP.HCM)",
    "duration": 90,
    "description": "Đúng cấu trúc đề Cuối kỳ 1 năm học 2025–2026 trường THPT Chuyên Lê Hồng Phong (TP.HCM): 30% Trắc nghiệm 4 lựa chọn (12 câu - 3,0đ), 40% Đúng/Sai (4 câu - 4,0đ), 30% Trả lời ngắn phân hóa (6 câu - 3,0đ), có hình vẽ SVG minh họa hình không gian.",
    "scoringConfig": {
      "part1PointPerQuestion": 0.25,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "lhp-11-p1-q1",
          "content": "Giá trị lớn nhất của hàm số $y = 5 - 3\\cos\\left(2x + \\frac{\\pi}{3}\\right)$ trên $\\mathbb{R}$ bằng:",
          "options": [
            "$2$",
            "$5$",
            "$8$",
            "$3$"
          ],
          "correctIndex": 2,
          "explanation": "Vì $-1 \\le \\cos\\left(2x + \\frac{\\pi}{3}\\right) \\le 1$ với mọi $x \\in \\mathbb{R}$ nên $5 - 3(1) \\le y \\le 5 - 3(-1) \\Leftrightarrow 2 \\le y \\le 8$. Vậy $\\max y = 8$."
        },
        {
          "id": "lhp-11-p1-q2",
          "content": "Số nghiệm của phương trình $\\cos\\left(2x - \\frac{\\pi}{3}\\right) = \\frac{1}{2}$ thuộc khoảng $(0; \\pi)$ là:",
          "options": [
            "$1$",
            "$2$",
            "$3$",
            "$0$"
          ],
          "correctIndex": 0,
          "explanation": "$\\cos\\left(2x - \\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} \\Leftrightarrow 2x - \\frac{\\pi}{3} = \\pm\\frac{\\pi}{3} + k2\\pi \\Leftrightarrow x = \\frac{\\pi}{3} + k\\pi$ hoặc $x = k\\pi$ ($k \\in \\mathbb{Z}$).<br>Trên khoảng $(0; \\pi)$, chỉ có duy nhất $1$ nghiệm là $x = \\frac{\\pi}{3}$."
        },
        {
          "id": "lhp-11-p1-q3",
          "content": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 4$ và công sai $d = -3$. Tổng $10$ số hạng đầu tiên của cấp số cộng này bằng:",
          "options": [
            "$-95$",
            "$-85$",
            "$-190$",
            "$95$"
          ],
          "correctIndex": 0,
          "explanation": "$S_{10} = \\frac{10}{2}\\left[2u_1 + 9d\\right] = 5\\cdot\\left[2\\cdot 4 + 9\\cdot(-3)\\right] = 5\\cdot(8 - 27) = -95$."
        },
        {
          "id": "lhp-11-p1-q4",
          "content": "Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 162$. Số hạng thứ $4$ của cấp số nhân đó bằng:",
          "options": [
            "$18$",
            "$54$",
            "$-54$",
            "$36$"
          ],
          "correctIndex": 1,
          "explanation": "Ta có $u_5 = u_2 \\cdot q^3 \\Rightarrow q^3 = \\frac{162}{6} = 27 \\Rightarrow q = 3$.<br>Suy ra $u_4 = u_2 \\cdot q^2 = 6 \\cdot 3^2 = 54$."
        },
        {
          "id": "lhp-11-p1-q5",
          "content": "Giá trị của giới hạn $\\lim \\dfrac{2n^2 - 3n + 1}{n^2 + 2n}$ bằng:",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$-\\frac{3}{2}$"
          ],
          "correctIndex": 2,
          "explanation": "Chia cả tử và mẫu cho $n^2$: $\\lim \\frac{2 - \\frac{3}{n} + \\frac{1}{n^2}}{1 + \\frac{2}{n}} = 2$."
        },
        {
          "id": "lhp-11-p1-q6",
          "content": "Tính giới hạn $L = \\lim_{x \\to 3} \\dfrac{\\sqrt{x + 1} - 2}{x - 3}$.",
          "options": [
            "$L = \\frac{1}{2}$",
            "$L = \\frac{1}{4}$",
            "$L = 0$",
            "$L = \\frac{1}{3}$"
          ],
          "correctIndex": 1,
          "explanation": "Nhân lượng liên hợp: $L = \\lim_{x \\to 3} \\frac{(x + 1) - 4}{(x - 3)(\\sqrt{x + 1} + 2)} = \\lim_{x \\to 3} \\frac{1}{\\sqrt{x + 1} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$."
        },
        {
          "id": "lhp-11-p1-q7",
          "content": "Tìm tham số thực $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3} & \\text{khi } x \\neq 3 \\\\ m & \\text{khi } x = 3 \\end{cases}$ liên tục tại $x = 3$.",
          "options": [
            "$m = 3$",
            "$m = 6$",
            "$m = 0$",
            "$m = 9$"
          ],
          "correctIndex": 1,
          "explanation": "Ta có $\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3}(x + 3) = 6$. Hàm số liên tục tại $x = 3 \\Leftrightarrow f(3) = 6 \\Leftrightarrow m = 6$."
        },
        {
          "id": "lhp-11-p1-q8",
          "content": "Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $AC$. Đường thẳng $MN$ song song với mặt phẳng nào dưới đây?",
          "options": [
            "$(ABC)$",
            "$(BCD)$",
            "$(ABD)$",
            "$(ACD)$"
          ],
          "correctIndex": 1,
          "explanation": "Vì $M, N$ là trung điểm $AB, AC$ nên $MN$ là đường trung bình của $\\triangle ABC \\Rightarrow MN \\parallel BC$.<br>Mà $BC \\subset (BCD)$ và $MN \\not\\subset (BCD)$ nên $MN \\parallel (BCD)$."
        },
        {
          "id": "lhp-11-p1-q9",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng:",
          "options": [
            "$SA$",
            "$SB$",
            "$SO$",
            "$SC$"
          ],
          "correctIndex": 2,
          "explanation": "Hai mặt phẳng $(SAC)$ và $(SBD)$ có hai điểm chung phân biệt là $S$ và $O = AC \\cap BD$, nên giao tuyến của chúng là đường thẳng $SO$."
        },
        {
          "id": "lhp-11-p1-q10",
          "content": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AB'D')$ song song với mặt phẳng nào sau đây?",
          "options": [
            "$(BC'D)$",
            "$(A'C'C)$",
            "$(BDA')$",
            "$(BCD')$"
          ],
          "correctIndex": 0,
          "explanation": "Trong hình hộp $ABCD.A'B'C'D'$, ta có $AB' \\parallel DC'$ và $AD' \\parallel BC'$, suy ra $(AB'D') \\parallel (BC'D)$."
        },
        {
          "id": "lhp-11-p1-q11",
          "content": "Qua phép chiếu song song lên mặt phẳng $(P)$, hình chiếu của hai đường thẳng song song (không song song với phương chiếu) là:",
          "options": [
            "Hai đường thẳng luôn cắt nhau.",
            "Hai đường thẳng song song hoặc trùng nhau.",
            "Hai đường thẳng chéo nhau.",
            "Hai đường thẳng luôn vuông góc."
          ],
          "correctIndex": 1,
          "explanation": "Theo tính chất của phép chiếu song song, hình chiếu của hai đường thẳng song song là hai đường thẳng song song hoặc trùng nhau."
        },
        {
          "id": "lhp-11-p1-q12",
          "content": "(Trích đề Chuyên Lê Hồng Phong TP.HCM) An tìm hiểu hàm lượng chất béo (đơn vị: gam) có trong $100\\text{ g}$ mỗi loại thực phẩm. Sau khi thu thập dữ liệu về $60$ loại thực phẩm, An lập được bảng tần số ghép nhóm:<br>• $[2; 6)$: $8$ &nbsp;|&nbsp; $[6; 10)$: $14$ &nbsp;|&nbsp; $[10; 14)$: $22$ &nbsp;|&nbsp; $[14; 18)$: $10$ &nbsp;|&nbsp; $[18; 22)$: $6$.<br>Mốt $M_o$ của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "$11{,}6$",
            "$12{,}0$",
            "$11{,}2$",
            "$10{,}8$"
          ],
          "correctIndex": 0,
          "explanation": "Nhóm chứa mốt là $[10; 14)$ có tần số lớn nhất $n_m = 22$, với $n_{m-1} = 14$, $n_{m+1} = 10$ và độ dài nhóm $h = 4$.<br>$M_o = 10 + \\frac{22 - 14}{(22 - 14) + (22 - 10)} \\cdot 4 = 10 + \\frac{8}{20} \\cdot 4 = 11{,}6$."
        }
      ],
      "part2": [
        {
          "id": "lhp-11-p2-q1",
          "content": "Cho hàm số lượng giác $f(x) = 2\\sin\\left(2x - \\frac{\\pi}{6}\\right) - 1$. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Tập giá trị của hàm số $f(x)$ là đoạn $[-3; 1]$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Hàm số $f(x)$ tuần hoàn với chu kỳ $T = 2\\pi$.",
              "isTrue": false
            },
            {
              "id": "c",
              "text": "Phương trình $f(x) = 0$ có hai họ nghiệm là $x = \\frac{\\pi}{6} + k\\pi$ và $x = \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$).",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Trên đoạn $[0; \\pi]$, phương trình $f(x) = 0$ có đúng $2$ nghiệm.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: Vì $-1 \\le \\sin\\left(2x - \\frac{\\pi}{6}\\right) \\le 1$ nên $-3 \\le f(x) \\le 1$.<br>b) Sai: Chu kỳ của hàm số là $T = \\frac{2\\pi}{2} = \\pi$.<br>c) Đúng: $f(x) = 0 \\Leftrightarrow \\sin\\left(2x - \\frac{\\pi}{6}\\right) = \\frac{1}{2} \\Leftrightarrow 2x - \\frac{\\pi}{6} = \\frac{\\pi}{6} + k2\\pi$ hoặc $2x - \\frac{\\pi}{6} = \\frac{5\\pi}{6} + k2\\pi \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi$ hoặc $x = \\frac{\\pi}{2} + k\\pi$.<br>d) Đúng: Trên $[0; \\pi]$, các nghiệm là $x = \\frac{\\pi}{6}$ và $x = \\frac{\\pi}{2}$ (ứng với $k = 0$)."
        },
        {
          "id": "lhp-11-p2-q2",
          "content": "Cho dãy số $(u_n)$ được xác định bởi $\\begin{cases} u_1 = 2 \\\\ u_{n+1} = 3u_n - 2, \\quad \\forall n \\ge 1 \\end{cases}$. Đặt $v_n = u_n - 1$ với mọi $n \\ge 1$. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Hai số hạng tiếp theo của dãy $(u_n)$ là $u_2 = 4$ và $u_3 = 10$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Dãy số $(v_n)$ là một cấp số nhân có số hạng đầu $v_1 = 1$ và công bội $q = 3$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Số hạng tổng quát của dãy $(u_n)$ là $u_n = 3^n + 1$ với mọi $n \\ge 1$.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Tổng $6$ số hạng đầu tiên của dãy số $(u_n)$ bằng $370$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $u_2 = 3 \\cdot 2 - 2 = 4$; $u_3 = 3 \\cdot 4 - 2 = 10$.<br>b) Đúng: $v_{n+1} = u_{n+1} - 1 = 3u_n - 3 = 3(u_n - 1) = 3v_n$, và $v_1 = u_1 - 1 = 1$.<br>c) Sai: $v_n = v_1 \\cdot 3^{n-1} = 3^{n-1} \\Rightarrow u_n = 3^{n-1} + 1$.<br>d) Đúng: $S_6 = \\sum_{k=1}^6 (3^{k-1} + 1) = \\frac{3^6 - 1}{3 - 1} + 6 = 364 + 6 = 370$."
        },
        {
          "id": "lhp-11-p2-q3",
          "content": "Cho hàm số $f(x) = \\begin{cases} \\dfrac{\\sqrt{2x + 1} - 3}{x - 4} & \\text{khi } x > 4 \\\\ ax + \\dfrac{5}{3} & \\text{khi } x \\le 4 \\end{cases}$ với $a$ là tham số thực. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Với mọi $x > 4$, ta rút gọn được $f(x) = \\dfrac{2}{\\sqrt{2x + 1} + 3}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Giới hạn bên phải $\\lim_{x \\to 4^+} f(x) = \\dfrac{1}{3}$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Giá trị của hàm số tại $x = 4$ là $f(4) = 4a + \\dfrac{5}{3}$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Hàm số liên tục tại $x = 4$ khi và chỉ khi $a = \\dfrac{1}{3}$.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $\\frac{\\sqrt{2x+1}-3}{x-4} = \\frac{(2x+1)-9}{(x-4)(\\sqrt{2x+1}+3)} = \\frac{2}{\\sqrt{2x+1}+3}$ với $x > 4$.<br>b) Đúng: $\\lim_{x \\to 4^+} f(x) = \\frac{2}{\\sqrt{9} + 3} = \\frac{1}{3}$.<br>c) Đúng: Thay $x = 4$ vào nhánh $x \\le 4$ được $f(4) = 4a + \\frac{5}{3}$.<br>d) Sai: Hàm số liên tục tại $x = 4 \\Leftrightarrow 4a + \\frac{5}{3} = \\frac{1}{3} \\Leftrightarrow 4a = -\\frac{4}{3} \\Leftrightarrow a = -\\frac{1}{3}$."
        },
        {
          "id": "lhp-11-p2-q4",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA$ và $SB$. Mặt phẳng $(\\alpha)$ đi qua ba điểm $M, N, O$.<figure class=\"geo-figure\"><svg viewBox=\"0 0 400 245\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Thiết diện MNPQ qua trung điểm M, N và tâm O\">\n  <!-- Mặt phẳng thiết diện (alpha) tô mờ -->\n  <polygon points=\"150,98 240,98 273,190 93,190\" class=\"geo-area-fill\" />\n  <!-- Cạnh khuất -->\n  <line x1=\"115\" y1=\"168\" x2=\"70\" y2=\"212\" class=\"geo-dashed\" />\n  <line x1=\"115\" y1=\"168\" x2=\"295\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"185\" y1=\"28\" x2=\"115\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"70\" y1=\"212\" x2=\"295\" y2=\"168\" class=\"geo-dashed-accent\" />\n  <line x1=\"115\" y1=\"168\" x2=\"250\" y2=\"212\" class=\"geo-dashed-accent\" />\n  <line x1=\"93\" y1=\"190\" x2=\"273\" y2=\"190\" class=\"geo-dashed-highlight\" />\n  <line x1=\"150\" y1=\"98\" x2=\"93\" y2=\"190\" class=\"geo-dashed-highlight\" />\n  <line x1=\"150\" y1=\"98\" x2=\"240\" y2=\"98\" class=\"geo-dashed-highlight\" />\n  <!-- Cạnh nhìn thấy -->\n  <line x1=\"185\" y1=\"28\" x2=\"70\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <line x1=\"70\" y1=\"212\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"250\" y1=\"212\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <line x1=\"240\" y1=\"98\" x2=\"273\" y2=\"190\" class=\"geo-solid-accent\" />\n  <!-- Các điểm -->\n  <circle cx=\"185\" cy=\"28\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"115\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"70\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"250\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"295\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"183\" cy=\"190\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"150\" cy=\"98\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"240\" cy=\"98\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"273\" cy=\"190\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"93\" cy=\"190\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"180\" y=\"19\" class=\"geo-label\">S</text>\n  <text x=\"98\" y=\"164\" class=\"geo-label\">A</text>\n  <text x=\"53\" y=\"220\" class=\"geo-label\">D</text>\n  <text x=\"255\" y=\"224\" class=\"geo-label\">C</text>\n  <text x=\"303\" y=\"172\" class=\"geo-label\">B</text>\n  <text x=\"177\" y=\"206\" class=\"geo-label-accent\">O</text>\n  <text x=\"132\" y=\"96\" class=\"geo-label-accent\">M</text>\n  <text x=\"247\" y=\"96\" class=\"geo-label-accent\">N</text>\n  <text x=\"281\" y=\"195\" class=\"geo-label-accent\">P</text>\n  <text x=\"75\" y=\"193\" class=\"geo-label-accent\">Q</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Mặt phẳng (α) qua trung điểm M, N của SA, SB và tâm O cắt đáy theo giao tuyến PQ // AB, tạo thiết diện hình thang MNPQ.</figcaption></figure>Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Đường thẳng $MN$ song song với mặt phẳng $(SCD)$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng đi qua $S$ và song song với $AD$.",
              "isTrue": false
            },
            {
              "id": "c",
              "text": "Giao tuyến của mặt phẳng $(\\alpha)$ với mặt phẳng đáy $(ABCD)$ là đường thẳng đi qua $O$ và song song với $AB$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Thiết diện của hình chóp $S.ABCD$ cắt bởi mặt phẳng $(\\alpha)$ luôn là một hình thang cân.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $MN$ là đường trung bình $\\triangle SAB \\Rightarrow MN \\parallel AB \\parallel CD \\Rightarrow MN \\parallel (SCD)$.<br>b) Sai: $(SAB)$ và $(SCD)$ chứa hai đường thẳng song song $AB$ và $CD$ nên giao tuyến qua $S$ phải song song với $AB$ và $CD$ (không phải $AD$).<br>c) Đúng: $(\\alpha)$ và $(ABCD)$ có điểm chung $O$, đồng thời $(\\alpha)$ chứa $MN \\parallel AB \\subset (ABCD)$, nên giao tuyến $PQ$ đi qua $O$ và song song với $AB$.<br>d) Sai: Thiết diện $MNPQ$ là hình thang ($MN \\parallel PQ$), nhưng chỉ là hình thang cân khi hình chóp có thêm điều kiện đối xứng ($NP = MQ$)."
        }
      ],
      "part3": [
        {
          "id": "lhp-11-p3-q1",
          "content": "(Trích đề Chuyên Lê Hồng Phong TP.HCM) Gọi $S$ là tập hợp các giá trị thực của $x$ sao cho ba số $3x - 2$; $x^2 - 2x - 4$; $2 - x$ theo thứ tự đó lập thành một cấp số cộng. Tổng tất cả các phần tử của tập hợp $S$ bằng bao nhiêu?",
          "correctAnswer": "3",
          "explanation": "Ba số lập thành cấp số cộng khi và chỉ khi:<br>$(3x - 2) + (2 - x) = 2(x^2 - 2x - 4) \\Leftrightarrow 2x = 2x^2 - 4x - 8 \\Leftrightarrow x^2 - 3x - 4 = 0$.<br>Phương trình có hai nghiệm phân biệt $x_1 = -1$ và $x_2 = 4$, nên tổng các phần tử của $S$ bằng $-1 + 4 = 3$."
        },
        {
          "id": "lhp-11-p3-q2",
          "content": "(Trích đề Chuyên Lê Hồng Phong TP.HCM) Trong một hội thao, thời gian chạy $200\\text{ m}$ của một nhóm $124$ vận động viên được ghi lại ở bảng tần số ghép nhóm sau:<br>• $[60; 65)$: $5$ VĐV &nbsp;|&nbsp; $[65; 70)$: $12$ VĐV &nbsp;|&nbsp; $[70; 75)$: $32$ VĐV &nbsp;|&nbsp; $[75; 80)$: $45$ VĐV &nbsp;|&nbsp; $[80; 85)$: $30$ VĐV.<br>Dựa vào bảng số liệu trên, ban tổ chức muốn chọn ra khoảng $50\\%$ số vận động viên chạy nhanh nhất (thời gian chạy ít nhất) để tiếp tục thi vòng 2. Ban tổ chức nên chọn các vận động viên có thời gian chạy không quá bao nhiêu giây (kết quả làm tròn đến hàng phần chục)?",
          "correctAnswer": "76.4",
          "explanation": "Ngưỡng thời gian để chọn $50\\%$ vận động viên chạy nhanh nhất chính là trung vị $M_e$ của mẫu số liệu ghép nhóm ($N = 124 \\Rightarrow \\frac{N}{2} = 62$).<br>Tần số tích lũy đến trước nhóm $[75; 80)$ là $5 + 12 + 32 = 49 < 62$, nên nhóm chứa trung vị là $[75; 80)$ với $n_m = 45$, độ dài nhóm $h = 5$.<br>$M_e = 75 + \\frac{62 - 49}{45} \\cdot 5 = 75 + \\frac{13}{9} \\approx 76{,}4$ (giây)."
        },
        {
          "id": "lhp-11-p3-q3",
          "content": "Chiều cao mực nước thủy triều tại một cảng biển trong một ngày ($0 \\le t \\le 24$, $t$ tính bằng giờ) được mô hình hóa bởi công thức $h(t) = 3\\cos\\left(\\frac{\\pi}{6}t\\right) + 5$ (đơn vị: mét). Trong khoảng thời gian từ $0$ giờ đến $24$ giờ, có bao nhiêu thời điểm mực nước tại cảng đạt đúng $6{,}5\\text{ m}$?",
          "correctAnswer": "4",
          "explanation": "Giải phương trình $3\\cos\\left(\\frac{\\pi}{6}t\\right) + 5 = 6{,}5 \\Leftrightarrow \\cos\\left(\\frac{\\pi}{6}t\\right) = \\frac{1}{2}$.<br>Với $t \\in [0; 24]$ thì $\\frac{\\pi}{6}t \\in [0; 4\\pi]$ (gồm đúng $2$ chu kỳ tuần hoàn của hàm $\\cos$), nên phương trình có đúng $4$ nghiệm ($t \\in \\{1; 11; 13; 23\\}$)."
        },
        {
          "id": "lhp-11-p3-q4",
          "content": "Biết giới hạn $\\lim_{x \\to 1} \\dfrac{\\sqrt{3x + 1} - 2}{x^2 + x - 2} = \\dfrac{a}{b}$, trong đó $\\dfrac{a}{b}$ là phân số tối giản và $b > 0$. Tính giá trị của $a + b$.",
          "correctAnswer": "5",
          "explanation": "Ta có $\\lim_{x \\to 1} \\frac{3(x - 1)}{(x - 1)(x + 2)(\\sqrt{3x + 1} + 2)} = \\lim_{x \\to 1} \\frac{3}{(x + 2)(\\sqrt{3x + 1} + 2)} = \\frac{3}{3 \\cdot 4} = \\frac{1}{4}$.<br>Suy ra $a = 1, b = 4 \\Rightarrow a + b = 5$."
        },
        {
          "id": "lhp-11-p3-q5",
          "content": "Cho tam giác đều $A_1B_1C_1$ có cạnh bằng $8$. Nối trung điểm các cạnh của $\\triangle A_1B_1C_1$ ta được tam giác đều $A_2B_2C_2$; tiếp tục nối trung điểm các cạnh của $\\triangle A_2B_2C_2$ được $\\triangle A_3B_3C_3$, và cứ tiếp tục mãi như vậy. Gọi $S_n$ là diện tích của $\\triangle A_nB_nC_n$. Biết tổng diện tích $S = S_1 + S_2 + S_3 + \\dots = \\dfrac{a\\sqrt{3}}{3}$, tìm giá trị của $a$.",
          "correctAnswer": "64",
          "explanation": "Diện tích tam giác đầu tiên là $S_1 = \\frac{8^2\\sqrt{3}}{4} = 16\\sqrt{3}$.<br>Mỗi tam giác đều tiếp theo có cạnh bằng $\\frac{1}{2}$ nên diện tích bằng $\\frac{1}{4}$ diện tích tam giác ngay trước đó (cấp số nhân lùi vô hạn có $q = \\frac{1}{4}$).<br>Tổng $S = \\frac{S_1}{1 - q} = \\frac{16\\sqrt{3}}{1 - \\frac{1}{4}} = \\frac{64\\sqrt{3}}{3} \\Rightarrow a = 64$."
        },
        {
          "id": "lhp-11-p3-q6",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $G$ là trọng tâm tam giác $SAB$. Mặt phẳng $(P)$ đi qua $G$ và song song với mặt phẳng đáy $(ABCD)$, cắt các cạnh $SA, SB, SC, SD$ lần lượt tại $M, N, P, Q$.<figure class=\"geo-figure\"><svg viewBox=\"0 0 400 245\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Thiết diện MNPQ song song với đáy qua trọng tâm G\">\n  <!-- Thiết diện MNPQ song song đáy (tỉ số k = 2/3) -->\n  <polygon points=\"138,121 258,121 228,151 108,151\" class=\"geo-area-fill\" />\n  <!-- Cạnh khuất -->\n  <line x1=\"115\" y1=\"168\" x2=\"70\" y2=\"212\" class=\"geo-dashed\" />\n  <line x1=\"115\" y1=\"168\" x2=\"295\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"185\" y1=\"28\" x2=\"115\" y2=\"168\" class=\"geo-dashed\" />\n  <line x1=\"138\" y1=\"121\" x2=\"258\" y2=\"121\" class=\"geo-dashed-highlight\" />\n  <line x1=\"138\" y1=\"121\" x2=\"108\" y2=\"151\" class=\"geo-dashed-highlight\" />\n  <!-- Cạnh nhìn thấy -->\n  <line x1=\"185\" y1=\"28\" x2=\"70\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"185\" y1=\"28\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <line x1=\"70\" y1=\"212\" x2=\"250\" y2=\"212\" class=\"geo-solid\" />\n  <line x1=\"250\" y1=\"212\" x2=\"295\" y2=\"168\" class=\"geo-solid\" />\n  <line x1=\"108\" y1=\"151\" x2=\"228\" y2=\"151\" class=\"geo-solid-accent\" />\n  <line x1=\"228\" y1=\"151\" x2=\"258\" y2=\"121\" class=\"geo-solid-accent\" />\n  <!-- Điểm -->\n  <circle cx=\"185\" cy=\"28\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"115\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"70\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"250\" cy=\"212\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"295\" cy=\"168\" r=\"3.5\" class=\"geo-point\" />\n  <circle cx=\"138\" cy=\"121\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"258\" cy=\"121\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"228\" cy=\"151\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"108\" cy=\"151\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"198\" cy=\"121\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"180\" y=\"19\" class=\"geo-label\">S</text>\n  <text x=\"98\" y=\"172\" class=\"geo-label\">A</text>\n  <text x=\"53\" y=\"220\" class=\"geo-label\">D</text>\n  <text x=\"255\" y=\"224\" class=\"geo-label\">C</text>\n  <text x=\"303\" y=\"172\" class=\"geo-label\">B</text>\n  <text x=\"120\" y=\"118\" class=\"geo-label-accent\">M</text>\n  <text x=\"264\" y=\"118\" class=\"geo-label-accent\">N</text>\n  <text x=\"234\" y=\"156\" class=\"geo-label-accent\">P</text>\n  <text x=\"90\" y=\"153\" class=\"geo-label-accent\">Q</text>\n  <text x=\"193\" y=\"113\" class=\"geo-label-accent\">G</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Mặt phẳng (P) qua trọng tâm G của △SAB và song song với (ABCD) cắt hình chóp theo thiết diện MNPQ đồng dạng với ABCD (tỉ số k = 2/3).</figcaption></figure>Biết diện tích thiết diện $MNPQ$ bằng $16$, tính diện tích của đáy $ABCD$.",
          "correctAnswer": "36",
          "explanation": "Vì $G$ là trọng tâm $\\triangle SAB$ và $MN \\parallel AB$ đi qua $G$ nên $\\frac{SM}{SA} = \\frac{SN}{SB} = \\frac{2}{3}$.<br>Mặt phẳng $(P) \\parallel (ABCD)$ cắt các mặt bên theo thiết diện $MNPQ$ đồng dạng với đáy $ABCD$ theo tỉ số đồng dạng $k = \\frac{SM}{SA} = \\frac{2}{3}$.<br>Suy ra $\\frac{S_{MNPQ}}{S_{ABCD}} = k^2 = \\frac{4}{9} \\Rightarrow S_{ABCD} = 16 \\cdot \\frac{9}{4} = 36$."
        }
      ]
    }
  },
  {
    "id": "toan-12-thi-thu-thpt-tran-phu-tphcm-2026",
    "grade": 12,
    "school": "THPT Trần Phú (TP.HCM) — Đề 02",
    "examType": "Thi thử THPT",
    "sourceLabel": "Tham khảo đề thi thử TN THPT 2026 trường THPT Trần Phú TP.HCM (TOANMATH.com)",
    "sourceUrl": "https://toanmath.com/2026/05/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-truong-thpt-tran-phu-tp-hcm.html",
    "title": "Đề thi thử Tốt nghiệp THPT Toán 12 — THPT Trần Phú (TP.HCM) (Đề 02)",
    "duration": 90,
    "description": "Chuẩn cấu trúc thi Tốt nghiệp THPT mới (90 phút, 22 câu, 10 điểm): 12 câu Trắc nghiệm (3đ), 4 câu Đúng/Sai (4đ, gồm bài tích phân đúc đôn đồng làng nghề có hình SVG), 6 câu Trả lời ngắn phân hóa (3đ, gồm bài tối ưu thuê xe & xác suất 20 bóng đèn tròn của THPT Trần Phú TP.HCM).",
    "scoringConfig": {
      "part1PointPerQuestion": 0.25,
      "part2PointsMap": {
        "0": 0,
        "1": 0.1,
        "2": 0.25,
        "3": 0.5,
        "4": 1.0
      },
      "part3PointPerQuestion": 0.5
    },
    "questions": {
      "part1": [
        {
          "id": "tp12-p1-q1",
          "content": "Giá trị cực đại của hàm số $y = -x^3 + 3x + 2$ bằng:",
          "options": [
            "$0$",
            "$1$",
            "$4$",
            "$-1$"
          ],
          "correctIndex": 2,
          "explanation": "Ta có $y' = -3x^2 + 3 = 0 \\Leftrightarrow x = \\pm 1$. Hàm số đạt cực đại tại $x = 1$ với $y_{\\text{CĐ}} = -1 + 3 + 2 = 4$."
        },
        {
          "id": "tp12-p1-q2",
          "content": "Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 + 2x + 3}{x + 1}$ có phương trình là:",
          "options": [
            "$y = x + 1$",
            "$y = x + 2$",
            "$y = x - 1$",
            "$y = 2x + 1$"
          ],
          "correctIndex": 0,
          "explanation": "Chia đa thức: $y = x + 1 + \\frac{2}{x + 1}$. Khi $x \\to \\pm\\infty$ thì $\\frac{2}{x + 1} \\to 0$, nên tiệm cận xiên là $y = x + 1$."
        },
        {
          "id": "tp12-p1-q3",
          "content": "Tập nghiệm của bất phương trình $\\log_2(x - 1) < 3$ là:",
          "options": [
            "$(-\\infty; 9)$",
            "$(1; 9)$",
            "$(1; 7)$",
            "$(0; 9)$"
          ],
          "correctIndex": 1,
          "explanation": "Điều kiện $x > 1$. Khi đó $\\log_2(x - 1) < 3 \\Leftrightarrow x - 1 < 2^3 = 8 \\Leftrightarrow x < 9$. Vậy tập nghiệm là $(1; 9)$."
        },
        {
          "id": "tp12-p1-q4",
          "content": "Nghiệm của phương trình $3^{2x - 1} = 27$ là:",
          "options": [
            "$x = 1$",
            "$x = 2$",
            "$x = 3$",
            "$x = \\frac{3}{2}$"
          ],
          "correctIndex": 1,
          "explanation": "$3^{2x - 1} = 3^3 \\Leftrightarrow 2x - 1 = 3 \\Leftrightarrow x = 2$."
        },
        {
          "id": "tp12-p1-q5",
          "content": "Họ tất cả các nguyên hàm của hàm số $f(x) = \\cos 2x$ là:",
          "options": [
            "$\\sin 2x + C$",
            "$-\\frac{1}{2}\\sin 2x + C$",
            "$\\frac{1}{2}\\sin 2x + C$",
            "$-2\\sin 2x + C$"
          ],
          "correctIndex": 2,
          "explanation": "Áp dụng công thức $\\int \\cos(ax)\\,dx = \\frac{1}{a}\\sin(ax) + C$, ta được $\\frac{1}{2}\\sin 2x + C$."
        },
        {
          "id": "tp12-p1-q6",
          "content": "Biết $\\int_1^3 f(x)\\,dx = 4$ và $\\int_1^3 g(x)\\,dx = -2$. Giá trị của $\\int_1^3 \\left[2f(x) - 3g(x)\\right]\\,dx$ bằng:",
          "options": [
            "$2$",
            "$10$",
            "$14$",
            "$-14$"
          ],
          "correctIndex": 2,
          "explanation": "$\\int_1^3 [2f(x) - 3g(x)]\\,dx = 2\\int_1^3 f(x)\\,dx - 3\\int_1^3 g(x)\\,dx = 2 \\cdot 4 - 3 \\cdot (-2) = 14$."
        },
        {
          "id": "tp12-p1-q7",
          "content": "Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(5; 3; -2)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là:",
          "options": [
            "$(3; 4; -6)$",
            "$(7; 2; 2)$",
            "$(-3; -4; 6)$",
            "$(3; 2; -6)$"
          ],
          "correctIndex": 0,
          "explanation": "$\\overrightarrow{AB} = (5 - 2; 3 - (-1); -2 - 4) = (3; 4; -6)$."
        },
        {
          "id": "tp12-p1-q8",
          "content": "Trong không gian $Oxyz$, khoảng cách từ điểm $M(1; -2; 3)$ đến mặt phẳng $(P): 2x - 2y + z + 3 = 0$ bằng:",
          "options": [
            "$2$",
            "$3$",
            "$4$",
            "$6$"
          ],
          "correctIndex": 2,
          "explanation": "$d(M, (P)) = \\frac{|2(1) - 2(-2) + 1(3) + 3|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{12}{3} = 4$."
        },
        {
          "id": "tp12-p1-q9",
          "content": "Trong không gian $Oxyz$, đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y + 2}{-1} = \\dfrac{z}{3}$ có một vectơ chỉ phương là:",
          "options": [
            "$\\vec{u} = (1; -2; 0)$",
            "$\\vec{u} = (2; -1; 3)$",
            "$\\vec{u} = (2; 1; 3)$",
            "$\\vec{u} = (-1; 2; 0)$"
          ],
          "correctIndex": 1,
          "explanation": "Đường thẳng $\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$ có vectơ chỉ phương $\\vec{u} = (a; b; c) = (2; -1; 3)$."
        },
        {
          "id": "tp12-p1-q10",
          "content": "Thể tích của khối lăng trụ tam giác đều có cạnh đáy bằng $2$ và chiều cao bằng $3\\sqrt{3}$ là:",
          "options": [
            "$3$",
            "$6$",
            "$9$",
            "$3\\sqrt{3}$"
          ],
          "correctIndex": 2,
          "explanation": "Diện tích đáy tam giác đều cạnh $2$ là $B = \\frac{2^2\\sqrt{3}}{4} = \\sqrt{3}$. Thể tích $V = B \\cdot h = \\sqrt{3} \\cdot 3\\sqrt{3} = 9$."
        },
        {
          "id": "tp12-p1-q11",
          "content": "Một mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 18{,}5$ và tứ phân vị thứ ba $Q_3 = 27{,}5$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu đó bằng:",
          "options": [
            "$9$",
            "$23$",
            "$4{,}5$",
            "$46$"
          ],
          "correctIndex": 0,
          "explanation": "Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 27{,}5 - 18{,}5 = 9$."
        },
        {
          "id": "tp12-p1-q12",
          "content": "Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}5$. Xác suất của biến cố hợp $P(A \\cup B)$ bằng:",
          "options": [
            "$0{,}9$",
            "$0{,}2$",
            "$0{,}7$",
            "$0{,}5$"
          ],
          "correctIndex": 2,
          "explanation": "Vì $A, B$ độc lập nên $P(A \\cap B) = P(A)P(B) = 0{,}2$. Suy ra $P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$."
        }
      ],
      "part2": [
        {
          "id": "tp12-p2-q1",
          "content": "Cho hàm số $y = f(x) = \\dfrac{x^2 - 2x + 2}{x - 1}$ có đồ thị $(C)$ như hình vẽ minh họa bên dưới.<figure class=\"geo-figure\"><svg viewBox=\"0 0 360 250\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận xiên\">\n  <!-- Trục tọa độ Ox, Oy -->\n  <line x1=\"25\" y1=\"125\" x2=\"335\" y2=\"125\" class=\"geo-axis\" />\n  <line x1=\"150\" y1=\"230\" x2=\"150\" y2=\"20\" class=\"geo-axis\" />\n  <!-- Tiệm cận đứng x = 1 (x_px = 150 + 30 = 180) -->\n  <line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"230\" class=\"geo-dashed-highlight\" />\n  <!-- Tiệm cận xiên y = x - 1: qua (1,0)->(180,125) và (0,-1)->(150,155) -->\n  <line x1=\"75\" y1=\"230\" x2=\"285\" y2=\"20\" class=\"geo-dashed-highlight\" />\n  <!-- Nhánh phải x > 1 (cực tiểu tại (2, 2) -> (210, 65)) -->\n  <path d=\"M 186 22 C 194 80, 202 65, 210 65 C 222 65, 245 48, 275 22\" fill=\"none\" class=\"geo-curve\" />\n  <!-- Nhánh trái x < 1 (cực đại tại (0, -2) -> (150, 185)) -->\n  <path d=\"M 85 228 C 115 202, 138 185, 150 185 C 158 185, 166 170, 174 228\" fill=\"none\" class=\"geo-curve\" />\n  <!-- Các điểm đặc biệt -->\n  <circle cx=\"180\" cy=\"125\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"210\" cy=\"65\" r=\"3.5\" class=\"geo-point-accent\" />\n  <circle cx=\"150\" cy=\"185\" r=\"3.5\" class=\"geo-point-accent\" />\n  <!-- Nhãn -->\n  <text x=\"156\" y=\"28\" class=\"geo-label\">y</text>\n  <text x=\"326\" y=\"118\" class=\"geo-label\">x</text>\n  <text x=\"136\" y=\"140\" class=\"geo-label\">O</text>\n  <text x=\"185\" y=\"140\" class=\"geo-label-accent\">I(1;0)</text>\n  <text x=\"216\" y=\"68\" class=\"geo-label-accent\">CT(2;2)</text>\n  <text x=\"92\" y=\"188\" class=\"geo-label-accent\">CĐ(0;-2)</text>\n  <text x=\"255\" y=\"70\" class=\"geo-label-accent\">y = x - 1</text>\n  <text x=\"185\" y=\"34\" class=\"geo-label-accent\">x = 1</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Đồ thị hàm số y = (x² - 2x + 2)/(x - 1) có tiệm cận đứng x = 1, tiệm cận xiên y = x - 1 và tâm đối xứng I(1; 0).</figcaption></figure>Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Đạo hàm của hàm số là $f'(x) = \\dfrac{x^2 - 2x}{(x - 1)^2}$ với mọi $x \\neq 1$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Hàm số đạt cực đại tại $x = 2$ và đạt cực tiểu tại $x = 0$.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Đồ thị $(C)$ có tiệm cận xiên là đường thẳng $y = x - 1$ và nhận giao điểm $I(1; 0)$ của hai đường tiệm cận làm tâm đối xứng.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: Điều kiện xác định $x - 1 \\neq 0 \\Leftrightarrow x \\neq 1$.<br>b) Đúng: $f(x) = x - 1 + \\frac{1}{x - 1} \\Rightarrow f'(x) = 1 - \\frac{1}{(x - 1)^2} = \\frac{x^2 - 2x}{(x - 1)^2}$.<br>c) Sai: Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên $x = 0$ là điểm cực đại ($y_{\\text{CĐ}} = -2$); qua $x = 2$, $f'(x)$ đổi dấu từ âm sang dương nên $x = 2$ là điểm cực tiểu ($y_{\\text{CT}} = 2$).<br>d) Đúng: Tiệm cận đứng $x = 1$ và tiệm cận xiên $y = x - 1$ cắt nhau tại tâm đối xứng $I(1; 0)$."
        },
        {
          "id": "tp12-p2-q2",
          "content": "(Trích đề thi thử THPT Trần Phú — TP.HCM) Một nghệ nhân tại làng nghề đúc đồng nhận chế tác các mẫu đôn trang trí cao cấp bằng đồng. Mỗi chiếc đôn có dạng khối tròn xoay đặc, cao $50\\text{ cm}$, đối xứng quanh một trục thẳng đứng. Khi cắt chiếc đôn bởi mặt phẳng qua trục, thiết diện giới hạn bởi hai đường parabol đối xứng: hai mặt đáy đều là hình tròn đường kính $40\\text{ cm}$, phần eo ở chính giữa thân đôn có đường kính nhỏ nhất là $30\\text{ cm}$.<figure class=\"geo-figure\"><svg viewBox=\"0 0 360 245\" class=\"geo-svg\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Thiết diện chiếc đôn đồng khối tròn xoay\">\n  <!-- Miền thân đôn tô mờ -->\n  <path d=\"M 100 35 Q 130 122 100 210 L 260 210 Q 230 122 260 35 Z\" class=\"geo-area-fill\" />\n  <!-- Hai đáy elip của khối tròn xoay -->\n  <ellipse cx=\"180\" cy=\"35\" rx=\"80\" ry=\"14\" class=\"geo-solid-accent\" fill=\"rgba(59, 130, 246, 0.12)\" />\n  <ellipse cx=\"180\" cy=\"210\" rx=\"80\" ry=\"14\" class=\"geo-solid\" fill=\"rgba(59, 130, 246, 0.08)\" />\n  <!-- Eo nhỏ nhất ở giữa (đường kính 30 cm) -->\n  <ellipse cx=\"180\" cy=\"122.5\" rx=\"60\" ry=\"10\" class=\"geo-dashed-highlight\" fill=\"none\" />\n  <!-- Hai cạnh biên parabol -->\n  <path d=\"M 100 35 Q 130 122.5 100 210\" fill=\"none\" class=\"geo-curve\" />\n  <path d=\"M 260 35 Q 230 122.5 260 210\" fill=\"none\" class=\"geo-curve\" />\n  <!-- Trục đối xứng thẳng đứng -->\n  <line x1=\"180\" y1=\"12\" x2=\"180\" y2=\"232\" class=\"geo-dashed\" />\n  <!-- Nhãn kích thước -->\n  <text x=\"150\" y=\"30\" class=\"geo-label\">Đáy trên: Ø40 cm</text>\n  <text x=\"148\" y=\"118\" class=\"geo-label-accent\">Eo giữa: Ø30 cm</text>\n  <text x=\"150\" y=\"238\" class=\"geo-label\">Đáy dưới: Ø40 cm</text>\n  <text x=\"275\" y=\"126\" class=\"geo-label-accent\">Cao 50 cm</text>\n</svg><figcaption class=\"geo-caption\">Hình minh họa: Chiếc đôn đồng khối tròn xoay cao 50 cm, hai đáy đường kính 40 cm, phần eo thon ở tâm có đường kính nhỏ nhất 30 cm.</figcaption></figure>Chọn hệ trục tọa độ $Oxy$ với đơn vị trên mỗi trục là $\\text{dm}$ ($1\\text{ dm} = 10\\text{ cm}$), gốc $O$ tại tâm đôn và trục $Ox$ trùng với trục đối xứng thẳng đứng của đôn ($-2{,}5 \\le x \\le 2{,}5$). Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Phương trình đường parabol biên phía trên trục $Ox$ (với $x \\in [-2{,}5; 2{,}5]$) là $y = 0{,}08x^2 + 1{,}5$ ($\\text{dm}$).",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Diện tích thiết diện ngang tại vị trí eo nhỏ nhất ($x = 0$) bằng $2{,}25\\pi$ ($\\text{dm}^2$).",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Thể tích của chiếc đôn đồng bằng $15\\pi$ ($\\text{dm}^3$).",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Biết khối lượng riêng của đồng là $8960\\text{ kg/m}^3$ ($8{,}96\\text{ kg/dm}^3$), giá đồng $220$ nghìn đồng/kg và chi phí gia công mỗi chiếc đôn là $10$ triệu đồng, tổng chi phí hoàn thiện một chiếc đôn (làm tròn đến hàng phần mười) là $96{,}7$ triệu đồng.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: Đỉnh parabol tại $(0; 1{,}5)$ nên $y = ax^2 + 1{,}5$. Tại đáy $x = 2{,}5\\text{ dm}$ thì bán kính $y = 2\\text{ dm} \\Rightarrow 6{,}25a = 0{,}5 \\Rightarrow a = 0{,}08$.<br>b) Đúng: Tại $x = 0$, bán kính $r = 1{,}5\\text{ dm} \\Rightarrow S(0) = \\pi r^2 = 2{,}25\\pi\\text{ (dm}^2)$.<br>c) Sai: Thể tích $V = \\pi \\int_{-2{,}5}^{2{,}5} (0{,}08x^2 + 1{,}5)^2\\,dx = 2\\pi \\int_0^{5/2} \\left(\\frac{4}{625}x^4 + \\frac{6}{25}x^2 + \\frac{9}{4}\\right)dx = 2\\pi\\left(\\frac{1}{8} + \\frac{10}{8} + \\frac{45}{8}\\right) = 14\\pi\\text{ (dm}^3)$.<br>d) Đúng: Khối lượng đồng $m = 14\\pi \\cdot 8{,}96\\text{ (kg)}$. Tổng chi phí $T = 10 + 14\\pi \\cdot 8{,}96 \\cdot 0{,}22 \\approx 96{,}7$ (triệu đồng)."
        },
        {
          "id": "tp12-p2-q3",
          "content": "Trong không gian $Oxyz$, cho điểm $I(1; 2; -1)$ và mặt phẳng $(P): 2x - y + 2z - 4 = 0$. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Khoảng cách từ điểm $I$ đến mặt phẳng $(P)$ bằng $2$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Đường thẳng $\\Delta$ đi qua $I$ và vuông góc với mặt phẳng $(P)$ có phương trình tham số là $\\begin{cases} x = 1 + 2t \\\\ y = 2 - t \\\\ z = -1 + 2t \\end{cases}$ ($t \\in \\mathbb{R}$).",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Hình chiếu vuông góc $H$ của điểm $I$ trên mặt phẳng $(P)$ có tọa độ là $H\\left(-\\dfrac{1}{3}; \\dfrac{8}{3}; -\\dfrac{7}{3}\\right)$.",
              "isTrue": false
            },
            {
              "id": "d",
              "text": "Mặt cầu $(S)$ tâm $I$ bán kính $R = 3$ cắt mặt phẳng $(P)$ theo giao tuyến là một đường tròn có bán kính $r = \\sqrt{5}$.",
              "isTrue": true
            }
          ],
          "explanation": "a) Đúng: $d(I, (P)) = \\frac{|2(1) - 2 + 2(-1) - 4|}{\\sqrt{4 + 1 + 4}} = \\frac{6}{3} = 2$.<br>b) Đúng: $\\Delta$ qua $I(1; 2; -1)$ và nhận $\\vec{n}_{(P)} = (2; -1; 2)$ làm vectơ chỉ phương.<br>c) Sai: Thay tọa độ điểm trên $\\Delta$ vào $(P)$: $2(1+2t) - (2-t) + 2(-1+2t) - 4 = 0 \\Leftrightarrow 9t - 6 = 0 \\Leftrightarrow t = \\frac{2}{3} \\Rightarrow H\\left(\\frac{7}{3}; \\frac{4}{3}; \\frac{1}{3}\\right)$.<br>d) Đúng: Bán kính đường tròn giao tuyến $r = \\sqrt{R^2 - d^2} = \\sqrt{3^2 - 2^2} = \\sqrt{5}$."
        },
        {
          "id": "tp12-p2-q4",
          "content": "Một bộ xét nghiệm nhanh cho bệnh $X$ có độ nhạy $95\\%$ (xác suất cho kết quả dương tính khi người đó thực sự mắc bệnh là $0{,}95$) và độ đặc hiệu $98\\%$ (xác suất cho kết quả âm tính khi người đó không mắc bệnh là $0{,}98$). Biết tỷ lệ mắc bệnh $X$ trong cộng đồng là $1\\%$. Chọn ngẫu nhiên một người trong cộng đồng đi xét nghiệm. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            {
              "id": "a",
              "text": "Xác suất người được chọn không mắc bệnh $X$ là $0{,}99$.",
              "isTrue": true
            },
            {
              "id": "b",
              "text": "Xác suất người đó có kết quả dương tính giả (biết rằng người đó không mắc bệnh) là $0{,}02$.",
              "isTrue": true
            },
            {
              "id": "c",
              "text": "Xác suất người được chọn có kết quả xét nghiệm dương tính là $0{,}0293$.",
              "isTrue": true
            },
            {
              "id": "d",
              "text": "Nếu người đó có kết quả xét nghiệm dương tính, xác suất để người đó thực sự mắc bệnh $X$ lớn hơn $50\\%$.",
              "isTrue": false
            }
          ],
          "explanation": "a) Đúng: $P(\\overline{B}) = 1 - 0{,}01 = 0{,}99$.<br>b) Đúng: $P(+ \\mid \\overline{B}) = 1 - 0{,}98 = 0{,}02$.<br>c) Đúng: Theo công thức xác suất toàn phần, $P(+) = 0{,}01 \\cdot 0{,}95 + 0{,}99 \\cdot 0{,}02 = 0{,}0095 + 0{,}0198 = 0{,}0293$.<br>d) Sai: Theo công thức Bayes, $P(B \\mid +) = \\frac{0{,}0095}{0{,}0293} = \\frac{95}{293} \\approx 32{,}42\\% < 50\\%$."
        }
      ],
      "part3": [
        {
          "id": "tp12-p3-q1",
          "content": "(Trích đề thi thử THPT Trần Phú — TP.HCM) Một công ty trong một đợt quảng cáo cần thuê xe chở $140$ người và $9$ tấn hàng. Nơi cho thuê chỉ có hai loại xe $A$ (tối đa $10$ chiếc) và $B$ (tối đa $9$ chiếc). Một chiếc xe loại $A$ có giá thuê $4$ triệu đồng, chở tối đa $20$ người và $0{,}6$ tấn hàng. Một chiếc xe loại $B$ có giá thuê $3$ triệu đồng, chở tối đa $10$ người và $1{,}5$ tấn hàng. Hỏi chi phí thuê xe thấp nhất là bao nhiêu triệu đồng?",
          "correctAnswer": "32",
          "explanation": "Gọi $x, y$ lần lượt là số xe loại $A$ và loại $B$ ($0 \\le x \\le 10$, $0 \\le y \\le 9$, $x, y \\in \\mathbb{N}$).<br>Hệ điều kiện: $\\begin{cases} 20x + 10y \\ge 140 \\\\ 0{,}6x + 1{,}5y \\ge 9 \\end{cases} \\Leftrightarrow \\begin{cases} 2x + y \\ge 14 \\\\ 2x + 5y \\ge 30 \\end{cases}$.<br>Chi phí $F(x, y) = 4x + 3y$ đạt giá trị nhỏ nhất tại giao điểm $(x; y) = (5; 4)$ với $F_{\\min} = 4 \\cdot 5 + 3 \\cdot 4 = 32$ (triệu đồng)."
        },
        {
          "id": "tp12-p3-q2",
          "content": "(Trích đề tham khảo Tốt nghiệp THPT) Một công ty nông sản có công suất chế biến không quá $200$ tấn nguyên liệu mỗi tháng. Nếu chế biến $x$ tấn nguyên liệu ($1 \\le x \\le 200$) thì tổng chi phí là $C(x) = 0{,}001x^3 + 30x + 10$ (triệu đồng) và doanh thu là $R(x) = 60x$ (triệu đồng). Lợi nhuận lớn nhất mà công ty đạt được trong một tháng là bao nhiêu triệu đồng?",
          "correctAnswer": "1990",
          "explanation": "Hàm lợi nhuận $L(x) = R(x) - C(x) = -0{,}001x^3 + 30x - 10$ với $x \\in [1; 200]$.<br>$L'(x) = -0{,}003x^2 + 30 = 0 \\Leftrightarrow x^2 = 10000 \\Leftrightarrow x = 100$.<br>Lợi nhuận lớn nhất là $L(100) = -0{,}001 \\cdot 100^3 + 30 \\cdot 100 - 10 = -1000 + 3000 - 10 = 1990$ (triệu đồng)."
        },
        {
          "id": "tp12-p3-q3",
          "content": "(Trích đề thi thử THPT Trần Phú — TP.HCM) Trong một trò chơi, có $20$ chiếc đèn được bố trí cách đều nhau trên một vòng tròn lớn. Khi người chơi bấm nút, hệ thống chọn ngẫu nhiên $3$ chiếc đèn để thắp sáng đồng thời. Nếu tam giác tạo bởi $3$ bóng đèn được thắp sáng là tam giác vuông hoặc tam giác cân thì người chơi nhận được $1$ phần quà. Mỗi người chơi thực hiện $5$ lần bấm nút độc lập. Gọi $P$ là xác suất để người chơi giành được đúng $1$ phần quà. Tính giá trị của $10^4 \\cdot P$ (làm tròn kết quả cuối cùng đến hàng đơn vị).",
          "correctAnswer": "3616",
          "explanation": "Không gian mẫu một lần bấm: $C_{20}^3 = 1140$ tam giác.<br>• Số tam giác vuông (có 1 cạnh là đường kính): $10$ đường kính $\\times 18$ đỉnh còn lại $= 180$ tam giác.<br>• Số tam giác cân: mỗi đỉnh trong $20$ đỉnh làm đỉnh cân có $9$ cặp đỉnh đối xứng qua đường kính $\\Rightarrow 20 \\times 9 = 180$ tam giác cân (trong đó có $20$ tam giác vuông cân).<br>• Số tam giác vuông hoặc cân là $180 + 180 - 20 = 340 \\Rightarrow p = \\frac{340}{1140} = \\frac{17}{57}$.<br>Trong $5$ lần bấm độc lập, xác suất trúng đúng $1$ phần quà là $P = C_5^1 \\cdot p \\cdot (1 - p)^4 = 5 \\cdot \\frac{17}{57} \\cdot \\left(\\frac{40}{57}\\right)^4 \\approx 0{,}361647 \\Rightarrow 10^4 P \\approx 3616$."
        },
        {
          "id": "tp12-p3-q4",
          "content": "Tính diện tích hình phẳng giới hạn bởi đường parabol $y = x^2 - 2x$ và đường thẳng $y = x$ (bạn có thể nhập số thập phân `4.5`, `4,5` hoặc phân số `9/2`).",
          "correctAnswer": "4.5",
          "explanation": "Phương trình hoành độ giao điểm: $x^2 - 2x = x \\Leftrightarrow x^2 - 3x = 0 \\Leftrightarrow x = 0$ hoặc $x = 3$.<br>Diện tích $S = \\int_0^3 (3x - x^2)\\,dx = \\left.\\left(\\frac{3x^2}{2} - \\frac{x^3}{3}\\right)\\right|_0^3 = \\frac{27}{2} - 9 = \\frac{9}{2} = 4{,}5$."
        },
        {
          "id": "tp12-p3-q5",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh bằng $4$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA = 3$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AD$ và $SC$ (có thể nhập số thập phân `2.4` hoặc phân số `12/5`).",
          "correctAnswer": "2.4",
          "explanation": "Vì $AD \\parallel BC$ nên $AD \\parallel (SBC) \\Rightarrow d(AD, SC) = d(A, (SBC))$.<br>Kẻ $AH \\perp SB$ tại $H$. Do $BC \\perp (SAB) \\Rightarrow BC \\perp AH \\Rightarrow AH \\perp (SBC)$.<br>Trong $\\triangle SAB$ vuông tại $A$: $d = AH = \\frac{SA \\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\frac{3 \\cdot 4}{\\sqrt{3^2 + 4^2}} = \\frac{12}{5} = 2{,}4$."
        },
        {
          "id": "tp12-p3-q6",
          "content": "Trong không gian $Oxyz$ (mỗi đơn vị trên trục tọa độ ứng với $1\\text{ km}$), một trạm radar đặt tại gốc tọa độ $O(0; 0; 0)$ có bán kính phủ sóng $R = 13\\text{ km}$. Một máy bay bay theo đường thẳng từ vị trí $A(-15; 3; 4)$ đến vị trí $B(15; 3; 4)$. Tính độ dài quãng đường (đơn vị: km) mà máy bay bay trong vùng phủ sóng của radar.",
          "correctAnswer": "24",
          "explanation": "Mọi điểm trên đoạn thẳng $AB$ có tọa độ $M(x; 3; 4)$ với $-15 \\le x \\le 15$.<br>Máy bay nằm trong vùng phủ sóng khi $OM \\le 13 \\Leftrightarrow x^2 + 3^2 + 4^2 \\le 13^2 \\Leftrightarrow x^2 + 25 \\le 169 \\Leftrightarrow x^2 \\le 144 \\Leftrightarrow -12 \\le x \\le 12$.<br>Vậy quãng đường bay trong vùng phủ sóng là $12 - (-12) = 24\\text{ (km)}$."
        }
      ]
    }
  }
];
