// Một dòng tệp để tải về (văn bản, biểu mẫu, hồ sơ công khai). Tệp nằm ở files/uploads/ của trang gốc.
(() => {
    const CN = (window.CN = window.CN || {});
    const {html, upload, fileKind} = CN.util;
    const icon = CN.icon;

    CN.fileRow = (file) => html`
        <a class="file-row-b6c" href="${upload(file.file)}" target="_blank" rel="noopener">
            <span class="kind">${fileKind(file.file)}</span>
            <span class="name">${file.name}</span>
            ${icon("download")}
        </a>
    `;
})();
