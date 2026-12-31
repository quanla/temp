// Dải lụa uốn lượn: họa tiết của băng-rôn và dải trích dẫn trên trang gốc, vẽ lại bằng SVG.
// Mỗi bộ là một nhóm đường cong chạy song song; màu và độ dày đặt trong ribbons.css.
(() => {
    const CN = (window.CN = window.CN || {});
    const {raw} = CN.util;

    const SETS = {
        // Chân trang chủ: sóng chạy suốt chiều ngang, dâng dần về bên phải.
        hero: {
            box: "0 0 1440 420",
            paths: [
                ["thin", "M-40 246C200 126 420 366 720 246S1180 6 1480 96"],
                ["orange", "M-40 296C200 176 420 416 720 296S1180 56 1480 146"],
                ["gold", "M-40 346C200 226 420 466 720 346S1180 106 1480 196"],
                ["sky", "M-40 382C200 262 420 502 720 382S1180 142 1480 232"],
            ],
        },
        // Đầu các trang trong: sóng dâng từ đáy lên góc trên bên phải, chừa phần bên trái cho chữ.
        head: {
            box: "0 0 1440 420",
            paths: [
                ["thin", "M950 440C1076 290 1196 330 1290 190S1420 -10 1500 -6"],
                ["orange", "M1002 440C1116 310 1226 350 1320 216S1440 30 1510 50"],
                ["gold", "M1052 440C1156 340 1256 380 1350 250S1450 76 1520 96"],
                ["sky", "M1088 440C1186 366 1282 406 1376 280S1462 116 1530 134"],
            ],
        },
        // Dải trích dẫn và chân trang: hai góc đối nhau.
        band: {
            box: "0 0 1440 420",
            paths: [
                ["orange", "M-40 236C130 290 270 226 350 -40"],
                ["gold", "M-40 170C120 214 236 160 296 -40"],
                ["thin", "M210 -40C280 110 470 140 620 -40"],
                ["gold", "M1040 460C1110 270 1260 200 1480 180"],
                ["sky", "M1100 460C1160 310 1290 250 1480 232"],
                ["thin", "M1180 460C1220 350 1330 300 1480 290"],
            ],
        },
    };

    CN.ribbons = (name) => {
        const set = SETS[name];
        const paths = set.paths.map(([tone, d]) => `<path class="is-${tone}" d="${d}"/>`).join("");
        return raw(`<svg class="ribbons-w6j is-${name}" viewBox="${set.box}" preserveAspectRatio="none" fill="none" aria-hidden="true">${paths}</svg>`);
    };
})();
