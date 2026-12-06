THIỆP CƯỚI ONLINE — ĐINH HỮU LỘC & DANH THỊ HỒNG QUYỀN

THÔNG TIN ĐÃ CẬP NHẬT THEO NỘI DUNG NGƯỜI DÙNG GỬI:
- Chú rể: ĐINH HỮU LỘC — TRƯỞNG NAM
- Cô dâu: DANH THỊ HỒNG QUYỀN — TRƯỞNG NỮ

NHÀ TRAI
- Ông: Đinh Hữu Tài
- Bà: Trần Thị Cúc
- Địa chỉ: Ấp 6B, xã Trường Xuân, huyện Tháp Mười, Đồng Tháp
- Bản đồ: https://goo.gl/maps/q1gJ8fYiENAs93Rb8?g_st=az
- Tối 19/12/2026: Nhóm họ nhà trai
- 10:00 ngày 20/12/2026: Đãi tiệc nhà trai

NHÀ GÁI
- Ông: Danh Văn Vàng
- Bà: Thạch Thị Tám
- Địa chỉ: Ấp Trung Thống, xã Tân Thuận Tắc, huyện Thạnh Trị, Sóc Trăng
- Bản đồ: https://goo.gl/maps/stod4yCy5GMJsoJv9?g_st=az
- Tối 18/12/2026: Nhóm họ nhà gái
- 10:00 ngày 19/12/2026: Đãi tiệc nhà gái

LƯU Ý
- Đồng hồ đếm ngược mặc định đến 18:00 ngày 18/12/2026 (buổi nhóm họ nhà gái). Nếu giờ nhóm họ thực tế khác, sửa biến weddingDate trong script.js.
- Thiệp hiện không tự giả định ngày âm lịch vì thông tin cập nhật chưa cung cấp.
- Hãy bấm thử hai link Google Maps để xác nhận vị trí chính xác trước khi phát hành.
- Ảnh giờ đặt tại assets/images: cover.jpg, couple-main.jpg, photo-1.jpg đến photo-6.jpg.
- Nhạc tùy chọn: assets/wedding.mp3.

A. GOOGLE SHEETS + APPS SCRIPT
1. Tạo Google Sheet tên “Khách mời cưới Lộc - Quyền”.
2. Sao chép ID trong URL: https://docs.google.com/spreadsheets/d/ID_NAM_O_DAY/edit
3. Vào https://script.google.com > New project.
4. Copy google-apps-script/Code.gs vào dự án Apps Script.
5. Thay SPREADSHEET_ID bằng ID Sheet.
6. Chọn hàm setupSheet > Run > cấp quyền.
7. Deploy > New deployment > chọn Web app.
8. Execute as: Me. Who has access: Anyone (nếu tùy chọn này có sẵn).
9. Deploy và copy URL kết thúc bằng /exec.

B. KẾT NỐI FORM VỚI SHEET
Mở script.js, thay DAN_URL_GOOGLE_APPS_SCRIPT_VAO_DAY bằng URL /exec.
Frontend dùng fetch no-cors nên trình duyệt không đọc được phản hồi. Hãy gửi RSVP thử và xác nhận có dòng mới trong Google Sheets trước khi gửi link cho khách. Web App công khai có thể bị spam; theo dõi sheet và không thu thập dữ liệu nhạy cảm.

C. GITHUB
1. Vào https://github.com/new tạo repository wedding-invitation.
2. Upload toàn bộ file/thư mục bên trong gói ZIP, không upload file ZIP.
3. Commit changes.

D. VERCEL
1. Vào https://vercel.com, đăng nhập bằng GitHub.
2. Add New > Project > Import repository wedding-invitation.
3. Framework Preset: Other; Root Directory: ./.
4. Không cần Build Command; Output Directory để mặc định.
5. Deploy và mở URL .vercel.app được cấp.
Mỗi lần commit source mới lên GitHub, Vercel tự deploy lại.

E. KIỂM TRA TRƯỚC KHI GỬI
- Kiểm tra tên cô dâu/chú rể, lịch nhóm họ và đãi tiệc.
- Mở cả hai link Maps, xác nhận đúng tư gia.
- Gửi thử RSVP và kiểm tra Google Sheets.
- Xóa dòng RSVP thử.
- Thêm ảnh, nhạc nếu muốn và kiểm tra trên điện thoại.
