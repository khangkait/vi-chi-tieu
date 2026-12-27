# Chuẩn UX/UI

Áp dụng cho mọi thay đổi giao diện trong repo này. Màu, chữ, khoảng cách và thành phần có sẵn của dự án luôn được ưu tiên; quy tắc riêng của dự án thắng khi hai bên khác nhau.

## Kiểm tra trước khi xong

Xem ở 360, 390, 768 và 1366 px, cả sáng và tối nếu dự án có hai chế độ, và mọi ngôn ngữ dự án hỗ trợ.

1. **Ít đường gióng.** Trong một khối, logo, tiêu đề, danh sách và nút cùng bắt đầu ở một hai mép. Một mép lạc là thấy lệch.
2. **Thẻ meta và ảnh chia sẻ.** Mỗi trang công khai có tiêu đề, mô tả, `og:image` 1200 × 630 và favicon của riêng dự án. Không để lại chữ mẫu của framework.
3. **Chuyển động mượt.** Chỉ chuyển động `transform` và `opacity`, không dưới 24 fps, nhắm 60 fps.
4. **Một tông xám.** Các sắc độ cùng một hue với nền và màu thương hiệu, không trộn xám ấm với xám lạnh.
5. **Chữ trên nút nằm một dòng** ở 360 px. Dài quá thì rút câu, giảm lề hoặc cỡ chữ. Không ép `nowrap` làm tràn khung.
6. **Dải chuyển màu mềm.** Lớp phủ mờ dần có vài điểm dừng theo đường cong, không để lộ vệt cắt.
7. **Số 0 có gạch chéo** trong mã, mã đơn, OTP: `font-variant-numeric: slashed-zero`.
8. **Làm mờ cả nhóm.** Các hình chồng lên nhau thì đặt `opacity` ở phần tử cha, không đặt trên từng hình.
9. **Nền mục đang chọn lấn ra ngoài.** Icon và chữ của mục đang chọn thẳng hàng với các mục khác, không bị đẩy vào.
10. **Dùng hệ thiết kế có sẵn.** Xanh vẫn là thành công, đỏ vẫn là lỗi, nhưng chỉnh sắc độ cho hợp bảng màu của dự án. Dùng biến màu, không ghi mã màu mới.
11. **Giữ viền focus.** Chỉ bỏ `outline` khi có viền thay thế nhìn rõ. Ô tìm kiếm bỏ viền ở `input` thì hiện viền ở khung bằng `:focus-within`.
12. **Không cuộn ngang.** Link và mã dài tự ngắt dòng (`overflow-wrap`), cột lưới dùng `minmax(0, 1fr)`, bảng rộng cuộn trong khung của nó.
13. **Chữ nhỏ không mảnh.** Dưới 20px thì độ đậm từ 400. Không dùng chữ dưới 11px.
14. **Việc gấp nói bằng chữ.** Quá hạn, lỗi, sắp hết phải có chữ hoặc icon, không chỉ đổi sang màu đỏ. Nút của việc gấp nổi hơn nút thường.
15. **Khối cao bằng màn hình dùng `svh`** (viết `100vh` trước làm dự phòng), để thanh địa chỉ ẩn hiện không làm trang nhảy. `dvh` chỉ dành cho khung app cố định như chat, trình soạn.
16. **Bóng đổ theo màu nền.** Trên nền màu, bóng là sắc đậm của nền đó, không dùng đen xám.
17. **Dấu ngoặc kép treo ra lề** ở trích dẫn lớn, để các dòng chữ thẳng một mép.

Thêm cho điện thoại: chữ trong ô nhập từ 16px trên màn cảm ứng (nhỏ hơn thì iPhone tự phóng to trang), vùng chạm từ 44px, không chặn phóng to.

## Chuyển động, chỉ dùng khi hợp

- Công tắc: núm giãn nhẹ khi trượt. Tab: nền trượt từ mục cũ sang mục mới.
- Xoá hoặc việc không hoàn tác: nhấn giữ để xác nhận, có thanh chạy, thả ra thì huỷ. Bàn phím phải làm được.
- Tải dữ liệu: khung chờ đúng hình dạng nội dung thật rồi mờ dần sang nội dung, không nhảy bố cục.
- Tải lên hoặc gửi: nút thành thanh tiến trình thật, xong thành nút của bước kế tiếp.
- Menu bung ra từ nút đã bấm. Ô tìm kiếm mở rộng từ icon.
- Nút hút theo chuột, nhãn thanh kéo nghiêng theo tốc độ, tim đầy dần: để trang trí, mỗi trang nhiều nhất một kiểu.

Thời lượng 150 đến 300 ms. Luôn tắt chuyển động khi máy bật `prefers-reduced-motion`. Hiệu ứng theo chuột chỉ chạy khi có `(hover: hover)`.
