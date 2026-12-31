// Thông tin chung của trường, điều hướng và các nhóm nội dung dùng ở nhiều trang.
// Nội dung lấy từ flss.vnu.edu.vn; chỉ cách sắp xếp và trình bày là mới.
(() => {
    const CN = (window.CN = window.CN || {});

    CN.site = {
        origin: "https://flss.vnu.edu.vn/",
        uploads: "https://flss.vnu.edu.vn/files/uploads/",
        logo: "https://ulis.vnu.edu.vn/files/uploads/2023/08/Logo-CNN-BIG.png",
        name: "Trường THPT Chuyên Ngoại ngữ",
        parent: "Trường Đại học Ngoại ngữ – ĐHQGHN",
        summary: "Thành lập năm 1969, trực thuộc Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội, là một trong những trường trung học phổ thông có chất lượng đào tạo hàng đầu Việt Nam.",
        motto: {text: "Cháy lên để mà tỏa sáng!", by: "Rasul Gamzatov"},
        slogan: ["Once CNNer,", "forever CNNer."],
        contact: {
            address: "Đường Phạm Văn Đồng, Quận Cầu Giấy, Thành phố Hà Nội",
            tel: "+84 243 754 9958",
            email: "info@flss.edu.vn",
            map: "https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+THPT+Chuy%C3%AAn+Ngo%E1%BA%A1i+ng%E1%BB%AF+Ph%E1%BA%A1m+V%C4%83n+%C4%90%E1%BB%93ng+H%C3%A0+N%E1%BB%99i",
        },
        oneStop: "https://flssfasttrack.edu.vn/",
        // Phim giới thiệu trường đang đặt ở trang chủ của trang gốc (YouTube).
        film: {id: "VONguu5tKR0", title: "Giới thiệu CNN 2023", by: "ULIS VNU"},
        copyright: "© 2023 Trường THPT Chuyên Ngoại ngữ - Trường Đại học Ngoại ngữ - ĐHQGHN",
    };

    // Điều hướng: sáu mục chính; "Về trường" mở ra một bảng gồm sáu trang con.
    CN.nav = [
        {
            id: "ve-truong",
            label: "Về trường",
            href: "#/ve-truong",
            children: [
                {icon: "compass", label: "Tổng quan", hint: "Trường là ai, thuộc đâu", href: "#/ve-truong"},
                {icon: "clock", label: "Những mốc lịch sử", hint: "1969 đến nay", href: "#/lich-su"},
                {icon: "users", label: "Con người", hint: "Ban Giám hiệu, thầy cô", href: "#/con-nguoi"},
                {icon: "chart", label: "Chiến lược phát triển", hint: "Đến 2030, tầm nhìn 2045", href: "#/ve-truong/chien-luoc"},
                {icon: "award", label: "Thành tích đã đạt được", hint: "Tập thể, thầy cô, học sinh", href: "#/ve-truong/thanh-tich"},
                {icon: "file", label: "Hồ sơ công khai", hint: "Báo cáo, danh sách", href: "#/ve-truong/cong-khai"},
            ],
        },
        {id: "hoc-tap", label: "Học tập", href: "#/hoc-tap"},
        {id: "tuyen-sinh", label: "Tuyển sinh", href: "#/tuyen-sinh"},
        {id: "bang-tin", label: "Bảng tin", href: "#/bang-tin"},
        {id: "hoc-sinh", label: "Góc học sinh", href: "#/hoc-sinh"},
        {id: "lien-he", label: "Liên hệ", href: "#/lien-he"},
    ];
    // Trang con nào thuộc mục nào trên thanh điều hướng.
    CN.navOwner = {"lich-su": "ve-truong", "con-nguoi": "ve-truong"};

    CN.categories = [
        {id: "thongbao", name: "Thông báo", mark: "TB"},
        {id: "tintuc", name: "Tin tức", mark: "TT"},
        {id: "tsthpt", name: "Tuyển sinh THPT", mark: "TS"},
        {id: "bdkt", name: "Lớp bồi dưỡng kiến thức", mark: "BD"},
        {id: "hocbong", name: "Học bổng, du học", mark: "HB"},
        {id: "cnner", name: "Gương mặt CNNer", mark: "CN"},
        {id: "tkb", name: "Thời khóa biểu", mark: "TK"},
        {id: "suckhoe", name: "Sức khỏe học đường", mark: "SK"},
    ];

    // Bảy ngoại ngữ chuyên, theo thứ tự trường vẫn dùng: Anh, Nga, Pháp, Trung, Đức, Nhật, Hàn Quốc.
    // tone: màu của dải ngoại ngữ đó (lớp .lang-<tone> trong base.css); dark: nền tối, chữ sáng.
    CN.languages = [
        {
            id: "en",
            tone: "blue",
            dark: true,
            vi: "Tiếng Anh",
            native: "English",
            hello: "Hello",
            since: "Dự thi học sinh giỏi quốc gia từ 1989",
            subject: "Tiếng Anh",
            related: /chuyên Anh|IELTS|SAT|tiếng Anh/i,
            facts: [
                "Từ năm học 2009–2010, môn Toán được giảng dạy bằng tiếng Anh cho học sinh lớp 10 và 11.",
                "Từ 2018, đổi mới toàn diện nội dung giảng dạy, phương pháp và kiểm tra đánh giá môn chuyên Anh.",
                "Giải Nhất vòng Chung kết cuộc thi Hùng biện tiếng Anh Quốc gia dành cho các trường THPT chuyên năm 2018.",
            ],
        },
        {
            id: "ru",
            tone: "navy",
            dark: true,
            vi: "Tiếng Nga",
            native: "Русский",
            hello: "Привет",
            since: "Dự thi học sinh giỏi quốc gia từ 1989",
            subject: "Tiếng Nga",
            related: /Nga/,
            facts: [
                "5 Huy chương Vàng và 1 Huy chương Đồng Olympic tiếng Nga Quốc tế.",
                "Lớp B K55 chuyên Nga – Hàn có 17 học sinh nhận học bổng du học, 100% trúng tuyển đại học.",
            ],
        },
        {
            id: "fr",
            tone: "sky",
            vi: "Tiếng Pháp",
            native: "Français",
            hello: "Bonjour",
            since: "Dự thi học sinh giỏi quốc gia từ 1989",
            subject: "Tiếng Pháp",
            related: /Pháp/,
            facts: [
                "Một trong ba ngoại ngữ đầu tiên học sinh của trường dự thi học sinh giỏi toàn quốc (tháng 3/1989).",
                "Tháng 11/1993, trường khai giảng lớp 1 tăng cường Tiếng Pháp, mở ra một loại hình đào tạo mới.",
            ],
        },
        {
            id: "zh",
            tone: "orange",
            vi: "Tiếng Trung",
            native: "中文",
            hello: "你好",
            since: "Dự thi học sinh giỏi quốc gia từ 2009",
            subject: "Tiếng Trung",
            related: /Hán ngữ|Trung Quốc|Thanh Hoa|tiếng Trung/i,
            facts: [
                "Giải Nhất cá nhân và đồng đội cuộc thi Nhịp cầu Hán ngữ toàn quốc lần thứ nhất (2007).",
                "Giải Nhì đồng đội và giải Nhì, Ba cá nhân tại chung kết Nhịp cầu Hán ngữ quốc tế (2008, 2017).",
                "Năm 2025, một học sinh lớp 12E là 1 trong 5 Quán quân Nhịp cầu Hán ngữ THPT toàn thế giới lần thứ 18.",
            ],
        },
        {
            id: "de",
            tone: "gold",
            vi: "Tiếng Đức",
            native: "Deutsch",
            hello: "Hallo",
            since: "Môn chuyên từ tháng 8/2005",
            subject: "Tiếng Đức",
            related: /Đức|Hamburg/,
            facts: [
                "Khai giảng lớp chuyên Tiếng Đức từ tháng 8/2005, cùng thời điểm với Tiếng Nhật.",
                "Chương trình trao đổi học sinh thường niên với trường Albrecht-Thaer-Gymnasium, thành phố Hamburg (CHLB Đức).",
            ],
        },
        {
            id: "ja",
            tone: "white",
            vi: "Tiếng Nhật",
            native: "日本語",
            hello: "こんにちは",
            wide: true,
            since: "Môn chuyên từ tháng 8/2005",
            subject: "Tiếng Nhật",
            related: /Nhật/,
            facts: [
                "Giao lưu học tập với trường THPT Haruhigaoka, trực thuộc Đại học Chubu (Nhật Bản).",
                "Mùa tuyển sinh đại học 2025: 8 học sinh giành học bổng toàn phần MEXT của Chính phủ Nhật Bản.",
                "Hai học sinh nhận học bổng toàn phần du học Nhật Bản từ Quỹ Fast Retailing (2025).",
            ],
        },
        {
            id: "ko",
            tone: "azure",
            dark: true,
            vi: "Tiếng Hàn Quốc",
            native: "한국어",
            hello: "안녕하세요",
            wide: true,
            since: "Môn chuyên từ tháng 8/2017",
            subject: "Tiếng Hàn Quốc",
            related: /Hàn/,
            facts: [
                "Tiếng Hàn Quốc được chính thức đưa vào giảng dạy như một môn chuyên từ tháng 8/2017.",
                "Ngày 04/11/2024, trường ký thỏa thuận hợp tác với Woosong University, Dankook University và Sungshin Women’s University.",
            ],
        },
    ];

    CN.secondLanguages = {
        note: "Từ năm 2008, học sinh được học thêm ngoại ngữ 2 theo nguyện vọng.",
        items: [
            {name: "Anh"},
            {name: "Pháp"},
            {name: "Trung Quốc"},
            {name: "Đức"},
            {name: "Nhật"},
            {name: "Hàn Quốc"},
            {name: "Ý", note: "từ 18/9/2019"},
            {name: "Tây Ban Nha", note: "từ năm học 2020–2021"},
        ],
    };

    CN.stats = [
        {value: "1969", label: "Năm thành lập", note: "Quyết định số 488/KH của Bộ trưởng Bộ Giáo dục"},
        {value: "7", label: "Ngoại ngữ chuyên", note: "Anh, Nga, Pháp, Trung, Đức, Nhật, Hàn Quốc"},
        {value: "1.400+", label: "Học sinh mỗi năm", note: "Khoảng 1.400–1.500 em từ khắp mọi miền"},
        {value: "~110", label: "Giáo viên", note: "Giáo viên phổ thông và giảng viên đại học"},
        {value: "643", label: "Giải học sinh giỏi quốc gia", note: "Sau 33 năm dự thi, 1989–2021"},
    ];

    // Việc đang có hạn: lấy từ thông báo mới nhất trên trang chủ.
    CN.deadline = {
        tag: "Olympic VNU 2026–2027",
        title: "Nhận đơn phúc khảo kỳ thi Olympic bậc THPT các môn ngoại ngữ",
        from: "2026-11-26",
        until: "2026-12-03",
        note: "Lệ phí phúc khảo 300.000đ. Thí sinh tải mẫu đơn trong thông báo.",
        post: {c: "thongbao", d: "2026-11-26"},
        action: "Tra cứu kết quả",
    };

    // Việc thường làm theo từng nhóm người xem: dùng làm gợi ý trong ô tìm nhanh và bảng "Thêm" trên điện thoại.
    CN.audiences = [
        {
            id: "lop9",
            label: "Thi vào lớp 10",
            who: "Học sinh lớp 9 và phụ huynh",
            tasks: [
                {icon: "compass", title: "Tuyển sinh lớp 10", hint: "Toàn bộ mốc và thông báo của mùa tuyển sinh", href: "#/tuyen-sinh"},
                {icon: "file", title: "Cấu trúc đề thi 2026", hint: "Ban hành ngày 26/02/2026", post: {c: "tsthpt", d: "2026-02-26"}},
                {icon: "check", title: "Thi thử vào lớp 10", hint: "Làm quen với cấu trúc đề thi", post: {c: "tsthpt", d: "2026-03-02"}},
                {icon: "book", title: "Lớp bồi dưỡng kiến thức", hint: "Luyện thi, cấp tốc, luyện đề", href: "#/tuyen-sinh/bdkt"},
                {icon: "search", title: "Tra cứu kết quả thi", hint: "Kết quả, nhập học, phúc khảo", post: {c: "tsthpt", d: "2026-06-25"}},
                {icon: "globe", title: "Bảy ngoại ngữ chuyên", hint: "Chọn thứ tiếng dành cho mình", href: "#/hoc-tap"},
            ],
        },
        {
            id: "cnn",
            label: "Đang học tại CNN",
            who: "Học sinh và phụ huynh của trường",
            tasks: [
                {icon: "calendar", title: "Thời khóa biểu", hint: "Bản mới nhất và các bản trước", href: "#/hoc-sinh"},
                {icon: "flame", title: "Thông báo mới", hint: "Học phí, lịch thi, sự kiện", href: "#/bang-tin?cat=thongbao"},
                {icon: "file", title: "Biểu mẫu, đơn từ", hint: "Xin nghỉ học, mượn học bạ, bảng điểm", href: "#/hoc-sinh/bieu-mau"},
                {icon: "desk", title: "Hành chính một cửa", hint: "Nộp và theo dõi thủ tục trực tuyến", url: "https://flssfasttrack.edu.vn/"},
                {icon: "cap", title: "Học bổng, du học", hint: "Hội thảo, học bổng, trao đổi", href: "#/bang-tin?cat=hocbong"},
                {icon: "heart", title: "Sức khỏe học đường", hint: "Khuyến cáo phòng bệnh theo mùa", href: "#/bang-tin?cat=suckhoe"},
            ],
        },
        {
            id: "khach",
            label: "Cựu học sinh, khách",
            who: "Cựu học sinh, đối tác và báo chí",
            tasks: [
                {icon: "clock", title: "Những mốc lịch sử", hint: "Từ các lớp chuyên năm 1969", href: "#/lich-su"},
                {icon: "spark", title: "Gương mặt CNNer", hint: "Câu chuyện của học sinh, cựu học sinh", href: "#/bang-tin?cat=cnner"},
                {icon: "award", title: "Thành tích", hint: "Huân chương, giải thưởng, kỷ lục", href: "#/ve-truong/thanh-tich"},
                {icon: "users", title: "Thầy cô", hint: "Ban Giám hiệu và các tổ bộ môn", href: "#/con-nguoi"},
                {icon: "chart", title: "Chiến lược đến 2030", hint: "Sứ mệnh, tầm nhìn, mục tiêu", href: "#/ve-truong/chien-luoc"},
                {icon: "mail", title: "Liên hệ", hint: "Địa chỉ, điện thoại, email", href: "#/lien-he"},
            ],
        },
    ];

    CN.partners = [
        {name: "Đại học Quốc gia Hà Nội", short: "VNU", url: "https://vnu.edu.vn"},
        {name: "Trường Đại học Ngoại ngữ – ĐHQGHN", short: "ULIS", url: "https://ulis.vnu.edu.vn"},
        {name: "Sở Giáo dục và Đào tạo Hà Nội", short: "Sở GD&ĐT", url: "http://www.hanoi.edu.vn/"},
        {name: "Hành chính một cửa", short: "FLSS Fast Track", url: "https://flssfasttrack.edu.vn/"},
    ];

    // Văn bản, biểu mẫu (đường dẫn tệp nằm trong files/uploads/ của trang gốc).
    CN.documents = [
        {
            id: "dieu-hanh",
            name: "Văn bản điều hành",
            items: [
                {name: "Chân dung học sinh THPT Chuyên Ngoại ngữ", file: "2023/11/Chan-dung-hoc-sinh-THPT-Chuyen-Ngoai-ngu.pdf"},
                {name: "Profile of FLSS Student", file: "2023/11/profile_of_flss_students_11may.pdf"},
                {name: "FLSS School Profile", file: "2026/11/FLSS-School-Profile-2026-final.pdf"},
                {name: "Cơ chế đặc thù", file: "2023/11/co_che_dac_thu.pdf"},
                {name: "Điều lệ trường THCS & THPT", file: "2023/11/dieu_le_truong_thcs_thpt.doc"},
                {name: "Quy chế trường chuyên", file: "2023/11/quy_che_truong_chuyen.doc"},
                {name: "Quy chế trường THPT Chuyên Ngoại ngữ", file: "2026/11/Signed.1.-QD4256_-Ban-hành-Quy-dịnh-về-TCHD-của-Trường-THPT-Chuyên-NN_12.9.24_final.pdf"},
                {name: "Mẫu đề kiểm tra", file: "2024/12/De-mau-kiem-tra.docx"},
            ],
        },
        {
            id: "bieu-mau",
            name: "Biểu mẫu học sinh",
            items: [
                {name: "Giấy chứng nhận học sinh tiếng Việt", file: "2025/08/chung_nhan_hoc_sinh6.doc"},
                {name: "Giấy xác nhận dự kiến tốt nghiệp song ngữ", file: "2026/10/CNN_Xac-nhan-du-kien-tot-nghiep-song-ngu.docx"},
                {name: "Đơn bảo lưu", file: "2023/11/don_bao_luu_2.doc"},
                {name: "Đơn chuyển trường", file: "2023/11/don_chuyen_truong_0.doc"},
                {name: "Đơn thôi học", file: "2023/11/don_thoi_hoc_0.doc"},
                {name: "Đơn xin đi thăm quan", file: "2023/11/don_xin_di_tham_quan.pdf"},
                {name: "Đơn xin mượn học bạ", file: "2023/11/don_xin_muon_hoc_ba.pdf"},
                {name: "Đơn xin phép nghỉ học", file: "2023/11/don_xin_phep_nghi_hoc.pdf"},
                {name: "Đơn xin phép nghỉ tiết", file: "2023/11/don_xin_phep_nghi_tiet.pdf"},
                {name: "Bảng điểm tiếng Anh", file: "2023/11/flss_transcript_10-12.docx"},
            ],
        },
    ];

    // Mùa tuyển sinh lớp 10 năm 2026, xếp theo ngày các thông báo được đăng.
    CN.admissions = {
        season: 2026,
        scale: "Theo Chiến lược phát triển, trường giữ ổn định mỗi năm 10 lớp với 380 học sinh hệ chuyên.",
        facts: [
            {n: "10", t: "lớp mỗi năm"},
            {n: "380", t: "học sinh hệ chuyên"},
            {n: "7", t: "ngoại ngữ chuyên"},
        ],
        steps: [
            {d: "2026-02-26", label: "Ban hành cấu trúc đề thi", note: "Quyết định số 414/QĐ-ĐHNN ngày 26/02/2026 của Hiệu trưởng Trường Đại học Ngoại ngữ."},
            {d: "2026-03-02", label: "Thông báo tổ chức thi thử", note: "Giúp thí sinh làm quen với cấu trúc đề thi tuyển sinh vào lớp 10."},
            {d: "2026-04-08", label: "Thông báo số 2 và mẫu phiếu đăng ký", note: "Kèm mẫu phiếu đăng ký tuyển sinh."},
            {d: "2026-05-08", label: "Thống kê thí sinh theo ngành thi", note: "Số thí sinh đăng ký theo từng mã ngành."},
            {d: "2026-05-14", label: "CNN Open Day 2026", note: "Ngày hội tư vấn tuyển sinh vào lớp 10, tổ chức sáng 09/5/2026."},
            {d: "2026-06-25", label: "Kết quả thi, nhập học, phúc khảo", note: "Tra cứu bằng mã tra cứu gửi về số điện thoại đăng ký (đợt bổ sung)."},
            {d: "2026-06-30", label: "Kết quả phúc khảo", note: "Tra cứu kết quả phúc khảo kỳ thi tuyển sinh."},
        ],
        notices: [
            {year: 2026, slug: "thong-bao-so-1-ve-viec-tuyen-sinh-lop-10-truong-thpt-chuyen-ngoai-ngu-nam-2026"},
            {year: 2025, slug: "thong-bao-so-2-ve-viec-tuyen-sinh-lop-10-truong-thpt-chuyen-ngoai-ngu-nam-2025"},
            {year: 2024, slug: "thong-bao-so-1-ve-viec-tuyen-sinh-lop-10-truong-thpt-chuyen-ngoai-ngu-nam-2024"},
        ],
        bdkt: {
            intro: "Trung tâm Bồi dưỡng kiến thức của Nhà trường mở các lớp ôn tập và luyện thi quanh năm.",
            hotline: ["0919.501050", "0911.338585"],
            tracks: [
                {
                    name: "Lớp dành cho tân học sinh",
                    who: "Học sinh vừa trúng tuyển vào lớp 10 (K58)",
                    text: "Các lớp Ngoại ngữ đặc biệt, Toán, Văn và IELTS giúp khởi đầu thật tốt tại Chuyên Ngoại ngữ.",
                    chips: ["Tiếng Nga", "Pháp", "Trung", "Đức", "Nhật", "Hàn", "Toán", "Văn", "Anh (Nghe nói)", "Anh (Ngữ pháp)", "IELTS"],
                },
                {
                    name: "Luyện thi vào trường chuyên, trường chất lượng cao",
                    who: "Học sinh từ lớp 3 đến lớp 12",
                    text: "Học sinh tham gia đánh giá năng lực đầu vào miễn phí theo hình thức Online; kết quả chi tiết được thông báo ngay sau đó.",
                    chips: ["Đánh giá đầu vào miễn phí", "Sĩ số có hạn"],
                },
                {
                    name: "Cấp tốc và luyện đề",
                    who: "Ôn thi vào THCS và THPT Chuyên Ngoại ngữ, các trường CLC tại Hà Nội",
                    text: "Lớp ôn thi cấp tốc và luyện đề khai giảng vào cuối tháng 12, đầu tháng 1 hằng năm.",
                    chips: ["Cấp tốc", "Luyện đề"],
                },
            ],
        },
    };
})();
