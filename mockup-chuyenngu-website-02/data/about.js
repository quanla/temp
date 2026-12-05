// Nội dung các trang Giới thiệu: tổng quan, chiến lược, thành tích, chương trình đào tạo, lãnh đạo.
(() => {
    const CN = (window.CN = window.CN || {});

    CN.about = {
        overview: [
            {
                head: "Từ năm 1969",
                text: "Được thành lập từ năm 1969 theo quyết định của Bộ trưởng Bộ Giáo dục và Đào tạo, Trường Trung học Phổ thông (THPT) Chuyên Ngoại ngữ thuộc trường Đại học Ngoại ngữ – ĐHQG Hà Nội là một trong những trường trung học phổ thông có chất lượng đào tạo hàng đầu Việt Nam.",
            },
            {
                head: "Công lập, hai cơ quan quản lý",
                text: "Trường thuộc hệ thống các trường công lập nằm trên địa bàn thành phố Hà Nội, chịu sự quản lý của Trường Đại học Ngoại ngữ – ĐHQG Hà Nội về tổ chức, nhân sự, cơ sở vật chất và tài chính. Trường chịu sự quản lý của Sở Giáo dục và Đào tạo Hà Nội về chương trình, kế hoạch giảng dạy, thi tốt nghiệp THPT và cấp bằng tốt nghiệp.",
            },
            {
                head: "Học sinh từ mọi miền",
                text: "Hàng năm, Trường đào tạo khoảng 1400-1500 học sinh được tuyển chọn từ khắp mọi miền của đất nước. Học sinh của trường là học sinh chuyên về các thứ tiếng: Anh, Nga, Pháp, Trung, Đức, Nhật, Hàn Quốc. Từ năm 2008, học sinh của trường được học thêm ngoại ngữ 2 theo nguyện vọng (Anh, Pháp, Trung Quốc, Đức, Nhật, Hàn Quốc, Tây Ban Nha, Ý).",
            },
        ],
        governance: [
            {who: "Trường Đại học Ngoại ngữ – ĐHQG Hà Nội", what: "Tổ chức, nhân sự, cơ sở vật chất và tài chính"},
            {who: "Sở Giáo dục và Đào tạo Hà Nội", what: "Chương trình, kế hoạch giảng dạy, thi tốt nghiệp THPT và cấp bằng tốt nghiệp"},
        ],
    };

    CN.strategy = {
        title: "Chiến lược phát triển đến năm 2030, tầm nhìn 2045",
        basis: "Kèm theo Quyết định số 268/QĐ-PTCNN ngày 25 tháng 8 năm 2022 của Hiệu trưởng Trường Trung học phổ thông Chuyên Ngoại ngữ.",
        mission: "Trường THPT Chuyên Ngoại ngữ đào tạo học sinh giỏi ngoại ngữ trên cơ sở vững vàng kiến thức văn hóa phổ thông; học sinh được phát triển toàn diện về nhân cách và trang bị các kĩ năng mềm cơ bản.",
        vision: "Trường THPT Chuyên Ngoại ngữ phát triển thành một cơ sở giáo dục trung học chất lượng cao; tiếp cận với trình độ tiên tiến trong khu vực; đi đầu trong việc triển khai các phương pháp dạy và học ngoại ngữ ở bậc phổ thông. Trường nằm trong tốp 10 trường THPT có điểm thi tốt nghiệp trung bình cao nhất cả nước.",
        virtues: ["Yêu nước", "Nhân ái", "Trung thực", "Trách nhiệm", "Tự trọng", "Chăm chỉ", "Kỉ luật"],
        competencies: [
            {
                group: "Nhóm năng lực chung",
                items: ["Thấu hiểu bản thân, tự chủ và tự học", "Giao tiếp, hợp tác và lãnh đạo", "Giải quyết vấn đề, năng động và sáng tạo"],
            },
            {
                group: "Nhóm năng lực chuyên môn",
                items: ["Ngôn ngữ", "Tính toán", "Tìm hiểu tự nhiên và xã hội", "Công nghệ", "Tin học", "Thẩm mĩ", "Thể chất"],
            },
        ],
        // Mục tiêu cụ thể, xếp theo ba mốc thời gian.
        targets: [
            {
                area: "Học sinh",
                icon: "cap",
                marks: [
                    {year: 2025, text: "90% học sinh xếp loại học lực giỏi và xuất sắc; 98% đạt B2 môn ngoại ngữ chuyên, B1 ngoại ngữ 2."},
                    {year: 2030, text: "95% học sinh giỏi và xuất sắc; 100% đạt B2 môn ngoại ngữ chuyên, B1 ngoại ngữ 2."},
                    {year: 2045, text: "100% đỗ đại học tốp đầu, trong đó 20% được nhận vào các trường đại học nước ngoài."},
                ],
                extra: "Hàng năm đạt ít nhất 22 giải Học sinh giỏi quốc gia và có giải Nhất.",
            },
            {
                area: "Đội ngũ",
                icon: "users",
                marks: [{year: 2030, text: "100% cán bộ quản lý, giáo viên có trình độ từ thạc sĩ trở lên (trong đó có 8 tiến sĩ); 100% sử dụng thành thạo CNTT và thiết bị dạy học hiện đại."}],
                extra: "Tăng số cán bộ, giáo viên trong biên chế từ 53 lên 130, theo tỷ lệ 3.1 giáo viên trên một lớp chuyên.",
            },
            {
                area: "Cơ sở vật chất, tài chính",
                icon: "desk",
                marks: [],
                extra: "Tăng số phòng học và phòng chức năng từ 48 lên 68, nâng số phòng máy tính lên 2 phòng; nâng mức kinh phí được cấp hàng năm từ 5,5 triệu đồng lên 10 triệu đồng trên một học sinh.",
            },
            {
                area: "Hợp tác quốc tế",
                icon: "globe",
                marks: [{year: 2030, text: "Hợp tác với ít nhất 14 trường trung học có uy tín trong khu vực và trên thế giới, ứng với 7 môn ngoại ngữ chuyên."}],
                extra: "Mở thêm môn chuyên tiếng Italy vào năm 2030.",
            },
            {
                area: "Chuyển đổi số",
                icon: "spark",
                marks: [
                    {year: 2025, text: "100% số môn học được giảng dạy tích hợp (blended learning), 75% số môn học có website môn học, trường được phủ sóng wifi."},
                    {year: 2030, text: "100% số môn học có website môn học."},
                ],
            },
            {
                area: "Kiểm định chất lượng",
                icon: "award",
                marks: [
                    {year: 2025, text: "Được kiểm định chất lượng giáo dục theo chuẩn quốc gia."},
                    {year: 2030, text: "Được kiểm định chất lượng giáo dục theo chuẩn quốc tế AUN."},
                ],
            },
        ],
        swot: [
            {
                id: "manh",
                name: "Điểm mạnh",
                items: [
                    "Trường THPT chuyên lâu đời, có uy tín, kinh nghiệm, truyền thống trong việc giáo dục học sinh giỏi ngoại ngữ trên nền kiến thức văn hóa phổ thông vững vàng.",
                    "Đội ngũ cán bộ quản lý, giáo viên có trình độ chuyên môn cao với trên 85% có trình độ sau đại học.",
                    "Chương trình giáo dục môn ngoại ngữ cập nhật theo chuẩn quốc tế.",
                    "Học sinh được tuyển chọn vào trường có chất lượng tốt.",
                ],
            },
            {
                id: "yeu",
                name: "Điểm yếu",
                items: [
                    "Cơ sở vật chất, thiết bị dạy học còn thiếu, chưa đồng bộ; diện tích mặt bằng chỉ đạt 2.75m² trên một học sinh (chuẩn: 15m²).",
                    "Kinh phí được cấp hàng năm hạn chế, chỉ vào khoảng 4.5 triệu đồng trên một học sinh.",
                    "Còn thiếu giáo viên đầu đàn do chuyển giao thế hệ và chảy máu chất xám.",
                    "Chưa chủ động trong trao đổi, hợp tác với các trường chuyên trong nước và quốc tế.",
                ],
            },
            {
                id: "co-hoi",
                name: "Cơ hội",
                items: [
                    "Nhu cầu học ngoại ngữ của xã hội rất lớn khi đất nước hội nhập.",
                    "Chính phủ đã phê duyệt Đề án “Phát triển hệ thống trường THPT chuyên giai đoạn 2010–2020”.",
                    "Đại học Quốc gia Hà Nội và Trường Đại học Ngoại ngữ quyết tâm đầu tư phát triển trường.",
                ],
            },
            {
                id: "thach-thuc",
                name: "Thách thức",
                items: ["Sự cạnh tranh ngày càng lớn với các trường THPT chuyên trên cả nước và các cơ sở giáo dục nước ngoài.", "Nhu cầu ngày càng cao và đa dạng của xã hội."],
            },
        ],
        solutions: [
            {
                name: "Phát triển đội ngũ cán bộ quản lý, giáo viên, nhân viên",
                items: [
                    "Phương thức tuyển dụng riêng: kết hợp kết quả học tập đại học, điểm thi viết, thi vấn đáp và dạy thử.",
                    "Chế độ ưu đãi để thu hút người tài; khen thưởng giáo viên có học sinh đạt giải quốc gia, quốc tế.",
                    "Thường xuyên giao lưu, học hỏi, trao đổi kinh nghiệm với các trường trong nước, trong khu vực và trên thế giới.",
                ],
            },
            {
                name: "Xây dựng mới và cải tạo, bổ sung cơ sở vật chất",
                items: [
                    "Cải tạo hạ tầng kĩ thuật, nâng cấp sân trong và sân ngoài; trang bị thêm phòng máy tính, máy chiếu, thiết bị thí nghiệm.",
                    "Nâng cấp hạ tầng công nghệ thông tin; phát triển website của Trường thành cổng thông tin điện tử.",
                    "Phát triển Quỹ khuyến học, khuyến tài bằng hình thức xã hội hóa.",
                ],
            },
            {
                name: "Đổi mới công tác tuyển sinh và tuyển chọn học sinh",
                items: [
                    "Ngoài 4 bài thi viết còn có hình thức kiểm tra các kĩ năng nghe, nói và đánh giá năng lực.",
                    "Giữ mức ổn định tuyển vào hàng năm là 10 lớp gồm 380 học sinh hệ chuyên.",
                    "Chính sách học bổng khuyến học và học bổng tài năng nhằm thu hút những học sinh giỏi.",
                ],
            },
            {
                name: "Đổi mới nội dung giảng dạy, phương pháp dạy học và kiểm tra, đánh giá",
                items: [
                    "Chương trình giảng dạy đồng bộ cả về nội dung, phương pháp dạy học và kiểm tra, đánh giá.",
                    "Tiếp tục thí điểm giảng dạy các môn Khoa học tự nhiên bằng tiếng Anh; bổ trợ Toán, Tin học bằng tiếng Anh vào năm 2025.",
                    "Học sinh được tư vấn chọn ngành nghề phù hợp với sở thích và năng lực cá nhân.",
                ],
            },
            {
                name: "Tăng cường giáo dục đạo đức, thể chất và hoạt động ngoại khóa",
                items: [
                    "Kiên định với mục tiêu giáo dục toàn diện, kết hợp dạy chữ với dạy người.",
                    "Đảm bảo mỗi học sinh được tham dự 01 câu lạc bộ ngoại khóa.",
                    "Chú trọng bồi dưỡng năng lực tổ chức và kĩ năng lãnh đạo cho học sinh.",
                ],
            },
            {
                name: "Tăng cường hợp tác với các cơ sở giáo dục trong và ngoài nước",
                items: [
                    "Phát huy thế mạnh là trường chuyên ngoại ngữ duy nhất của cả nước, đi đầu trong phương pháp dạy và học ngoại ngữ ở bậc phổ thông.",
                    "Hợp tác, trao đổi chuyên môn với các trường THPT chuyên trong nước.",
                    "Mở rộng giao lưu với các cơ sở giáo dục trong khu vực và trên thế giới.",
                ],
            },
        ],
    };

    CN.achievements = {
        photo: "2023/10/dscf3740_nhanbangkhen_3-1024x683.jpg",
        groups: [
            {
                id: "tap-the",
                name: "Tập thể Nhà trường",
                asOf: "",
                items: [
                    {n: "2019", t: "Bằng khen của Thủ tướng Chính phủ"},
                    {n: "2019", t: "Cờ thi đua của Bộ Giáo dục và Đào tạo"},
                    {n: "2018", t: "Cờ thi đua của Đại học Quốc gia Hà Nội"},
                    {n: "2014", t: "Huân chương Độc lập hạng Ba"},
                    {n: "2009", t: "Bằng khen của Thủ tướng Chính phủ"},
                    {n: "2008", t: "Bằng khen của Tổng Liên đoàn Lao động Việt Nam"},
                    {n: "2004", t: "Huân chương Lao động hạng Nhất"},
                    {n: "1999", t: "Huân chương Lao động hạng Nhì"},
                    {n: "1994", t: "Huân chương Lao động hạng Ba"},
                ],
            },
            {
                id: "thay-co",
                name: "Cá nhân thầy cô giáo",
                asOf: "Tính đến năm 2021",
                items: [
                    {n: "1", t: "giáo viên được phong tặng danh hiệu Nhà giáo Nhân dân (Nguyễn Thị Hiền)"},
                    {n: "3", t: "giáo viên được phong tặng danh hiệu Nhà giáo Ưu tú (Nguyễn Phú Cường, Nguyễn Minh Cầu, Nguyễn Thị Chi)"},
                    {n: "6", t: "giáo viên được tặng thưởng Huân chương Lao động hạng Ba"},
                    {n: "12", t: "cán bộ, giáo viên được nhận Bằng khen của Thủ tướng Chính phủ"},
                    {n: "20", t: "cán bộ, giáo viên được nhận Bằng khen của Bộ trưởng Bộ Giáo dục và Đào tạo"},
                    {n: "71", t: "Bằng khen của Giám đốc ĐHQG Hà Nội cho cán bộ, giáo viên"},
                    {n: "3", t: "Bằng khen của Liên đoàn Lao động thành phố Hà Nội"},
                ],
            },
            {
                id: "hoc-sinh",
                name: "Học sinh",
                asOf: "Tính đến năm 2021",
                items: [
                    {n: "643", t: "giải Học sinh giỏi Quốc gia sau 33 năm dự thi (1989-2021)"},
                    {n: "119", t: "giải Học sinh Giỏi khu vực Duyên hải và Đồng bằng Bắc Bộ sau 5 năm dự thi (2014-2018)"},
                    {n: "5+1", t: "5 Huy chương Vàng và 1 Huy chương Đồng Olympic tiếng Nga Quốc tế"},
                    {n: "2", t: "Huy chương Vàng tại cuộc thi Olympic Phát minh và sáng tạo thế giới lần thứ 9 (WICO) tại Hàn Quốc năm 2020"},
                    {n: "5", t: "học sinh được nhận giải thưởng Hoa Trạng nguyên trong hai năm 2008 và 2009"},
                    {n: "60/60", t: "hai học sinh đạt điểm tuyệt đối trong kì thi tốt nghiệp THPT, được Thủ tướng gửi thư khen (1998 và 1999)"},
                ],
                more: [
                    "Giải Nhì đồng đội và giải Nhì, Ba cá nhân tại vòng chung kết cuộc thi Quốc tế Nhịp cầu Hán ngữ năm 2008, 2017; giải Nhì toàn đoàn năm 2009",
                    "Giải Nhất Hội thi Tin học trẻ không chuyên toàn quốc năm 1999",
                    "Giải Nhì chung kết “Đường lên đỉnh Olympia” năm 2003",
                    "Giải Ba chung kết cuộc thi “Khám phá thế giới Computer” năm 2004",
                    "Giải Nhất tại vòng Chung kết cuộc thi Hùng biện tiếng Anh Quốc gia dành cho các trường THPT chuyên trên toàn quốc năm 2018",
                    "Nhiều lượt học sinh giành danh hiệu Thủ khoa toàn quốc trong kì thi tốt nghiệp THPT và Thủ khoa trong kì thi tuyển sinh đại học",
                ],
            },
        ],
    };

    CN.disclosure = {
        chart: "2026/10/So-do-to-chuc-1024x576.jpg",
        items: [
            {name: "Danh sách cán bộ giáo viên năm học 2026 – 2027", file: "2026/10/Danh_sach_giao_vien.pdf"},
            {name: "Báo cáo 3 công khai", file: "2026/11/Bao-cao-03-cong-khai-CNN-2.pdf"},
        ],
    };

    CN.program = {
        intro: [
            "Trường thực hiện chương trình giáo dục theo quy định của Bộ Giáo dục và Đào tạo. Chương trình này luôn được bổ trợ nhằm nâng cao năng lực ngoại ngữ cho học sinh chuyên. Trường hướng đến mục tiêu đào tạo học sinh giỏi ngoại ngữ, vững vàng các môn văn hóa bậc THPT.",
            "Song song với nhiệm vụ giảng dạy văn hóa là định hướng phát triển những phẩm chất và trang bị những kĩ năng sống cần thiết cho học sinh vào đời, đáp ứng Khung Phẩm chất và Năng lực học sinh Chuyên Ngoại ngữ.",
        ],
        // Chương trình được bổ sung dần qua từng năm học.
        layers: [
            {year: "2009–2010", title: "Khoa học bằng tiếng nước ngoài", text: "Bắt đầu đề án giảng dạy các môn khoa học bằng tiếng nước ngoài. Hiện tại môn Toán được dạy bằng tiếng Anh cho học sinh lớp 10 và 11."},
            {year: "2015–2016", title: "Ngoại ngữ học thuật", text: "Tổ chức giảng dạy chương trình Ngoại ngữ tăng cường có yếu tố nước ngoài."},
            {year: "2017–2018", title: "Thể chất theo câu lạc bộ", text: "Các môn GDTC được dạy theo hình thức câu lạc bộ; môn GDQP-AN học tập trung tại Trung tâm GDQP-AN – ĐHQGHN tại Hòa Lạc."},
            {year: "2018–2019", title: "Tin học theo chuẩn MOS", text: "Môn Tin học đổi mới nội dung với việc học và thi lấy chứng chỉ MOS. Lớp môn học Ngoại ngữ chuyên được tổ chức theo trình độ đầu vào của học sinh."},
            {year: "2019–2020", title: "Thêm ngoại ngữ 2", text: "Tiếng Ý và tiếng Tây Ban Nha được đưa vào giảng dạy như một môn Ngoại ngữ 2 tại Nhà trường."},
            {year: "2020–2021", title: "Chuyển đổi số", text: "Việc thực hiện chuyển đổi số trong Nhà trường được triển khai từ năm học 2020-2021."},
        ],
        field: {
            title: "Học qua trải nghiệm thực tế",
            text: "Một số môn học và một số nội dung của môn học được tổ chức học tập theo hình thức trải nghiệm thực tế.",
            subjects: ["Công nghệ", "Sinh học", "Lịch sử", "Địa lý", "GDCD", "GDKT&PL"],
        },
    };

    // Ban Giám hiệu, theo đúng thứ tự và ảnh trên trang "Cơ cấu tổ chức".
    CN.leadership = [
        {
            role: "Hiệu trưởng",
            name: "TS. Nguyễn Phú Chiến",
            photo: "2023/11/z4904591728046_43731cd39f46c4a42e8c02169dce031f-edited.jpg",
            lead: "Phụ trách chung và trực tiếp phụ trách các lĩnh vực:",
            duties: ["Công tác nhân sự", "Kế hoạch, tài chính", "Thi đua và khen thưởng", "Chiến lược phát triển", "Hợp tác quốc tế", "Phụ trách tổ Tự nhiên và tổ Văn phòng"],
        },
        {
            role: "Phó Hiệu trưởng",
            name: "TS. Đỗ Thị Ngọc Chi",
            photo: "2025/11/z7258603863992_d0b5c569edf4880879088ef4591fd327.jpg",
            lead: "Phụ trách các lĩnh vực:",
            duties: ["Quy chế, chuyên môn", "Hợp tác trong nước", "Công tác học sinh", "Hoạt động ngoại khóa – sự kiện", "Công tác GVCN", "Công tác truyền thông", "Phụ trách tổ Xã hội"],
        },
        {
            role: "Phó Hiệu trưởng",
            name: "TS. Mai Thị Loan",
            photo: "2025/11/z7258613870299_a56115ee05509cbea39fe36aadac08a5.jpg",
            lead: "Phụ trách các lĩnh vực:",
            duties: ["Ngoại ngữ chuyên và Ngoại ngữ 2", "Đội tuyển HSG", "Phụ trách tổ Ngoại ngữ", "Cơ sở vật chất"],
        },
    ];

    CN.staffIntro = {
        text: [
            "Tham gia giảng dạy tại Trường là gần 110 giáo viên giỏi bậc phổ thông và các giảng viên đại học. Đội ngũ giáo viên có phẩm chất tốt, tâm huyết với sự nghiệp phát hiện và bồi dưỡng nhân tài ngoại ngữ cho đất nước.",
            "Các giáo viên của trường thường xuyên được tham gia các lớp bồi dưỡng chuyên môn, tập huấn tay nghề trong và ngoài nước. Trường tổ chức nhiều hình thức để giáo viên tự đào tạo cũng như giúp nhau nâng cao trình độ chuyên môn và nghiệp vụ.",
        ],
        facts: [
            {n: "~110", t: "giáo viên phổ thông và giảng viên đại học"},
            {n: "9", t: "giáo viên có học vị Tiến sĩ"},
            {n: "4", t: "Nhà giáo Ưu tú"},
            {n: "12", t: "Bằng khen của Thủ tướng Chính phủ"},
        ],
    };

    // Người đứng đầu qua các thời kỳ, rút ra từ "Những mốc lịch sử".
    CN.principals = [
        {from: 1969, to: 1970, name: "Thầy Ngô Ngọc Bửu", role: "Trưởng Ban phụ trách"},
        {from: 1971, to: 1977, name: "Thầy Nguyễn Thao Lược", role: "Trưởng Ban phụ trách"},
        {from: 1977, to: 1990, name: "Cô Vũ Thị Việt", role: "Trưởng Ban phụ trách"},
        {from: 1990, to: 1998, name: "Thầy Nguyễn Phú Cường", role: "Hiệu trưởng"},
        {from: 1998, to: 2007, name: "Cô Nguyễn Thị Chi", role: "Hiệu trưởng"},
        {from: 2007, to: 2012, name: "Cô Lê Thị Chính", role: "Hiệu trưởng"},
        {from: 2012, to: 2021, name: "Thầy Nguyễn Thành Văn", role: "Hiệu trưởng"},
        {from: 2021, to: null, name: "Thầy Nguyễn Phú Chiến", role: "Hiệu trưởng"},
    ];
})();
