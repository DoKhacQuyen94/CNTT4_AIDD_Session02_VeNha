# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `a43da6c` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; 3/3 test phần A qua; thử `node -e` với `' Done '`, `undefined`, `null`, `123` đều trả mảng mới đúng thứ tự |
| 2 | B | `184e0ae` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa `src/report.js`, tái sử dụng `todayLocal(now)`; 2/2 test phần B qua; thử `node -e` với `07/12`, `08/12` và `new Date('bad')` ra đúng kết quả và lỗi `Thời điểm không hợp lệ` |
| 3 | C | `213d2fd` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` ở `src/tasks.js`; 3/3 test phần C qua; thử `node -e` với chuỗi 60 ký tự, 61 ký tự, số `123`, `'   '` và `'T9'` đều ném đúng lỗi, danh sách gốc không đổi |
| - | D | `6ebbd46` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js` theo đúng định dạng; 14/14 test qua; thử `node -e` với `'ACTIVE'`, `' Done '`, `undefined`, `null`, `123` và `done: 'false'` đều đúng |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Hãy cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` (chỉ sửa tệp này, không sửa tệp test hay tệp khác).
Quy ước: việc đã xong khi và chỉ khi `done === true`; các giá trị khác (`false`, `'false'`, `1`, thiếu trường `done`) đều tính là chưa xong.
Yêu cầu:
- Chuẩn hóa `status` bằng cách bỏ khoảng trắng hai đầu và không phân biệt hoa thường: `'all'` trả tất cả việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong.
- Nếu `status` là giá trị khác, không truyền, `null` hoặc số thì trả tất cả việc và không ném lỗi.
- Luôn trả về một mảng mới, giữ nguyên thứ tự ban đầu và không làm thay đổi `tasks`.

### Lượt 2

Hãy cài đặt hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js` (chỉ sửa `src/report.js`).
Yêu cầu:
- Trả về object có khóa là tên người phụ trách và giá trị là số việc quá hạn tại thời điểm `now`; chỉ giữ người có ít nhất 1 việc quá hạn, không ai quá hạn thì trả `{}`.
- Việc quá hạn là việc chưa xong (`done !== true`) và có `due` (dạng `YYYY-MM-DD`) nhỏ hơn ngày của `now` theo giờ máy; đúng ngày của `now` chưa tính quá hạn, và bỏ qua việc có `due` trống (`null`, `''`, thiếu trường).
- Tên người cần bỏ khoảng trắng hai đầu; nếu trống, `null` hoặc thiếu `assignee` thì gom vào khóa `'Chưa giao'`.
- Xử lý đúng với `now` ở mọi múi giờ; nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không làm đổi `tasks`.

### Lượt 3

Hãy cài đặt hàm `renameTask(list, id, newTitle)` trong `src/tasks.js` (chỉ sửa `src/tasks.js`).
Yêu cầu:
- Trả về danh sách mới trong đó việc có mã `id` được đổi `title` thành `newTitle` đã bỏ khoảng trắng hai đầu; các trường khác và các việc khác giữ nguyên, không làm thay đổi `list` gốc.
- Kiểm tra dữ liệu nhập và ném `Error` với đúng thông báo:
  - `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu -> `Tiêu đề phải là chuỗi khác rỗng`
  - `newTitle` dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu -> `Tiêu đề tối đa 60 ký tự`
  - Không tìm thấy việc có mã `id` -> `Không có việc <id>` (ví dụ `Không có việc T9`)
