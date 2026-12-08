GOOGLE SHEETS RSVP - ĐÃ KẾT NỐI

Project thiệp Trung & Ngọc sử dụng lại đúng Google Sheet và Apps Script Web App của project tham chiếu mà bạn vừa gửi.

Google Sheet:
https://docs.google.com/spreadsheets/d/16CoRjtLjZhVX6q96H24lLf5oBUO9C-h7Nyv6UNfJL2g/edit

Apps Script Web App endpoint:
https://script.google.com/macros/s/AKfycby4-rHgBOXwZWKRG777xKBWK6Q-3pGsyO44gyrI8Xhog5YxiuOdCSf3J7V_J8PUhELtog/exec

Dữ liệu được gửi theo đúng tên trường mà Code.gs đang nhận:
- name: Họ và tên
- attendance: Xác nhận tham dự
- count: Số lượng người
- message: Lời chúc (tối đa 500 ký tự)
- requestId: Mã riêng của lượt gửi

Google Apps Script ghi thêm thời gian gửi và các trường trên vào tab RSVP.
Không tạo spreadsheet mới. Không thay đổi endpoint.

LƯU Ý:
- Endpoint hiện tại được giữ nguyên từ project tham chiếu. Nếu Apps Script deployment đang hoạt động và có quyền truy cập spreadsheet, không cần deploy lại.
- Sau khi đưa website lên hosting, gửi thử một RSVP và kiểm tra có dòng mới trong tab RSVP.
- Nếu muốn chỉnh Code.gs sau này, cần cập nhật deployment theo hướng dẫn gốc: Deploy > Manage deployments > Edit > New version > Deploy.
