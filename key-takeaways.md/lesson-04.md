# Lesson 04 - Javascript (Continue)

# 1. Object

## Object là gì?

* Object dùng để lưu trữ dữ liệu theo dạng **key - value**.
* Thường dùng để quản lý thông tin liên quan đến cùng một đối tượng.

Ví dụ:

```js
const person = {
  name: "Luyen",
  age: 22,
  city: "HN"
};
```

## Kiến thức cần nhớ

* Khai báo object.
* Truy xuất dữ liệu:

```js
person.name
person["name"]
```

* Thêm / sửa / xóa thuộc tính.
* Object có thể **lồng nhau (nested object)**.

---

# 2. Array

## Array là gì?

* Array dùng để lưu **danh sách dữ liệu**.
* Truy cập phần tử thông qua **index** (bắt đầu từ 0).

Ví dụ:

```js
const colors = ["red", "green", "blue"];
console.log(colors[0]); // red
```

## Kiến thức cần nhớ

* Khai báo array.
* Truy xuất dữ liệu bằng index.
* Kết hợp array với vòng lặp để xử lý dữ liệu hàng loạt.

---

# 3. Function

## Function là gì?

* Function là khối code có thể tái sử dụng.
* Giúp tránh lặp code và dễ maintain.

Ví dụ:

```js
function greet(name) {
  return `Hello ${name}`;
}
```

## Kiến thức cần nhớ

* Khai báo function.
* Gọi function để thực thi.
* Function có thể nhận **tham số (parameter)**.

---

# 4. Scope (Phạm vi của biến)

## Block Scope

Biến khai báo trong `{}`:

* `var` → không bị giới hạn block.
* `let/const` → chỉ dùng trong block.

```js
if (true) {
  let name = "Luyen";
}

console.log(name); // Error
```

## Function Scope

Biến khai báo trong function chỉ truy cập được trong function.

```js
function test() {
  let age = 20;
}

console.log(age); // Error
```

## Global Scope

Biến khai báo ngoài block/function có thể truy cập toàn cục.

```js
let username = "Luyen";
```

### Key takeaway

* Ưu tiên dùng **let/const** thay vì `var`.
* Hạn chế dùng biến global để tránh bug khó debug.

---

# 5. break & continue

## break

* Dùng để **thoát hoàn toàn khỏi vòng lặp**.

Ví dụ:

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
}
```

## continue

* Dùng để **bỏ qua lần lặp hiện tại** và chuyển sang lần tiếp theo.

Ví dụ:

```js
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue;
}
```

### Khi nào dùng?

* `break` → khi đã tìm được kết quả.
* `continue` → khi muốn bỏ qua dữ liệu không hợp lệ.

---

# 6. Câu điều kiện nâng cao

## if...else

Dùng cho 2 trường hợp true / false.

```js
if (score >= 60) {
  console.log("Pass");
} else {
  console.log("Fail");
}
```

## if...else if

Dùng khi có nhiều điều kiện.

```js
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
}
```

## Ternary Operator

Viết ngắn gọn cho if...else đơn giản.

```js
const status = age >= 18
  ? "Adult"
  : "Child";
```

### Key takeaway

* Logic phức tạp → dùng `if...else`.
* Logic đơn giản → dùng `ternary operator`.

---

# 7. Vòng lặp nâng cao

## for...in

* Dùng để duyệt **object properties**.

```js
for (let key in person) {
  console.log(key);
}
```

> Không khuyến khích dùng `for...in` cho array.

## forEach

* Duyệt từng phần tử của array.
* Không dùng được `break` hoặc `continue`.

```js
numbers.forEach(num => {
  console.log(num);
});
```

### Key takeaway

* `for...in` → object.
* `forEach` → array.
* Cần `break/continue` → dùng `for` thường.

---

# 8. Utils Function

## String Utils

### trim()

Bỏ khoảng trắng.

```js
text.trim()
```

### toUpperCase() / toLowerCase()

Chuyển HOA ↔ thường.

```js
text.toUpperCase()
text.toLowerCase()
```

### includes()

Kiểm tra chuỗi con.

```js
text.includes("Hello")
```

### split()

Tách chuỗi.

```js
email.split("@")
```

### replace()

Thay thế chuỗi.

```js
text.replace("World", "JS")
```

### Key takeaway

* String utils giúp code ngắn và sạch hơn.
* Giảm việc viết logic thủ công.

---

# 9. Array Utils

## Thêm phần tử

```js
push()      // cuối
unshift()   // đầu
splice()    // giữa
```

## Xóa phần tử

```js
pop()       // cuối
shift()     // đầu
splice()    // vị trí bất kỳ
```

## Tìm kiếm

```js
find()      // phần tử đầu tiên
filter()    // tất cả phần tử hợp lệ
```

## Biến đổi mảng

```js
map()
```

## Sắp xếp

```js
sort((a, b) => a - b)
```

### Key takeaway

* `find()` → lấy 1 phần tử.
* `filter()` → lấy nhiều phần tử.
* `map()` → tạo array mới.
* `sort()` → cần callback để sort số đúng.

---

