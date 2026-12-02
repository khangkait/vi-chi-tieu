/* Cấu hình của Ví chi tiêu.
   googleClientId: OAuth Client ID (loại "Web application") tạo trong Google Cloud Console,
   để người dùng tự lưu dữ liệu vào Google Drive của chính họ. Xem HUONG-DAN-GOOGLE-DRIVE.md.
   Để trống thì nút Google Drive bị ẩn, ví vẫn chạy bình thường (chỉ lưu trên máy).
   Client ID không phải bí mật: nó luôn lộ ra trên trang web, Google chỉ cho dùng ở các địa chỉ bạn khai báo. */
window.VCT_CONFIG = {
  googleClientId: ""
};
