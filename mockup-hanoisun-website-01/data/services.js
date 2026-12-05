// Bốn mảng dịch vụ. Câu chữ lấy từ trang Dịch vụ, trang chủ và bốn bài dịch vụ của hanoisun.com.
// post: id bài dịch vụ gốc (nội dung đầy đủ nằm trong data/posts.js), field: lĩnh vực để gom công trình liên quan.
(() => {
    const HS = (window.HS = window.HS || {});

    HS.services = [
        {
            id: "dien-mat-troi",
            field: "solar",
            post: 1355,
            icon: "sun",
            name: "Điện mặt trời",
            title: "Tư vấn thiết kế, lắp đặt hệ thống điện mặt trời dân dụng và công nghiệp",
            summary: "Đội ngũ chuyên gia tư vấn thiết kế và lắp đặt hệ thống điện mặt trời hiệu quả, giúp bạn tiết kiệm chi phí năng lượng dài hạn.",
            img: "2026/04/IMG_3860-scaled.jpg",
            figures: [
                {v: "10 năm", l: "bảo hành thiết bị"},
                {v: "30+ năm", l: "tuổi thọ tấm pin"},
                {v: "> 80%", l: "hiệu suất sau 25 năm"},
            ],
            // Tóm lược mục "Quy trình dịch vụ" của bài Dịch vụ điện mặt trời.
            steps: [
                {t: "Tiếp nhận", d: "Hiểu rõ nhu cầu sử dụng điện và đặc điểm địa điểm lắp đặt."},
                {t: "Khảo sát, đề xuất", d: "Khảo sát thực tế, đề xuất giải pháp phù hợp kèm dự toán chi phí."},
                {t: "Ký hợp đồng", d: "Thống nhất phương án và lên kế hoạch triển khai chi tiết."},
                {t: "Lắp đặt", d: "Vận chuyển thiết bị, lắp đặt đúng thiết kế, an toàn và đúng tiến độ."},
                {t: "Vận hành thử", d: "Kiểm tra, kết nối lưới điện và cấu hình phần mềm giám sát sản lượng."},
                {t: "Bàn giao, bảo trì", d: "Hướng dẫn sử dụng, bảo trì và hỗ trợ kỹ thuật suốt quá trình sử dụng."},
            ],
        },
        {
            id: "he-thong-dien",
            field: "electric",
            post: 1312,
            icon: "bolt",
            name: "Hệ thống điện",
            title: "Thi công hệ thống điện dân dụng và công nghiệp đến 35 kV",
            summary: "Chuyên nhận thi công các hệ thống điện dân dụng và công nghiệp đến 35kV, đảm bảo an toàn và tuân thủ tiêu chuẩn kỹ thuật cao.",
            img: "2025/09/tram-bien-ap-1.jpg",
            figures: [
                {v: "35 kV", l: "cấp điện áp thi công"},
                {v: "12 tháng", l: "bảo hành tối thiểu"},
            ],
        },
        {
            id: "dieu-hoa-thong-gio",
            field: "hvac",
            post: 1369,
            icon: "fan",
            name: "Điều hòa, thông gió",
            title: "Thiết kế, thi công hệ thống điều hòa không khí, thông gió dân dụng và công nghiệp",
            summary: "Tư vấn, thiết kế và lắp đặt hệ thống điều hòa không khí và thông gió hiện đại cho các dự án dân dụng và công nghiệp.",
            img: "2025/09/ong-gio.jpg",
            figures: [
                {v: "Từ 2016", l: "hơn 8 năm kinh nghiệm"},
                {v: "5 – 10°C", l: "mức giảm nhiệt độ"},
            ],
        },
        {
            id: "pccc",
            field: "fire",
            post: 1334,
            icon: "flame",
            name: "Phòng cháy chữa cháy",
            title: "Thiết kế và thi công hệ thống phòng cháy chữa cháy",
            summary: "Cung cấp giải pháp trọn gói từ thiết kế đến thi công hệ thống phòng cháy chữa cháy, bảo vệ an toàn cho công trình.",
            img: "2025/09/dichvu-PCCC.png",
            figures: [
                {v: "24 giờ", l: "có mặt hỗ trợ khi có sự cố"},
                {v: "12 tháng", l: "bảo hành tối thiểu"},
            ],
        },
    ];

    // Mục "Tại sao chọn chúng tôi?" của trang Dịch vụ.
    HS.reasons = [
        {icon: "people", t: "Đội ngũ chuyên gia", d: "Với nhiều năm kinh nghiệm trong ngành, chúng tôi tự tin mang đến những giải pháp tối ưu nhất."},
        {icon: "ruler", t: "Giải pháp theo nhu cầu", d: "Chúng tôi thiết kế và thi công hệ thống phù hợp với nhu cầu và ngân sách riêng của từng doanh nghiệp."},
        {icon: "shield", t: "Cam kết chất lượng", d: "Sản phẩm chất lượng cao, bảo hành dài hạn, dịch vụ hậu mãi chu đáo và đảm bảo thi công đúng kế hoạch."},
    ];

    HS.serviceById = (id) => HS.services.find((s) => s.id === id);
})();
