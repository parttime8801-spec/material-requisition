# ระบบเบิกจ่ายวัสดุ (Material Requisition System)

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![PWA](https://img.shields.io/badge/PWA-Ready-green.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

ระบบจัดการเบิกจ่ายวัสดุและอุปกรณ์ที่ทันสมัย พัฒนาด้วย HTML, CSS (Tailwind), และ JavaScript แบบ Progressive Web App (PWA)

🌐 **[Live Demo](https://your-username.github.io/material-requisition/)**

---

## ✨ Features

### 🎯 ฟีเจอร์หลัก
- **🔐 ระบบเข้าสู่ระบบ** - Authentication พร้อม Social Login
- **📦 เบิกวัสดุอุปกรณ์** - ระบบเบิกวัสดุพร้อมค้นหาและกรอง
- **📋 จัดการคลังวัสดุ** - เพิ่ม/แก้ไข/ลบวัสดุ
- **✅ อนุมัติการเบิกจ่าย** - ระบบอนุมัติ/ปฏิเสธคำขอ
- **📊 ประวัติการเบิกจ่าย** - ดูประวัติและติดตามสถานะ
- **📈 รายงานสรุป** - Dashboard และ Analytics
- **👥 จัดการผู้ใช้งาน** - User Management
- **📋 การปฏิบัติงาน** - Task Management
- **⚙️ ตั้งค่า** - Theme Switcher, Notifications

### 🎨 UI/UX Features
- **🌓 Dark Mode** - รองรับโหมดมืด/สว่าง
- **📱 Responsive Design** - ใช้งานได้ทั้งมือถือและคอมพิวเตอร์
- **🎭 Modern UI** - ดีไซน์สวยงาม ทันสมัย
- **⚡ Fast Performance** - โหลดเร็ว ใช้งานลื่นไหล
- **💾 Offline Support** - ใช้งานได้แม้ไม่มีอินเทอร์เน็ต (PWA)
- **📲 Installable** - ติดตั้งเป็น App บนมือถือได้

---

## 🚀 Quick Start

### วิธีที่ 1: เปิดใช้งานออนไลน์ (แนะนำ)

เปิด Browser แล้วไปที่:
```
https://your-username.github.io/material-requisition/
```

### วิธีที่ 2: รันบน Local

```bash
# Clone repository
git clone https://github.com/your-username/material-requisition.git
cd material-requisition

# เปิด Server
python -m http.server 8000
# หรือ
npx serve

# เปิด Browser
http://localhost:8000
```

---

## 📱 ติดตั้งเป็น PWA

### บน Android (Chrome):
1. เปิดแอปใน Chrome
2. กดปุ่ม **"ติดตั้งแอป"** (ล่างสุด)
3. หรือกด เมนู (⋮) → "ติดตั้งแอป"
4. ยืนยัน → เสร็จ! 🎉

### บน iOS (Safari):
1. เปิดแอปใน Safari
2. กดปุ่ม **แชร์** (⬆️)
3. เลือก **"เพิ่มที่หน้าจอ Home"**
4. ตั้งชื่อ → เพิ่ม → เสร็จ! 🎉

### บน Desktop (Chrome/Edge):
1. เปิดแอปใน Browser
2. มองหาไอคอน **ติดตั้ง** (⊕) ใน Address Bar
3. คลิก → ติดตั้ง → เสร็จ! 🎉

---

## 📁 โครงสร้างโปรเจกต์

```
material-requisition/
├── index.html          # หน้าแรก/Dashboard
├── login.html          # หน้าเข้าสู่ระบบ
├── requisition.html    # หน้าเบิกวัสดุ
├── inventory.html      # หน้าจัดการคลังวัสดุ
├── approval.html       # หน้าอนุมัติ
├── history.html        # หน้าประวัติ
├── tasks.html          # หน้าการปฏิบัติงาน
├── reports.html        # หน้ารายงาน
├── users.html          # หน้าจัดการผู้ใช้
├── settings.html       # หน้าตั้งค่า
├── app.js             # JavaScript หลัก
├── sw.js              # Service Worker
├── manifest.json      # PWA Manifest
└── README.md          # เอกสารนี้
```

---

## 🎯 การใช้งาน

### 1. เข้าสู่ระบบ
- เปิดแอปที่ `login.html`
- กรอก Username และ Password (ใดๆ ก็ได้สำหรับ Demo)
- หรือใช้ Social Login

### 2. เบิกวัสดุ
- ไปที่หน้า "เบิกวัสดุอุปกรณ์"
- ค้นหาหรือกรองวัสดุตามหมวดหมู่
- เลือกจำนวนที่ต้องการ
- กดยืนยันการเบิก

### 3. จัดการคลังวัสดุ
- ไปที่หน้า "คลังวัสดุ"
- กดปุ่ม + เพื่อเพิ่มวัสดุใหม่
- กดปุ่มแก้ไข (✏️) เพื่อแก้ไข
- กดปุ่มลบ (🗑️) เพื่อลบ

### 4. ปรับแต่งธีม
- ไปที่หน้า "ตั้งค่า"
- เลือกธีมที่ต้องการ (สว่าง, มืด, อัตโนมัติ)

---

## 💾 การจัดเก็บข้อมูล

แอปใช้ **LocalStorage** ในการจัดเก็บข้อมูล:
- `theme` - ธีมที่เลือก
- `isLoggedIn` - สถานะการเข้าสู่ระบบ
- `username` - ชื่อผู้ใช้
- `cart` - รายการที่เลือก
- `history` - ประวัติการเบิกจ่าย
- `inventory` - ข้อมูลวัสดุในคลัง

---

## 🛠️ เทคโนโลยีที่ใช้

- **HTML5** - โครงสร้างหน้าเว็บ
- **Tailwind CSS** - Styling และ Design System
- **JavaScript (Vanilla)** - Logic และ Interactivity
- **Material Symbols** - Icons
- **PWA** - Progressive Web App
- **LocalStorage** - Data Persistence

---

## 🎨 Color Palette

```css
Primary: #135bec (Blue)
Background Light: #f6f6f8
Background Dark: #101622
Surface Dark: #1c2333
```

---

## 🌐 Deploy บน GitHub Pages

### ขั้นตอน:

1. **สร้าง Repository บน GitHub:**
   - ไปที่ https://github.com/new
   - ตั้งชื่อ: `material-requisition`
   - Public
   - Create repository

2. **Push โค้ดขึ้น GitHub:**
   ```bash
   cd "d:\Software\AI ของฉัน\New folder\stitch_เบิกจ่ายวัสดุ\stitch_เบิกจ่ายวัสดุ\app"
   
   git init
   git add .
   git commit -m "Initial commit: Material Requisition System"
   git branch -M main
   git remote add origin https://github.com/your-username/material-requisition.git
   git push -u origin main
   ```

3. **เปิด GitHub Pages:**
   - ไปที่ Repository Settings
   - เลือก Pages (ซ้ายมือ)
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

4. **รอสักครู่...**
   - GitHub จะ build ให้อัตโนมัติ
   - เสร็จแล้วจะได้ URL: `https://your-username.github.io/material-requisition/`

5. **เปิดใช้งาน:**
   - เปิด URL บนมือถือ
   - กดปุ่ม "ติดตั้งแอป"
   - ใช้งานได้เลย! 🎉

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Mobile Browsers (iOS Safari, Chrome Mobile)

---

## 🔮 Future Enhancements

- [ ] Backend Integration (API)
- [ ] Database Connection
- [ ] Real-time Notifications
- [ ] QR Code Scanning
- [ ] Export Reports (PDF, Excel)
- [ ] Multi-language Support
- [ ] Role-based Access Control
- [ ] Email Notifications
- [ ] Barcode Scanner

---

## 📄 License

MIT License - ใช้งานได้อย่างอิสระ

---

## 👨‍💻 Developer

พัฒนาโดย AI Assistant สำหรับโปรเจกต์ระบบเบิกจ่ายวัสดุ

---

## 🙏 Credits

- **Design Inspiration**: Stitch by Google
- **Icons**: Material Symbols by Google
- **Fonts**: Public Sans, Noto Sans Thai
- **CSS Framework**: Tailwind CSS

---

## 📞 Support

หากมีปัญหาหรือข้อสงสัย:
- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/material-requisition/issues)

---

**สนุกกับการใช้งาน! 🎉**
