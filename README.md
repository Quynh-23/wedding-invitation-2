# Thiệp cưới Nguyễn Toàn Trung & Trần Thị Ngọc

## Chạy website
Mở `index.html` bằng trình duyệt hoặc chạy thư mục qua VS Code Live Server.

## Đã cập nhật
- Thông tin gia đình hai bên, tên cô dâu chú rể, vai vế, ngày giờ và địa điểm theo thiệp giấy.
- Ngày cưới: 20/12/2026; lễ thành hôn 10:00; tiệc chung vui 11:30.
- Lịch chuyển sang tháng 12/2026, đánh dấu ngày 20.
- Font: Great Vibes (chữ viết tay), Cormorant Garamond (serif nội dung), Be Vietnam Pro (chữ đậm/giao diện). Các font được gọi từ Google Fonts.
- Form RSVP có thêm trường lời chúc (`wish`). Trường này được gửi/lưu cùng tên và lựa chọn tham dự.

## Lưu ý về RSVP
Nếu chưa cấu hình `CONFIG.rsvpEndpoint` trong `script.js`, dữ liệu chỉ được lưu trong localStorage của trình duyệt hiện tại, không tự động gửi về máy chủ hay Google Sheets.

## Ảnh
Các ảnh cưới hiện có trong `assets/` được giữ nguyên từ project gốc. Nếu cần thay ảnh theo cô dâu chú rể Toàn Trung và Thị Ngọc, hãy thay các ảnh tương ứng trong thư mục này.


## Update: varied scroll reveal and centered ampersand
- Updated from the newly supplied `thanh_huy_phuong_thuy_invitation_fresh(1).zip`.
- Family section reveals from the left; wedding invitation from the right; location from below; RSVP with a gentle zoom-in.
- Story content uses alternating reveal directions.
- Preserved the existing `<b>` element between the couple names and placed the ampersand inside it, vertically centered.
- Original photos, music, fonts, invitation details, calendar, and RSVP code are retained.


## Latest visual refinement
- Rebuilt the feature-card couple names as three explicit centered lines: Trung / & / Ngọc.
- Repositioned the Chapter quote to the right and added a supporting couple photo on the left, matching the supplied visual reference.
- Kept the original photo assets, story content, music, RSVP, calendar, and varied scroll reveal behavior.


## Typography update
- Restored the typography from the user's attached older project: Allura, Playfair Display, and Be Vietnam Pro.
- Kept the current project's HTML content, couple-name layout, chapter quote/photo layout, scroll reveal, RSVP, calendar, music, and assets.
- Only the Google Fonts import and font-family references were changed.


## Latest requested refinements
- Bolded the parents' names on both sides of the family section.
- Kept the groom's full name "Nguyễn Toàn Trung" on one line.
- Removed the photo beside the Chapter quote and allowed the quote to use the full row.
- Reduced the Chapter Three caption size and adjusted wrapping to avoid short orphaned lines.
- Preserved the older Allura / Playfair Display / Be Vietnam Pro font set, existing scroll reveals, RSVP, calendar, music, and original assets.


## Final typography and ampersand correction
- Parent names use semantic `<strong>` tags and explicit bold styling only, with transparent backgrounds and no highlight treatment.
- Couple names occupy two equal-width columns; the ampersand is positioned at the exact horizontal and vertical midpoint of the entire row, independent of the different name lengths.
- Preserved the restored older fonts and all existing layout, scroll reveal, gallery, calendar, RSVP, music, and image assets.


## New update: opening cover, music and confetti
- Added a separate invitation-opening screen with the couple's names and wedding date.
- The guest must press **Mở thiệp** before the invitation is revealed.
- Background music playback is attempted directly from that click event to work with browser autoplay restrictions. If the browser still blocks playback, the music control remains available for a manual retry.
- Replaced any continuous falling-petal concept with a one-time Canvas confetti burst in burgundy, champagne, ivory, dusty rose and warm white.
- Confetti runs for approximately 4.6 seconds, then clears. It respects the device's reduced-motion preference.
- The existing invitation sections, couple/family details, photographs, fonts, countdown, calendar, RSVP form, location map, floating menu and scroll-reveal directions are retained from the newly uploaded ZIP.

## Run locally
1. Extract the ZIP while keeping the `assets` folder beside `index.html`.
2. Open the folder in VS Code and run `index.html` with Live Server, or deploy the complete folder to a static hosting service.
3. Keep `assets/wedding-music.mp3` in place for the background music.
4. RSVP responses are stored in the visitor's current browser by default. To collect responses centrally, configure `CONFIG.rsvpEndpoint` in `script.js` with your deployed Apps Script Web App URL.


## Google Sheets RSVP connection
- The RSVP form now posts to the exact Google Apps Script Web App endpoint from the newly supplied reference ZIP.
- It writes to the existing spreadsheet (not a new spreadsheet): https://docs.google.com/spreadsheets/d/16CoRjtLjZhVX6q96H24lLf5oBUO9C-h7Nyv6UNfJL2g/edit
- Each response includes guest name, attendance, guest count, message/wish, and a unique request ID. The Apps Script adds the timestamp.
- See `README-GOOGLE-SHEETS.txt` and `Code.gs` for the matching backend details.
- The form uses a hidden iframe POST and the Apps Script `postMessage` response protocol, matching the working reference implementation.
