# Ordna - بناء ملف APK

## المتطلبات (مرة واحدة)
1. Node.js 20 أو أحدث: https://nodejs.org
2. Android Studio: https://developer.android.com/studio

## الخطوات
1. فك الضغط عن المجلد.
2. افتح الـ Terminal داخل المجلد ونفّذ:
       npm install
       npx cap sync android
       npx cap open android
3. بيفتح Android Studio. استنى لحد ما يخلّص "Gradle Sync" (شريط التحميل تحت).
4. من القائمة: Build ← Build Bundle(s) / APK(s) ← Build APK(s).
5. لما يظهر إشعار "APK(s) generated successfully" اضغط Locate.
   الملف هيكون في:
       android/app/build/outputs/apk/debug/app-debug.apk
6. ابعتو للتلفون وثبّتو (فعّل "التثبيت من مصادر غير معروفة" لو طلب).

## تعديل التطبيق بعدين
عدّل الملف www/index.html، وبعدين نفّذ:  npx cap sync android
وابنِ الـ APK تاني.
