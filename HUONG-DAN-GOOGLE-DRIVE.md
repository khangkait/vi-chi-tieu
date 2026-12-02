# Bật nút "Google Drive" cho ví (dành cho chủ repo)

Nút **Google Drive** cho người dùng tự đăng nhập Google và lưu dữ liệu ví vào Drive của chính họ. Để nút hiện ra, trang cần một **OAuth Client ID** của Google. Client ID chỉ là mã nhận diện ứng dụng, không phải mật khẩu, không cho bạn xem được dữ liệu của ai. Làm một lần, khoảng 10 phút, miễn phí.

Chưa điền Client ID thì nút Google Drive bị ẩn, ví vẫn chạy bình thường (chỉ lưu trên máy).

## Bước 1: tạo project trên Google Cloud

1. Mở https://console.cloud.google.com/ và đăng nhập bằng tài khoản Google của bạn.
2. Bấm ô chọn project ở thanh trên cùng → **New Project** (Dự án mới).
3. Đặt tên, ví dụ `vi-chi-tieu`, bấm **Create**. Đợi vài giây rồi chọn project vừa tạo.

## Bước 2: bật Google Drive API

1. Vào https://console.cloud.google.com/apis/library/drive.googleapis.com (nhớ đang chọn đúng project).
2. Bấm **Enable** (Bật).

## Bước 3: màn hình xin quyền (OAuth consent screen)

1. Vào **APIs & Services → OAuth consent screen** (bản mới gọi là **Google Auth Platform → Branding**). Bấm **Get started** nếu được hỏi.
2. **App name:** `Ví chi tiêu`. **User support email:** email của bạn.
3. **Audience:** chọn **External** (Bên ngoài), để ai có tài khoản Google cũng đăng nhập được.
4. **Contact information:** email của bạn. Đồng ý điều khoản, bấm **Create**.
5. Vào mục **Data Access** (hoặc **Scopes**) → **Add or remove scopes**, tìm và tích `.../auth/drive.appdata` ("See, create, and delete its own configuration data in your Google Drive"). Bấm **Update**, rồi **Save**.
   - Quyền này chỉ cho ví đọc, ghi **thư mục ẩn của riêng nó** trong Drive người dùng. Ví không thấy được bất kỳ file nào khác của họ.
6. Vào mục **Audience** → phần **Publishing status**, bấm **Publish app** → **Confirm** để chuyển sang **In production**.
   - Nếu để **Testing** thì chỉ những email bạn thêm vào danh sách "Test users" mới đăng nhập được.
   - `drive.appdata` nằm trong nhóm quyền Google xếp là không nhạy cảm, nên thường không cần gửi duyệt. Nếu Google vẫn yêu cầu xác minh, màn hình sẽ ghi rõ cần làm gì. Trong lúc chờ, người dùng có thể thấy cảnh báo "Google chưa xác minh ứng dụng này", bấm **Nâng cao → Đi tới Ví chi tiêu** là dùng được.
   - Không tải logo lên thì không phải chờ duyệt thương hiệu.

## Bước 4: tạo Client ID

1. Vào **APIs & Services → Credentials** (hoặc **Google Auth Platform → Clients**) → **Create credentials → OAuth client ID**.
2. **Application type:** **Web application**. **Name:** `Ví chi tiêu web`.
3. **Authorized JavaScript origins** → **Add URI**, điền đúng:
   ```
   https://khangkait.github.io
   ```
   (chỉ tên miền, không có `/vi-chi-tieu`, không có dấu `/` ở cuối). Muốn thử trên máy thì thêm `http://localhost:8000`.
4. **Authorized redirect URIs:** để trống.
5. Bấm **Create**. Copy dòng **Client ID**, dạng `123456789012-abc...xyz.apps.googleusercontent.com`. Không cần Client secret, đừng đưa secret lên repo.

## Bước 5: điền vào repo

1. Mở file [`config.js`](config.js) trên GitHub → bấm biểu tượng bút chì để sửa.
2. Dán Client ID vào giữa hai dấu ngoặc kép:
   ```js
   window.VCT_CONFIG = {
     googleClientId: "123456789012-abc...xyz.apps.googleusercontent.com"
   };
   ```
3. Bấm **Commit changes**. Đợi GitHub Pages cập nhật 1 đến 2 phút, mở lại trang là thấy nút **Google Drive**.

## Người dùng thấy gì

- Bấm **Google Drive → Đăng nhập Google**, chọn tài khoản, đồng ý quyền. Ví tải bản trên Drive về (nếu có), gộp với dữ liệu trên máy rồi lưu lên.
- Từ đó mỗi lần sửa, ví tự lưu lên Drive sau vài giây. Mở trên máy khác, đăng nhập cùng tài khoản là có dữ liệu.
- Phiên đăng nhập Google kéo dài khoảng 1 giờ (ví không có máy chủ nên không giữ phiên lâu hơn được). Hết phiên, dòng trạng thái hiện **Đồng bộ**, bấm một cái là xong.
- Hai máy cùng sửa: ví gộp theo từng mục, mục nào sửa sau thì giữ bản đó. Mục đã xoá ở máy này cũng bị xoá ở máy kia.
- Dữ liệu nằm trong file `vi-chi-tieu.json` ở thư mục ẩn của ứng dụng trong Drive người dùng. Họ xem dung lượng và xoá được ở drive.google.com → **Cài đặt → Quản lý ứng dụng → Ví chi tiêu → Tuỳ chọn → Xoá dữ liệu ứng dụng ẩn**, hoặc ngay trong ví bằng nút **Xoá bản trên Drive**.

## Bạn (chủ repo) thấy gì

Không gì cả. Không có máy chủ, dữ liệu đi thẳng từ trình duyệt người dùng tới Drive của họ. Trong Google Cloud Console bạn chỉ thấy số lượt gọi API, không thấy nội dung.
