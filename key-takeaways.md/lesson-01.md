# Lesson 01 - Getting Started with Playwright

## 1. Playwright là gì?

* Framework automation testing do **Microsoft** phát triển.
* Tiền thân là **Puppeteer**.
* Hỗ trợ test trên nhiều browser:

  * Chrome
  * Edge
  * Firefox
  * Safari

## 2. Ưu điểm của Playwright

* **Cross-browser**: chạy trên nhiều trình duyệt.
* **Cross-platform**: hỗ trợ Windows, Linux, macOS.
* **Auto waiting & auto retry assertion**: giảm flaky test.
* **Report chi tiết**: dễ debug khi test fail.

## 3. Setup môi trường

Khởi tạo Playwright project:

```bash
npm init playwright@latest
```

Cấu hình Git:

```bash
git config --global user.name "test 01 - <your-name>"
git config --global user.email "your-email"
```
# 4. Đưa source code lên GitHub

## Mục đích

* Backup source code online.
* Theo dõi lịch sử thay đổi bằng Git.

## Quy trình cơ bản

### 4.1. Khởi tạo Git trong project

```bash
git init
```

### 4.2. Kiểm tra trạng thái file

```bash
git status
```

### 4.3. Add source code

```bash
git add .
```

### 4.4. Commit code

```bash
git commit -m "Initial project setup"
```

### 4.5. Kết nối GitHub repository

```bash
git remote add origin <repository-url>
```

Ví dụ:

```bash
git remote add origin https://github.com/username/bba-test01.git
```

### 4.6. Push code lên GitHub

```bash
git push -u origin main
```


