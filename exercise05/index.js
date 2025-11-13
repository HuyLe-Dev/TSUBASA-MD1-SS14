// Viết một chương trình quản lý danh sách sinh viên với các chức năng cơ bản sau:

// 1. Thêm sinh viên mới
// - Nhập tên, tuổi, mã số sinh viên (ID).
// - Thêm sinh viên vào danh sách.

// 2. Hiển thị danh sách sinh viên
// - Duyệt qua danh sách và in thông tin của từng sinh viên ra màn hình.

// 3. Xóa sinh viên theo ID
// - Nhập ID của sinh viên cần xóa.
// - Nếu ID tồn tại, xóa sinh viên khỏi danh sách.
// - Nếu ID không tồn tại, thông báo lỗi.

// === Biến lưu trữ thông tin chung ===

// === Biến lưu trữ thông tin chung ===
let danhSachSinhVien = [];

// === Vòng lặp chính của chương trình ===
while (true) {
  let luaChon = prompt(`
    ===== MENU CHỨC NĂNG =====
    1. Thêm sinh viên mới
    2. Hiển thị danh sách sinh viên
    3. Xóa sinh viên theo MSSV
    4. Thoát chương trình
    ----------------------------
    Nhập lựa chọn của bạn (1-4):
  `);

  if (luaChon === null) luaChon = "4";

  switch (luaChon) {
    case "1":
      let tenSV = prompt("Nhập tên sinh viên:");
      let tuoiSV = Number(prompt("Nhập tuổi của bạn:"));
      let MSSV = Number(prompt("Nhập MSSV của bạn:"));

      if (!tenSV || !tuoiSV || !MSSV) {
        alert("Dữ liệu không hợp lệ, vui lòng nhập lại!");
        break;
      }

      let sinhVienMoi = { tenSV, tuoiSV, MSSV };
      danhSachSinhVien.push(sinhVienMoi);
      alert("Đã thêm sinh viên mới!");
      break;

    case "2":
      if (danhSachSinhVien.length === 0) {
        alert("Danh sách sinh viên hiện đang trống!");
      } else {
        console.log("===== DANH SÁCH SINH VIÊN =====");
        for (let index = 0; index < danhSachSinhVien.length; index++) {
          const sv = danhSachSinhVien[index];
          console.log(
            `${index + 1}. Tên: ${sv.tenSV}, Tuổi: ${sv.tuoiSV}, MSSV: ${
              sv.MSSV
            }`
          );
        }
      }
      break;

    case "3":
      let deleteOption = Number(prompt("Nhập MSSV cần xóa: "));
      let found = false;

      for (let index = 0; index < danhSachSinhVien.length; index++) {
        if (danhSachSinhVien[index].MSSV === deleteOption) {
          danhSachSinhVien.splice(index, 1);
          alert("Đã xóa sinh viên thành công!");
          found = true;
          break;
        }
      }

      if (!found) alert("Không tìm thấy MSSV cần xóa!");
      break;

    case "4":
      alert("Tạm biệt! Đang thoát chương trình...");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 1 đến 4.");
      break;
  }

  if (luaChon === "4") break;
}
