let input = document.querySelector(".input_string");
let string_con = document.querySelector(".input_string_con");
let btn1 = document.querySelector(".btn-1");
let btn2 = document.querySelector(".btn-2");
let btn3 = document.querySelector(".btn-3");
let btn4 = document.querySelector(".btn-4");
let btn5 = document.querySelector(".btn-5");
let result = document.querySelector(".container_2_a");
let result1 = document.querySelector(".container_2_b");
let result11 = document.querySelector("#form_phu");
let result111 = document.querySelector("#form_phu_1");
let btn_start_slice = document.querySelector(".btn-start-slice");
let input_index = document.querySelector(".input_index_cat");
// Tạo ra 2 biến quản lí 2 ô input .ten-nam, .ten-nu
let input_nam = document.querySelector(".ten-nam");
let input_nu = document.querySelector(".ten-nu");
input_nam.addEventListener("mouseenter", () => {
  input_nam.classList.toggle("vien-doi-1");
});
input_nam.addEventListener("mouseleave", () => {
  input_nam.classList.toggle("vien-doi-1");
});
input_nu.addEventListener("mouseenter", () => {
  input_nu.classList.toggle("vien-doi-2");
});
input_nu.addEventListener("mouseleave", () => {
  input_nu.classList.toggle("vien-doi-2");
});
input_nam.addEventListener("focus", () => {
  input_nam.classList.toggle("font-doi-1");
});
input_nu.addEventListener("focus", () => {
  input_nu.classList.toggle("font-doi-2");
});
// Add sự kiện cho các Button:
btn1.addEventListener("click", () => {
  let value = String(input.value);
  let doDai_value = value.length;
  result.innerHTML = String(doDai_value);
});
btn2.addEventListener("click", () => {
  input.value = "";
  string_con.value = "";
  result.innerHTML = "";
});
btn3.addEventListener("click", () => {
  let value_con = String(string_con.value);
  let value = String(input.value);
  let index = Number(value.indexOf(value_con, 0));
  if (index < 0) {
    result.innerHTML = `Không tìm thấy chuỗi: ${value_con}`;
  } else {
    result.innerHTML = `Tìm thấy chuỗi: ${value_con} tại vị trí index = ${index}`;
  }
});
btn4.addEventListener("click", () => {
  let value = String(input.value);
  result1.classList.toggle("none_Show");
  result11.classList.toggle("none_Show");
  result11.classList.toggle("flex-display");
});
btn_start_slice.addEventListener("click", () => {
  let chuoi_can_cat = String(input.value);
  let chuoi_form_phu = String(input_index.value);
  let start = chuoi_form_phu[0];
  let end = chuoi_form_phu[2];
  let chuoi_nhan_duoc = String(chuoi_can_cat.slice(start, end));
  result.innerHTML = String(chuoi_nhan_duoc);
});
btn5.addEventListener("click", () => {
  if (result111.classList.contains("none_Show") === true) {
    result111.classList.toggle("none_Show");
    result11.classList.add("none_Show");
    result1.classList.add("none_Show");
  } else {
    result111.classList.add("none_Show");
    result11.classList.add("none_Show");
    result1.classList.remove("none_Show");
  }
});
let quanLi_btns = document.querySelectorAll(".container_2_c button");
quanLi_btns.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.classList.toggle("thay-doi-vien-btns");
  });
  btn.addEventListener("mouseleave", () => {
    btn.classList.toggle("thay-doi-vien-btns");
  });
});
