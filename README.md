# Ví chi tiêu

Ứng dụng ghi thu chi cá nhân, miễn phí, chạy ngay trên trình duyệt. Không bắt buộc tài khoản, không có máy chủ, không quảng cáo.

**Dữ liệu là của bạn, nằm ở chỗ của bạn.** Mặc định mọi thứ lưu trong trình duyệt trên máy bạn. Muốn dùng nhiều máy thì đăng nhập Google để ví tự lưu vào **Google Drive của chính bạn**. Không có máy chủ trung gian, tác giả không xem được, không ai khác xem được.

👉 **Dùng ngay:** https://khangkait.github.io/vi-chi-tieu/

## Làm được gì

- Ghi khoản chi, khoản thu theo nhóm (ăn uống, đi lại, hóa đơn, trả nợ…), xem tổng theo tháng, chi theo ngày, tiền đi đâu.
- Quản lý tài khoản ngân hàng, ví điện tử, thẻ tín dụng, khoản vay (có lịch trả từng kỳ và nhắc kỳ sắp tới).
- Dự báo trả nợ: tất toán sớm hôm nay tiết kiệm được bao nhiêu so với trả hết theo lịch.
- Khoản định kỳ (tiền nhà, lương, các gói đăng ký) và hóa đơn điện, nước, internet.
- **Đọc ảnh chụp** màn hình chuyển khoản hoặc hoá đơn, biên lai: ứng dụng đọc số tiền, thời gian, người nhận, nội dung rồi điền sẵn vào form để bạn xem lại. Ảnh được đọc **ngay trên máy**, không tải lên đâu, đọc xong là bỏ, không lưu lại. Miễn phí, không dùng AI hay API trả phí.
- **Lưu vào Google Drive của bạn** (tuỳ chọn): đăng nhập Google, ví tự đồng bộ giữa điện thoại và máy tính.
- **Nhập sao kê ngân hàng** từ file CSV hoặc Excel (.xlsx, .xls). Ứng dụng tự tìm cột ngày, ghi nợ, ghi có, nội dung, đoán nhóm chi tiêu và bỏ qua dòng đã nhập rồi. Đã thử với sao kê xuất từ Vietcombank và MB Bank; ngân hàng khác có dòng tiêu đề tương tự cũng đọc được.
- **Sao lưu và khôi phục** bằng một file `.json`, để chuyển sang máy khác hoặc phòng khi mất dữ liệu.
- Cài lên điện thoại như một app, mở được cả khi không có mạng.
- Có sẵn **dữ liệu mẫu** để bấm thử trước khi dùng thật.

## Cách dùng

### Cách 1: mở link (khuyên dùng)

1. Mở https://khangkait.github.io/vi-chi-tieu/ trên điện thoại hoặc máy tính.
2. Muốn xem thử thì bấm **Dùng thử với dữ liệu mẫu**. Xong thì bấm **Xoá dữ liệu mẫu** để bắt đầu dùng thật.
3. Cài lên màn hình chính để mở nhanh như app:
   - **iPhone (Safari):** bấm nút Chia sẻ → **Thêm vào MH chính**.
   - **Android (Chrome):** bấm menu ⋮ → **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).
   - **Máy tính (Chrome, Edge):** bấm biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc nút **Cài lên máy** trong trang.

### Cách 2: tải file về tự mở

1. Bấm nút xanh **Code** ở đầu trang repo → **Download ZIP**, giải nén.
2. Mở file `index.html` bằng trình duyệt (bấm đúp là được).

Dữ liệu vẫn lưu trong trình duyệt của máy đó. Mở bằng file thì không cài như app được, và lần đầu đọc file Excel cần có mạng (file CSV thì không cần).

### Nhập sao kê

1. Vào app ngân hàng hoặc internet banking, xuất sao kê ra file Excel hoặc CSV.
2. Bấm **Nhập sao kê**, chọn file (hoặc kéo thả file vào ô Nhập thu chi).
3. Chọn nguồn tiền (ví dụ Vietcombank), xem lại số giao dịch rồi bấm **Thêm**.

Nhập lại cùng một file không bị trùng. Nhóm chi tiêu được đoán theo nội dung chuyển khoản, bạn sửa lại từng dòng bằng nút ✎.

### Đọc ảnh

1. Bấm **Đọc ảnh**, chọn ảnh chụp màn hình chuyển khoản trong app ngân hàng, ví điện tử, hoặc ảnh chụp hoá đơn (cũng có thể kéo thả ảnh vào ô Nhập thu chi).
2. Lần đầu ứng dụng tải bộ đọc chữ tiếng Việt (khoảng 5 MB), lần sau dùng ngay, không cần mạng nếu đã cài app.
3. Form giao dịch hiện ra với số tiền, thời gian, người nhận, nội dung đã điền sẵn. **Xem lại rồi mới bấm Lưu.** Bấm "Chữ đọc được từ ảnh" để đối chiếu.

Bộ đọc chữ (Tesseract) chạy trong trình duyệt nên kém AI một chút: ảnh mờ, nghiêng, chữ nhỏ dễ đọc sai số. Ảnh chụp màn hình đọc tốt hơn ảnh chụp bằng camera. Ảnh không bị tải lên, không bị lưu, đọc xong là xoá khỏi bộ nhớ. Tính năng này chỉ chạy khi mở qua link, không chạy khi mở file `index.html` tải về.

### Lưu vào Google Drive, dùng nhiều máy

1. Bấm **Google Drive → Đăng nhập Google**, chọn tài khoản và đồng ý.
2. Ví lưu dữ liệu vào một thư mục ẩn chỉ ứng dụng này dùng trong Drive của bạn. Ứng dụng **không xem được** các file khác trong Drive.
3. Sang máy khác, mở link, đăng nhập cùng tài khoản Google là có dữ liệu. Sửa ở đâu cũng tự đồng bộ. Hai máy cùng sửa thì mục nào sửa sau được giữ.
4. Phiên đăng nhập Google kéo dài khoảng 1 giờ. Hết phiên, dòng trạng thái hiện nút **Đồng bộ**, bấm một cái để đăng nhập lại. Trong lúc đó mọi thay đổi vẫn lưu trên máy, không mất.
5. Muốn thôi: **Google Drive → Ngắt kết nối** (dữ liệu còn nguyên ở cả hai nơi) hoặc **Xoá bản trên Drive**.

Không đăng nhập thì ví vẫn chạy như cũ, chỉ lưu trên máy. Nút Google Drive chỉ hiện khi chủ trang đã bật (xem [HUONG-DAN-GOOGLE-DRIVE.md](HUONG-DAN-GOOGLE-DRIVE.md)).

### Sao lưu, đổi máy

- Bấm **Sao lưu** để tải file `vi-chi-tieu-sao-luu-<ngày>.json`. Cất file này vào Google Drive, iCloud hoặc gửi vào email của bạn.
- Sang máy mới, mở link, bấm **Khôi phục** và chọn file đó. Chọn **Gộp** để giữ dữ liệu đang có, hoặc **Thay toàn bộ**.

> ⚠️ Nếu không bật Google Drive: xoá dữ liệu duyệt web, dùng chế độ ẩn danh, hoặc gỡ app trên điện thoại sẽ làm **mất hết dữ liệu**. Hãy sao lưu thường xuyên. Trang sẽ nhắc nếu đã lâu bạn chưa sao lưu.

File sao lưu chứa toàn bộ số liệu tài chính của bạn, đừng gửi cho người khác.

## Quyền riêng tư

- Không có máy chủ của tác giả, không theo dõi, không quảng cáo. Tác giả không nhận được dữ liệu nào của bạn.
- Không đăng nhập: dữ liệu chỉ nằm trong trình duyệt trên máy bạn.
- Đăng nhập Google: dữ liệu đi thẳng từ trình duyệt của bạn tới Google Drive của bạn, nằm trong thư mục ẩn của ứng dụng (quyền `drive.appdata`). Ứng dụng không đọc được file nào khác trong Drive. Phiên đăng nhập (mã truy cập 1 giờ) chỉ lưu trên máy bạn. Bạn gỡ quyền bất cứ lúc nào ở https://myaccount.google.com/permissions.
- Ảnh đọc bằng **Đọc ảnh** được xử lý ngay trên máy, không tải lên đâu, không lưu lại. Bộ đọc chữ nằm sẵn trong repo (`vendor/tesseract`).
- Trang chỉ tải font chữ (Google Fonts), thư viện đọc Excel (khi bạn nhập file Excel lần đầu ở bản tải về), trang đăng nhập của Google (chỉ khi bạn mở mục Google Drive) và tỷ giá USDT từ CoinGecko nếu bạn có ví USDT. Ngoài Google Drive của chính bạn, không có yêu cầu nào kèm dữ liệu của bạn.
- Mã nguồn nằm hết trong `index.html`, ai cũng đọc được.

## Góp ý, sửa lỗi

Chỉ chủ repo mới sửa được bản chính. Bạn muốn đề xuất thay đổi thì:

- **Báo lỗi hoặc góp ý:** mở mục [Issues](https://github.com/khangkait/vi-chi-tieu/issues) → **New issue**, mô tả lỗi và cách gặp lỗi. Đừng dán số tài khoản hay dữ liệu thật.
- **Gửi sửa đổi (Pull Request):**
  1. Bấm **Fork** ở góc trên bên phải để tạo bản sao về tài khoản GitHub của bạn.
  2. Sửa trong bản fork (thường chỉ cần sửa `index.html`), mở thử trên trình duyệt.
  3. Vào tab **Pull requests** của bản fork → **New pull request** → chọn gửi vào `khangkait/vi-chi-tieu`, nhánh `main`.
  4. Chủ repo sẽ xem, thấy hợp lý thì duyệt và gộp vào bản chính.

Bản fork chỉ dùng để gửi đề xuất. Theo giấy phép, bạn không được phát hành bản đã sửa của riêng mình.

## Giấy phép

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.vi) (Ghi công, Phi thương mại, Không phái sinh). Xem file [LICENSE](LICENSE).

- ✅ Được dùng miễn phí và chia sẻ link, chia sẻ nguyên bản.
- ✅ Phải ghi tên tác giả (khangkait) và dẫn link về repo này khi chia sẻ.
- ❌ Không bán, không dùng vào mục đích thương mại.
- ❌ Không phát hành bản đã chỉnh sửa. Muốn sửa thì gửi Pull Request như hướng dẫn ở trên.

Thư viện đọc Excel trong thư mục `vendor/` là [SheetJS](https://sheetjs.com) (Apache 2.0). Bộ đọc chữ trong `vendor/tesseract/` là [Tesseract.js](https://github.com/naptha/tesseract.js) và dữ liệu tiếng Việt của [Tesseract](https://github.com/tesseract-ocr/tessdata_best) (Apache 2.0).

Ứng dụng chỉ giúp ghi chép và ước tính, không phải lời khuyên tài chính. Số liệu dự báo trả nợ là ước tính, hãy hỏi lại ngân hàng trước khi tất toán.
