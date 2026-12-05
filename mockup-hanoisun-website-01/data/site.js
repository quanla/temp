// Thông tin doanh nghiệp, điều hướng và các bảng phân loại. Nội dung lấy từ hanoisun.com.
(() => {
    const HS = (window.HS = window.HS || {});

    HS.site = {
        short: "CTH-E",
        name: "Công ty cổ phần Năng lượng Tái tạo CTH Hà Nội",
        nameEn: "CTH Hanoi Renewable Energy, JSC",
        tagline: "Giải pháp năng lượng sạch",
        slogan: "Kiến tạo tương lai xanh",
        origin: "https://hanoisun.com",
        uploads: "https://hanoisun.com/wp-content/uploads/",
        logo: "2025/09/cth-enew-1024x683.png",
        phone: {display: "(+84) 333 396 190", tel: "+84333396190"},
        email: "info@hanoisun.com",
        address: "Nhà số 5, ngõ 509/41/6 đường Đại Mỗ, TDP Tháp, Phường Tây Mỗ, thành phố Hà Nội",
        facebook: "https://www.facebook.com/cthhanoi",
        map: {lat: 20.994328, lng: 105.753138},
        intro: "Công ty Cổ phần Năng Lượng Tái Tạo CTH Hà Nội (CTH Hanoi Renewable Energy, JSC) là đơn vị tiên phong trong lĩnh vực năng lượng sạch tại Việt Nam. Với trụ sở đặt tại Hà Nội, chúng tôi chuyên phát triển và triển khai các giải pháp năng lượng tái tạo như điện mặt trời, điện gió và hạ tầng trạm sạc cho xe điện.",
        pitch: "Với trụ sở đặt tại Hà Nội, chúng tôi chuyên phát triển và triển khai các giải pháp năng lượng tái tạo như điện mặt trời, điện gió và hạ tầng trạm sạc cho xe điện.",
        // Bốn ý trên băng-rôn trang chủ hiện tại.
        promises: ["Tư vấn thiết kế, lắp đặt", "Lắp đặt tấm pin mặt trời", "Hỗ trợ bảo trì dài hạn", "Thiết bị hiện đại"],
    };

    // Lĩnh vực của một công trình hay bài viết.
    HS.fields = [
        {id: "solar", label: "Điện mặt trời", icon: "sun", service: "dien-mat-troi"},
        {id: "wind", label: "Điện gió", icon: "wind"},
        {id: "ev", label: "Trạm sạc", icon: "plug"},
        {id: "electric", label: "Điện dân dụng và công nghiệp", short: "Hệ thống điện", icon: "bolt", service: "he-thong-dien"},
        {id: "hvac", label: "Điều hòa, thông gió", icon: "fan", service: "dieu-hoa-thong-gio"},
        {id: "fire", label: "PCCC và M&E", short: "PCCC", icon: "flame", service: "pccc"},
    ];

    // Nhóm sản phẩm chính. Ảnh là ảnh danh mục của trang hiện tại.
    HS.productCats = [
        {id: "tam-pin", label: "Pin năng lượng mặt trời", short: "Tấm pin", icon: "panel", img: "2025/09/pinmattroi-1.png"},
        {id: "bien-tan", label: "Biến tần năng lượng mặt trời", short: "Biến tần", icon: "bolt", img: "2025/09/bientan.png"},
        {id: "luu-tru", label: "Pin lưu trữ", short: "Pin lưu trữ", icon: "battery", img: "2025/09/solar_battery.png"},
        {id: "nuoc-nong", label: "Máy nước nóng năng lượng mặt trời", short: "Máy nước nóng", icon: "water", img: "2025/09/may-nuoc-nong-nang-luong-mat-troi.png"},
        {id: "khac", label: "Khác", short: "Khác", icon: "spark"},
    ];

    // Tỉnh thành có công trình, xếp từ Bắc vào Nam. lat là vĩ độ gần đúng của nơi thi công, chỉ dùng để đặt điểm trên dải Bắc Nam.
    HS.provinces = [
        {id: "Hà Nội", lat: 21.0},
        {id: "Bình Định", lat: 13.9},
        {id: "Đắk Lắk", lat: 12.9},
        {id: "Khánh Hòa", lat: 12.25},
        {id: "Bình Phước", lat: 11.85},
        {id: "Ninh Thuận", lat: 11.45},
        {id: "Bình Thuận", lat: 11.1},
    ];

    HS.nav = [
        {id: "giai-phap", label: "Giải pháp", href: "#/giai-phap", menu: "services"},
        {id: "san-pham", label: "Sản phẩm", href: "#/san-pham", menu: "products"},
        {id: "du-an", label: "Dự án", href: "#/du-an"},
        {id: "tin-tuc", label: "Tin tức", href: "#/tin-tuc"},
        {id: "gioi-thieu", label: "Giới thiệu", href: "#/gioi-thieu"},
        {id: "lien-he", label: "Liên hệ", href: "#/lien-he"},
    ];

    // ---------- tra cứu ----------
    HS.fieldOf = (id) => HS.fields.find((f) => f.id === id);
    HS.catOf = (id) => HS.productCats.find((c) => c.id === id);
    HS.postBySlug = (slug) => HS.posts.find((p) => p.slug === slug);
    HS.postById = (id) => HS.posts.find((p) => p.id === id);
    HS.productBySlug = (slug) => HS.products.find((p) => p.slug === slug);
    HS.productById = (id) => HS.products.find((p) => p.id === id);
    // Bài viết mở ở mục Dự án hay Tin tức tùy loại.
    HS.postHref = (post) => `#/${post.kind === "project" ? "du-an" : "tin-tuc"}/${post.slug}`;
    HS.productHref = (product) => `#/san-pham/${product.slug}`;
    HS.projects = () => HS.posts.filter((p) => p.kind === "project");
    HS.readable = () => HS.posts.filter((p) => p.kind !== "service");
})();
