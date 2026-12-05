// Đội ngũ cán bộ, giáo viên theo tổ và bộ môn (trang "Cơ cấu tổ chức"). d: học vị, n: họ tên, r: chức vụ.
(() => {
    const CN = (window.CN = window.CN || {});

    CN.departments = [
        {
            name: "Tổ Ngoại ngữ",
            photos: ["2025/01/TA-1024x683.jpg", "2025/01/NPTDNH-1024x683.jpg"],
            subjects: [
                {name: "Tiếng Anh", people: [
                    {"d": "TS", "n": "Mai Thị Loan", "r": "Phó Hiệu trưởng"},
                    {"d": "ThS", "n": "Kiều Thị Hồng Vân", "r": "Tổ trưởng"},
                    {"d": "ThS", "n": "Phạm Thị Mai Hương", "r": "Tổ phó"},
                    {"d": "ThS", "n": "Trần Hải Dung", "r": ""},
                    {"d": "ThS", "n": "Trần Thanh Hương", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Lan", "r": ""},
                    {"d": "ThS", "n": "Vũ Quỳnh Nhung", "r": ""},
                    {"d": "ThS", "n": "Tống Hoàng Giang", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Lệ Thi", "r": ""},
                    {"d": "CN", "n": "Nguyễn Hồng Trang", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thu Hằng", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thu Hiền", "r": ""},
                    {"d": "ThS", "n": "Hán Thu Phương", "r": ""},
                    {"d": "ThS", "n": "Trần Thị Ngọc Dung", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Ngọc Anh", "r": ""},
                    {"d": "ThS", "n": "Lê Thu Trang", "r": ""},
                    {"d": "CN", "n": "Bùi Thị Mai", "r": ""},
                ]},
                {name: "Tiếng Nga", people: [
                    {"d": "ThS", "n": "Nguyễn Ngọc Lan", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Yến", "r": ""},
                ]},
                {name: "Tiếng Pháp", people: [
                    {"d": "ThS", "n": "Phan Quỳnh Hương", "r": "Tổ phó"},
                    {"d": "ThS", "n": "Nguyễn Thanh Vân", "r": ""},
                ]},
                {name: "Tiếng Trung", people: [
                    {"d": "ThS", "n": "Lê Thị Thanh Bình", "r": ""},
                    {"d": "ThS", "n": "Đỗ Thủy Hạnh", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Thu Hà", "r": ""},
                    {"d": "ThS", "n": "Bùi Thị Lan", "r": ""},
                    {"d": "ThS", "n": "Chu Minh Ngọc", "r": ""},
                ]},
                {name: "Tiếng Đức", people: [
                    {"d": "ThS", "n": "Phạm Thị Thanh Tú", "r": "Tổ phó"},
                    {"d": "CN", "n": "Nguyễn Ngọc Lan", "r": ""},
                    {"d": "ThS", "n": "Đỗ Cẩm Vân", "r": ""},
                    {"d": "ThS", "n": "Đào Hải Hà", "r": ""},
                ]},
                {name: "Tiếng Nhật", people: [
                    {"d": "ThS", "n": "Trần Kiều Hưng", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Thu Trâm", "r": ""},
                    {"d": "ThS", "n": "Vũ Thanh Thảo", "r": ""},
                    {"d": "ThS", "n": "Vũ Thị Giang", "r": ""},
                ]},
                {name: "Tiếng Hàn Quốc", people: [
                    {"d": "ThS", "n": "Nguyễn Hương Giang", "r": ""},
                    {"d": "CN", "n": "Đỗ Thị Phương Nhung", "r": ""},
                ]},
            ],
        },
        {
            name: "Tổ Tự nhiên",
            photos: ["2025/01/Tu-nhien-1024x683.jpg"],
            subjects: [
                {name: "Toán", people: [
                    {"d": "TS", "n": "Nguyễn Phú Chiến", "r": "Hiệu trưởng"},
                    {"d": "TS", "n": "Nguyễn Văn Thành", "r": "Tổ trưởng"},
                    {"d": "ThS", "n": "Quách Thị Thanh Huyền", "r": ""},
                    {"d": "ThS", "n": "Hoàng Quốc Khánh", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Mỳ", "r": ""},
                    {"d": "ThS", "n": "Lê Thị Thanh Tâm", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Phi Điệp", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Hoàng Trang", "r": ""},
                    {"d": "TS", "n": "Chu Thu Hoàn", "r": ""},
                    {"d": "TS", "n": "Hoàng Thị Phương Thảo", "r": ""},
                    {"d": "ThS", "n": "Vũ Mạnh Hùng", "r": ""},
                    {"d": "CN", "n": "Nguyễn Thị Xuân Trang", "r": ""},
                    {"d": "TS", "n": "Nguyễn Thị Ngân", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Công Việt Hưng", "r": ""},
                ]},
                {name: "Vật lý", people: [
                    {"d": "ThS", "n": "Phạm Hoài Thu", "r": ""},
                    {"d": "ThS", "n": "Đinh Thị Kim Oanh", "r": ""},
                    {"d": "ThS", "n": "Phạm Thị Hải Yến", "r": ""},
                    {"d": "ThS", "n": "Phạm Văn Thành", "r": ""},
                ]},
                {name: "Hóa học", people: [
                    {"d": "ThS", "n": "Nguyễn Đức Thủy Chung", "r": ""},
                    {"d": "ThS", "n": "Lê Thị Hồng Liên", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Hồng Nhung", "r": ""},
                    {"d": "ThS", "n": "Đinh Văn Tĩnh", "r": ""},
                ]},
                {name: "Sinh học", people: [
                    {"d": "ThS", "n": "Nguyễn Thị Thùy Linh", "r": ""},
                    {"d": "ThS", "n": "Trần Thị Thu Hường", "r": ""},
                    {"d": "ThS", "n": "Hà Thị Dung", "r": ""},
                ]},
                {name: "Công nghệ", people: [
                    {"d": "ThS", "n": "Vũ Thị Huệ", "r": ""},
                ]},
                {name: "Tin học", people: [
                    {"d": "ThS", "n": "Phạm Thị Hiền", "r": "Tổ phó"},
                    {"d": "ThS", "n": "Hoàng Thị Châm", "r": ""},
                    {"d": "ThS", "n": "Dương Thị Hồng Nhung", "r": ""},
                ]},
            ],
        },
        {
            name: "Tổ Xã hội",
            photos: ["2025/01/XH-1024x683.jpg"],
            subjects: [
                {name: "Văn", people: [
                    {"d": "TS", "n": "Đỗ Thị Ngọc Chi", "r": "Phó Hiệu trưởng"},
                    {"d": "ThS", "n": "Lê Thị Thanh Hà", "r": "Tổ trưởng"},
                    {"d": "ThS", "n": "Cao Thị Thúy Hòa", "r": "Tổ phó"},
                    {"d": "TS", "n": "Hồ Thị Giang", "r": ""},
                    {"d": "ThS", "n": "Lê Thị Tâm Hảo", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Hải Hậu", "r": ""},
                    {"d": "ThS", "n": "Trần Thanh Hiền", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Hoa", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Thu Hương", "r": ""},
                    {"d": "CN", "n": "Nguyễn Thị Phong Lan", "r": ""},
                    {"d": "ThS", "n": "Vũ Văn Long", "r": ""},
                    {"d": "TS", "n": "Đặng Ngọc Khương", "r": ""},
                ]},
                {name: "Lịch sử", people: [
                    {"d": "ThS", "n": "Lê Thị Loan", "r": ""},
                    {"d": "TS", "n": "Vũ Ánh Tuyết", "r": ""},
                    {"d": "CN", "n": "Nguyễn Thị Nhật Anh", "r": ""},
                ]},
                {name: "Địa lý", people: [
                    {"d": "ThS", "n": "Trần Thị Hồng Hà", "r": ""},
                    {"d": "CN", "n": "Phạm Văn Sinh", "r": ""},
                    {"d": "ThS", "n": "Nguyễn Thị Lệ Phương", "r": "Chủ tịch Công đoàn"},
                ]},
                {name: "GDKT&PL", people: [
                    {"d": "ThS", "n": "Lê Thị Xuân Hoa", "r": ""},
                    {"d": "ThS", "n": "Ngô Bích Đào", "r": ""},
                    {"d": "ThS", "n": "Lê Thị Nga", "r": ""},
                ]},
                {name: "Thể dục", people: [
                    {"d": "ThS", "n": "Tô Hùng Huy", "r": ""},
                    {"d": "CN", "n": "Nguyễn Thị Minh Nguyệt", "r": ""},
                ]},
            ],
        },
        {
            name: "Tổ Văn phòng",
            photos: ["2025/01/VP-1024x683.jpg"],
            subjects: [
                {name: "Văn phòng", people: [
                    {"d": "ThS", "n": "Phạm Thị Nguyệt", "r": "chuyên viên, Tổ trưởng"},
                    {"d": "Ông", "n": "Nguyễn Thanh Bình", "r": "nhân viên, giám thị"},
                    {"d": "Ông", "n": "Lê Văn Hùng", "r": "nhân viên, giám thị"},
                    {"d": "CN", "n": "Nguyễn Hồng Quang", "r": "chuyên viên"},
                    {"d": "CN", "n": "Ngô Thị Thủy", "r": "chuyên viên"},
                    {"d": "ThS", "n": "Trần Hoàng Hải", "r": "chuyên viên"},
                    {"d": "CN", "n": "Đoàn Thị Bích Diễm", "r": "nhân viên Y tế"},
                    {"d": "CN", "n": "Nguyễn Thị Thanh Hòa", "r": "chuyên viên"},
                ]},
            ],
        },
    ];
})();
