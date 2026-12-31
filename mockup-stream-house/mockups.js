// The mockups shown on the index page, in this order. build-site.js builds only the folders listed here.
const mockups = [
    {
        folder: "mockup-01-astra-6.3-medium",
        title: "Xanh và tĩnh",
        style: "Thiên nhiên",
        description: "Ảnh tràn màn hình, màu xanh rêu, chữ có chân thanh mảnh. Nhịp chậm, nhiều khoảng trống.",
    },
    {
        folder: "mockup-02-astra-6.3-medium",
        title: "Khách sạn nhỏ",
        style: "Sang trọng",
        description: "Nâu trầm và trắng ngà, bố cục gọn, ảnh ghép ba khung. Gần với trang của một khách sạn boutique.",
    },
    {
        folder: "mockup-03-astra-6.3-medium",
        title: "Bưu thiếp quê",
        style: "Đồng quê",
        description: "Ảnh dán băng keo, con dấu đỏ, chữ viết tay và tranh làng quê vẽ nét. Mộc và thân.",
    },
    {
        folder: "mockup-04-opus-high",
        title: "Nửa nhà, nửa vườn",
        style: "Kể chuyện",
        description: "Dựng từ chính logo: nửa ngôi nhà vẽ nét, nửa khu vườn thật. Trang đổi từ ngày sang đêm khi cuộn.",
    },
    {
        folder: "mockup-05-opus-high",
        title: "Bức tường gạch hoa",
        style: "Tươi vui",
        description: "Xanh coban, cam và chữ thật lớn trên lưới gạch hoa. Chọn số người đi là ra căn nhà vừa chỗ.",
    },
    {
        folder: "mockup-06-opus-high",
        title: "Một bộ phim về nhà",
        style: "Điện ảnh",
        description: "Ảnh màn rộng có phụ đề, thanh thời gian để chuyển cảnh, thông tin chạy như phần cuối phim.",
    },
    {
        folder: "mockup-10-neon-high",
        title: "Khu nghỉ bên hồ",
        style: "Nghỉ dưỡng",
        description: "Xanh rừng đậm và màu kem, thông tin chính có ngay đầu trang. Lọc căn nhà theo nhóm khách hoặc thuê trọn gói.",
    },
    {
        folder: "mockup-11-lakeside-daylight",
        title: "Nắng hồ và gió núi",
        style: "Hiện đại",
        description: "Nền sáng, xanh mặt hồ và khung ảnh vòm thoáng mắt. Chọn theo số người đi để xem ngay ảnh và giá từng căn tại chỗ.",
    },
    {
        folder: "mockup-12-timber-monograph",
        title: "Trà chiều và gỗ trầm",
        style: "Ấn phẩm",
        description: "Giấy kem, nâu gỗ trầm và ảnh đóng khung như một cuốn sách nhỏ. Mỗi căn nhà có trọn một trang riêng cùng thực đơn kiểu giấy in.",
    },
    {
        folder: "mockup-13-garden-gathering",
        title: "Sân vườn và quây quần",
        style: "Gia đình",
        description: "Ấm áp sắc kem, xanh ô liu và cam đất, mở đầu bằng ba khung ảnh ghép. Lướt ảnh ngay trên thẻ phòng và xem bảng so sánh nhanh 7 lựa chọn.",
    },
    {
        folder: "mockup-21-astra-6.3-medium",
        title: "Sổ tay mùa hè",
        style: "Nhật ký",
        description: "Giấy ô ly, hoa ép và những tấm ảnh dán nghiêng. Lật từng trang để khám phá một ngày hè bên suối.",
    },
    {
        folder: "mockup-22-astra-6.3-medium",
        title: "Làng quê Đông Hồ",
        style: "Tranh dân gian",
        description: "Nét khắc gỗ, sắc đỏ son và vàng nghệ. Tranh gà mở đầu cho ba cảnh một ngày quê ở Đồng Đò.",
    },
    {
        folder: "mockup-23-astra-6.3-medium",
        title: "Thư gửi từ Đồng Đò",
        style: "Thư tay",
        description: "Phong bì viền xanh đỏ, con tem từ ảnh thật và dấu sáp. Bốn lá thư kể chuyện nhà, chuyện vườn và mời bạn về ăn cơm.",
    },
    {
        folder: "mockup-24-astra-6.3-medium",
        title: "Nhà của ngoại",
        style: "Hoài niệm",
        description: "Rèm hoa, ấm men và chú mèo ngủ trên ghế mây. Một mùa hè ở quê mở ra qua tranh vẽ và album ảnh Nhà Bên Suối.",
    },
    {
        folder: "mockup-25-astra-6.3-medium",
        title: "Một ngày bên suối",
        style: "Truyện tranh",
        description: "Theo chân Rái Nhỏ từ sáng đến tối ở Đồng Đò. Tranh màu nước xen kẽ những bức ảnh thật của Nhà Bên Suối.",
    },
    {
        folder: "mockup-26-astra-6.3-medium",
        title: "Tiệm ảnh năm xưa",
        style: "Ảnh phim",
        description: "Cuộn phim 35 mm với sáu khung hình chuyển tay. Màu ảnh ấm, viền phim đen và những dòng chú thích viết tay.",
    },
];

// Loaded by the page as a plain script and by build-site.js with require.
if (typeof module !== "undefined") {
    module.exports = {mockups};
}
