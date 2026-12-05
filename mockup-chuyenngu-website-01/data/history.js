// "Những mốc lịch sử" của trường, 1969–2022. k: loại mốc, w: thời điểm trong năm, t: nội dung.
(() => {
    const CN = (window.CN = window.CN || {});

    CN.history = [
        {y: 1969, e: [
            {"k": "org", "w": "Ngày 28/6", "t": "Các lớp phổ thông chuyên ngoại ngữ thuộc trường ĐHSP Ngoại ngữ Hà Nội được thành lập theo quyết định số 488/KH của Bộ trưởng Bộ Giáo dục."},
            {"k": "lead", "w": "", "t": "Thầy Ngô Ngọc Bửu được Hiệu trưởng trường ĐHSP Ngoại ngữ Hà Nội bổ nhiệm làm Trưởng Ban phụ trách (nhiệm kỳ 1969-1970)."},
            {"k": "prog", "w": "Tháng 8", "t": "Tuyển sinh khóa 1."},
            {"k": "place", "w": "Tháng 12", "t": "Học sinh khóa 1 sơ tán đến làng Thọ Trai, Tiên Sơn, Hà Bắc."},
        ]},
        {y: 1971, e: [
            {"k": "place", "w": "Tháng 4", "t": "Từ Hà Bắc trở về trường ĐHSP Ngoại ngữ Hà Nội (Từ Liêm, Hà Nội). Học tại khu nhà tranh tre, vách đất – khu “vườn chuối” (khu UNICEF sau này)."},
            {"k": "lead", "w": "", "t": "Thầy Nguyễn Thao Lược được Hiệu trưởng trường ĐHSP Ngoại ngữ Hà Nội bổ nhiệm làm Trưởng Ban phụ trách (nhiệm kỳ 1971–1977)."},
        ]},
        {y: 1972, e: [
            {"k": "place", "w": "Tháng 4", "t": "Đế quốc Mỹ tiến hành chiến tranh phá hoại Miền Bắc lần thứ 2. Từ Hà Nội, thầy và trò sơ tán về xã Hồng Hà, Đan Phượng, Sơn Tây. Học sinh khoá 1 thi tốt nghiệp cấp 3 tại đây."},
            {"k": "place", "w": "Tháng 8", "t": "Chiến tranh phá hoại của Đế quốc Mỹ ngày càng ác liệt. Từ Hồng Hà, sơ tán về xã Quang Trung, Ân Thi, Hải Hưng."},
            {"k": "prog", "w": "Tháng 10", "t": "Học sinh khoá 1 được tuyển thẳng vào Đại học."},
        ]},
        {y: 1973, e: [
            {"k": "place", "w": "Tháng 5", "t": "Lần thứ 2, các lớp PTCNN trở về khu “vườn chuối” trong trường ĐHSP Ngoại ngữ Hà Nội. Học sinh PTCNN bắt đầu tham gia thi tuyển sinh vào Đại học."},
        ]},
        {y: 1976, e: [
            {"k": "place", "w": "", "t": "Chuyển chỗ học về khu “vườn cam” (khu vực sân vận động hiện nay) để dành chỗ xây dựng 4 dãy nhà mái tôn 2 tầng do UNICEF tài trợ cho trường ĐHSP Ngoại ngữ Hà Nội. Bốn dãy nhà này là nơi giảng dạy và học tập của của PTCNN từ năm 1977 đến năm 1998."},
        ]},
        {y: 1977, e: [
            {"k": "place", "w": "", "t": "Các lớp PTCNN chuyển về khu UNICEF (khu “vườn chuối” ngày xưa)."},
            {"k": "lead", "w": "", "t": "Cô Vũ Thị Việt được Hiệu trưởng trường ĐHSP Ngoại ngữ Hà Nội bổ nhiệm làm Trưởng Ban phụ trách (nhiệm kỳ 1977–1990)."},
        ]},
        {y: 1984, e: [
            {"k": "event", "w": "Tháng 11", "t": "Tổ chức lễ kỉ niệm 15 năm thành lập trường (tại sân khấu ngoài trời – Công trình khoa Pháp)."},
        ]},
        {y: 1986, e: [
            {"k": "prog", "w": "Tháng 10", "t": "Khai giảng các lớp cử tuyển PTTH đầu tiên dành riêng cho học sinh Miền núi."},
        ]},
        {y: 1987, e: [
            {"k": "prog", "w": "Tháng 11", "t": "Nhận nhiệm vụ với trường ĐHSP Ngoại ngữ Hà Nội, khai giảng lớp dự bị đại học tại PTCNN."},
        ]},
        {y: 1988, e: [
            {"k": "prog", "w": "Tháng 11", "t": "Khai giảng hệ góp học phí (hệ B Mở) PTTH đầu tiên."},
        ]},
        {y: 1989, e: [
            {"k": "prog", "w": "Tháng 3", "t": "Học sinh PTCNN bắt đầu tham dự kỳ thi chọn học sinh giỏi ngoại ngữ toàn quốc (Tiếng Anh, Tiếng Pháp và Tiếng Nga)."},
            {"k": "prog", "w": "Tháng 6", "t": "Học sinh PTCNN được dự thi vào tất cả các trường đại học."},
            {"k": "prog", "w": "Tháng 9", "t": "Khai giảng hệ góp học phí PTCS đầu tiên ở PTCNN."},
            {"k": "event", "w": "Tháng 11", "t": "Hội thảo 20 năm thành lập các lớp PTCNN."},
        ]},
        {y: 1990, e: [
            {"k": "org", "w": "Tháng 1", "t": "Hiệu trưởng trường ĐHSP Ngoại ngữ Hà Nội ra quyết định thành lập trường Phổ thông Chuyên Ngoại ngữ trên cơ sở các lớp PTCNN. Tên gọi trường PTCNN bắt đầu được dùng từ đây."},
            {"k": "lead", "w": "", "t": "Thực hiện việc bầu Hiệu trưởng đầu tiên ở trường PTCNN."},
            {"k": "lead", "w": "", "t": "Thầy Nguyễn Phú Cường được Hiệu trưởng trường ĐHSP Ngoại ngữ Hà Nội bổ nhiệm làm Hiệu trưởng trường PTCNN (nhiệm kỳ 1990-1998). Bắt đầu từ đây Ban giám hiệu (thay cho Ban phụ trách) quản lý, điều hành công việc nhà trường."},
        ]},
        {y: 1992, e: [
            {"k": "org", "w": "Tháng 6", "t": "Trên cơ sở các lớp hệ B Mở PTTH và các lớp PTCS của trường PTCNN, UBND Thành phố Hà Nội quyết định thành lập trường Phổ thông Bán công cấp 2-3 Chuyên Ngoại ngữ Hà Nội (quyết định số 1324/QĐ-TCCQ của UBND thành phố Hà Nội)."},
        ]},
        {y: 1993, e: [
            {"k": "org", "w": "Tháng 6", "t": "Kết thúc đào tạo dự bị đại học."},
            {"k": "prog", "w": "Tháng 11", "t": "Nhận nhiệm vụ với trường ĐHSP Ngoại ngữ Hà Nội, khai giảng lớp 1 tăng cường Tiếng Pháp (lớp đầu tiên có 27 học sinh), hình thành một loại hình đào tạo mới ở trường PTCNN."},
        ]},
        {y: 1994, e: [
            {"k": "prog", "w": "Tháng 9", "t": "Khai giảng lớp 6 tăng cường Tiếng Pháp."},
            {"k": "event", "w": "Tháng 11", "t": "Tổ chức lễ kỉ niệm 25 năm thành lập trường Phổ thông Chuyên Ngoại ngữ."},
            {"k": "award", "w": "", "t": "Trường PTCNN được Nhà nước tặng thưởng Huân chương Lao động hạng Ba."},
            {"k": "award", "w": "", "t": "Thầy Nguyễn Phú Cường được nhận danh hiệu Nhà giáo Ưu tú."},
        ]},
        {y: 1995, e: [
            {"k": "prog", "w": "Tháng 9", "t": "Khai giảng lớp 1 tăng cường Tiếng Anh (40 học sinh)."},
        ]},
        {y: 1997, e: [
            {"k": "org", "w": "Ngày 7/5", "t": "Trên cơ sở các lớp tiểu học tăng cường Tiếng Pháp và tăng cường Tiếng Anh đã có từ năm 1993 và 1995, UBND thành phố Hà Nội ra quyết định thành lập trường Tiểu học dân lập Đoàn Thị Điểm (quyết định số 1718/QĐ-UBND)."},
            {"k": "award", "w": "Tháng 6", "t": "Thầy Nguyễn Quang Trung bảo vệ xuất sắc luận án Tiến sĩ Ngữ văn, trở thành giáo viên đầu tiên của trường PTCNN có học vị Tiến sĩ."},
        ]},
        {y: 1998, e: [
            {"k": "place", "w": "Tháng 1", "t": "Học sinh hệ công của trường PTCNN từ các lớp học chung của 2 hệ (công và bán công) tách ra chuyển về khu trường chuyên do ĐHQG Hà Nội xây dựng. Học sinh trường PT bán công cấp 2-3 Chuyên Ngoại ngữ Hà Nội và trường Tiểu học dân lập Đoàn Thị Điểm ở lại khu UNICEF. Đây là thời điểm tách rời hoàn toàn hệ Bán công và Dân lập khỏi trường PTCNN."},
            {"k": "lead", "w": "Tháng 6", "t": "Cô Nguyễn Thị Chi được Hiệu trưởng trường Đại học Ngoại ngữ – ĐHQG Hà Nội bổ nhiệm làm Hiệu trưởng (nhiệm kỳ 1998–2007)."},
            {"k": "award", "w": "", "t": "Học sinh Võ Thị Quỳnh Anh đạt 62 điểm trong kì thi tốt nghiệp THPT (6 môn được điểm 10 và 2 điểm cộng do được giải Nhì quốc gia)."},
        ]},
        {y: 1999, e: [
            {"k": "award", "w": "Tháng 6", "t": "Học sinh Cấn Thị Thùy Linh đạt điểm tuyệt đối 60/60 trong kì thi tốt nghiệp THPT, được Thủ tướng Chính phủ gửi thư khen."},
            {"k": "event", "w": "Tháng 11", "t": "Tổ chức lễ kỉ niệm 30 năm thành lập trường THPT Chuyên Ngoại ngữ."},
            {"k": "award", "w": "", "t": "Trường THPT Chuyên Ngoại ngữ được Nhà nước tặng thưởng Huân chương Lao động hạng Nhì."},
        ]},
        {y: 2002, e: [
            {"k": "org", "w": "", "t": "Ngừng tuyển sinh hệ đào tạo không chính quy từ năm học 2002-2003."},
            {"k": "award", "w": "Tháng 11", "t": "Thầy Nguyễn Minh Cầu được nhận danh hiệu Nhà giáo Ưu tú."},
        ]},
        {y: 2004, e: [
            {"k": "event", "w": "Tháng 11", "t": "Tổ chức lễ kỉ niệm 35 năm thành lập trường THPT Chuyên Ngoại ngữ."},
            {"k": "award", "w": "", "t": "Trường THPT Chuyên Ngoại ngữ được Nhà nước tặng thưởng Huân chương Lao động hạng Nhất."},
        ]},
        {y: 2005, e: [
            {"k": "prog", "w": "Tháng 8", "t": "Được sự đồng ý của Bộ Giáo dục và Đào tạo, trường THPT Chuyên Ngoại ngữ khai giảng các lớp chuyên Tiếng Đức và Tiếng Nhật. Bắt đầu từ năm học này, PTCNN đào tạo 6 môn chuyên: Anh, Nga, Pháp, Trung, Đức, Nhật."},
        ]},
        {y: 2007, e: [
            {"k": "lead", "w": "Tháng 8", "t": "Cô Lê Thị Chính được Hiệu trưởng trường Đại học Ngoại ngữ-ĐHQG Hà Nội bổ nhiệm làm Hiệu trưởng (nhiệm kỳ 2007–2012)."},
            {"k": "award", "w": "", "t": "Đội tuyển học sinh Tiếng Trung Quốc đạt giải Nhất cá nhân và đồng đội trong cuộc thi nhịp cầu Hán ngữ toàn quốc lần thứ nhất."},
        ]},
        {y: 2008, e: [
            {"k": "award", "w": "Tháng 7", "t": "Đoàn học sinh Tiếng Trung Quốc đạt giải Nhì, Ba cá nhân và giải Nhì đồng đội trong cuộc thi nhịp cầu Hán ngữ quốc tế lần thứ nhất tổ chức tại Trung Quốc."},
            {"k": "prog", "w": "Tháng 9", "t": "Triển khai học ngoại ngữ 2 cho học sinh lớp 10."},
            {"k": "award", "w": "Tháng 11", "t": "Cô Nguyễn Thị Chi được nhận danh hiệu Nhà giáo Ưu tú."},
            {"k": "award", "w": "", "t": "Trường được tặng Bằng khen của Thủ tướng Chính phủ."},
        ]},
        {y: 2009, e: [
            {"k": "prog", "w": "Tháng 3", "t": "Học sinh Tiếng Trung Quốc bắt đầu dự thi Học sinh giỏi Tiếng Trung toàn quốc."},
            {"k": "org", "w": "Ngày 20/4", "t": "Trường THPT Chuyên ngoại ngữ được chính thức thành lập theo quy chế trường chuyên mới (quyết định số 1844/QĐ-UBND của UBND thành phố Hà Nội)."},
            {"k": "lead", "w": "Tháng 5", "t": "Cô Lê Thị Chính được Hiệu trưởng Trường Đại học Ngoại ngữ-ĐHQG Hà Nội bổ nhiệm lại làm Hiệu trưởng (nhiệm kì 2009-2014)."},
            {"k": "event", "w": "Tháng 9", "t": "Hội nghị toàn thể cha mẹ học sinh PTCNN lần thứ nhất."},
            {"k": "prog", "w": "Tháng 10", "t": "Triển khai các lớp học các môn khoa học tự nhiên bằng Tiếng Anh. Hai lớp toán đầu tiên có 90 học sinh."},
            {"k": "award", "w": "Ngày 14/11", "t": "Tổ chức lễ kỉ niệm 40 năm thành lập Trường THPT Chuyên Ngoại ngữ và đón nhận Bằng khen của Thủ tướng Chính phủ."},
        ]},
        {y: 2012, e: [
            {"k": "lead", "w": "Tháng 6", "t": "Thầy Nguyễn Thành Văn được Hiệu trưởng Trường Đại học Ngoại ngữ-ĐHQG Hà Nội bổ nhiệm làm Hiệu trưởng Trường THPT chuyên Ngoại ngữ."},
        ]},
        {y: 2013, e: [
            {"k": "prog", "w": "Tháng 3", "t": "Trường THPT chuyên Ngoại ngữ bắt đầu cử đội tuyển Toán tham dự Olympic Toán Hà Nội mở rộng thi bằng tiếng Anh."},
        ]},
        {y: 2014, e: [
            {"k": "prog", "w": "Tháng 4", "t": "Trường THPT chuyên Ngoại ngữ bắt đầu tham gia kì thi chọn học sinh giỏi các trường THPT chuyên khu vực duyên hải và đồng bằng Bắc bộ."},
            {"k": "lead", "w": "Tháng 6", "t": "Thầy Nguyễn Thành Văn được Hiệu trưởng Trường Đại học Ngoại ngữ-ĐHQG Hà Nội bổ nhiệm lại làm Hiệu trưởng Trường THPT chuyên Ngoại ngữ nhiệm kì 2014-2019."},
            {"k": "org", "w": "Ngày 21/10", "t": "Giám đốc ĐHQG Hà Nội ký quyết định số 3737/QĐ-ĐHQGHN ban hành Quy định cơ chế đặc thù trong đào tạo liên thông bậc THPT chuyên và bậc Đại học ở ĐHQG Hà Nội."},
            {"k": "award", "w": "Ngày 15/11", "t": "Tổ chức lễ kỉ niệm 45 năm thành lập Trường THPT Chuyên Ngoại ngữ và đón nhận Huân chương Độc lập hạng Ba."},
            {"k": "org", "w": "Ngày 27/11", "t": "Giám đốc ĐHQG Hà Nội ký quyết định số 4444/QĐ-ĐHQGHN ban hành Quy chế tổ chức và hoạt động của Trường THPT chuyên Ngoại ngữ trực thuộc Trường Đại học Ngoại ngữ."},
        ]},
        {y: 2017, e: [
            {"k": "prog", "w": "Tháng 8", "t": "Tiếng Hàn Quốc được chính thức đưa vào giảng dạy như một môn chuyên."},
            {"k": "prog", "w": "Tháng 9", "t": "Triển khai giảng dạy môn GDTC dưới hình thức câu lạc bộ Thể dục-Thể thao."},
            {"k": "prog", "w": "Tháng 11", "t": "Triển khai giảng dạy môn GDQP-AN tại Trung tâm GDQP&AN tại Hòa Lạc."},
        ]},
        {y: 2018, e: [
            {"k": "prog", "w": "Tháng 8", "t": "Tổ chức lớp môn học Ngoại ngữ 1 theo trình độ đầu vào với các chương trình học tương ứng. Đổi mới toàn diện nội dung giảng dạy, PPGD và KTĐG ở khối 10 môn chuyên Anh."},
            {"k": "prog", "w": "Tháng 9", "t": "Đổi mới chương trình dạy học môn Tin học theo MOS."},
        ]},
        {y: 2019, e: [
            {"k": "prog", "w": "Tháng 1", "t": "Triển khai giảng dạy môn Công nghệ theo hình thức trải nghiệm tại khu Công nghệ cao Hòa Lạc."},
            {"k": "lead", "w": "Tháng 8", "t": "PGS.TS.Nguyễn Thành Văn được bổ nhiệm lại làm Hiệu trưởng Trường THPT Chuyên Ngoại ngữ."},
            {"k": "prog", "w": "Tháng 8", "t": "Đổi mới toàn diện nội dung giảng dạy, PPGD và KTĐG ở khối 11 môn chuyên Anh."},
            {"k": "prog", "w": "Tháng 9", "t": "Tiếng Ý được đưa vào giảng dạy như là một Ngoại ngữ 2 từ ngày 18/9/2019."},
            {"k": "event", "w": "Tháng 11", "t": "Tổ chức Lễ kỉ niệm 50 năm thành lập Trường THPT Chuyên Ngoại ngữ (ngày 09/11/2019)."},
        ]},
        {y: 2020, e: [
            {"k": "prog", "w": "Tháng 2-5", "t": "Trường tổ chức dạy học trực tuyến do dịch bệnh COVID-19."},
            {"k": "prog", "w": "Tháng 9", "t": "Tiếng Tây Ban Nha được đưa vào giảng dạy như là một Ngoại ngữ 2 từ năm học 2020-2021."},
        ]},
        {y: 2021, e: [
            {"k": "prog", "w": "Tháng 1 và 3", "t": "Thực hiện dạy học trải nghiệm một số nội dung của bộ môn Lịch sử và Địa lý tại Ninh Bình và Tuyên Quang."},
            {"k": "prog", "w": "Tháng 2 và 5", "t": "Nhà trường tiếp tục dạy học trực tuyến và thực hiện KTĐG cuối kỳ II ở một số môn học bằng hình thức trực tuyến."},
            {"k": "event", "w": "Tháng 6", "t": "Lần đầu tiên tổ chức Lễ bế giảng năm học và Lễ trưởng thành cho HS K12 dưới hình thức trực tuyến."},
            {"k": "lead", "w": "Tháng 12", "t": "Thầy Nguyễn Phú Chiến được bổ nhiệm làm Hiệu trưởng Trường THPT Chuyên Ngoại ngữ."},
        ]},
        {y: 2022, e: [
            {"k": "lead", "w": "Tháng 1", "t": "Kiện toàn Ban Chi ủy nhiệm kỳ 2020-2022 và cô Lại Thị Phương Thảo, Phó HT làm Bí thư Chi bộ."},
            {"k": "prog", "w": "Tháng 9", "t": "Triển khai Chương trình giáo dục phổ thông mới năm 2018 cho học sinh lớp 10- K54."},
        ]},
    ];
})();
