let danhSachSach = [];

while (true) {
  let luaChon = prompt(`
    ===== MENU CHỨC NĂNG =====
    1. Thêm sách mới
    2. Hiển thị danh sách sách
    3. Tìm kiếm sách theo tên
    4. Xóa sách theo ID
    5. Thoát chương trình
    ----------------------------
    Nhập lựa chọn của bạn (1-5):
  `);

  if (luaChon === null) luaChon = "5";

  switch (luaChon) {
    case "1":
      let tenSach = prompt("Nhập tên sách:");
      let tacGia = prompt("Nhập Tác giả:");
      let namXuatBan = prompt("Năm xuất bản:");
      let IDSach = Number(prompt("Nhập ID của sách:"));

      if (!tenSach || !tacGia || !IDSach || !namXuatBan) {
        alert("Dữ liệu không hợp lệ, vui lòng nhập lại!");
        break;
      }

      let sachMoi = { tenSach, tacGia, namXuatBan, IDSach };
      danhSachSach.push(sachMoi);
      alert("Đã thêm sách mới!");
      break;

    case "2":
      if (danhSachSach.length === 0) {
        alert("Danh sách sách hiện đang trống!");
      } else {
        console.log("===== DANH SÁCH SÁCH =====");
        danhSachSach.forEach((sach, index) => {
          console.log(
            `${index + 1}. Tên: ${sach.tenSach}, Tác giả: ${
              sach.tacGia
            }, Năm xuất bản: ${sach.namXuatBan}, ID: ${sach.IDSach}`
          );
        });
        alert("Danh sách sách đã được hiển thị trong console.");
      }
      break;

    case "3":
      let keywords = String(prompt("Nhap vao tu khoa"));
      if (!keywords) {
        alert("keywords khong hop le!");
      } else {
        let foundSach = danhSachSach.filter((item) =>
          item.tenSach.toLowerCase().includes(keywords.toLowerCase())
        );
        if (foundSach.length > 0) {
          console.log("===== KẾT QUẢ TÌM KIẾM =====");
          foundSach.forEach((sach, index) => {
            console.log(
              `${index + 1}. Tên: ${sach.tenSach}, Tác giả: ${
                sach.tacGia
              }, Năm xuất bản: ${sach.namXuatBan}, ID: ${sach.IDSach}`
            );
          });
        } else {
          alert("Không tìm thấy sách với từ khóa đã nhập!");
        }
      }

      break;

    case "4":
      let deleteOption = Number(prompt("Nhập ID của sách cần xóa: "));
      let found = false;

      for (let index = 0; index < danhSachSach.length; index++) {
        if (danhSachSach[index].IDSach === deleteOption) {
          danhSachSach.splice(index, 1);
          alert("Đã xóa sách thành công!");
          found = true;
          break;
        }
      }

      if (!found) alert("Không tìm thấy ID sách cần xóa!");
      break;

    case "5":
      alert("Tạm biệt! Đang thoát chương trình...");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 1 đến 5.");
      break;
  }

  if (luaChon === "5") break;
}
