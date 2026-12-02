# Ví chi tiêu

Ứng dụng ghi thu chi cá nhân, miễn phí, chạy ngay trên trình duyệt. Không cần tài khoản, không có máy chủ, không quảng cáo.

**Dữ liệu của bạn chỉ nằm trên máy của bạn.** Mọi thứ được lưu trong bộ nhớ của trình duyệt bạn đang dùng, không gửi đi đâu cả. Tác giả không xem được, không ai khác xem được.

👉 **Dùng ngay:** https://khangkait.github.io/vi-chi-tieu/

## Làm được gì

- Ghi khoản chi, khoản thu theo nhóm (ăn uống, đi lại, hóa đơn, trả nợ…), xem tổng theo tháng, chi theo ngày, tiền đi đâu.
- Quản lý tài khoản ngân hàng, ví điện tử, thẻ tín dụng, khoản vay (có lịch trả từng kỳ và nhắc kỳ sắp tới).
- Dự báo trả nợ: tất toán sớm hôm nay tiết kiệm được bao nhiêu so với trả hết theo lịch.
- Khoản định kỳ (tiền nhà, lương, các gói đăng ký) và hóa đơn điện, nước, internet.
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

### Sao lưu, đổi máy

- Bấm **Sao lưu** để tải file `vi-chi-tieu-sao-luu-<ngày>.json`. Cất file này vào Google Drive, iCloud hoặc gửi vào email của bạn.
- Sang máy mới, mở link, bấm **Khôi phục** và chọn file đó. Chọn **Gộp** để giữ dữ liệu đang có, hoặc **Thay toàn bộ**.

> ⚠️ Xoá dữ liệu duyệt web, dùng chế độ ẩn danh, hoặc gỡ app trên điện thoại sẽ làm **mất hết dữ liệu**. Hãy sao lưu thường xuyên. Trang sẽ nhắc nếu đã lâu bạn chưa sao lưu.

File sao lưu chứa toàn bộ số liệu tài chính của bạn, đừng gửi cho người khác.

## Quyền riêng tư

- Không có máy chủ, không đăng nhập, không theo dõi, không gửi dữ liệu đi đâu.
- Trang chỉ tải font chữ (Google Fonts), thư viện đọc Excel (khi bạn nhập file Excel lần đầu ở bản tải về) và tỷ giá USDT từ CoinGecko nếu bạn có ví USDT. Không có yêu cầu nào kèm dữ liệu của bạn.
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

Thư viện đọc Excel trong thư mục `vendor/` là [SheetJS](https://sheetjs.com) (Apache 2.0).

Ứng dụng chỉ giúp ghi chép và ước tính, không phải lời khuyên tài chính. Số liệu dự báo trả nợ là ước tính, hãy hỏi lại ngân hàng trước khi tất toán.
