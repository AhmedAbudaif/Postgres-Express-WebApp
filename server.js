const express = require('express');
const { Pool } = require('pg');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000; // تم تعديل البورت ليناسب الاستضافة

// ⚠️ --- إعداد اتصال PostgreSQL باستخدام متغيرات البيئة --- ⚠️
const pool = new Pool({
    // سيتم تعيين قيمة هذا المتغير لاحقاً في Render
    connectionString: process.env.DATABASE_URL, 
    ssl: {
        // هذا الإعداد ضروري للاتصال بقواعد البيانات على الاستضافة
        rejectUnauthorized: false
    }
});

pool.on('error', (err) => {
  console.error('❌ خطأ غير متوقع في اتصال PostgreSQL:', err);
  process.exit(1); 
});

// ... باقي الكود كما هو ...
// ... (نقاط النهاية والـ Middleware) ...

// --- تشغيل الخادم ---
app.listen(port, () => {
    console.log(`✅ Server listening at http://localhost:${port}`);
});