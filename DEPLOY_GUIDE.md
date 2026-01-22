# 🚀 วิธี Deploy บน GitHub Pages (แนะนำ!)

## ทำไมต้อง GitHub Pages?
✅ **ฟรี 100%** - ไม่เสียเงินเลย
✅ **HTTPS** - ปลอดภัย, PWA ทำงานได้
✅ **เร็ว** - CDN ทั่วโลก
✅ **ง่าย** - ไม่ต้องตั้งค่า Server
✅ **อัปเดตง่าย** - Push ขึ้น Git เท่านั้น

---

## 📋 ขั้นตอนการ Deploy

### **ขั้นตอนที่ 1: สร้าง Repository บน GitHub**

1. ไปที่ https://github.com/new
2. ตั้งค่า:
   - **Repository name**: `material-requisition` (หรือชื่ออื่นที่ชอบ)
   - **Description**: ระบบเบิกจ่ายวัสดุ
   - **Public** ✅ (ต้อง Public ถึงจะใช้ GitHub Pages ฟรีได้)
   - **ไม่ต้องติ๊ก** README, .gitignore, license
3. กด **Create repository**

---

### **ขั้นตอนที่ 2: Push โค้ดขึ้น GitHub**

เปิด **PowerShell** หรือ **Git Bash** แล้วรันคำสั่ง:

```bash
# ไปที่โฟลเดอร์ app
cd "d:\Software\AI ของฉัน\New folder\stitch_เบิกจ่ายวัสดุ\stitch_เบิกจ่ายวัสดุ\app"

# เริ่มต้น Git (ถ้ายังไม่เคย)
git init

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit
git commit -m "Initial commit: Material Requisition System PWA"

# เปลี่ยน branch เป็น main
git branch -M main

# เชื่อมต่อกับ GitHub (เปลี่ยน your-username เป็นชื่อของคุณ)
git remote add origin https://github.com/your-username/material-requisition.git

# Push ขึ้น GitHub
git push -u origin main
```

**หมายเหตุ:** ถ้า Git ถามชื่อผู้ใช้/รหัสผ่าน:
- ใช้ **Personal Access Token** แทนรหัสผ่าน
- สร้างได้ที่: https://github.com/settings/tokens

---

### **ขั้นตอนที่ 3: เปิด GitHub Pages**

1. ไปที่ Repository ของคุณบน GitHub
2. คลิก **Settings** (บนขวา)
3. เลือก **Pages** (เมนูซ้ายมือ)
4. ตั้งค่า:
   - **Source**: Deploy from a branch
   - **Branch**: `main` 
   - **Folder**: `/ (root)`
5. กด **Save**

---

### **ขั้นตอนที่ 4: รอสักครู่...**

- GitHub จะ build ให้อัตโนมัติ (ประมาณ 1-2 นาที)
- รีเฟรชหน้า Settings → Pages
- จะเห็นข้อความ:
  ```
  Your site is live at https://your-username.github.io/material-requisition/
  ```

---

### **ขั้นตอนที่ 5: เปิดใช้งานบนมือถือ! 🎉**

1. **เปิด URL บนมือถือ:**
   ```
   https://your-username.github.io/material-requisition/
   ```

2. **จะเห็นปุ่ม "ติดตั้งแอป"** (ล่างสุด)

3. **กดติดตั้ง:**
   - Android: กดปุ่ม "ติดตั้งแอป" หรือ เมนู → "ติดตั้งแอป"
   - iOS: กด แชร์ (⬆️) → "เพิ่มที่หน้าจอ Home"

4. **ใช้งานเหมือน App จริง!** 📱

---

## 🔄 วิธีอัปเดตแอป

เมื่อแก้ไขโค้ด ต้องการอัปเดตบน GitHub Pages:

```bash
# ไปที่โฟลเดอร์ app
cd "d:\Software\AI ของฉัน\New folder\stitch_เบิกจ่ายวัสดุ\stitch_เบิกจ่ายวัสดุ\app"

# เพิ่มไฟล์ที่แก้ไข
git add .

# Commit
git commit -m "Update: เพิ่มฟีเจอร์ใหม่"

# Push
git push
```

รอ 1-2 นาที → รีเฟรชหน้าเว็บ → อัปเดตแล้ว! ✅

---

## 🎯 ตัวอย่าง URL ที่จะได้:

```
https://your-username.github.io/material-requisition/
```

**เปลี่ยน:**
- `your-username` → ชื่อ GitHub ของคุณ
- `material-requisition` → ชื่อ Repository ของคุณ

---

## 💡 เคล็ดลับ:

### **1. ใช้ Custom Domain (ถ้ามี):**
- Settings → Pages → Custom domain
- ใส่โดเมนของคุณ เช่น `app.yourcompany.com`

### **2. ตรวจสอบสถานะ Build:**
- ไปที่ tab **Actions** ใน Repository
- ดูว่า Deploy สำเร็จหรือไม่

### **3. แก้ปัญหา 404:**
- ตรวจสอบว่า Branch เป็น `main` และ Folder เป็น `/ (root)`
- ตรวจสอบว่าไฟล์ `index.html` อยู่ที่ root ของ repo

---

## 🆚 เปรียบเทียบวิธีอื่น:

| วิธี | ฟรี | HTTPS | PWA | ความเร็ว | ความยาก |
|------|-----|-------|-----|----------|----------|
| **GitHub Pages** | ✅ | ✅ | ✅ | ⚡⚡⚡ | ⭐ ง่าย |
| Vercel | ✅ | ✅ | ✅ | ⚡⚡⚡ | ⭐ ง่าย |
| Netlify | ✅ | ✅ | ✅ | ⚡⚡⚡ | ⭐ ง่าย |
| Local Server | ✅ | ❌ | ❌ | ⚡ | ⭐⭐ ยาก |

**สรุป:** GitHub Pages เหมาะที่สุดสำหรับโปรเจกต์นี้!

---

## 🐛 แก้ปัญหา:

### **ปัญหา: Git ไม่รู้จักคำสั่ง**
```bash
# ติดตั้ง Git
https://git-scm.com/download/win
```

### **ปัญหา: Push ไม่ได้ (Authentication failed)**
```bash
# ใช้ Personal Access Token แทนรหัสผ่าน
# สร้างที่: https://github.com/settings/tokens
# Scopes: repo (ทั้งหมด)
```

### **ปัญหา: หน้าเว็บขึ้น 404**
```bash
# ตรวจสอบ:
1. Branch ถูกต้องไหม (main)
2. มีไฟล์ index.html ไหม
3. รอ 2-3 นาทีแล้วรีเฟรช
```

---

## ✅ Checklist:

- [ ] สร้าง Repository บน GitHub
- [ ] Push โค้ดขึ้น GitHub
- [ ] เปิด GitHub Pages
- [ ] รอ Build เสร็จ (1-2 นาที)
- [ ] เปิด URL บนมือถือ
- [ ] กดปุ่ม "ติดตั้งแอป"
- [ ] ใช้งานได้! 🎉

---

**มีปัญหาตรงไหนบอกได้นะครับ ผมช่วยแก้ให้!** 😊
