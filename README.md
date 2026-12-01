# HARMONEY

แอปหารบิลกับเพื่อน ใช้หารค่าทริปและค่ากิน โค้ดแอปทั้งหมดอยู่ที่ `www/index.html` (ไฟล์เดียว แก้ไขได้ตรงๆ บน GitHub)

## เริ่มต้นกับ GitHub
```bash
git remote -v                      # ควรเห็น https://github.com/miska9/Harmoney.git
git push -u origin main
```
- แก้โค้ดบนเว็บ GitHub ได้เลย: เปิดไฟล์ `www/index.html` แล้วกดไอคอนดินสอ หรือกดปุ่ม `.` บนหน้า repo เพื่อเปิดตัวแก้ไข
- ออนไลน์ฟรีด้วย GitHub Pages: ไปที่ Settings → Pages → Source เลือก **GitHub Actions** ทุกครั้งที่ push เข้า `main` จะอัปเดตเว็บอัตโนมัติ (เปิดลิงก์บนมือถือแล้วเพิ่มลงหน้าจอโฮมเป็น PWA ได้)

---

# HARMONEY: คู่มือทำเป็นแอป iOS / Android

โปรเจกต์นี้ห่อเว็บแอปในโฟลเดอร์ `www/` ด้วย Capacitor ให้เป็นแอปจริง พร้อมใช้เป็น PWA ติดตั้งจากเบราว์เซอร์ได้ด้วย

## ทางลัด: ใช้งานบนมือถือทันที (PWA ไม่ต้องผ่านสโตร์)
1. นำโฟลเดอร์ `www/` ไปโฮสต์แบบ HTTPS ฟรี เช่น ลากโฟลเดอร์ไปวางที่ https://app.netlify.com/drop หรือใช้ GitHub Pages
2. เปิดลิงก์ที่ได้บนมือถือ
   - **iPhone (Safari):** ปุ่มแชร์ → เพิ่มไปยังหน้าจอโฮม
   - **Android (Chrome):** เมนู ⋮ → ติดตั้งแอป / เพิ่มลงหน้าจอหลัก
3. เปิดจากไอคอนบนหน้าจอโฮมได้เหมือนแอปทั่วไป และใช้ออฟไลน์ได้หลังเปิดครั้งแรก

## ทำเป็นแอปเนทีฟ (.apk / .aab / .ipa)

### สิ่งที่ต้องมี
- Node.js 20 ขึ้นไป
- Android: Android Studio
- iOS: เครื่อง Mac + Xcode (สร้างแอป iOS บน Windows หรือ Linux ไม่ได้)

### ขั้นตอน (ทำครั้งเดียว)
```bash
cd harmoney-app
npm install
npm install @capacitor/core @capacitor/android @capacitor/ios
npm install -D @capacitor/cli @capacitor/assets
npm run vendor            # คัดลอกไลบรารี QR ไว้ใช้ออฟไลน์
npx cap add android
npx cap add ios           # ทำบน Mac
npx capacitor-assets generate   # สร้างไอคอนและ splash จากโฟลเดอร์ assets/
npx cap sync
```

### Android
```bash
npx cap open android
```
ใน Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)** ได้ไฟล์ .apk ส่งให้เพื่อนติดตั้งทดสอบได้เลย
ถ้าจะขึ้น Google Play ให้เลือก **Generate Signed Bundle (AAB)** (ค่าสมัครนักพัฒนา Google Play ครั้งเดียว 25 ดอลลาร์)

### iOS (บน Mac)
```bash
npx cap open ios
```
ใน Xcode: เลือก Target "App" → Signing & Capabilities → เลือก Team (Apple ID) แล้วกด Run ลงเครื่องจริงได้ฟรีเพื่อทดสอบ (แอปหมดอายุทุก 7 วัน)
ถ้าจะส่ง TestFlight หรือ App Store ต้องสมัคร Apple Developer Program (99 ดอลลาร์ต่อปี) แล้วเลือก Product → Archive

### เมื่อแก้ไฟล์ใน `www/index.html`
```bash
npm run sync
```
แล้วกด Run หรือ Build ใหม่ใน Android Studio / Xcode

## ค่าที่ควรเปลี่ยนก่อนขึ้นสโตร์
- `capacitor.config.json`: `appId` (ตอนนี้ `com.harmoney.app`) ควรเปลี่ยนเป็นชื่อที่เป็นของคุณ และห้ามเปลี่ยนหลังขึ้นสโตร์แล้ว
- ไอคอน: แทนที่ `assets/icon.png` (1024x1024) และ `assets/splash.png` (2732x2732) แล้วรัน `npx capacitor-assets generate`
- ทั้งสองสโตร์ต้องมีลิงก์นโยบายความเป็นส่วนตัว (แอปนี้เก็บข้อมูลในเครื่องเท่านั้น ไม่ส่งออกไปเซิร์ฟเวอร์)

## ข้อควรรู้
- ข้อมูลทริปเก็บในเครื่องนั้นๆ เท่านั้น ยังไม่ซิงก์ข้ามเครื่องหรือแชร์ลิงก์ให้เพื่อน (ต้องมีเซิร์ฟเวอร์ เช่น Supabase ซึ่งเป็นขั้นต่อไป)
- ฟอนต์ Anuphan และ Prompt โหลดจากอินเทอร์เน็ต ถ้าออฟไลน์จะใช้ฟอนต์ของเครื่องแทน ถ้าอยากให้ฝังในแอป ติดตั้งแพ็กเกจ `@fontsource/anuphan` และ `@fontsource/prompt` แล้วคัดลอกไฟล์ฟอนต์มาไว้ใน `www/`
- แอปยังไม่ได้ทดสอบบนเครื่องจริงและยังไม่ได้ทดสอบสแกน QR PromptPay กับแอปธนาคารจริง ควรทดสอบก่อนปล่อยใช้
