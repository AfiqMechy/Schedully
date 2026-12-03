/**
 * Schedully i18n Comprehensive Localization Engine (100% Full App Integration)
 * Supports 12 Languages:
 * - en: English
 * - ja: 日本語 (Japanese / JP)
 * - ms: Bahasa Melayu (Malaysia / MY)
 * - id: Bahasa Indonesia (Indonesia / ID)
 * - hi: हिन्दी (Hindi / India / IN)
 * - ko: 한국어 (Korean / KR)
 * - zh-cn: 简体中文 (Simplified Chinese / CN)
 * - zh-tw: 繁體中文 (Traditional Chinese / TW)
 * - fr: Français (French / FR)
 * - es: Español (Spanish / ES)
 * - th: ภาษาไทย (Thai / TH)
 * - ar: العربية (Arabic / AR - RTL)
 */
(function() {
const langsMeta = {
  en: {
    name: 'ENGLISH',
    nativeSub: 'English',
    locale: 'en-US',
    dir: 'ltr',
    days: { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun' },
    daysShort: { Mon: 'M', Tue: 'T', Wed: 'W', Thu: 'T', Fri: 'F', Sat: 'S', Sun: 'S' },
    daysFull: { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' },
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  },
  ja: {
    name: '日本語',
    nativeSub: 'Japanese',
    locale: 'ja-JP',
    dir: 'ltr',
    days: { Mon: '月', Tue: '火', Wed: '水', Thu: '木', Fri: '金', Sat: '土', Sun: '日' },
    daysShort: { Mon: '月', Tue: '火', Wed: '水', Thu: '木', Fri: '金', Sat: '土', Sun: '日' },
    daysFull: { Mon: '月曜日', Tue: '火曜日', Wed: '水曜日', Thu: '木曜日', Fri: '金曜日', Sat: '土曜日', Sun: '日曜日' },
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  },
  ms: {
    name: 'BAHASA MELAYU',
    nativeSub: 'Malay (Malaysia)',
    locale: 'ms-MY',
    dir: 'ltr',
    days: { Mon: 'Isn', Tue: 'Sel', Wed: 'Rab', Thu: 'Kha', Fri: 'Jum', Sat: 'Sab', Sun: 'Ahd' },
    daysShort: { Mon: 'I', Tue: 'S', Wed: 'R', Thu: 'K', Fri: 'J', Sat: 'S', Sun: 'A' },
    daysFull: { Mon: 'Isnin', Tue: 'Selasa', Wed: 'Rabu', Thu: 'Khamis', Fri: 'Jumaat', Sat: 'Sabtu', Sun: 'Ahad' },
    months: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember']
  },
  id: {
    name: 'BAHASA INDONESIA',
    nativeSub: 'Indonesian',
    locale: 'id-ID',
    dir: 'ltr',
    days: { Mon: 'Sen', Tue: 'Sel', Wed: 'Rab', Thu: 'Kam', Fri: 'Jum', Sat: 'Sab', Sun: 'Min' },
    daysShort: { Mon: 'S', Tue: 'S', Wed: 'R', Thu: 'K', Fri: 'J', Sat: 'S', Sun: 'M' },
    daysFull: { Mon: 'Senin', Tue: 'Selasa', Wed: 'Rabu', Thu: 'Kamis', Fri: 'Jumat', Sat: 'Sabtu', Sun: 'Minggu' },
    months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
  },
  hi: {
    name: 'हिन्दी',
    nativeSub: 'Hindi (India)',
    locale: 'hi-IN',
    dir: 'ltr',
    days: { Mon: 'सोम', Tue: 'मंगल', Wed: 'बुध', Thu: 'गुरु', Fri: 'शुक्र', Sat: 'शनि', Sun: 'रवि' },
    daysShort: { Mon: 'सो', Tue: 'मं', Wed: 'बु', Thu: 'गु', Fri: 'शु', Sat: 'श', Sun: 'र' },
    daysFull: { Mon: 'सोमवार', Tue: 'मंगलवार', Wed: 'बुधवार', Thu: 'गुरुवार', Fri: 'शुक्रवार', Sat: 'शनिवार', Sun: 'रविवार' },
    months: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर']
  },
  ko: {
    name: '한국어',
    nativeSub: 'Korean',
    locale: 'ko-KR',
    dir: 'ltr',
    days: { Mon: '월', Tue: '화', Wed: '수', Thu: '목', Fri: '금', Sat: '토', Sun: '일' },
    daysShort: { Mon: '월', Tue: '화', Wed: '수', Thu: '목', Fri: '금', Sat: '토', Sun: '일' },
    daysFull: { Mon: '월요일', Tue: '화요일', Wed: '수요일', Thu: '목요일', Fri: '금요일', Sat: '토요일', Sun: '일요일' },
    months: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
  },
  'zh-cn': {
    name: '简体中文',
    nativeSub: 'Simplified Chinese',
    locale: 'zh-CN',
    dir: 'ltr',
    days: { Mon: '周一', Tue: '周二', Wed: '周三', Thu: '周四', Fri: '周五', Sat: '周六', Sun: '周日' },
    daysShort: { Mon: '一', Tue: '二', Wed: '三', Thu: '四', Fri: '五', Sat: '六', Sun: '日' },
    daysFull: { Mon: '星期一', Tue: '星期二', Wed: '星期三', Thu: '星期四', Fri: '星期五', Sat: '星期六', Sun: '星期日' },
    months: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  },
  'zh-tw': {
    name: '繁體中文',
    nativeSub: 'Traditional Chinese',
    locale: 'zh-TW',
    dir: 'ltr',
    days: { Mon: '週一', Tue: '週二', Wed: '週三', Thu: '週四', Fri: '週五', Sat: '週六', Sun: '週日' },
    daysShort: { Mon: '一', Tue: '二', Wed: '三', Thu: '四', Fri: '五', Sat: '六', Sun: '日' },
    daysFull: { Mon: '星期一', Tue: '星期二', Wed: '星期三', Thu: '星期四', Fri: '星期五', Sat: '星期六', Sun: '星期日' },
    months: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  },
  fr: {
    name: 'FRANÇAIS',
    nativeSub: 'French',
    locale: 'fr-FR',
    dir: 'ltr',
    days: { Mon: 'Lun', Tue: 'Mar', Wed: 'Mer', Thu: 'Jeu', Fri: 'Ven', Sat: 'Sam', Sun: 'Dim' },
    daysShort: { Mon: 'L', Tue: 'M', Wed: 'M', Thu: 'J', Fri: 'V', Sat: 'S', Sun: 'D' },
    daysFull: { Mon: 'Lundi', Tue: 'Mardi', Wed: 'Mercredi', Thu: 'Jeudi', Fri: 'Vendredi', Sat: 'Samedi', Sun: 'Dimanche' },
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
  },
  es: {
    name: 'ESPAÑOL',
    nativeSub: 'Spanish',
    locale: 'es-ES',
    dir: 'ltr',
    days: { Mon: 'Lun', Tue: 'Mar', Wed: 'Mié', Thu: 'Jue', Fri: 'Vie', Sat: 'Sáb', Sun: 'Dom' },
    daysShort: { Mon: 'L', Tue: 'M', Wed: 'X', Thu: 'J', Fri: 'V', Sat: 'S', Sun: 'D' },
    daysFull: { Mon: 'Lunes', Tue: 'Martes', Wed: 'Miércoles', Thu: 'Jueves', Fri: 'Viernes', Sat: 'Sábado', Sun: 'Domingo' },
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  },
  th: {
    name: 'ภาษาไทย',
    nativeSub: 'Thai',
    locale: 'th-TH',
    dir: 'ltr',
    days: { Mon: 'จ.', Tue: 'อ.', Wed: 'พ.', Thu: 'พฤ.', Fri: 'ศ.', Sat: 'ส.', Sun: 'อา.' },
    daysShort: { Mon: 'จ', Tue: 'อ', Wed: 'พ', Thu: 'พฤ', Fri: 'ศ', Sat: 'ส', Sun: 'อา' },
    daysFull: { Mon: 'วันจันทร์', Tue: 'วันอังคาร', Wed: 'วันพุธ', Thu: 'วันพฤหัสบดี', Fri: 'วันศุกร์', Sat: 'วันเสาร์', Sun: 'วันอาทิตย์' },
    months: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
  },
  ar: {
    name: 'العربية',
    nativeSub: 'Arabic',
    locale: 'ar-SA',
    dir: 'rtl',
    days: { Mon: 'الإثنين', Tue: 'الثلاثاء', Wed: 'الأربعاء', Thu: 'الخميس', Fri: 'الجمعة', Sat: 'السبت', Sun: 'الأحد' },
    daysShort: { Mon: 'ن', Tue: 'ث', Wed: 'ر', Thu: 'خ', Fri: 'ج', Sat: 'س', Sun: 'ح' },
    daysFull: { Mon: 'يوم الإثنين', Tue: 'يوم الثلاثاء', Wed: 'يوم الأربعاء', Thu: 'يوم الخميس', Fri: 'يوم الجمعة', Sat: 'يوم السبت', Sun: 'يوم الأحد' },
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  }
};

// Format: key: [en, ja, ms, id, hi, ko, zh-cn, zh-tw, fr, es, th, ar]
const ORDER = ['en', 'ja', 'ms', 'id', 'hi', 'ko', 'zh-cn', 'zh-tw', 'fr', 'es', 'th', 'ar'];

const DICT = {
  // Core Navigation & Header
  makeSchedule: [
    'MAKE YOUR SCHEDULE', 'あなたの時間割を作成', 'BINA JADUAL ANDA', 'BUAT JADWAL ANDA',
    'अपना शेड्यूल बनाएं', '나만의 시간표 만들기', '制作你的专属课表', '製作你的專屬課表',
    'CRÉEZ VOTRE HORAIRE', 'CREA TU HORARIO', 'สร้างตารางเรียนของคุณ', 'صمّم جدولك الدراسي'
  ],
  menu: [
    'Menu', 'メニュー', 'Menu', 'Menu',
    'मेनू', '메뉴', '菜单', '選單',
    'Menu', 'Menú', 'เมนู', 'القائمة'
  ],
  closeMenu: [
    'Close Menu', 'メニューを閉じる', 'Tutup Menu', 'Tutup Menu',
    'मेनू बंद करें', '메뉴 닫기', '关闭菜单', '關閉選單',
    'Fermer le menu', 'Cerrar menú', 'ปิดเมนู', 'إغلاق القائمة'
  ],
  collapseSidebar: [
    'Collapse Sidebar', 'サイドバーを折りたたむ', 'Tutup Bar Sisi', 'Tutup Bilah Sisi',
    'साइडबार बंद करें', '사이드바 접기', '收起侧边栏', '收合側邊欄',
    'Réduire le panneau', 'Contraer barra lateral', 'พับแถบด้านข้าง', 'طي الشريط الجانبي'
  ],
  import: [
    'Import', 'インポート', 'Import', 'Impor',
    'आयात करें', '가져오기', '导入', '匯入',
    'Importer', 'Importar', 'นำเข้า', 'استيراد'
  ],
  export: [
    'Export', 'エクスポート', 'Eksport', 'Ekspor',
    'निर्यात करें', '내보내기', '导出', '匯出',
    'Exporter', 'Exportar', 'ส่งออก', 'تصدير'
  ],
  schedule: [
    'Schedule', '時間割', 'Jadual', 'Jadwal',
    'शेड्यूल', '시간표', '课表', '課表',
    'Horaire', 'Horario', 'ตารางเรียน', 'الجدول'
  ],
  scheduleList: [
    'Schedule', '授業リスト', 'Senarai Jadual', 'Daftar Jadwal',
    'शेड्यूल सूची', '시간표 목록', '课程清单', '課程清單',
    'Liste des cours', 'Lista de Horarios', 'รายการวิชา', 'قائمة الجدول'
  ],
  login: [
    'Login', 'ログイン', 'Log Masuk', 'Masuk',
    'लॉग इन', '로그인', '登录', '登入',
    'Connexion', 'Iniciar Sesión', 'เข้าสู่ระบบ', 'دخول'
  ],
  profile: [
    'Profile', 'プロフィール', 'Profil', 'Profil',
    'प्रोफ़ाइल', '프로필', '个人资料', '個人資料',
    'Profil', 'Perfil', 'โปรไฟล์', 'الملف الشخصي'
  ],
  account: [
    'Account', 'アカウント', 'Akaun', 'Akun',
    'खाता', '계정', '账户', '帳戶',
    'Compte', 'Cuenta', 'บัญชี', 'الحساب'
  ],
  googleAccount: [
    'Google Account', 'Googleアカウント', 'Akaun Google', 'Akun Google',
    'Google खाता', 'Google 계정', 'Google 账户', 'Google 帳戶',
    'Compte Google', 'Cuenta de Google', 'บัญชี Google', 'حساب Google'
  ],
  signInProvider: [
    'Sign In Provider', 'サインイン方法', 'Penyedia Log Masuk', 'Metode Masuk',
    'साइन इन माध्यम', '로그인 옵션', '登录方式', '登入方式',
    'Fournisseur de connexion', 'Método de acceso', 'วิธีเข้าสู่ระบบ', 'مزود تسجيل الدخول'
  ],
  continueGoogle: [
    'Continue with Google', 'Googleで続ける', 'Teruskan dengan Google', 'Lanjutkan dengan Google',
    'Google के साथ जारी रखें', 'Google 계정으로 계속', '使用 Google 登录', '使用 Google 登入',
    'Continuer avec Google', 'Continuar con Google', 'ดำเนินการต่อด้วย Google', 'المتابعة باستخدام Google'
  ],
  accountSettings: [
    'Account Settings', 'アカウント設定', 'Tetapan Akaun', 'Pengaturan Akun',
    'खाता सेटिंग्स', '계정 설정', '账户设置', '帳戶設定',
    'Paramètres du compte', 'Ajustes de cuenta', 'ตั้งค่าบัญชี', 'إعدادات الحساب'
  ],
  resetCloudData: [
    'Reset Cloud Data', 'クラウドデータを初期化', 'Tetap Semula Data Awan', 'Atur Ulang Data Cloud',
    'क्लाउड डेटा रीसेट करें', '클라우드 데이터 초기화', '重置云端数据', '重設雲端資料',
    'Réinitialiser le cloud', 'Restablecer nube', 'รีเซ็ตข้อมูลคลาวด์', 'إعادة ضبط بيانات السحابة'
  ],
  resetDesc: [
    'Restore fresh schedule', '初期状態にリセット', 'Pulihkan jadual asal', 'Kembalikan ke jadwal awal',
    'नया डिफ़ॉल्ट शेड्यूल बहाल करें', '기본 시간표로 초기화', '恢复为默认课表', '還原為預設課表',
    'Restaurer l’horaire initial', 'Restaurar horario inicial', 'คืนค่าตารางเริ่มต้นใหม่', 'استعادة الجدول الافتراضي'
  ],
  signOut: [
    'Sign Out', 'ログアウト', 'Log Keluar', 'Keluar',
    'साइन आउट', '로그아웃', '退出登录', '登出',
    'Se déconnecter', 'Cerrar Sesión', 'ออกจากระบบ', 'تسجيل الخروج'
  ],
  signOutDesc: [
    'Log out of account', 'アカウントからサインアウト', 'Keluar dari akaun anda', 'Keluar dari akun Anda',
    'अपने खाते से लॉग आउट करें', '계정에서 로그아웃', '退出当前账户', '登出目前帳戶',
    'Fermer la session', 'Salir de su cuenta', 'ออกจากบัญชีของคุณ', 'الخروج من حسابك'
  ],
  userDefault: [
    'User', 'ユーザー', 'Pengguna', 'Pengguna',
    'उपयोगकर्ता', '사용자', '用户', '使用者',
    'Utilisateur', 'Usuario', 'ผู้ใช้', 'مستخدم'
  ],
  onlineStatus: [
    'Online', 'オンライン', 'Dalam Talian', 'Online',
    'ऑनलाइन', '온라인', '在线', '在線',
    'En ligne', 'En línea', 'ออนไลน์', 'متصل'
  ],
  cloudSavedTitle: [
    'Saved to Cloud', 'クラウド保存済み', 'Disimpan ke Awan', 'Tersimpan di Cloud',
    'क्लाउड में सहेजा गया', '클라우드에 저장됨', '已保存至云端', '已儲存至雲端',
    'Enregistré dans le cloud', 'Guardado en la nube', 'บันทึกบนคลาวด์แล้ว', 'محفوظ في السحابة'
  ],
  cloudSavingTitle: [
    'Saving to Cloud...', 'クラウドに保存中...', 'Menyimpan ke Awan...', 'Menyimpan ke Cloud...',
    'क्लाउड में सहेजा जा रहा है...', '클라우드에 저장 중...', '正在同步至云端...', '正在同步至雲端...',
    'Synchronisation...', 'Guardando en la nube...', 'กำลังซิงค์ขึ้นคลาวด์...', 'جارٍ الحفظ في السحابة...'
  ],
  cloudOfflineTitle: [
    'Saved Offline', 'オフライン保存済み', 'Disimpan Luar Talian', 'Tersimpan Offline',
    'ऑफ़लाइन सहेजा गया', '오프라인 저장됨', '已离线保存', '已離線儲存',
    'Enregistré hors ligne', 'Guardado sin conexión', 'บันทึกแบบออฟไลน์แล้ว', 'محفوظ دون اتصال'
  ],
  cloudRetryTitle: [
    'Tap to Retry Sync', 'タップして再同期', 'Ketik untuk Cuba Semula', 'Ketuk untuk Sinkron Ulang',
    'पुनः सिंक करने के लिए टैप करें', '탭하여 다시 동기화', '点击重新同步', '點擊重新同步',
    'Appuyer pour synchroniser', 'Toca para reintentar', 'แตะเพื่อซิงค์อีกครั้ง', 'اضغط لإعادة المزامنة'
  ],
  cloudAutoSyncDesc: [
    'Auto-saved seamlessly', 'すべての変更を自動同期', 'Disimpan secara automatik', 'Tersimpan otomatis',
    'स्वचालित रूप से सहेजा गया', '모든 변경사항 자동 저장', '所有修改均自动实时同步', '所有修改均自動即時同步',
    'Synchronisation automatique', 'Sincronización automática', 'ซิงค์อัตโนมัติทุกการแก้ไข', 'يتم الحفظ تلقائياً'
  ],
  cloudOfflineDesc: [
    'Will sync when online', 'オンライン復帰時に自動同期', 'Akan disegerak bila dalam talian', 'Akan sinkron saat online',
    'ऑनलाइन होने पर सिंक होगा', '온라인 연결 시 자동 동기화', '联网后将自动同步至云端', '連網後將自動同步至雲端',
    'Sync auto dès reconnexion', 'Se sincronizará al conectar', 'จะซิงค์อัตโนมัติเมื่อต่อเน็ต', 'ستتم المزامنة عند الاتصال'
  ],

  // Import & Export Popovers
  importScheduleSub: [
    'CSV / PNG / ICS', 'CSV / 画像 / ICS', 'CSV / PNG / ICS', 'CSV / PNG / ICS',
    'CSV / PNG / ICS', 'CSV / 이미지 / ICS', 'CSV / 图片 / ICS', 'CSV / 圖片 / ICS',
    'CSV / Image / ICS', 'CSV / PNG / ICS', 'CSV / รูปภาพ / ICS', 'CSV / صورة / ICS'
  ],
  wallpaperSub: [
    'Image / Photo', '画像・写真', 'Gambar / Foto', 'Gambar / Foto',
    'छवि / फ़ोटो', '이미지 / 사진', '图片 / 照片', '圖片 / 照片',
    'Image / Photo', 'Imagen / Foto', 'รูปภาพ / ภาพถ่าย', 'صورة / خلفية'
  ],
  fontSub: [
    'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF',
    'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF',
    'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF', 'TTF / OTF / WOFF'
  ],
  downloadImage: [
    'Download Image', '壁紙画像を保存', 'Muat Turun Gambar', 'Unduh Gambar',
    'छवि डाउनलोड करें', '배경화면 저장', '下载壁纸图片', '下載桌布圖片',
    'Télécharger l’image', 'Descargar Imagen', 'ดาวน์โหลดรูปภาพ', 'تنزيل الصورة'
  ],
  downloadImageSub: [
    'Save as wallpaper PNG', '高画質PNG壁紙として保存', 'Simpan sebagai PNG kertas dinding', 'Simpan sebagai PNG wallpaper',
    'वॉलपेपर PNG के रूप में सहेजें', '고화질 배경화면 PNG로 저장', '保存为高清锁屏壁纸 PNG', '儲存為高畫質桌布 PNG',
    'Enregistrer en PNG fond d’écran', 'Guardar como fondo PNG', 'บันทึกเป็นวอลเปเปอร์ PNG', 'حفظ كخلفية شاشة PNG'
  ],
  exportIcs: [
    'Calendar (.ics)', 'カレンダー (.ics)', 'Kalendar (.ics)', 'Kalender (.ics)',
    'कैलेंडर (.ics)', '캘린더 (.ics)', '日历 (.ics)', '日曆 (.ics)',
    'Calendrier (.ics)', 'Calendario (.ics)', 'ปฏิทิน (.ics)', 'التقويم (.ics)'
  ],
  exportIcsSub: [
    'Sync to Google / Apple', 'Google・Appleカレンダー同期', 'Segerak ke Google / Apple', 'Sinkron ke Google / Apple',
    'Google / Apple से सिंक करें', 'Google / Apple 캘린더 연동', '同步至 Google / 苹果日历', '同步至 Google / Apple 日曆',
    'Sync Google / Apple Calendar', 'Sincronizar Google / Apple', 'ซิงค์กับ Google / Apple', 'مزامنة مع Google / Apple'
  ],
  exportCsv: [
    'Export CSV', 'CSVをエクスポート', 'Eksport CSV', 'Ekspor CSV',
    'CSV निर्यात करें', 'CSV 내보내기', '导出 CSV', '匯出 CSV',
    'Exporter CSV', 'Exportar CSV', 'ส่งออก CSV', 'تصدير CSV'
  ],
  exportCsvSub: [
    'Spreadsheet format', '表計算ソフト形式', 'Format hamparan jadual', 'Format spreadsheet',
    'स्प्रेडशीट प्रारूप', '스프레드시트 형식', '电子表格格式', '試算表格式',
    'Format tableur', 'Formato de hoja de cálculo', 'รูปแบบตารางสเปรดชีต', 'تنسيق جدول بيانات'
  ],
  savePdf: [
    'Save as PDF', 'PDFとして保存', 'Simpan sebagai PDF', 'Simpan sebagai PDF',
    'PDF के रूप में सहेजें', 'PDF로 저장', '保存为 PDF', '儲存為 PDF',
    'Enregistrer en PDF', 'Guardar como PDF', 'บันทึกเป็น PDF', 'حفظ بصيغة PDF'
  ],
  savePdfSub: [
    'Print-ready document', '印刷対応ドキュメント', 'Dokumen sedia cetak', 'Dokumen siap cetak',
    'प्रिंट के लिए तैयार दस्तावेज़', '인쇄용 문서', '适合打印的文档', '適合列印的文件',
    'Document prêt à imprimer', 'Documento listo para imprimir', 'เอกสารพร้อมพิมพ์', 'مستند جاهز للطباعة'
  ],

  // Left Sidebar (Creator & Why Schedully)
  creatorRole: [
    'Creator of Schedully', 'Schedully 開発者', 'Pencipta Schedully', 'Pembuat Schedully',
    'Schedully के निर्माता', 'Schedully 제작자', 'Schedully 创作者', 'Schedully 創作者',
    'Créateur de Schedully', 'Creador de Schedully', 'ผู้สร้าง Schedully', 'مبتكر Schedully'
  ],
  creatorBio: [
    'Mechanical Engineering student passionate about clean aesthetic design, productivity, and seamless schedule management.',
    '洗練されたデザイン、生産性向上、そしてスムーズな時間割管理に情熱を注ぐ機械工学専攻の学生。',
    'Pelajar Kejuruteraan Mekanikal yang meminati reka bentuk estetik bersih, produktiviti dan pengurusan jadual yang lancar.',
    'Mahasiswa Teknik Mesin yang antusias dengan desain estetis bersih, produktivitas, dan manajemen jadwal yang praktis.',
    'मैकेनिकल इंजीनियरिंग छात्र, जिसे स्वच्छ एस्थेटिक डिज़ाइन, उत्पादकता और सहज शेड्यूल प्रबंधन का जुनून है।',
    '깔끔한 감성 디자인, 생산성, 편리한 시간표 관리에 열정을 가진 기계공학과 학생입니다.',
    '热爱简洁美学设计、高效生产力与流畅课表体验的机械工程专业学生。',
    '熱愛簡潔美學設計、高效生產力與流暢課表體驗的機械工程系學生。',
    'Étudiant en génie mécanique passionné par le design épuré, la productivité et la gestion fluide des horaires.',
    'Estudiante de Ingeniería Mecánica apasionado por el diseño estético limpio, la productividad y la gestión de horarios.',
    'นักศึกษาวิศวกรรมเครื่องกลผู้หลงใหลในการออกแบบที่สะอาดตา ประสิทธิภาพการทำงาน และการจัดตารางเรียนที่ราบรื่น',
    'طالب هندسة ميكانيكية شغوف بالتصميم الجمالي النظيف والإنتاجية وإدارة الجداول بسلاسة.'
  ],
  whySchedully: [
    'Why Schedully?', 'Schedullyの特徴', 'Mengapa Schedully?', 'Mengapa Schedully?',
    'Schedully क्यों?', '왜 Schedully인가요?', '为什么选择 Schedully？', '為什麼選擇 Schedully？',
    'Pourquoi Schedully ?', '¿Por qué Schedully?', 'ทำไมต้อง Schedully?', 'لماذا Schedully؟'
  ],
  whyFreeTitle: [
    '100% Free & Private:', '完全無料＆プライバシー保護:', '100% Percuma & Privasi:', '100% Gratis & Privat:',
    '100% मुफ़्त और निजी:', '100% 무료 및 개인정보 보호:', '100% 免费且隐私安全：', '100% 免費且隱私安全：',
    '100 % Gratuit & Privé :', '100% Gratis y Privado:', 'ฟรี 100% และเป็นส่วนตัว:', 'مجاني وآمن 100%:'
  ],
  whyFreeDesc: [
    'Works locally on your device with optional secure cloud sync.',
    '端末内で安全に動作し、任意のクラウド同期にも対応。',
    'Berfungsi secara tempatan pada peranti anda dengan pilihan penyegerakan awan selamat.',
    'Bekerja secara lokal di perangkat Anda dengan opsi sinkronisasi cloud yang aman.',
    'वैकल्पिक सुरक्षित क्लाउड सिंक के साथ आपके डिवाइस पर स्थानीय रूप से काम करता है।',
    '기기에서 바로 작동하며 안전한 선택형 클라우드 동기화를 지원합니다.',
    '本地即时运行，支持可选的安全云端同步。',
    '本機即時運行，支援可選的安全雲端同步。',
    'Fonctionne localement sur votre appareil avec synchronisation cloud sécurisée en option.',
    'Funciona localmente en tu dispositivo con sincronización segura en la nube opcional.',
    'ทำงานบนอุปกรณ์ของคุณโดยตรง พร้อมตัวเลือกซิงค์ข้อมูลบนคลาวด์อย่างปลอดภัย',
    'يعمل محلياً على جهازك مع مزامنة سحابية آمنة اختيارية.'
  ],
  whyMockupsTitle: [
    'Live Device Mockups:', 'リアルな端末プレビュー:', 'Pratonton Peranti Langsung:', 'Mockup Perangkat Langsung:',
    'लाइव डिवाइस मॉकअप:', '실시간 기기 목업:', '实时设备预览：', '即時裝置預覽：',
    'Aperçus d’appareils en direct :', 'Mockups en Tiempo Real:', 'พรีวิวอุปกรณ์แบบสด:', 'معاينة حية للأجهزة:'
  ],
  whyMockupsDesc: [
    'Phone, Tablet, Smartwatch, and Paper formats.',
    'スマホ、タブレット、スマートウォッチ、印刷用紙に対応。',
    'Format Telefon, Tablet, Jam Pintar dan Kertas.',
    'Format Ponsel, Tablet, Jam Pintar, dan Kertas.',
    'फ़ोन, टैबलेट, स्मार्टवॉच और पेपर फ़ॉर्मेट।',
    '스마트폰, 태블릿, 스마트워치, 인쇄용 종이 포맷 지원.',
    '支持手机、平板、智能手表与打印纸张模式。',
    '支援手機、平板、智慧手錶與列印紙張模式。',
    'Formats Téléphone, Tablette, Montre et Papier.',
    'Formatos de Teléfono, Tableta, Reloj y Papel.',
    'รองรับรูปแบบโทรศัพท์ แท็บเล็ต สมาร์ทวอทช์ และกระดาษ',
    'تنسيقات الهاتف والجهاز اللوحي والساعة الذكية والورق.'
  ],
  whyAiTitle: [
    'Smart AI Scanner:', '高精度AIスキャナー:', 'Pengimbas AI Pintar:', 'Pemindai AI Cerdas:',
    'स्मार्ट AI स्कैनर:', '스마트 AI 스캐너:', '智能 AI 识别：', '智慧 AI 掃描：',
    'Scanner IA intelligent :', 'Escáner IA Inteligente:', 'สแกนเนอร์ AI อัจฉริยะ:', 'ماسح ذكي بالذكاء الاصطناعي:'
  ],
  whyAiDesc: [
    'Instant OCR extraction from screenshot schedules.',
    '時間割のスクリーンショットから授業を自動抽出。',
    'Pengekstrakan OCR pantas daripada tangkapan skrin jadual.',
    'Ekstraksi OCR instan dari tangkapan layar jadwal.',
    'स्क्रीनशॉट से तुरंत समय-सारणी की पहचान।',
    '시간표 스크린샷에서 과목 정보를 즉시 자동 추출합니다.',
    '上传课表截图即可一键自动提取课程。',
    '上傳課表截圖即可一鍵自動擷取課程。',
    'Extraction OCR instantanée depuis vos captures d’écran.',
    'Extracción OCR instantánea desde capturas de pantalla.',
    'ดึงข้อมูลวิชาเรียนจากภาพถ่ายหน้าจอตารางเรียนทันที',
    'استخراج فوري للجدول من لقطات الشاشة والصور.'
  ],
  whyExportTitle: [
    'Export Anywhere:', '多彩なエクスポート:', 'Eksport Ke Mana Saja:', 'Ekspor ke Mana Saja:',
    'कहीं भी निर्यात करें:', '어디서나 내보내기:', '随心导出分享：', '隨心匯出分享：',
    'Exportez partout :', 'Exporta a Cualquier Lugar:', 'ส่งออกได้ทุกที่:', 'تصدير لأي مكان:'
  ],
  whyExportDesc: [
    '4K Wallpapers, Google Calendar (.ics), CSV, and PDF.',
    '4K壁紙、Googleカレンダー(.ics)、CSV、PDF出力。',
    'Kertas Dinding 4K, Google Calendar (.ics), CSV dan PDF.',
    'Wallpaper 4K, Google Calendar (.ics), CSV, dan PDF.',
    '4K वॉलपेपर, Google कैलेंडर (.ics), CSV और PDF।',
    '4K 배경화면, Google 캘린더(.ics), CSV 및 PDF 지원.',
    '支持 4K 高清壁纸、日历 (.ics)、CSV 与 PDF。',
    '支援 4K 高畫質桌布、日曆 (.ics)、CSV 與 PDF。',
    'Fonds d’écran 4K, Google Agenda (.ics), CSV et PDF.',
    'Fondos 4K, Google Calendar (.ics), CSV y PDF.',
    'วอลเปเปอร์ 4K, Google Calendar (.ics), CSV และ PDF',
    'خلفيات 4K وتقويم Google (.ics) وملفات CSV وPDF.'
  ],
  footerCredits: [
    'Schedully © 2026 • Developed by Afiq',
    'Schedully © 2026 • 開発: Afiq',
    'Schedully © 2026 • Dibangunkan oleh Afiq',
    'Schedully © 2026 • Dikembangkan oleh Afiq',
    'Schedully © 2026 • Afiq द्वारा विकसित',
    'Schedully © 2026 • 개발: Afiq',
    'Schedully © 2026 • 由 Afiq 开发',
    'Schedully © 2026 • 由 Afiq 開發',
    'Schedully © 2026 • Développé par Afiq',
    'Schedully © 2026 • Desarrollado por Afiq',
    'Schedully © 2026 • พัฒนาโดย Afiq',
    'Schedully © 2026 • تطوير Afiq'
  ],
  liveLockscreenBadge: [
    'Live iPhone Lockscreen', 'リアルタイムロック画面', 'Skrin Kunci Langsung', 'Layar Kunci Langsung',
    'लाइव लॉकस्क्रीन प्रीव्यू', '실시간 잠금화면 미리보기', '实时锁屏预览', '即時鎖定畫面預覽',
    'Écran verrouillé en direct', 'Pantalla de bloqueo en vivo', 'พรีวิวหน้าจอล็อกแบบสด', 'معاينة شاشة القفل مباشرة'
  ],
  hdExportBadge: [
    '4K HD Export Ready', '4K高画質出力対応', 'Sedia Eksport 4K HD', 'Siap Ekspor 4K HD',
    '4K HD निर्यात तैयार', '4K 초고화질 저장 지원', '支持 4K 超清导出', '支援 4K 超高畫質匯出',
    'Exportation 4K HD prête', 'Listo para exportar en 4K HD', 'พร้อมส่งออกคมชัดระดับ 4K HD', 'جاهز للتصدير بدقة 4K HD'
  ],

  // Stage & Device Controls
  livePhonePreview: [
    'LIVE PHONE LOCKSCREEN PREVIEW', 'スマホロック画面プレビュー', 'PRATONTON SKRIN KUNCI TELEFON', 'PRATINJAU LAYAR KUNCI PONSEL',
    'लाइव फ़ोन लॉकस्क्रीन प्रीव्यू', '스마트폰 잠금화면 미리보기', '手机锁屏实时预览', '手機鎖定畫面即時預覽',
    'APERÇU ÉCRAN TÉLÉPHONE', 'VISTA PREVIA DE TELÉFONO', 'พรีวิวหน้าจอล็อกโทรศัพท์', 'معاينة شاشة قفل الهاتف'
  ],
  liveTabletPreview: [
    'LIVE TABLET LOCKSCREEN PREVIEW', 'タブレットロック画面プレビュー', 'PRATONTON SKRIN KUNCI TABLET', 'PRATINJAU LAYAR KUNCI TABLET',
    'लाइव टैबलेट लॉकस्क्रीन प्रीव्यू', '태블릿 잠금화면 미리보기', '平板锁屏实时预览', '平板鎖定畫面即時預覽',
    'APERÇU ÉCRAN TABLETTE', 'VISTA PREVIA DE TABLETA', 'พรีวิวหน้าจอล็อกแท็บเล็ต', 'معاينة شاشة قفل الجهاز اللوحي'
  ],
  liveWatchPreview: [
    'LIVE SMARTWATCH PREVIEW (1:1 / 410×502)', 'スマートウォッチプレビュー', 'PRATONTON JAM PINTAR', 'PRATINJAU JAM PINTAR',
    'लाइव स्मार्टवॉच प्रीव्यू', '스마트워치 미리보기', '智能手表实时预览', '智慧手錶即時預覽',
    'APERÇU MONTRE CONNECTÉE', 'VISTA PREVIA DE RELOJ', 'พรีวิวสมาร์ทวอทช์แบบสด', 'معاينة الساعة الذكية'
  ],
  livePaperPreview: [
    'LIVE PAPER PREVIEW', '印刷用紙プレビュー', 'PRATONTON KERTAS CETAK', 'PRATINJAU KERTAS CETAK',
    'लाइव पेपर प्रीव्यू', '인쇄용 종이 미리보기', '打印纸张实时预览', '列印紙張即時預覽',
    'APERÇU PAPIER IMPRESSION', 'VISTA PREVIA EN PAPEL', 'พรีวิวกระดาษพิมพ์', 'معاينة الورق للطباعة'
  ],
  untitled: [
    'Untitled', '無題の時間割', 'Tanpa Tajuk', 'Tanpa Judul',
    'शीर्षकहीन', '제목 없음', '未命名课表', '未命名課表',
    'Sans titre', 'Sin título', 'ไม่มีชื่อ', 'بدون عنوان'
  ],
  defaultPresetName: [
    'Default', 'デフォルト', 'Lalai', 'Default',
    'डिफ़ॉल्ट', '기본', '默认课表', '預設課表',
    'Par défaut', 'Predeterminado', 'ค่าเริ่มต้น', 'الافتراضي'
  ],
  timetableTitlePlaceholder: [
    'Timetable Title', '時間割のタイトル', 'Tajuk Jadual', 'Judul Jadwal',
    'समय-सारणी का शीर्षक', '시간표 제목', '输入课表标题', '輸入課表標題',
    'Titre de l’horaire', 'Título del horario', 'ชื่อตารางเรียน', 'عنوان الجدول'
  ],
  trademarkPlaceholder: [
    'Trademark Text', '署名・ウォーターマーク', 'Teks Cap Dagang', 'Teks Tanda Tangan',
    'वाटरमार्क / हस्ताक्षर टेक्स्ट', '워터마크 / 서명 텍스트', '输入署名或水印文字', '輸入署名或浮水印文字',
    'Texte du filigrane', 'Texto de firma / marca', 'ข้อความลายน้ำ / ชื่อ', 'نص التوقيع أو العلامة'
  ],
  hideTitle: [
    'Hide Title', 'タイトルを隠す', 'Sembunyi Tajuk', 'Sembunyikan Judul',
    'शीर्षक छिपाएं', '제목 숨기기', '隐藏标题', '隱藏標題',
    'Masquer le titre', 'Ocultar título', 'ซ่อนชื่อเรื่อง', 'إخفاء العنوان'
  ],
  showTitle: [
    'Show Title', 'タイトルを表示', 'Papar Tajuk', 'Tampilkan Judul',
    'शीर्षक दिखाएं', '제목 표시', '显示标题', '顯示標題',
    'Afficher le titre', 'Mostrar título', 'แสดงชื่อเรื่อง', 'إظهار العنوان'
  ],
  hideTrademark: [
    'Hide Trademark', '署名を隠す', 'Sembunyi Tandatangan', 'Sembunyikan Tanda Tangan',
    'वाटरमार्क छिपाएं', '워터마크 숨기기', '隐藏水印', '隱藏浮水印',
    'Masquer le filigrane', 'Ocultar marca', 'ซ่อนลายน้ำ', 'إخفاء التوقيع'
  ],
  showTrademark: [
    'Show Trademark', '署名を表示', 'Papar Tandatangan', 'Tampilkan Tanda Tangan',
    'वाटरमार्क दिखाएं', '워터마크 표시', '显示水印', '顯示浮水印',
    'Afficher le filigrane', 'Mostrar marca', 'แสดงลายน้ำ', 'إظهار التوقيع'
  ],
  merged: [
    'Merged', '一体型', 'Bercantum', 'Menyatu',
    'मर्ज किया हुआ', '통합형', '合并式', '合併式',
    'Fusionné', 'Fusionado', 'รวมติดกัน', 'مدمج'
  ],
  separated: [
    'Separated', '分離型', 'Terpisah', 'Terpisah',
    'अलग किया हुआ', '분리형', '分离式', '分離式',
    'Séparé', 'Separado', 'แยกส่วน', 'منفصل'
  ],
  borderless: [
    'Borderless', '枠なし', 'Tanpa Bingkai', 'Tanpa Bingkai',
    'बॉर्डर रहित', '테두리 없음', '无边框', '無邊框',
    'Sans bordure', 'Sin borde', 'ไร้ขอบ', 'بدون إطار'
  ],
  border: [
    'Border', '枠あり', 'Berbingkai', 'Berbingkai',
    'बॉर्डर सहित', '테두리 있음', '带边框', '帶邊框',
    'Avec bordure', 'Con borde', 'มีขอบ', 'بإطار'
  ],
  naPaper: [
    'N/A (Paper)', '対象外 (用紙)', 'T/B (Kertas)', 'N/A (Kertas)',
    'लागू नहीं (पेपर)', '해당 없음 (종이)', '不适用 (纸张)', '不適用 (紙張)',
    'N/A (Papier)', 'N/A (Papel)', 'ไม่ใช้ (กระดาษ)', 'غير متاح (ورق)'
  ],
  auto: [
    'Auto', '自動', 'Auto', 'Otomatis',
    'ऑटो', '자동', '自动', '自動',
    'Auto', 'Auto', 'อัตโนมัติ', 'تلقائي'
  ],
  match: [
    'Match', '最適化', 'Padan', 'Sesuai',
    'मैच', '맞춤', '匹配屏幕', '符合螢幕',
    'Adapter', 'Ajustar', 'พอดีจอ', 'مطابقة'
  ],
  autoMatch: [
    'Auto (Match)', '自動 (画面比率)', 'Auto (Padan)', 'Otomatis (Sesuai)',
    'ऑटो (मैच)', '자동 (화면 맞춤)', '自动 (匹配)', '自動 (符合)',
    'Auto (Adapter)', 'Auto (Ajustar)', 'อัตโนมัติ (พอดีจอ)', 'تلقائي (مطابقة)'
  ],
  classic: [
    'Classic', 'クラシック', 'Klasik', 'Klasik',
    'क्लासिक', '클래식', '经典', '經典',
    'Classique', 'Clásico', 'คลาสสิก', 'كلاسيكي'
  ],
  widescreen169: [
    '16:9 Widescreen', '16:9 ワイド', '16:9 Skrin Lebar', '16:9 Layar Lebar',
    '16:9 वाइडस्क्रीन', '16:9 와이드스크린', '16:9 宽屏', '16:9 寬螢幕',
    '16:9 Écran large', '16:9 Panorámico', '16:9 จอกว้าง', '16:9 شاشة عريضة'
  ],
  squircle: [
    'Squircle', 'スクワークル', 'Segi Bulat', 'Squircle',
    'स्क्विर्कल', '스쿼클', '方圆形', '方圓形',
    'Squircle', 'Squircle', 'สี่เหลี่ยมมน', 'مربع مستدير'
  ],
  smartBand: [
    'Smart Band', 'スマートバンド', 'Gelang Pintar', 'Smart Band',
    'स्मार्ट बैंड', '스마트 밴드', '智能手环', '智慧手環',
    'Bracelet connecté', 'Pulsera inteligente', 'สมาร์ทแบนด์', 'سوار ذكي'
  ],
  pillCapsule: [
    'Pill Capsule', 'カプセル型', 'Kapsul', 'Kapsul',
    'कैप्सूल', '캡슐형', '胶囊屏', '膠囊螢幕',
    'Capsule', 'Cápsula', 'ทรงแคปซูล', 'كبسولة'
  ],
  round: [
    'Round', 'ラウンド丸型', 'Bulat', 'Bulat',
    'गोल', '원형', '圆形表盘', '圓形錶盤',
    'Rond', 'Redondo', 'ทรงกลม', 'دائري'
  ],

  // Existing & Standard UI Keys
  themeAndColors: [
    'Theme & Colors', 'テーマとカラー', 'Tema & Warna', 'Tema & Warna',
    'थीम और रंग', '테마 및 색상', '主题与色彩', '主題與色彩',
    'Thème & Couleurs', 'Tema y Colores', 'ธีมและสี', 'السمة والألوان'
  ],
  customizeLook: [
    'Customize your look', 'デザインをカスタマイズ', 'Sesuaikan rupa anda', 'Sesuaikan tampilan Anda',
    'अपना लुक कस्टमाइज़ करें', '스타일 맞춤 설정', '自定义视觉外观', '自訂你的視覺外觀',
    'Personnalisez votre style', 'Personaliza tu estilo', 'ปรับแต่งสไตล์ของคุณ', 'خصّص مظهر جدولك'
  ],
  timetableLayout: [
    'Timetable Layout', '時間割レイアウト', 'Susun Atur Jadual', 'Tata Letak Jadwal',
    'समय-सारणी लेआउट', '시간표 레이아웃', '课表版面设计', '課表版面設計',
    'Disposition Horaire', 'Diseño del Horario', 'เลย์เอาต์ตารางเรียน', 'تخطيط الجدول'
  ],
  layoutDesc: [
    'Title, clock, fonts & colors', 'タイトル、時計、フォント & 色', 'Tajuk, jam, fon & warna', 'Judul, jam, font & warna',
    'शीर्षक, घड़ी, फ़ॉन्ट और रंग', '제목, 시계, 글꼴 및 색상', '标题、时钟、字体与配色', '標題、時鐘、字型與配色',
    'Titre, horloge, polices & couleurs', 'Título, reloj, fuentes y colores', 'ชื่อ นาฬิกา ฟอนต์ และสี', 'العنوان والساعة والخطوط والألوان'
  ],
  setUp: [
    'Set Up', '設定', 'Tetapan', 'Atur',
    'सेट अप', '설정', '设置', '設定',
    'Configurer', 'Configurar', 'ตั้งค่า', 'إعداد'
  ],
  addCourse: [
    'Add A Course', '講義を追加', 'Tambah Kursus', 'Tambah Mata Kuliah',
    'कोर्स जोड़ें', '수업 추가', '添加课程', '新增課程',
    'Ajouter un cours', 'Agregar Curso', 'เพิ่มวิชาเรียน', 'إضافة مقرر'
  ],
  addCourseDesc: [
    'Create class or event', '授業や予定を作成', 'Cipta kelas atau acara', 'Buat jadwal kelas atau acara',
    'क्लास या इवेंट बनाएं', '새로운 강의 또는 일정 추가', '创建自定义课程或活动', '建立自訂課程或活動',
    'Créer un cours ou événement', 'Crear clase o evento', 'สร้างคลาสหรือกิจกรรม', 'إنشاء محاضرة أو حدث'
  ],
  uploadFile: [
    'Upload Timetable', '時間割をアップロード', 'Muat Naik Jadual', 'Unggah Jadwal',
    'समय-सारणी अपलोड करें', '시간표 업로드', '上传课表文件', '上傳課表檔案',
    'Importer l’horaire', 'Subir Horario', 'อัปโหลดตารางเรียน', 'رفع الجدول'
  ],
  uploadDesc: [
    'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP',
    'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP', '支持 CSV, .ics, PNG, JPG, WebP', '支援 CSV, .ics, PNG, JPG, WebP',
    'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP', 'CSV, .ics, PNG, JPG, WebP'
  ],
  importTimetable: [
    'Import Timetable', '時間割をインポート', 'Import Jadual', 'Impor Jadwal',
    'समय-सारणी आयात करें', '시간표 가져오기', '导入课表', '匯入課表',
    'Importer l’horaire', 'Importar Horario', 'นำเข้าตารางเรียน', 'استيراد الجدول'
  ],
  importTimetableSub: [
    'CSV, PNG or .ICS', '画像・CSV・.ICS対応', 'CSV, PNG atau .ICS', 'CSV, PNG atau .ICS',
    'CSV, PNG या .ICS', '이미지, CSV 또는 .ICS', '支持 CSV、图片或 .ICS', '支援 CSV、圖片或 .ICS',
    'CSV, PNG ou .ICS', 'CSV, PNG o .ICS', 'CSV, PNG หรือ .ICS', 'CSV أو PNG أو .ICS'
  ],
  orAddManually: [
    'OR ADD MANUALLY', 'または手動で追加', 'ATAU TAMBAH MANUAL', 'ATAU TAMBAH MANUAL',
    'या मैन्युअल रूप से जोड़ें', '또는 직접 추가', '或手动添加', '或手動新增',
    'OU AJOUTER MANUELLEMENT', 'O AGREGAR MANUALMENTE', 'หรือเพิ่มด้วยตนเอง', 'أو الإضافة يدوياً'
  ],
  importWallpaper: [
    'Import Wallpaper', '壁紙をインポート', 'Import Kertas Dinding', 'Impor Wallpaper',
    'वॉलपेपर आयात करें', '배경화면 가져오기', '导入壁纸', '匯入桌布',
    'Importer un fond d’écran', 'Importar Fondo', 'นำเข้าวอลเปเปอร์', 'استيراد خلفية'
  ],
  importFont: [
    'Import Font', 'フォントを追加', 'Import Fon', 'Impor Font',
    'फ़ॉन्ट आयात करें', '글꼴 가져오기', '导入字体', '匯入字型',
    'Importer une police', 'Importar Fuente', 'นำเข้าฟอนต์', 'استيراد خط'
  ],
  wallpaper: [
    'Wallpaper & Background', '壁紙＆背景', 'Kertas Dinding & Latar', 'Wallpaper & Latar Belakang',
    'वॉलपेपर और पृष्ठभूमि', '배경화면 및 배경', '壁纸与背景', '桌布與背景',
    'Fond d’écran & Arrière-plan', 'Fondo de Pantalla', 'วอลเปเปอร์และพื้นหลัง', 'الخلفية والصورة'
  ],
  subjects: [
    'Subjects', '科目', 'Subjek', 'Mata Kuliah',
    'विषय', '과목', '门课程', '門課程',
    'Matières', 'Materias', 'วิชา', 'المواد'
  ],
  clearAll: [
    'Clear All', 'すべて消去', 'Kosongkan Semua', 'Hapus Semua',
    'सभी साफ़ करें', '전체 삭제', '清空全部', '清空全部',
    'Tout effacer', 'Borrar todo', 'ล้างทั้งหมด', 'مسح الكل'
  ],
  settings: [
    'Settings', '設定', 'Tetapan', 'Pengaturan',
    'सेटिंग्स', '설정', '设置', '設定',
    'Paramètres', 'Ajustes', 'การตั้งค่า', 'الإعدادات'
  ],
  presetLabel: [
    'PRESET:', 'プリセット:', 'PRATETAP:', 'PRESET:',
    'प्रीसेट:', '프리셋:', '预设：', '預設：',
    'PRÉRÉGLAGE :', 'AJUSTE:', 'พรีเซ็ต:', 'الإعداد المسبق:'
  ],
  support: [
    'Support', 'サポート', 'Sokongan', 'Dukungan',
    'सहयोग', '후원하기', '赞赏支持', '支持贊助',
    'Soutien', 'Apoyar', 'สนับสนุน', 'دعم'
  ],
  preset: [
    'Schedule Preset', '時間割プリセット', 'Pratetap Jadual', 'Preset Jadwal',
    'शेड्यूल प्रीसेट', '시간표 프리셋', '课表预设组', '課表預設組',
    'Préréglage d’horaire', 'Ajuste de Horario', 'พรีเซ็ตตารางเรียน', 'الجدول المحفوظ'
  ],
  totalPeriods: [
    'Total Periods', '合計時限数', 'Jumlah Waktu', 'Total Jam Pelajaran',
    'कुल पीरियड', '총 교시 수', '总节数', '總節數',
    'Nombre de périodes', 'Total de períodos', 'จำนวนคาบทั้งหมด', 'إجمالي الحصص'
  ],
  periodDuration: [
    'Period Duration', '1コマの時間', 'Tempoh Waktu', 'Durasi Periode',
    'पीरियड अवधि', '교시 시간 설정', '单节时长', '單節時長',
    'Durée de période', 'Duración del período', 'ระยะเวลาต่อคาบ', 'مدة الحصة'
  ],
  displayOptions: [
    'Display Options', '表示オプション', 'Pilihan Paparan', 'Opsi Tampilan',
    'प्रदर्शन विकल्प', '화면 표시 옵션', '显示设置', '顯示設定',
    'Options d’affichage', 'Opciones de vista', 'ตัวเลือกการแสดงผล', 'خيارات العرض'
  ],
  smartphone: [
    'Phone', 'スマホ', 'Telefon', 'Ponsel',
    'फ़ोन', '스마트폰', '手机', '手機',
    'Téléphone', 'Teléfono', 'โทรศัพท์', 'هاتف'
  ],
  phone: [
    'Phone', 'スマホ', 'Telefon', 'Ponsel',
    'फ़ोन', '스마트폰', '手机', '手機',
    'Téléphone', 'Teléfono', 'โทรศัพท์', 'هاتف'
  ],
  tablet: [
    'Tablet', 'タブレット', 'Tablet', 'Tablet',
    'टैबलेट', '태블릿', '平板', '平板',
    'Tablette', 'Tableta', 'แท็บเล็ต', 'لوحي'
  ],
  watch: [
    'Watch', 'ウォッチ', 'Jam', 'Jam',
    'वॉच', '워치', '手表', '手錶',
    'Montre', 'Reloj', 'นาฬิกา', 'ساعة'
  ],
  paper: [
    'Paper', '用紙', 'Kertas', 'Kertas',
    'पेपर', '종이', '纸张', '紙張',
    'Papier', 'Papel', 'กระดาษ', 'ورق'
  ],
  table: [
    'TABLE', '時間割', 'JADUAL', 'TABEL',
    'तालिका', '시간표', '课表', '課表',
    'TABLEAU', 'TABLA', 'ตาราง', 'الجدول'
  ],
  bgOnly: [
    'BG ONLY', '背景のみ', 'LATAR SAJA', 'LATAR SAJA',
    'केवल पृष्ठभूमि', '배경만', '仅壁纸', '僅桌布',
    'FOND SEUL', 'SOLO FONDO', 'เฉพาะพื้นหลัง', 'الخلفية فقط'
  ],
  uiOn: [
    'UI ON', 'UI オン', 'UI AKTIF', 'UI AKTIF',
    'UI चालू', '잠금화면 ON', '锁屏 开', '鎖屏 開',
    'UI ACTIF', 'UI ACTIVO', 'เปิด UI', 'واجهة مفعّلة'
  ],
  uiOff: [
    'UI OFF', 'UI オフ', 'UI TUTUP', 'UI MATI',
    'UI बंद', '잠금화면 OFF', '锁屏 关', '鎖屏 關',
    'UI INACTIF', 'UI APAGADO', 'ปิด UI', 'واجهة مخفية'
  ],
  hideUi: [
    'Hide UI', 'UIを隠す', 'Sembunyi UI', 'Sembunyikan UI',
    'UI छिपाएं', '인터페이스 숨기기', '隐藏界面按钮', '隱藏介面按鈕',
    'Masquer l’interface', 'Ocultar interfaz', 'ซ่อนปุ่มควบคุม', 'إخفاء الواجهة'
  ],
  controls: [
    'Controls', 'コントロール', 'Kawalan', 'Kontrol',
    'नियंत्रण', '컨트롤', '控制台', '控制台',
    'Contrôles', 'Controles', 'ตัวควบคุม', 'التحكم'
  ],
  language: [
    'Language', '言語設定', 'Bahasa', 'Bahasa',
    'भाषा', '언어', '语言', '語言',
    'Langue', 'Idioma', 'ภาษา', 'اللغة'
  ],
  selectLanguage: [
    'Select your language', '表示言語を選択してください', 'Pilih bahasa pilihan anda', 'Pilih bahasa Anda',
    'अपनी भाषा चुनें', '사용할 언어를 선택하세요', '选择界面显示语言', '選擇介面顯示語言',
    'Sélectionnez votre langue', 'Selecciona tu idioma', 'เลือกภาษาของคุณ', 'اختر لغتك المفضلة'
  ],
  cardCorners: [
    'Card Corners', 'カードの角丸', 'Bucu Kad', 'Sudut Kartu',
    'कार्ड के कोने', '카드 모서리', '卡片边角', '卡片邊角',
    'Coins des cartes', 'Esquinas de tarjetas', 'มุมการ์ดวิชา', 'زوايا البطاقات'
  ],
  rounded: [
    'Rounded', '角丸', 'Bulat', 'Melengkung',
    'गोल', '둥글게', '圆角', '圓角',
    'Arrondi', 'Redondeado', 'มน', 'مستدير'
  ],
  sharp: [
    'Sharp', 'シャープ', 'Tajam', 'Tegak',
    'तीखा', '직각', '直角', '直角',
    'Carré', 'Recto', 'เหลี่ยม', 'حاد'
  ],
  radius: [
    'Corner Radius', '角丸の半径', 'Jejari Bucu', 'Radius Sudut',
    'कोने की त्रिज्या', '모서리 곡률', '圆角半径', '圓角半徑',
    'Rayon des coins', 'Radio de esquina', 'ความมนของมุม', 'نصف قطر الزاوية'
  ],
  gridDimensions: [
    'Grid Dimensions & Position', 'サイズと位置調整', 'Dimensi & Kedudukan Grid', 'Dimensi & Posisi Grid',
    'ग्रिड आकार और स्थिति', '격자 크기 및 위치', '课表尺寸与位置', '課表尺寸與位置',
    'Dimensions & Position', 'Dimensiones y posición', 'ขนาดและตำแหน่งตาราง', 'أبعاد وموضع الجدول'
  ],
  width: [
    'Width', '横幅', 'Lebar', 'Lebar',
    'चौड़ाई', '너비', '宽度', '寬度',
    'Largeur', 'Ancho', 'ความกว้าง', 'العرض'
  ],
  height: [
    'Height', '高さ', 'Tinggi', 'Tinggi',
    'ऊंचाई', '높이', '高度', '高度',
    'Hauteur', 'Alto', 'ความสูง', 'الارتفاع'
  ],
  yPos: [
    'Y-Position', '垂直位置 Y', 'Kedudukan Y', 'Posisi Y',
    'Y-स्थिति', 'Y축 위치', '垂直位置 Y', '垂直位置 Y',
    'Position Y', 'Posición Y', 'ตำแหน่งแนวตั้ง Y', 'الموضع الرأسي Y'
  ],
  fontSize: [
    'Font Size', '文字サイズ', 'Saiz Fon', 'Ukuran Font',
    'फ़ॉन्ट आकार', '글꼴 크기', '文字大小', '文字大小',
    'Taille de police', 'Tamaño de fuente', 'ขนาดตัวอักษร', 'حجم الخط'
  ],
  themeMode: [
    'Theme Mode', 'テーマモード', 'Mod Tema', 'Mode Tema',
    'थीम मोड', '테마 모드', '外观模式', '外觀模式',
    'Mode de thème', 'Modo de tema', 'โหมดธีม', 'وضع السمة'
  ],
  palette: [
    'Theme Palette', 'カラーパレット', 'Palet Tema', 'Palet Tema',
    'थीम पैलेट', '테마 팔레트', '主题配色', '主題配色',
    'Palette de thème', 'Paleta de tema', 'พาเลตต์สี', 'لوحة الألوان'
  ],
  colorPalette: [
    'Color Palette', 'カラーパレット', 'Palet Warna', 'Palet Warna',
    'रंग पैलेट', '색상 팔레트', '色彩搭配', '色彩搭配',
    'Palette de couleurs', 'Paleta de colores', 'จานสี', 'لوحة الألوان'
  ],
  themeStyle: [
    'Theme Style', 'UIスタイル', 'Gaya Tema', 'Gaya Tema',
    'थीम शैली', '테마 스타일', '界面质感', '介面質感',
    'Style de thème', 'Estilo visual', 'สไตล์ธีม', 'نمط التصميم'
  ],
  styleDefault: [
    'Default', '標準', 'Lalai', 'Default',
    'डिफ़ॉल्ट', '기본', '标准纯净', '標準純淨',
    'Défaut', 'Estándar', 'มาตรฐาน', 'افتراضي'
  ],
  styleGlass: [
    'Glass', 'グラス', 'Kaca', 'Kaca',
    'ग्लास', '글래스', '液态玻璃', '液態玻璃',
    'Verre', 'Cristal', 'กระจกใส', 'زجاجي'
  ],
  styleBadgeDefault: [
    'DEFAULT', '標準', 'LALAI', 'DEFAULT',
    'डिफ़ॉल्ट', '기본', '标准模式', '標準模式',
    'DÉFAUT', 'ESTÁNDAR', 'มาตรฐาน', 'افتراضي'
  ],
  styleBadgeGlass: [
    '✦ GLASS', '✦ グラス', '✦ KACA', '✦ KACA',
    '✦ ग्लास', '✦ 글래스', '✦ 液态玻璃', '✦ 液態玻璃',
    '✦ VERRE', '✦ CRISTAL', '✦ กระจกใส', '✦ زجاجي'
  ],
  systemType: [
    'System Type', '時間軸タイプ', 'Jenis Sistem', 'Tipe Sistem',
    'प्रणाली प्रकार', '시간제 유형', '时间制式', '時間制式',
    'Type de système', 'Tipo de sistema', 'รูปแบบเวลา', 'نظام التوقيت'
  ],
  timeModeBtn: [
    'TIME', '時刻', 'MASA', 'WAKTU',
    'समय', '시간', '时间', '時間',
    'HEURE', 'HORA', 'เวลา', 'وقت'
  ],
  clockModeBtn: [
    'CLOCK', '時計', 'JAM', 'JAM',
    'घड़ी', '시계', '时钟', '時鐘',
    'HORLOGE', 'RELOJ', 'นาฬิกา', 'ساعة'
  ],
  periodModeBtn: [
    'PERIOD', '時限', 'WAKTU', 'PERIODE',
    'पीरियड', '교시', '节次', '節次',
    'PÉRIODE', 'PERÍODO', 'คาบเรียน', 'حصص'
  ],
  displayType: [
    'Display Type', '入力形式', 'Jenis Paparan', 'Tipe Tampilan',
    'प्रदर्शन प्रकार', '표시 방식', '时间方式', '時間方式',
    'Mode d’affichage', 'Tipo de horario', 'รูปแบบการแสดงเวลา', 'نوع العرض'
  ],
  dark: [
    'Dark', 'ダーク', 'Gelap', 'Gelap',
    'डार्क', '다크', '深色', '深色',
    'Sombre', 'Oscuro', 'มืด', 'داكن'
  ],
  light: [
    'Light', 'ライト', 'Cerah', 'Terang',
    'लाइट', '라이트', '浅色', '淺色',
    'Clair', 'Claro', 'สว่าง', 'فاتح'
  ],
  bgBlur: [
    'Background Blur', '背景のぼかし', 'Kabur Latar Belakang', 'Buram Latar Belakang',
    'पृष्ठभूमि धुंधलापन', '배경 흐림 효과', '背景模糊', '背景模糊',
    'Flou d’arrière-plan', 'Desenfoque de fondo', 'เบลอพื้นหลัง', 'ضبابية الخلفية'
  ],
  blurIntensity: [
    'Blur Intensity', 'ぼかしの強さ', 'Keamatan Kabur', 'Intensitas Buram',
    'धुंधलापन तीव्रता', '흐림 강도', '模糊强度', '模糊強度',
    'Intensité du flou', 'Intensidad de desenfoque', 'ระดับความเบลอ', 'شدة الضبابية'
  ],
  yes: [
    'Yes', 'オン', 'Ya', 'Ya',
    'हाँ', '켜기', '开启', '開啟',
    'Oui', 'Sí', 'ใช่', 'نعم'
  ],
  no: [
    'No', 'オフ', 'Tidak', 'Tidak',
    'नहीं', '끄기', '关闭', '關閉',
    'Non', 'No', 'ไม่', 'لا'
  ],
  fontStyle: [
    'Font Style', 'フォントスタイル', 'Gaya Fon', 'Gaya Font',
    'फ़ॉन्ट शैली', '글꼴 스타일', '字体样式', '字型樣式',
    'Style de police', 'Estilo de fuente', 'สไตล์ฟอนต์', 'نمط الخط'
  ],
  fontFamily: [
    'Font Family', 'フォント選択', 'Keluarga Fon', 'Pilihan Font',
    'फ़ॉन्ट परिवार', '글꼴 선택', '字体选择', '字型選擇',
    'Police d’écriture', 'Familia de fuente', 'ตระกูลฟอนต์', 'نوع الخط'
  ],
  changeBtn: [
    'CHANGE', '変更', 'TUKAR', 'UBAH',
    'बदलें', '변경', '更换', '更換',
    'CHANGER', 'CAMBIAR', 'เปลี่ยน', 'تغيير'
  ],
  uploadedCustomFont: [
    'Uploaded Custom Font', 'カスタムフォント', 'Fon Tersuai Dimuat Naik', 'Font Kustom Terunggah',
    'अपलोड किया गया कस्टम फ़ॉन्ट', '업로드한 사용자 글꼴', '已上传自定义字体', '已上傳自訂字型',
    'Police personnalisée importée', 'Fuente personalizada subida', 'ฟอนต์กำหนดเองที่อัปโหลด', 'خط مخصص مرفوع'
  ],
  customFontSub: [
    'Custom Uploaded Font', 'アップロード済みフォント', 'Fon Tersuai Anda', 'Font Kustom Anda',
    'कस्टम अपलोड फ़ॉन्ट', '사용자 지정 글꼴', '自定义上传字体', '自訂上傳字型',
    'Police personnalisée', 'Fuente personalizada', 'ฟอนต์ของคุณ', 'خط مخصص'
  ],
  fontShadow: [
    'Font Shadow', '文字の影', 'Bayang Fon', 'Bayangan Teks',
    'फ़ॉन्ट छाया', '글자 그림자', '文字阴影', '文字陰影',
    'Ombre du texte', 'Sombra de texto', 'เงาตัวอักษร', 'ظل النص'
  ],
  fontShadowDesc: [
    'Text shadow on timetable cards', '時間割カードの文字に影を付ける', 'Kesan bayang teks pada kad jadual', 'Efek bayangan teks pada kartu jadwal',
    'समय-सारणी कार्ड पर टेक्स्ट छाया', '시간표 카드 텍스트 그림자 효과', '为课表卡片文字添加立体阴影', '為課表卡片文字添加立體陰影',
    'Ombre portée sur les cartes', 'Sombra en las tarjetas del horario', 'เพิ่มเงาข้อความบนการ์ดวิชาเรียน', 'إضافة ظل للنص داخل البطاقات'
  ],
  timetableOpacity: [
    'Timetable Opacity', '時間割の不透明度', 'Kelegapan Jadual', 'Opasitas Jadwal',
    'समय-सारणी पारदर्शिता', '시간표 투명도', '课表透明度', '課表透明度',
    'Opacité de l’horaire', 'Opacidad del horario', 'ความทึบแสงของตาราง', 'شفافية الجدول'
  ],
  gridSurfaceColor: [
    'Grid Surface Colour', '時間割の背景色', 'Warna Permukaan Grid', 'Warna Permukaan Grid',
    'ग्रिड सतह का रंग', '시간표 배경색', '表格底色', '表格底色',
    'Couleur de fond de grille', 'Color de superficie', 'สีพื้นตาราง', 'لون سطح الجدول'
  ],
  clockFormat: [
    'Clock Format', '時刻表示形式', 'Format Jam', 'Format Jam',
    'घड़ी का प्रारूप', '시간 표시 방식', '时间格式', '時間格式',
    'Format de l’heure', 'Formato de hora', 'รูปแบบเวลา', 'تنسيق الساعة'
  ],
  clock12: [
    '12-Hour', '12時間制', '12-Jam', '12-Jam',
    '12-घंटे', '12시간제', '12小时制', '12小時制',
    '12 Heures', '12 Horas', '12 ชั่วโมง', '12 ساعة'
  ],
  clock24: [
    '24-Hour', '24時間制', '24-Jam', '24-Jam',
    '24-घंटे', '24시간제', '24小时制', '24小時制',
    '24 Heures', '24 Horas', '24 ชั่วโมง', '24 ساعة'
  ],
  clock12Short: [
    '12-H', '12時間', '12-J', '12-J',
    '12-घं', '12시간', '12时', '12時',
    '12H', '12H', '12ชม.', '12س'
  ],
  clock24Short: [
    '24-H', '24時間', '24-J', '24-J',
    '24-घं', '24시간', '24时', '24時',
    '24H', '24H', '24ชม.', '24س'
  ],
  trademark: [
    'Trademark', '署名・ロゴ', 'Cap Dagang', 'Tanda Tangan',
    'ट्रेडमार्क', '서명 / 워터마크', '署名水印', '署名浮水印',
    'Signature', 'Marca / Firma', 'ลายน้ำ', 'التوقيع'
  ],
  trademarkText: [
    'Trademark Text', '署名テキスト', 'Teks Cap Dagang', 'Teks Tanda Tangan',
    'ट्रेडमार्क टेक्स्ट', '워터마크 텍스트', '水印文字', '浮水印文字',
    'Texte du filigrane', 'Texto de marca', 'ข้อความลายน้ำ', 'نص التوقيع'
  ],
  trademarkStyle: [
    'Border Style', '枠線スタイル', 'Gaya Sempadan', 'Gaya Garis Tepi',
    'बॉर्डर शैली', '테두리 스타일', '边框样式', '邊框樣式',
    'Style de bordure', 'Estilo de borde', 'สไตล์ขอบ', 'نمط الإطار'
  ],
  squared: [
    'Squared', 'スクエア', 'Petak', 'Kotak',
    'चौकोर', '직사각형', '方形', '方形',
    'Carré', 'Cuadrado', 'สี่เหลี่ยม', 'مربع'
  ],
  activeDays: [
    'Active Days', '表示する曜日', 'Hari Aktif', 'Hari Aktif',
    'सक्रिय दिन', '표시 요일', '显示星期', '顯示星期',
    'Jours affichés', 'Días activos', 'วันที่แสดงเรียน', 'الأيام النشطة'
  ],
  timeRange: [
    'Time Range', '時間帯の範囲', 'Julat Masa', 'Rentang Waktu',
    'समय सीमा', '시간 범위', '时间范围', '時間範圍',
    'Plage horaire', 'Rango de horas', 'ช่วงเวลา', 'النطاق الزمني'
  ],
  saveCourse: [
    'Save to Timetable', '時間割に保存', 'Simpan ke Jadual', 'Simpan ke Jadwal',
    'समय-सारणी में सहेजें', '시간표에 저장', '保存至课表', '儲存至課表',
    'Enregistrer dans l’horaire', 'Guardar en horario', 'บันทึกลงตารางเรียน', 'حفظ في الجدول'
  ],
  saveToTimetable: [
    'Save to Timetable', '時間割に保存', 'Simpan ke Jadual', 'Simpan ke Jadwal',
    'समय-सारणी में सहेजें', '시간표에 저장', '保存至课表', '儲存至課表',
    'Enregistrer dans l’horaire', 'Guardar en horario', 'บันทึกลงตารางเรียน', 'حفظ في الجدول'
  ],
  courseCode: [
    'Course Code', '科目コード', 'Kod Kursus', 'Kode Mata Kuliah',
    'कोर्स कोड', '과목 코드', '课程代码', '課程代碼',
    'Code du cours', 'Código del curso', 'รหัสวิชา', 'رمز المقرر'
  ],
  courseType: [
    'Course Type', '授業形態', 'Jenis Kelas', 'Jenis Kelas',
    'क्लास का प्रकार', '수업 유형', '课程类别', '課程類別',
    'Type de cours', 'Tipo de clase', 'ประเภทวิชา', 'نوع المحاضرة'
  ],
  day: [
    'Day', '曜日', 'Hari', 'Hari',
    'दिन', '요일', '星期', '星期',
    'Jour', 'Día', 'วัน', 'اليوم'
  ],
  startTime: [
    'Start Time', '開始時刻', 'Masa Mula', 'Waktu Mulai',
    'प्रारंभ समय', '시작 시간', '开始时间', '開始時間',
    'Heure de début', 'Hora de inicio', 'เวลาเริ่ม', 'وقت البدء'
  ],
  endTime: [
    'End Time', '終了時刻', 'Masa Tamat', 'Waktu Selesai',
    'समाप्ति समय', '종료 시간', '结束时间', '結束時間',
    'Heure de fin', 'Hora de fin', 'เวลาเลิก', 'وقت الانتهاء'
  ],
  period: [
    'Period', '時限', 'Waktu', 'Jam Ke-',
    'पीरियड', '교시', '节次', '節次',
    'Période', 'Período', 'คาบที่', 'الحصة'
  ],
  room: [
    'Room / Location', '教室・場所', 'Bilik / Lokasi', 'Ruangan / Lokasi',
    'कमरा / स्थान', '강의실 / 장소', '教室 / 地点', '教室 / 地點',
    'Salle / Lieu', 'Aula / Ubicación', 'ห้องเรียน / สถานที่', 'القاعة / المكان'
  ],
  location: [
    'Location / Room', '教室・場所', 'Bilik / Lokasi', 'Ruang / Lokasi',
    'स्थान / कमरा', '강의실 / 장소', '教室 / 地点', '教室 / 地點',
    'Salle / Emplacement', 'Aula / Ubicación', 'ห้องเรียน / สถานที่', 'القاعة / المكان'
  ],
  lecturer: [
    'Lecturer / Instructor', '担当教員', 'Pensyarah / Pengajar', 'Dosen / Pengajar',
    'प्रोफ़ेसर / शिक्षक', '교수 / 강사', '授课教师', '授課教師',
    'Enseignant / Professeur', 'Profesor / Instructor', 'อาจารย์ผู้สอน', 'المحاضر / الأستاذ'
  ],
  group: [
    'Group / Section', 'クラス・組', 'Kumpulan / Seksyen', 'Kelas / Kelompok',
    'समूह / सेक्शन', '분반 / 그룹', '班级 / 组别', '班級 / 組別',
    'Groupe / Section', 'Grupo / Sección', 'กลุ่ม / เซกชัน', 'المجموعة / الشعبة'
  ],
  courseColorLabel: [
    'Course Color:', 'カード色:', 'Warna Kad:', 'Warna Kartu:',
    'कोर्स का रंग:', '카드 색상:', '课程颜色：', '課程顏色：',
    'Couleur de carte :', 'Color de tarjeta:', 'สีการ์ดวิชา:', 'لون البطاقة:'
  ],
  textColorLabel: [
    'Text Color:', '文字色:', 'Warna Teks:', 'Warna Teks:',
    'टेक्स्ट का रंग:', '글자 색상:', '文字颜色：', '文字顏色：',
    'Couleur du texte :', 'Color de texto:', 'สีข้อความ:', 'لون النص:'
  ],
  noClasses: [
    'No classes loaded yet', '講義がまだ登録されていません', 'Tiada kelas dimuatkan lagi', 'Belum ada kelas dimuat',
    'अभी कोई क्लास नहीं जोड़ी गई', '등록된 수업이 없습니다', '尚未添加任何课程', '尚未新增任何課程',
    'Aucun cours enregistré', 'Aún no hay clases cargadas', 'ยังไม่มีวิชาในตารางเรียน', 'لا توجد مقررات مضافة بعد'
  ],
  noClassesDesc: [
    'Tap "+" to add a course or import a timetable screenshot.',
    '下の「＋」から講義を追加するか、時間割画像をインポートしてください。',
    'Tekan "+" untuk menambah kursus atau imbas gambar jadual anda.',
    'Ketuk "+" untuk menambah mata kuliah atau pindai gambar jadwal.',
    'कोर्स जोड़ने के लिए "+" दबाएं या समय-सारणी का स्क्रीनशॉट स्कैन करें।',
    '하단 "+" 버튼으로 수업을 추가하거나 시간표 이미지를 가져오세요.',
    '点击下方“+”手动添加课程，或导入课表截图自动识别。',
    '點擊下方「+」手動新增課程，或匯入課表截圖自動辨識。',
    'Appuyez sur « + » pour ajouter un cours ou scanner une capture.',
    'Pulsa "+" para agregar una clase o escanear una captura de tu horario.',
    'แตะปุ่ม "+" เพื่อเพิ่มวิชาเรียน หรืออัปโหลดภาพถ่ายตารางเรียน',
    'اضغط على "+" لإضافة مقرر أو استورد لقطة شاشة لجدولك.'
  ],
  noSearchMatch: [
    'No courses match your search.', '一致する講義が見つかりません。', 'Tiada kursus sepadan dengan carian anda.', 'Tidak ada mata kuliah yang cocok.',
    'आपकी खोज से कोई कोर्स मेल नहीं खाता।', '검색 결과와 일치하는 수업이 없습니다.', '未找到匹配的课程。', '找不到符合的課程。',
    'Aucun cours ne correspond à votre recherche.', 'Ningún curso coincide con tu búsqueda.', 'ไม่พบวิชาที่ตรงกับการค้นหา', 'لا توجد مقررات تطابق بحثك.'
  ],
  searchCourses: [
    'Search courses, codes, rooms...', '講義名・コード・教室を検索...', 'Cari kursus, kod, bilik...', 'Cari mata kuliah, kode, ruang...',
    'कोर्स, कोड या कमरा खोजें...', '과목명, 코드, 강의실 검색...', '搜索课程名称、代码或教室...', '搜尋課程名稱、代碼或教室...',
    'Rechercher cours, codes, salles...', 'Buscar cursos, códigos, aulas...', 'ค้นหาวิชา รหัส หรือห้องเรียน...', 'ابحث عن المقرر أو الرمز أو القاعة...'
  ],
  courses: [
    'Courses', '講義一覧', 'Kursus', 'Mata Kuliah',
    'कोर्स', '수업 목록', '课程列表', '課程列表',
    'Cours', 'Cursos', 'รายวิชา', 'المقررات'
  ],
  edit: [
    'Edit', '編集', 'Edit', 'Edit',
    'संपादित करें', '편집', '编辑', '編輯',
    'Modifier', 'Editar', 'แก้ไข', 'تعديل'
  ],
  editName: [
    'Edit Name', '名前を変更', 'Ubah Nama', 'Ubah Nama',
    'नाम बदलें', '이름 변경', '重命名', '重新命名',
    'Modifier le nom', 'Cambiar nombre', 'เปลี่ยนชื่อ', 'تعديل الاسم'
  ],
  addNewPreset: [
    'Add New Preset', '新規プリセット作成', 'Tambah Pratetap Baru', 'Tambah Preset Baru',
    'नया प्रीसेट जोड़ें', '새 프리셋 추가', '新建预设组', '新增預設組',
    'Nouveau préréglage', 'Nuevo ajuste', 'เพิ่มพรีเซ็ตใหม่', 'إضافة جدول جديد'
  ],
  resetSchedule: [
    'Reset Schedule', '時間割をリセット', 'Tetap Semula Jadual', 'Atur Ulang Jadwal',
    'शेड्यूल रीसेट करें', '시간표 초기화', '重置课表', '重設課表',
    'Réinitialiser l’horaire', 'Restablecer horario', 'รีเซ็ตตารางเรียน', 'إعادة ضبط الجدول'
  ],
  deletePreset: [
    'Delete Preset', 'プリセットを削除', 'Padam Pratetap', 'Hapus Preset',
    'प्रीसेट हटाएं', '프리셋 삭제', '删除预设', '刪除預設',
    'Supprimer préréglage', 'Eliminar ajuste', 'ลบพรีเซ็ต', 'حذف الجدول'
  ],
  resetLayout: [
    'Reset Layout', 'レイアウトを初期化', 'Tetap Semula Susun Atur', 'Atur Ulang Tata Letak',
    'लेआउट रीसेट करें', '레이아웃 초기화', '重置版面', '重設版面',
    'Réinitialiser disposition', 'Restablecer diseño', 'รีเซ็ตเลย์เอาต์', 'إعادة ضبط التخطيط'
  ],
  cornersAndTitle: [
    'Corners & Title', '角丸とタイトル', 'Bucu & Tajuk', 'Sudut & Judul',
    'कोने और शीर्षक', '모서리 및 제목', '圆角与标题', '圓角與標題',
    'Coins & Titre', 'Esquinas y Título', 'มุมและหัวข้อ', 'الزوايا والعنوان'
  ],
  sizeAndPosition: [
    'Size & Position', 'サイズと位置', 'Saiz & Kedudukan', 'Ukuran & Posisi',
    'आकार और स्थिति', '크기 및 위치', '尺寸与位置', '尺寸與位置',
    'Taille & Position', 'Tamaño y Posición', 'ขนาดและตำแหน่ง', 'الحجم والموضع'
  ],
  colorsAndTheme: [
    'Colors & Theme', 'カラーとテーマ', 'Warna & Tema', 'Warna & Tema',
    'रंग और थीम', '색상 및 테마', '色彩与主题', '色彩與主題',
    'Couleurs & Thème', 'Colores y Tema', 'สีและธีม', 'الألوان والسمة'
  ],
  daysAndTime: [
    'Days & Time', '曜日と時間帯', 'Hari & Masa', 'Hari & Waktu',
    'दिन और समय', '요일 및 시간', '星期与时间', '星期與時間',
    'Jours & Heures', 'Días y Horas', 'วันและเวลา', 'الأيام والأوقات'
  ],
  paletteAndMode: [
    'Palette & Mode', 'パレット＆モード', 'Palet & Mod', 'Palet & Mode',
    'पैलेट और मोड', '팔레트 및 모드', '配色与模式', '配色與模式',
    'Palette & Mode', 'Paleta y Modo', 'พาเลตต์และโหมด', 'الألوان والوضع'
  ],
  blurAndOpacity: [
    'Effects & Blur', 'エフェクト＆ぼかし', 'Kesan & Kabur', 'Efek & Buram',
    'प्रभाव और धुंधलापन', '효과 및 흐림', '特效与模糊', '特效與模糊',
    'Effets & Flou', 'Efectos y Desenfoque', 'เอฟเฟกต์และเบลอ', 'التأثيرات والضبابية'
  ],
  fontsAndStyle: [
    'Font & Style', 'フォント＆スタイル', 'Fon & Gaya', 'Font & Gaya',
    'फ़ॉन्ट और शैली', '글꼴 및 스타일', '字体与排版', '字型與排版',
    'Police & Style', 'Fuente y Estilo', 'ฟอนต์และสไตล์', 'الخط والنمط'
  ],
  courseInfoAndColors: [
    'Course Info & Colors', '科目情報＆カラー', 'Maklumat Kursus & Warna', 'Info Kuliah & Warna',
    'कोर्स जानकारी और रंग', '과목 정보 및 색상', '课程信息与配色', '課程資訊與配色',
    'Infos cours & Couleurs', 'Info y Colores', 'ข้อมูลวิชาและสี', 'معلومات وألوان المقرر'
  ],
  scheduleAndDetails: [
    'Schedule & Details', '日時・教室詳細', 'Jadual & Butiran', 'Jadwal & Detail',
    'समय और विवरण', '일정 및 세부정보', '上课时间与详情', '上課時間與詳情',
    'Horaires & Détails', 'Horario y Detalles', 'เวลาและรายละเอียด', 'الموعد والتفاصيل'
  ],
  scheduleSettings: [
    'CARD DISPLAY SETTINGS', 'カード表示設定', 'TETAPAN PAPARAN KAD', 'PENGATURAN KARTU JADWAL',
    'कार्ड प्रदर्शन सेटिंग्स', '카드 표시 설정', '课程卡片显示设置', '課程卡片顯示設定',
    'AFFICHAGE DES CARTES', 'AJUSTES DE TARJETAS', 'ตั้งค่าการแสดงผลการ์ด', 'إعدادات عرض البطاقات'
  ],
  sideSliders: [
    'Side Sliders', 'サイドスライダー', 'Peluncur Sisi', 'Penggeser Samping',
    'साइड स्लाइडर', '사이드 슬라이더', '侧边快捷滑块', '側邊快速滑桿',
    'Curseurs latéraux', 'Deslizadores laterales', 'แถบเลื่อนด้านข้าง', 'أشرطة التمرير الجانبية'
  ],
  sideSlidersDesc: [
    'Show floating left & right sliders', '画面左右の調整スライダーを表示', 'Papar peluncur terapung kiri & kanan', 'Tampilkan penggeser kiri & kanan',
    'स्क्रीन के बाएं और दाएं स्लाइडर दिखाएं', '화면 좌우 빠른 조절 슬라이더 표시', '显示屏幕左右两侧的悬浮调节条', '顯示螢幕左右兩側的懸浮調節桿',
    'Afficher les curseurs gauche et droite', 'Mostrar controles laterales flotantes', 'แสดงแถบปรับแต่งซ้ายและขวาบนหน้าจอ', 'إظهار أشرطة الضبط على جانبي الشاشة'
  ],
  adjustmentMode: [
    'Adjustment Mode', '調整モード', 'Mod Pelarasan', 'Mode Penyesuaian',
    'समायोजन मोड', '조절 방식', '调节控制方式', '調節控制方式',
    'Mode de réglage', 'Modo de ajuste', 'โหมดการปรับค่า', 'وضع الضبط'
  ],
  adjustmentModeDesc: [
    'Choose Sliders or +/- Precision mode', 'スライダーまたは＋/－微調整を選択', 'Pilih Peluncur atau mod +/- Jitu', 'Pilih Geser atau tombol +/- Presisi',
    'स्लाइडर या +/- सटीक मोड चुनें', '슬라이더 또는 +/- 정밀 조절 선택', '切换滑动条或 +/- 精确微调按钮', '切換滑桿或 +/- 精確微調按鈕',
    'Curseurs glissants ou boutons +/-', 'Elige deslizadores o botones +/-', 'เลือกแถบเลื่อนหรือปุ่มปรับละเอียด +/-', 'اختر شريط التمرير أو أزرار الدقة +/-'
  ],
  sliders: [
    'Sliders', 'スライダー', 'Peluncur', 'Geser',
    'स्लाइडर', '슬라이더', '滑块', '滑桿',
    'Curseurs', 'Deslizar', 'แถบเลื่อน', 'تمرير'
  ],
  precision: [
    'Precision', '精密＋/－', 'Jitu', 'Presisi',
    'सटीक', '정밀', '精确', '精確',
    'Précision', 'Precisión', 'ละเอียด', 'دقيق'
  ],
  sliderPlacement: [
    'Slider Placement', 'スライダー配置', 'Kedudukan Peluncur', 'Penempatan Penggeser',
    'स्लाइडर स्थान', '슬라이더 배치', '滑块位置编排', '滑桿位置編排',
    'Placement des curseurs', 'Posición de controles', 'ตำแหน่งแถบเลื่อน', 'ترتيب الأشرطة الجانبية'
  ],
  sliderPlacementDesc: [
    'Drag & arrange Left vs Right tools', '左右のツール配置を自由に並び替え', 'Seret & susun alat Kiri lwn Kanan', 'Seret & atur alat Kiri vs Kanan',
    'बाएं और दाएं टूल खींचें और व्यवस्थित करें', '좌우 도구를 드래그하여 자유롭게 배치', '拖拽自定义左右两侧的工具按钮', '拖曳自訂左右兩側的工具按鈕',
    'Glisser et organiser gauche / droite', 'Arrastra herramientas a izq. o der.', 'ลากจัดเรียงเครื่องมือฝั่งซ้ายและขวา', 'اسحب ورتّب الأدوات يميناً ويساراً'
  ],
  customize: [
    'Customize', '編集', 'Ubah Suai', 'Kustomisasi',
    'कस्टमाइज़', '맞춤설정', '自定义', '自訂',
    'Personnaliser', 'Personalizar', 'ปรับแต่ง', 'تخصيص'
  ],
  customizeSliders: [
    'Customize Side Sliders', 'サイドスライダーのカスタマイズ', 'Ubah Suai Peluncur Sisi', 'Kustomisasi Penggeser Samping',
    'साइड स्लाइडर कस्टमाइज़ करें', '사이드 슬라이더 맞춤설정', '自定义侧边滑块布局', '自訂側邊滑桿佈局',
    'Personnaliser les curseurs', 'Personalizar deslizadores', 'ปรับแต่งแถบเลื่อนด้านข้าง', 'تخصيص أشرطة التمرير الجانبية'
  ],
  customizeSlidersDesc: [
    'Arrange sliders on the left or right screen edges', '左右の端に配置するツールをドラッグして整理', 'Susun peluncur di tepi kiri atau kanan skrin', 'Atur penggeser di tepi kiri atau kanan layar',
    'स्क्रीन के बाएं या दाएं किनारे पर स्लाइडर व्यवस्थित करें', '화면 좌우 가장자리에 슬라이더를 배치하세요', '自由拖动排列左右两侧快捷工具及显示状态', '自由拖曳排列左右兩側快速工具及顯示狀態',
    'Organisez les outils sur les bords gauche ou droit', 'Organiza los controles a la izquierda o derecha', 'จัดเรียงเครื่องมือไว้ขอบซ้ายหรือขวาของหน้าจอ', 'رتّب أدوات التحكم على الحافة اليمنى أو اليسرى'
  ],
  leftBar: [
    'Left Bar', '左サイドバー', 'Bar Kiri', 'Bilah Kiri',
    'बायां बार', '왼쪽 바', '左侧工具栏', '左側工具欄',
    'Barre gauche', 'Barra izquierda', 'แถบด้านซ้าย', 'الشريط الأيسر'
  ],
  rightBar: [
    'Right Bar', '右サイドバー', 'Bar Kanan', 'Bilah Kanan',
    'दायां बार', '오른쪽 바', '右侧工具栏', '右側工具欄',
    'Barre droite', 'Barra derecha', 'แถบด้านขวา', 'الشريط الأيمن'
  ],
  visibleCount: [
    '{n} visible', '{n}個 表示中', '{n} kelihatan', '{n} tampil',
    '{n} दृश्यमान', '{n}개 표시됨', '显示 {n} 项', '顯示 {n} 項',
    '{n} visible(s)', '{n} visibles', 'แสดง {n} รายการ', '{n} مرئي'
  ],
  hiddenFromSidebar: [
    'Hidden from sidebar', '非表示中', 'Disembunyikan dari bar sisi', 'Disembunyikan dari bilah sisi',
    'साइडबार से छिपा हुआ', '사이드바에서 숨김', '已从侧边栏隐藏', '已從側邊欄隱藏',
    'Masqué de la barre', 'Oculto en la barra', 'ซ่อนจากแถบด้านข้าง', 'مخفي من الشريط'
  ],
  resetDefaults: [
    'Reset Defaults', '初期設定に戻す', 'Set Semula Asal', 'Kembalikan Awal',
    'डिफ़ॉल्ट रीसेट करें', '기본값 복원', '恢复默认', '還原預設',
    'Valeurs par défaut', 'Restablecer valores', 'คืนค่าเริ่มต้น', 'استعادة الافتراضي'
  ],
  saveAndApply: [
    'Save & Apply', '保存して適用', 'Simpan & Guna', 'Simpan & Terapkan',
    'सहेजें और लागू करें', '저장 및 적용', '保存并应用', '儲存並套用',
    'Enregistrer & Appliquer', 'Guardar y Aplicar', 'บันทึกและใช้งาน', 'حفظ وتطبيق'
  ],
  back: [
    'Back', '戻る', 'Kembali', 'Kembali',
    'पीछे', '뒤로', '返回', '返回',
    'Retour', 'Atrás', 'ย้อนกลับ', 'رجوع'
  ],
  done: [
    'Done', '完了', 'Selesai', 'Selesai',
    'पूर्ण', '완료', '完成', '完成',
    'Terminé', 'Listo', 'เสร็จสิ้น', 'تم'
  ],
  cancel: [
    'Cancel', 'キャンセル', 'Batal', 'Batal',
    'रद्द करें', '취소', '取消', '取消',
    'Annuler', 'Cancelar', 'ยกเลิก', 'إلغاء'
  ],
  submit: [
    'Submit', '確定する', 'Hantar', 'Terapkan',
    'जमा करें', '적용하기', '确认导入', '確認匯入',
    'Valider', 'Confirmar', 'ยืนยัน', 'تأكيد'
  ],
  close: [
    'Close', '閉じる', 'Tutup', 'Tutup',
    'बंद करें', '닫기', '关闭', '關閉',
    'Fermer', 'Cerrar', 'ปิด', 'إغلاق'
  ],
  resetToDefault: [
    'RESET TO DEFAULT', '初期設定に戻す', 'SET SEMULA KE ASAL', 'RESET KE DEFAULT',
    'डिफ़ॉल्ट पर रीसेट करें', '기본값으로 초기화', '恢复默认设置', '還原預設設定',
    'RÉINITIALISER PAR DÉFAUT', 'RESTABLECER POR DEFECTO', 'รีเซ็ตเป็นค่าเริ่มต้น', 'إعادة للوضع الافتراضي'
  ],
  title: [
    'Title', 'タイトル', 'Tajuk', 'Judul',
    'शीर्षक', '제목', '标题', '標題',
    'Titre', 'Título', 'ชื่อตาราง', 'العنوان'
  ],
  titleText: [
    'Title Text', 'タイトル文字列', 'Teks Tajuk', 'Teks Judul',
    'शीर्षक टेक्स्ट', '제목 텍스트', '标题文字', '標題文字',
    'Texte du titre', 'Texto del título', 'ข้อความชื่อเรื่อง', 'نص العنوان'
  ],
  tableCorners: [
    'Table Corners', '時間割の角丸', 'Bucu Jadual', 'Sudut Tabel',
    'तालिका के कोने', '시간표 모서리', '表格圆角', '表格圓角',
    'Coins du tableau', 'Esquinas de tabla', 'มุมตารางเรียน', 'زوايا الجدول'
  ],
  tableRadius: [
    'Table Radius', '時間割の角丸値', 'Jejari Jadual', 'Radius Tabel',
    'तालिका त्रिज्या', '테이블 둥글기', '表格圆角值', '表格圓角值',
    'Rayon du tableau', 'Radio de tabla', 'ความมนขอบตาราง', 'استدارة الجدول'
  ],
  cardRadius: [
    'Card Radius', 'カードの角丸値', 'Jejari Kad', 'Radius Kartu',
    'कार्ड त्रिज्या', '카드 둥글기', '卡片圆角值', '卡片圓角值',
    'Rayon des cartes', 'Radio de tarjeta', 'ความมนของการ์ด', 'استدارة البطاقات'
  ],
  gridWidth: [
    'Grid Width', '時間割の横幅', 'Lebar Grid', 'Lebar Grid',
    'ग्रिड चौड़ाई', '시간표 너비', '表格宽度', '表格寬度',
    'Largeur de grille', 'Ancho de cuadrícula', 'ความกว้างตาราง', 'عرض الجدول'
  ],
  gridHeight: [
    'Grid Height', '1コマの高さ', 'Tinggi Grid', 'Tinggi Baris',
    'ग्रिड ऊंचाई', '행 높이', '单行高度', '單行高度',
    'Hauteur de ligne', 'Alto de fila', 'ความสูงแถว', 'ارتفاع الصفوف'
  ],
  yPosition: [
    'Y Position', '上下位置調整', 'Kedudukan Y', 'Posisi Vertikal',
    'Y स्थिति', '수직 위치', '垂直偏移', '垂直偏移',
    'Position verticale', 'Posición vertical', 'ตำแหน่งแนวตั้ง', 'الموضع الرأسي'
  ],
  bgColor: [
    'Background Colour', '壁紙の背景色', 'Warna Latar', 'Warna Latar',
    'पृष्ठभूमि रंग', '배경 색상', '壁纸背景色', '桌布背景色',
    'Couleur d’arrière-plan', 'Color de fondo', 'สีพื้นหลัง', 'لون الخلفية'
  ],
  headerColor: [
    'Header Colour', 'ヘッダーの色', 'Warna Pengepala', 'Warna Header',
    'हेडर रंग', '헤더 색상', '表头背景色', '表頭背景色',
    'Couleur d’en-tête', 'Color de encabezado', 'สีหัวตาราง', 'لون رأس الجدول'
  ],
  trademarkColor: [
    'Trademark Colour', '署名・ロゴの色', 'Warna Cap Dagang', 'Warna Tanda Tangan',
    'वाटरमार्क रंग', '워터마크 색상', '署名水印颜色', '署名浮水印顏色',
    'Couleur de signature', 'Color de marca', 'สีลายน้ำ', 'لون التوقيع'
  ],
  fontColor: [
    'Font Colour', '文字の色', 'Warna Fon', 'Warna Teks',
    'फ़ॉन्ट रंग', '글자 색상', '文字颜色', '文字顏色',
    'Couleur de police', 'Color de fuente', 'สีตัวอักษร', 'لون الخط'
  ],
  customColour: [
    'Custom Colour', 'カスタムカラー', 'Warna Tersuai', 'Warna Kustom',
    'कस्टम रंग', '사용자 지정 색상', '自定义颜色', '自訂顏色',
    'Couleur personnalisée', 'Color personalizado', 'สีที่กำหนดเอง', 'لون مخصص'
  ],
  courseName: [
    'Class / Course Name', '科目名・授業名', 'Nama Kursus / Kelas', 'Nama Mata Kuliah',
    'क्लास / कोर्स का नाम', '과목명 / 수업 이름', '课程名称 / 代码', '課程名稱 / 代碼',
    'Nom du cours / code', 'Nombre o código del curso', 'ชื่อวิชา / รหัสวิชา', 'اسم أو رمز المقرر'
  ],
  courseNamePlaceholder: [
    'e.g. CS101 / Mathematics', '例: CS101 / 線形代数学', 'cth. CS101 / Matematik', 'mis. CS101 / Matematika',
    'उदा. CS101 / गणित', '예: CS101 / 미적분학', '例如：CS101 / 高等数学', '例如：CS101 / 微積分',
    'ex. CS101 / Mathématiques', 'ej. CS101 / Matemáticas', 'เช่น CS101 / แคลคูลัส', 'مثال: CS101 / رياضيات'
  ],
  courseTypePlaceholder: [
    'Lecture / Lab', '講義 / 演習 / 実験', 'Kuliah / Makmal', 'Kuliah / Praktikum',
    'लेक्चर / लैब', '강의 / 실습', '必修 / 实验 / 讲座', '必修 / 實驗 / 講座',
    'Cours / TD / TP', 'Teoría / Lab', 'บรรยาย / ปฏิบัติการ', 'محاضرة / مختبر'
  ],
  locationPlaceholder: [
    'e.g. Hall A', '例: 3号館 201教室', 'cth. Dewan Kuliah A', 'mis. Gedung A R.201',
    'उदा. हॉल A / कमरा 201', '예: 공학관 302호', '例如：教三 201', '例如：綜合大樓 201',
    'ex. Amphi A / Salle 12', 'ej. Aula 204 / Pabellón A', 'เช่น อาคาร 3 ห้อง 201', 'مثال: قاعة A / مبنى 3'
  ],
  optionalPlaceholder: [
    'Optional', '任意', 'Pilihan', 'Opsional',
    'वैकल्पिक', '선택 사항', '选填', '選填',
    'Optionnel', 'Opcional', 'ไม่บังคับ', 'اختياري'
  ],
  instructorPlaceholder: [
    'Instructor', '担当教員名', 'Nama Pensyarah', 'Nama Dosen',
    'शिक्षक का नाम', '담당 교수명', '教师姓名', '教師姓名',
    'Nom de l’enseignant', 'Nombre del profesor', 'ชื่ออาจารย์', 'اسم المحاضر'
  ],
  groupPlaceholder: [
    'e.g. G1 / Sec 2', '例: Aクラス / 1組', 'cth. Kump 1 / Seksyen 2', 'mis. Kelas A / Kel 2',
    'उदा. G1 / सेक्शन 2', '예: 1분반 / A조', '例如：1班 / 第2组', '例如：A班 / 第2組',
    'ex. Grp 1 / TD 2', 'ej. Grupo 1 / Sec 2', 'เช่น Sec 1 / กลุ่ม A', 'مثال: شعبة 1 / مجموعة 2'
  ],
  displayTime: [
    'Display Time', '時間を表示', 'Papar Masa', 'Tampilkan Waktu',
    'समय दिखाएं', '시간 표시', '显示上课时间', '顯示上課時間',
    'Afficher l’horaire', 'Mostrar hora', 'แสดงเวลาเรียน', 'إظهار الوقت'
  ],
  gridColor: [
    'Grid Colour', 'カードの色', 'Warna Kad', 'Warna Kartu',
    'कार्ड का रंग', '카드 색상', '卡片颜色', '卡片顏色',
    'Couleur de carte', 'Color de tarjeta', 'สีการ์ดวิชา', 'لون البطاقة'
  ],
  screenAspectRatio: [
    'SCREEN ASPECT RATIO', '画面アスペクト比', 'NISBAH ASPEK SKRIN', 'RASIO ASPEK LAYAR',
    'स्क्रीन पहलू अनुपात', '화면 비율', '屏幕长宽比例', '螢幕長寬比例',
    'FORMAT D’ÉCRAN', 'RELACIÓN DE ASPECTO', 'อัตราส่วนหน้าจอ', 'نسبة أبعاد الشاشة'
  ],

  // Add Course 3-Step Wizard
  scheduleSetup: [
    'Schedule', '基本設定', 'Jadual', 'Jadwal',
    'शेड्यूल', '일정 설정', '课表设置', '課表設定',
    'Horaire', 'Horario', 'ตั้งค่าตาราง', 'إعداد الجدول'
  ],
  courseInfo: [
    'Course Info', '科目情報', 'Info Kursus', 'Info Kuliah',
    'कोर्स जानकारी', '과목 정보', '课程信息', '課程資訊',
    'Infos cours', 'Info curso', 'ข้อมูลวิชา', 'بيانات المقرر'
  ],
  timeSlot: [
    'Time Slot', '日時・教室', 'Slot Masa', 'Waktu & Ruang',
    'समय स्लॉट', '시간 및 강의실', '时间与地点', '時間與地點',
    'Créneau', 'Horario y Aula', 'เวลาเรียน', 'الموعد والقاعة'
  ],
  oneTimeSetupNote: [
    'One-time setup: Set your timetable days & hours once — next time starts right at Step 2!',
    '初回のみ設定: 曜日と時間を一度設定すれば、次回からはステップ2から素早く追加できます！',
    'Tetapan sekali: Tetapkan hari & waktu sekali — seterusnya terus bermula di Langkah 2!',
    'Atur sekali saja: Pilih hari & jam sekali — berikutnya langsung mulai dari Langkah 2!',
    'एक बार सेटअप: दिन व समय एक बार चुनें — अगली बार सीधे चरण 2 से शुरू होगा!',
    '1회 설정: 요일과 시간을 한 번만 정하면 다음부터는 바로 2단계에서 시작됩니다!',
    '仅需设置一次：设定好上课星期与时间后，下次将直接从第 2 步开始！',
    '僅需設定一次：設定好上課星期與時間後，下次將直接從第 2 步開始！',
    'Réglage unique : Configurez jours et heures une fois — la suite démarre à l’étape 2 !',
    'Ajuste único: Configura días y horas una vez; ¡la próxima vez irás directo al Paso 2!',
    'ตั้งค่าครั้งเดียว: กำหนดวันและเวลาแค่ครั้งแรก ครั้งต่อไปจะเริ่มที่ขั้นตอน 2 ทันที!',
    'إعداد لمرة واحدة: اضبط الأيام والساعات مرة واحدة — وفي المرة القادمة ستبدأ مباشرة من الخطوة 2!'
  ],
  nextCourseInfo: [
    'Next: Course Info', '次へ: 科目情報', 'Seterusnya: Info Kursus', 'Lanjut: Info Kuliah',
    'आगे: कोर्स जानकारी', '다음: 과목 정보', '下一步：课程信息', '下一步：課程資訊',
    'Suivant : Infos cours', 'Siguiente: Info del curso', 'ถัดไป: ข้อมูลวิชา', 'التالي: بيانات المقرر'
  ],
  nextTimeSlot: [
    'Next: Time Slot', '次へ: 時間・教室', 'Seterusnya: Slot Masa', 'Lanjut: Waktu & Ruang',
    'आगे: समय स्लॉट', '다음: 시간 및 강의실', '下一步：上课时间', '下一步：上課時間',
    'Suivant : Créneau', 'Siguiente: Horario', 'ถัดไป: เวลาเรียน', 'التالي: الموعد والقاعة'
  ],
  chooseDayForCourse: [
    'Choose day for the course', '授業がある曜日を選択', 'Pilih hari untuk kursus ini', 'Pilih hari untuk mata kuliah',
    'कोर्स के लिए दिन चुनें', '수업 요일 선택', '选择上课星期（可多选）', '選擇上課星期（可多選）',
    'Choisir le(s) jour(s) du cours', 'Elige el día de la clase', 'เลือกวันเรียนของวิชานี้', 'اختر أيام المحاضرة'
  ],
  nPeriodsOption: [
    '{n} Periods', '{n}限まで', '{n} Waktu', '{n} Periode',
    '{n} पीरियड', '{n}교시', '{n} 节课', '{n} 節課',
    '{n} Périodes', '{n} Períodos', '{n} คาบเรียน', '{n} حصص'
  ],
  periodSlotOption: [
    'Period {n} ({start} - {end})', '{n}限 ({start} - {end})', 'Waktu {n} ({start} - {end})', 'Jam ke-{n} ({start} - {end})',
    'पीरियड {n} ({start} - {end})', '{n}교시 ({start} - {end})', '第 {n} 节 ({start} - {end})', '第 {n} 節 ({start} - {end})',
    'Période {n} ({start} - {end})', 'Período {n} ({start} - {end})', 'คาบที่ {n} ({start} - {end})', 'الحصة {n} ({start} - {end})'
  ],
  periodShortTag: [
    'Period {n}', '{n}限', 'Waktu {n}', 'Jam ke-{n}',
    'पीरियड {n}', '{n}교시', '第{n}节', '第{n}節',
    'Période {n}', 'Período {n}', 'คาบ {n}', 'حصة {n}'
  ],
  preset90m900: [
    '90 Mins (09:00 AM)', '90分コマ (09:00開始)', '90 Minit (09:00 PG)', '90 Menit (09:00)',
    '90 मिनट (09:00 AM)', '90분 수업 (09:00 시작)', '90分钟制 (09:00 开始)', '90分鐘制 (09:00 開始)',
    '90 min (dès 09h00)', '90 min (09:00 AM)', '90 นาที (เริ่ม 09:00)', '90 دقيقة (تبدأ 09:00)'
  ],
  preset90m850: [
    '90 Mins (08:50 AM)', '90分コマ (08:50開始)', '90 Minit (08:50 PG)', '90 Menit (08:50)',
    '90 मिनट (08:50 AM)', '90분 수업 (08:50 시작)', '90分钟制 (08:50 开始)', '90分鐘制 (08:50 開始)',
    '90 min (dès 08h50)', '90 min (08:50 AM)', '90 นาที (เริ่ม 08:50)', '90 دقيقة (تبدأ 08:50)'
  ],
  preset90m830: [
    '90 Mins (08:30 AM)', '90分コマ (08:30開始)', '90 Minit (08:30 PG)', '90 Menit (08:30)',
    '90 मिनट (08:30 AM)', '90분 수업 (08:30 시작)', '90分钟制 (08:30 开始)', '90分鐘制 (08:30 開始)',
    '90 min (dès 08h30)', '90 min (08:30 AM)', '90 นาที (เริ่ม 08:30)', '90 دقيقة (تبدأ 08:30)'
  ],
  preset90m800: [
    '90 Mins (08:00 AM)', '90分コマ (08:00開始)', '90 Minit (08:00 PG)', '90 Menit (08:00)',
    '90 मिनट (08:00 AM)', '90분 수업 (08:00 시작)', '90分钟制 (08:00 开始)', '90分鐘制 (08:00 開始)',
    '90 min (dès 08h00)', '90 min (08:00 AM)', '90 นาที (เริ่ม 08:00)', '90 دقيقة (تبدأ 08:00)'
  ],
  preset50mSchool: [
    '50 Mins (08:30 School)', '50分コマ (08:30 学校標準)', '50 Minit (08:30 Sekolah)', '50 Menit (08:30 Sekolah)',
    '50 मिनट (08:30 स्कूल)', '50분 수업 (08:30 학교 표준)', '50分钟制 (08:30 标准课表)', '50分鐘制 (08:30 標準課表)',
    '50 min (08h30 Standard)', '50 min (08:30 Escolar)', '50 นาที (เริ่ม 08:30 โรงเรียน)', '50 دقيقة (08:30 مدرسي)'
  ],
  preset60mStandard: [
    '60 Mins (1-Hour Slots)', '60分コマ (1時間単位)', '60 Minit (Slot 1 Jam)', '60 Menit (Slot 1 Jam)',
    '60 मिनट (1-घंटे के स्लॉट)', '60분 수업 (1시간 단위)', '60分钟制 (整点课时)', '60分鐘制 (整點課時)',
    '60 min (Créneaux d’1h)', '60 min (Bloques de 1h)', '60 นาที (คาบละ 1 ชั่วโมง)', '60 دقيقة (حصص ساعة كاملة)'
  ],

  // Support Creator Modal
  supportCreator: [
    'Support Creator', '開発者を応援', 'Sokong Pencipta', 'Dukung Pembuat',
    'निर्माता का सहयोग करें', '제작자 후원하기', '支持创作者', '支持創作者',
    'Soutenir le créateur', 'Apoyar al creador', 'สนับสนุนผู้พัฒนา', 'ادعم المطور'
  ],
  supportSchedully: [
    'Support Schedully', 'Schedullyを応援する', 'Sokong Schedully', 'Dukung Schedully',
    'Schedully को सपोर्ट करें', 'Schedully 응원하기', '支持 Schedully 持续更新', '支持 Schedully 持續更新',
    'Soutenir Schedully', 'Apoyar a Schedully', 'ร่วมสนับสนุน Schedully', 'ادعم تطبيق Schedully'
  ],
  supportDesc: [
    'Schedully is free! Pick your preferred way to fuel future updates:',
    'Schedullyは完全無料です！今後の開発・アップデートを応援していただけると嬉しいです：',
    'Schedully adalah percuma! Pilih cara pilihan anda untuk menyokong kemas kini akan datang:',
    'Schedully sepenuhnya gratis! Pilih cara favorit Anda untuk mendukung pembaruan berikutnya:',
    'Schedully पूरी तरह मुफ़्त है! भविष्य के अपडेट को प्रोत्साहित करने के लिए अपना पसंदीदा तरीका चुनें:',
    'Schedully는 완전 무료입니다! 앞으로의 업데이트를 위해 원하는 후원 방식을 선택해 주세요:',
    'Schedully 完全免费！欢迎选择您方便的方式支持后续开发：',
    'Schedully 完全免費！歡迎選擇您方便的方式支持後續開發：',
    'Schedully est gratuit ! Choisissez comment soutenir les prochaines mises à jour :',
    '¡Schedully es totalmente gratis! Elige cómo apoyar futuras actualizaciones:',
    'Schedully ใช้งานฟรี! เลือกช่องทางที่คุณสะดวกเพื่อสนับสนุนการอัปเดตต่อไป:',
    'تطبيق Schedully مجاني بالكامل! اختر طريقتك المفضلة لدعم التحديثات القادمة:'
  ],
  tabBmc: [
    'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee',
    'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee',
    'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee', 'Buy Me a Coffee'
  ],
  tabTng: [
    'Touch \'n Go QR', 'Touch \'n Go QR', 'Touch \'n Go QR', 'Touch \'n Go QR',
    'Touch \'n Go QR', 'Touch \'n Go QR', 'Touch \'n Go QR', 'Touch \'n Go QR',
    'Touch \'n Go QR', 'Touch \'n Go QR', 'Touch \'n Go QR', 'رمز Touch \'n Go'
  ],
  openBmc: [
    'Open Buy Me a Coffee', 'Buy Me a Coffeeを開く', 'Buka Buy Me a Coffee', 'Buka Buy Me a Coffee',
    'Buy Me a Coffee खोलें', 'Buy Me a Coffee 열기', '打开 Buy Me a Coffee', '開啟 Buy Me a Coffee',
    'Ouvrir Buy Me a Coffee', 'Abrir Buy Me a Coffee', 'เปิด Buy Me a Coffee', 'فتح Buy Me a Coffee'
  ],
  bmcNote: [
    'Supports Card, Apple Pay, Google Pay, PayPal',
    'クレジットカード・Apple Pay・Google Pay・PayPal対応',
    'Menyokong Kad, Apple Pay, Google Pay, PayPal',
    'Mendukung Kartu, Apple Pay, Google Pay, PayPal',
    'कार्ड, Apple Pay, Google Pay, PayPal समर्थित',
    '신용/체크카드, Apple Pay, Google Pay, PayPal 지원',
    '支持银行卡、Apple Pay、Google Pay、PayPal',
    '支援信用卡、Apple Pay、Google Pay、PayPal',
    'Cartes, Apple Pay, Google Pay, PayPal acceptés',
    'Acepta Tarjeta, Apple Pay, Google Pay, PayPal',
    'รองรับบัตรเครดิต/เดบิต, Apple Pay, Google Pay, PayPal',
    'يدعم البطاقات البنكية وApple Pay وGoogle Pay وPayPal'
  ],
  tngScanNote: [
    'Scan with Touch \'n Go or any Banking App',
    'Touch \'n Go または対応銀行アプリでスキャン',
    'Imbas guna Touch \'n Go atau mana-mana Aplikasi Bank',
    'Pindai dengan Touch \'n Go atau Aplikasi Bank',
    'Touch \'n Go या किसी भी बैंकिंग ऐप से स्कैन करें',
    'Touch \'n Go 또는 은행 앱으로 QR 스캔',
    '使用 Touch \'n Go 或支持的银行 App 扫码',
    '使用 Touch \'n Go 或支援的銀行 App 掃碼',
    'Scannez avec Touch \'n Go ou une appli bancaire',
    'Escanea con Touch \'n Go o tu app bancaria',
    'สแกนด้วยแอป Touch \'n Go หรือแอปธนาคารที่รองรับ',
    'امسح الرمز عبر تطبيق Touch \'n Go أو أي تطبيق بنكي'
  ],

  // Wallpaper Status & Quick Settings
  wallpaperActive: [
    'Wallpaper Active', '壁紙を適用中', 'Kertas Dinding Aktif', 'Wallpaper Aktif',
    'वॉलपेपर सक्रिय', '배경화면 적용됨', '壁纸已启用', '桌布已啟用',
    'Fond d’écran actif', 'Fondo activo', 'ใช้งานวอลเปเปอร์อยู่', 'الخلفية مفعّلة'
  ],
  themeSynced: [
    'Theme Colors Synced', 'テーマカラー同期済み', 'Warna Tema Disegerakkan', 'Warna Tema Tersinkron',
    'थीम रंग सिंक किए गए', '테마 색상 자동 동기화됨', '主题色彩已智能同步', '主題色彩已智慧同步',
    'Couleurs synchronisées', 'Colores sincronizados', 'ซิงค์สีธีมเข้ากับภาพแล้ว', 'تمت مزامنة ألوان السمة'
  ],
  colorsResync: [
    'Colors Resync', '配色を再同期', 'Segerak Semula Warna', 'Sinkron Ulang Warna',
    'रंग फिर से सिंक करें', '색상 다시 동기화', '重新提取同步配色', '重新擷取同步配色',
    'Resynchroniser les couleurs', 'Resincronizar colores', 'ซิงค์สีใหม่อีกครั้ง', 'إعادة مزامنة الألوان'
  ],
  changeWallpaper: [
    'Change Wallpaper', '壁紙を変更', 'Tukar Kertas Dinding', 'Ganti Wallpaper',
    'वॉलपेपर बदलें', '배경화면 변경', '更换壁纸', '更換桌布',
    'Changer de fond d’écran', 'Cambiar fondo', 'เปลี่ยนวอลเปเปอร์', 'تغيير الخلفية'
  ],
  removeWallpaper: [
    'Remove Wallpaper', '壁紙を削除', 'Buang Kertas Dinding', 'Hapus Wallpaper',
    'वॉलपेपर हटाएं', '배경화면 제거', '移除壁纸', '移除桌布',
    'Supprimer le fond d’écran', 'Eliminar fondo', 'ลบวอลเปเปอร์', 'إزالة الخلفية'
  ],
  skip: [
    'Skip', 'スキップ', 'Langkau', 'Lewati',
    'छोड़ें', '건너뛰기', '跳过', '略過',
    'Passer', 'Omitir', 'ข้าม', 'تخطي'
  ],
  next: [
    'Next', '次へ', 'Seterusnya', 'Lanjut',
    'आगे', '다음', '下一步', '下一步',
    'Suivant', 'Siguiente', 'ถัดไป', 'التالي'
  ],
  newPreset: [
    'New Preset', '新規プリセット', 'Pratetap Baru', 'Preset Baru',
    'नया प्रीसेट', '새 프리셋', '新建预设', '新增預設',
    'Nouveau préréglage', 'Nuevo ajuste', 'พรีเซ็ตใหม่', 'جدول جديد'
  ],
  rename: [
    'Rename', '名前を変更', 'Tukar Nama', 'Ubah Nama',
    'नाम बदलें', '이름 변경', '重命名', '重新命名',
    'Renommer', 'Renombrar', 'เปลี่ยนชื่อ', 'إعادة تسمية'
  ],
  resetPreset: [
    'Reset Preset', 'プリセット初期化', 'Set Semula Pratetap', 'Reset Preset',
    'प्रीसेट रीसेट करें', '프리셋 초기화', '重置当前预设', '重設目前預設',
    'Réinitialiser préréglage', 'Restablecer ajuste', 'รีเซ็ตพรีเซ็ต', 'إعادة ضبط الجدول'
  ],
  cardTimeFormat: [
    'Card Time Format', '時間の表示形式', 'Format Masa Kad', 'Format Waktu Kartu',
    'कार्ड समय प्रारूप', '카드 시간 표시 형식', '卡片时间格式', '卡片時間格式',
    'Format de l’heure', 'Formato de hora', 'รูปแบบเวลาบนการ์ด', 'تنسيق وقت البطاقة'
  ],
  startOnly: [
    'Start Only', '開始のみ', 'Mula Sahaja', 'Mulai Saja',
    'केवल प्रारंभ', '시작 시간만', '仅开始时间', '僅開始時間',
    'Début seul', 'Solo inicio', 'เฉพาะเวลาเริ่ม', 'البدء فقط'
  ],
  startAndEnd: [
    'Start & End', '開始〜終了', 'Mula & Tamat', 'Mulai & Selesai',
    'प्रारंभ और समाप्ति', '시작 및 종료', '开始与结束', '開始與結束',
    'Début & Fin', 'Inicio y Fin', 'เริ่มและเลิก', 'البدء والانتهاء'
  ],
  endOnly: [
    'End Only', '終了のみ', 'Tamat Sahaja', 'Selesai Saja',
    'केवल समाप्ति', '종료 시간만', '仅结束时间', '僅結束時間',
    'Fin seule', 'Solo fin', 'เฉพาะเวลาเลิก', 'الانتهاء فقط'
  ],
  adaptiveColor: [
    'Adaptive Color', '自動テーマ配色', 'Warna Adaptif', 'Warna Adaptif',
    'अनुकूली रंग', '자동 테마 색상', '智能自适应配色', '智慧自適應配色',
    'Couleur adaptative', 'Color adaptativo', 'สีปรับตามธีมอัตโนมัติ', 'ألوان متكيفة تلقائياً'
  ],
  adaptiveColorDesc: [
    '(Turn OFF to use custom/random colors)', '(個別カラーを使う場合はオフ)', '(Matikan untuk warna tersuai/rawak)', '(Matikan untuk warna kustom/acak)',
    '(कस्टम/रैंडम रंगों के लिए बंद करें)', '(개별/랜덤 색상을 쓰려면 끄세요)', '（关闭后可自由设置独立课程颜色）', '（關閉後可自由設定獨立課程顏色）',
    '(Désactivez pour couleurs perso)', '(Desactiva para colores propios)', '(ปิดเพื่อใช้สีที่กำหนดเองหรือสุ่มสี)', '(أوقفها لاستخدام ألوان مخصصة أو عشوائية)'
  ],
  smartTextFit: [
    'Smart Text Fit', 'スマート文字フィット', 'Muat Teks Pintar', 'Muat Teks Pintar',
    'स्मार्ट टेक्स्ट फ़िट', '스마트 텍스트 맞춤', '智能文字自适应', '智慧文字自適應',
    'Ajustement intelligent', 'Ajuste inteligente', 'จัดข้อความพอดีอัตโนมัติ', 'ملاءمة النص الذكية'
  ],
  smartTextFitDesc: [
    'Auto-wrap & scale long subjects', '長い科目名を自動で改行・縮小', 'Balut & skala teks panjang automatik', 'Bungkus & skala teks panjang otomatis',
    'लंबे नामों को स्वतः मोड़ें व समायोजित करें', '긴 과목명을 자동 줄바꿈 및 크기 조절', '自动换行并缩放长课程名', '自動換行並縮放長課程名',
    'Retour à la ligne et taille auto', 'Ajuste y salto de línea automático', 'ตัดบรรทัดและย่อชื่อวิชาที่ยาวอัตโนมัติ', 'التفاف وتصغير تلقائي للأسماء الطويلة'
  ],
  getStarted: [
    'Get Started', 'はじめる', 'Mula Sekarang', 'Mulai Sekarang',
    'शुरू करें', '시작하기', '立即开始', '立即開始',
    'Commencer', 'Empezar', 'เริ่มต้นใช้งาน', 'ابدأ الآن'
  ],

  // OCR Modal & Scanner Alerts
  ocrLangDetected: [
    'Language Detected', '言語を自動検出', 'Bahasa Dikesan', 'Bahasa Terdeteksi',
    'भाषा पहचानी गई', '언어 감지됨', '已检测课表语言', '已偵測課表語言',
    'Langue détectée', 'Idioma detectado', 'ตรวจพบภาษา', 'تم اكتشاف اللغة'
  ],
  ocrForeignDetected: [
    'Foreign Timetable Detected', '外国語の時間割を検出', 'Jadual Bahasa Asing Dikesan', 'Jadwal Bahasa Asing Terdeteksi',
    'विदेशी समय-सारणी पहचानी गई', '다국어 시간표 감지됨', '检测到多语言课表', '偵測到多語言課表',
    'Horaire en langue étrangère détecté', 'Horario en otro idioma detectado', 'ตรวจพบตารางเรียนภาษาต่างประเทศ', 'تم اكتشاف جدول بلغة أخرى'
  ],
  ocrDetectedTitleDynamic: [
    '{lang} Timetable Detected', '{lang}の時間割を検出', 'Jadual {lang} Dikesan', 'Jadwal {lang} Terdeteksi',
    '{lang} समय-सारणी पहचानी गई', '{lang} 시간표 감지됨', '检测到 {lang} 课表', '偵測到 {lang} 課表',
    'Horaire en {lang} détecté', 'Horario en {lang} detectado', 'ตรวจพบตารางเรียนภาษา{lang}', 'تم اكتشاف جدول باللغة {lang}'
  ],
  ocrTimetableSettings: [
    'Timetable Settings', '時間割のインポート設定', 'Tetapan Import Jadual', 'Pengaturan Impor Jadwal',
    'समय-सारणी सेटिंग्स', '시간표 가져오기 설정', '课表导入设置', '課表匯入設定',
    'Paramètres de l’horaire', 'Ajustes del horario', 'ตั้งค่าการนำเข้าตารางเรียน', 'إعدادات استيراد الجدول'
  ],
  ocrModalDesc: [
    'Choose course text display and schedule period axis format below:',
    '科目名の表示言語と時間軸のフォーマットを選択してください：',
    'Pilih paparan teks kursus dan format paksi waktu di bawah:',
    'Pilih tampilan teks mata kuliah dan format sumbu waktu di bawah:',
    'नीचे कोर्स टेक्स्ट प्रदर्शन और समय अक्ष प्रारूप चुनें:',
    '과목 텍스트 표시 방식과 시간축 형식을 아래에서 선택하세요:',
    '请在下方选择课程文字语言与时间轴显示方式：',
    '請在下方選擇課程文字語言與時間軸顯示方式：',
    'Choisissez la langue d’affichage des cours et le format horaire :',
    'Elige el idioma del texto y el formato del eje de horario:',
    'เลือกรูปแบบการแสดงชื่อวิชาและแกนเวลาด้านล่าง:',
    'اختر طريقة عرض نصوص المقررات وتنسيق محور الوقت أدناه:'
  ],
  ocrCourseTextLabel: [
    'Course Text', '科目テキスト表示', 'Teks Kursus', 'Teks Mata Kuliah',
    'कोर्स टेक्स्ट', '과목명 텍스트', '课程文字显示', '課程文字顯示',
    'Texte des cours', 'Texto del curso', 'ข้อความชื่อวิชา', 'نصوص المقررات'
  ],
  ocrKeepOriginal: [
    'Keep Original', '原文のまま', 'Kekalkan Asal', 'Tetap Asli',
    'मूल भाषा रखें', '원문 유지', '保留原文', '保留原文',
    'Garder l’original', 'Mantener original', 'คงภาษาต้นฉบับ', 'إبقاء النص الأصلي'
  ],
  ocrKeepLangDynamic: [
    'Keep {lang}', '{lang}のまま', 'Kekalkan {lang}', 'Tetap {lang}',
    '{lang} रखें', '{lang} 원문 유지', '保留{lang}', '保留{lang}',
    'Garder {lang}', 'Mantener {lang}', 'คงภาษา{lang}', 'الإبقاء على {lang}'
  ],
  ocrKeepOriginalDesc: [
    'Original characters', '元の文字で表示', 'Aksara asal', 'Teks karakter asli',
    'मूल अक्षर', '원본 문자 그대로 표시', '保持原语言文字', '保持原語言文字',
    'Caractères d’origine', 'Caracteres originales', 'แสดงตัวอักษรต้นฉบับ', 'الحروف الأصلية كما هي'
  ],
  ocrKeepLangDescDynamic: [
    'Original {lang} text', '元の{lang}テキスト', 'Teks {lang} asal', 'Teks {lang} asli',
    'मूल {lang} टेक्स्ट', '원본 {lang} 텍스트', '保留原始 {lang} 文字', '保留原始 {lang} 文字',
    'Texte original ({lang})', 'Texto original en {lang}', 'ข้อความภาษา{lang}ต้นฉบับ', 'النص الأصلي ({lang})'
  ],
  ocrTranslate: [
    'Translate', '英語に翻訳', 'Terjemah', 'Terjemahkan',
    'अनुवाद करें', '영어로 번역', '翻译为英文', '翻譯為英文',
    'Traduire', 'Traducir', 'แปลภาษา', 'ترجمة للإنجليزية'
  ],
  ocrTranslateDesc: [
    'English & Codes', '英語タイトル＆コード', 'Bahasa Inggeris & Kod', 'Bahasa Inggris & Kode',
    'अंग्रेज़ी और कोड', '영문 과목명 및 코드', '英文名称与代码', '英文名稱與代碼',
    'Anglais & Codes', 'Inglés y Códigos', 'ภาษาอังกฤษและรหัสวิชา', 'الإنجليزية والرموز'
  ],
  ocrAlreadyEnglish: [
    'Already English', 'すでに英語です', 'Sudah Bahasa Inggeris', 'Sudah Bahasa Inggris',
    'पहले से अंग्रेज़ी में है', '이미 영문입니다', '已是英文课表', '已是英文課表',
    'Déjà en anglais', 'Ya está en inglés', 'เป็นภาษาอังกฤษอยู่แล้ว', 'باللغة الإنجليزية بالفعل'
  ],
  ocrPeriodSystemTag: [
    'Period System', '時限式', 'Sistem Waktu', 'Sistem Periode',
    'पीरियड प्रणाली', '교시제 시간표', '节次课表', '節次課表',
    'Système par périodes', 'Sistema por períodos', 'ระบบคาบเรียน', 'نظام الحصص'
  ],
  ocrClockScheduleTag: [
    'Clock Schedule', '時刻式', 'Jadual Jam', 'Jadwal Jam',
    'घड़ी शेड्यूल', '시각제 시간표', '时钟课表', '時鐘課表',
    'Horaire horloge', 'Horario por horas', 'ตารางตามเวลาจริง', 'نظام الساعات'
  ],
  ocrTimeAxisFormat: [
    'Time Axis Format', '時間軸のフォーマット', 'Format Paksi Masa', 'Format Sumbu Waktu',
    'समय अक्ष प्रारूप', '시간축 표시 방식', '时间轴显示格式', '時間軸顯示格式',
    'Format de l’axe horaire', 'Formato del eje de tiempo', 'รูปแบบแกนเวลา', 'تنسيق محور الوقت'
  ],
  ocrPeriodsBtn: [
    'Periods', '時限 (1限, 2限...)', 'Waktu (1, 2...)', 'Periode (1, 2...)',
    'पीरियड (1, 2...)', '교시 (1교시, 2교시...)', '节次 (第1节, 第2节...)', '節次 (第1節, 第2節...)',
    'Périodes (1, 2...)', 'Períodos (1, 2...)', 'คาบเรียน (1, 2...)', 'حصص (1، 2...)'
  ],
  ocrClockBtn: [
    'Clock', '時刻 (09:00...)', 'Jam (09:00...)', 'Jam (09:00...)',
    'घड़ी (09:00...)', '시계 (09:00...)', '时间 (09:00...)', '時間 (09:00...)',
    'Horloge (09:00...)', 'Reloj (09:00...)', 'นาฬิกา (09:00...)', 'ساعة (09:00...)'
  ],
  ocrMapPeriodsNote: [
    'Map periods to clock schedule:', '各時限の開始時刻と長さ:', 'Padankan waktu dengan jadual jam:', 'Petakan periode ke jam:',
    'पीरियड को घड़ी के समय से जोड़ें:', '교시별 수업 시간표 매핑:', '将节次映射为具体上课时间：', '將節次對應為具體上課時間：',
    'Associer les périodes aux horaires :', 'Asignar períodos a horas:', 'เทียบคาบเรียนเป็นเวลา:', 'ربط الحصص بأوقات الساعة:'
  ],
  ocrApplyToTimetable: [
    'Apply to Timetable', '時間割に適用する', 'Guna pada Jadual', 'Terapkan ke Jadwal',
    'समय-सारणी पर लागू करें', '시간표에 적용하기', '应用至课表', '套用至課表',
    'Appliquer à l’horaire', 'Aplicar al horario', 'นำไปใช้กับตารางเรียน', 'تطبيق على الجدول'
  ],

  // OCC / CSV Group Modal
  occModalTitle: [
    'Select Your Groups', '履修クラス・組の選択', 'Pilih Kumpulan Anda', 'Pilih Kelas / Kelompok Anda',
    'अपने समूह (Groups) चुनें', '수강 분반 선택', '选择您的上课班级 / 组别', '選擇您的上課班級 / 組別',
    'Sélectionnez vos groupes', 'Selecciona tus grupos', 'เลือกกลุ่มเรียนของคุณ', 'اختر شعبك الدراسية'
  ],
  occModalSubtitle: [
    'We found multiple groups for some subjects. Select your preferred group for each course below:',
    '複数の組・セクションが見つかりました。各科目の受講クラスを選択してください：',
    'Kami menemui beberapa kumpulan bagi sesetengah subjek. Pilih kumpulan anda di bawah:',
    'Kami menemukan beberapa kelas/kelompok. Pilih kelompok yang sesuai untuk setiap mata kuliah:',
    'कुछ विषयों के लिए कई समूह मिले हैं। नीचे प्रत्येक कोर्स के लिए अपना समूह चुनें:',
    '일부 과목에 여러 분반이 있습니다. 수강 중인 분반을 선택해 주세요:',
    '部分课程包含多个班级/组别，请在下方勾选您所在的组别：',
    '部分課程包含多個班級/組別，請在下方勾選您所在的組別：',
    'Plusieurs groupes ont été détectés. Sélectionnez votre groupe pour chaque cours :',
    'Se encontraron varios grupos. Selecciona tu grupo preferido para cada materia:',
    'พบหลายกลุ่มเรียนในบางวิชา กรุณาเลือกกลุ่มเรียนของคุณด้านล่าง:',
    'تم العثور على عدة شعب لبعض المقررات. اختر شعبتك المفضلة لكل مقرر:'
  ],
  occModalSubtitleCount: [
    'Please review and select your preferred groups for all {n} subjects before importing.',
    'インポート前に全{n}科目の受講クラス・組を確認して選択してください。',
    'Sila semak dan pilih kumpulan pilihan anda untuk kesemua {n} subjek sebelum mengimport.',
    'Silakan periksa dan pilih kelompok Anda untuk {n} mata kuliah sebelum mengimpor.',
    'आयात करने से पहले कृपया सभी {n} विषयों के लिए अपने पसंदीदा समूह चुनें।',
    '가져오기 전에 총 {n}개 과목의 수강 분반을 확인하고 선택해 주세요.',
    '导入前，请核对并为全部 {n} 门课程选择对应的班级/组别。',
    '匯入前，請核對並為全部 {n} 門課程選擇對應的班級/組別。',
    'Veuillez choisir votre groupe pour les {n} matières avant d’importer.',
    'Revisa y selecciona tus grupos preferidos para las {n} materias antes de importar.',
    'กรุณาตรวจสอบและเลือกกลุ่มเรียนสำหรับทั้ง {n} วิชาก่อนนำเข้าข้อมูล',
    'يرجى مراجعة واختيار الشعب المفضلة لجميع المقررات ({n}) قبل الاستيراد.'
  ],

  // Clash Detection Alert
  clashDetectedTitle: [
    'Schedule Conflict Detected', '時間の重複（コマ被り）を検出', 'Pertindihan Jadual Dikesan', 'Bentrok Jadwal Terdeteksi',
    'शेड्यूल टकराव मिला', '시간표 중복 감지됨', '检测到课程时间冲突', '偵測到課程時間衝突',
    'Conflit d’horaire détecté', 'Conflicto de horario detectado', 'ตรวจพบเวลาเรียนชนกัน', 'تم اكتشاف تعارض في الجدول'
  ],
  clashDetectedCount: [
    'Schedule Conflict Detected ({n} Overlap)', '時間の重複を検出 ({n}件)', 'Pertindihan Jadual ({n} Bertindih)', 'Bentrok Jadwal ({n} Tumpang Tindih)',
    'शेड्यूल टकराव ({n} ओवरलैप)', '시간표 중복 감지 ({n}건 겹침)', '检测到课程冲突（{n} 处重叠）', '偵測到課程衝突（{n} 處重疊）',
    'Conflit d’horaire ({n} chevauchement)', 'Conflicto detectado ({n} cruce)', 'ตรวจพบเวลาเรียนชนกัน ({n} รายการ)', 'تعارض في الجدول ({n} تداخل)'
  ],
  clashDetectedDesc: [
    '{c1} and {c2} overlap on {day} at {time}.',
    '{day} {time} に「{c1}」と「{c2}」が重複しています。',
    '{c1} dan {c2} bertindih pada hari {day} jam {time}.',
    '{c1} dan {c2} bentrok pada hari {day} pukul {time}.',
    '{day} को {time} बजे {c1} और {c2} एक ही समय पर हैं।',
    '{day} {time}에 {c1} 수업과 {c2} 수업이 겹칩니다.',
    '{day} {time} 的「{c1}」与「{c2}」上课时间重叠。',
    '{day} {time} 的「{c1}」與「{c2}」上課時間重疊。',
    '{c1} et {c2} se chevauchent le {day} à {time}.',
    '{c1} y {c2} se superponen el {day} a las {time}.',
    '{c1} และ {c2} เวลาชนกันใน{day} เวลา {time}',
    'يتعارض {c1} مع {c2} يوم {day} الساعة {time}.'
  ],
  autoFix: [
    'Auto-Fix', '自動解消', 'Baiki Automatik', 'Perbaiki Otomatis',
    'ऑटो-फ़िक्स', '자동 해결', '一键排重', '一鍵排重',
    'Corriger auto', 'Auto-corregir', 'แก้ไขอัตโนมัติ', 'إصلاح تلقائي'
  ],
  ignore: [
    'Ignore', '無視する', 'Abaikan', 'Abaikan',
    'अनदेखा करें', '무시', '忽略', '忽略',
    'Ignorer', 'Ignorar', 'ข้ามไป', 'تجاهل'
  ],

  // Parsing & Export Progress
  analyzingSchedule: [
    'Analyzing schedule...', '時間割を解析中...', 'Menganalisis jadual...', 'Menganalisis jadwal...',
    'शेड्यूल का विश्लेषण हो रहा है...', '시간표 분석 중...', '正在智能解析课表...', '正在智慧解析課表...',
    'Analyse de l’horaire...', 'Analizando horario...', 'กำลังวิเคราะห์ตารางเรียน...', 'جارٍ تحليل الجدول...'
  ],
  ocrStep1: [
    'Reading timetable image...', '時間割の画像を読み取り中...', 'Membaca imej jadual...', 'Membaca gambar jadwal...',
    'समय-सारणी छवि पढ़ी जा रही है...', '시간표 이미지를 읽는 중...', '正在读取课表图片...', '正在讀取課表圖片...',
    'Lecture de l’image de l’horaire...', 'Leyendo imagen del horario...', 'กำลังอ่านรูปภาพตารางเรียน...', 'جارٍ قراءة صورة الجدول...'
  ],
  ocrStep2: [
    'Mapping matrix grid and time columns...', '曜日と時間軸のグリッドを解析中...', 'Memetakan grid hari & lajur masa...', 'Memetakan kolom hari dan jam...',
    'ग्रिड और समय कॉलम मैप किए जा रहे हैं...', '요일 및 시간 격자 매핑 중...', '正在识别网格行列与时间轴...', '正在辨識網格行列與時間軸...',
    'Analyse de la grille et des créneaux...', 'Mapeando cuadrícula y columnas de hora...', 'กำลังวิเคราะห์ตารางและช่วงเวลา...', 'جارٍ تحديد الشبكة وأعمدة الوقت...'
  ],
  ocrStep3: [
    'Extracting course names, codes, rooms & slots...', '科目名・コード・教室・時間を抽出中...', 'Mengekstrak nama kursus, kod & bilik...', 'Mengekstrak mata kuliah, kode & ruangan...',
    'कोर्स के नाम, कोड और कमरे निकाले जा रहे हैं...', '과목명, 코드, 강의실 및 시간 추출 중...', '正在提取课程名称、代码与教室...', '正在擷取課程名稱、代碼與教室...',
    'Extraction des cours, codes et salles...', 'Extrayendo cursos, códigos y aulas...', 'กำลังดึงชื่อวิชา รหัส และห้องเรียน...', 'جارٍ استخراج أسماء المقررات والقاعات...'
  ],
  ocrStep4: [
    'Cross-referencing schedule blocks...', '授業コマの整合性を確認中...', 'Menyemak silang blok jadual...', 'Mencocokkan blok jadwal...',
    'शेड्यूल ब्लॉक का मिलान हो रहा है...', '수업 시간 블록 교차 검증 중...', '正在校对课程时间跨度...', '正在校對課程時間跨度...',
    'Vérification des blocs horaires...', 'Verificando bloques de clases...', 'กำลังตรวจสอบความถูกต้องของคาบเรียน...', 'جارٍ مطابقة الفترات الدراسية...'
  ],
  ocrStep5: [
    'Finalizing timetable...', '時間割データを仕上げ中...', 'Menyiapkan jadual anda...', 'Menyelesaikan jadwal...',
    'समय-सारणी तैयार की जा रही है...', '시간표 생성 마무리 중...', '即将完成课表生成...', '即將完成課表產生...',
    'Finalisation de l’horaire...', 'Finalizando horario...', 'กำลังจัดเตรียมตารางเรียน...', 'جارٍ إنهاء إعداد الجدول...'
  ],
  toastOcrScanSuccess: [
    'Timetable scanned & imported!', '時間割をスキャンして追加しました！', 'Jadual berjaya diimbas & diimport!', 'Jadwal berhasil dipindai & diimpor!',
    'समय-सारणी स्कैन और आयात हो गई!', '시간표 스캔 및 가져오기 완료!', '课表识别并导入成功！', '課表辨識並匯入成功！',
    'Horaire scanné et importé !', '¡Horario escaneado e importado!', 'สแกนและนำเข้าตารางเรียนเรียบร้อย!', 'تم مسح الجدول واستيراده بنجاح!'
  ],
  ocrStepPillLabel: [
    'STEP {step}/{total}', 'ステップ {step}/{total}', 'LANGKAH {step}/{total}', 'LANGKAH {step}/{total}',
    'चरण {step}/{total}', '단계 {step}/{total}', '步骤 {step}/{total}', '步驟 {step}/{total}',
    'ÉTAPE {step}/{total}', 'PASO {step}/{total}', 'ขั้นตอน {step}/{total}', 'خطوة {step}/{total}'
  ],
  toastRetryBtn: [
    'Retry', '再試行', 'Cuba Lagi', 'Coba Lagi',
    'पुनः प्रयास', '재시도', '重试', '重試',
    'Réessayer', 'Reintentar', 'ลองใหม่', 'إعادة المحاولة'
  ],
  toastUseApiKeyBtn: [
    'API Key', 'APIキー設定', 'Kunci API', 'Kunci API',
    'API कुंजी', 'API 키 설정', '配置密钥', '設定金鑰',
    'Clé API', 'Clave API', 'ตั้งค่าคีย์', 'مفتاح API'
  ],
  importFailedTitle: [
    'Import Failed', 'インポート失敗', 'Import Gagal', 'Impor Gagal',
    'आयात विफल', '가져오기 실패', '导入失败', '匯入失敗',
    'Échec de l’importation', 'Error al importar', 'นำเข้าไม่สำเร็จ', 'فشل الاستيراد'
  ],
  importFailedUnreadableTitle: [
    'Import Failed: Image Unreadable', '読み取り失敗: 画像が不鮮明です', 'Import Gagal: Imej Tidak Jelas', 'Impor Gagal: Gambar Tidak Terbaca',
    'आयात विफल: छवि अस्पष्ट है', '가져오기 실패: 이미지 인식 불가', '导入失败：无法识别图片内容', '匯入失敗：無法辨識圖片內容',
    'Échec : Image illisible', 'Error: Imagen ilegible', 'นำเข้าไม่สำเร็จ: อ่านภาพไม่ได้', 'فشل الاستيراد: الصورة غير واضحة'
  ],
  importFailedUnreadableDesc: [
    'Could not recognize timetable text in this image. Please ensure the image is clear.',
    '画像から時間割の文字を認識できませんでした。鮮明なスクリーンショットでお試しください。',
    'Tidak dapat mengecam teks jadual dalam imej ini. Pastikan gambar jelas dan terang.',
    'Tidak dapat mengenali teks jadwal pada gambar ini. Pastikan gambar jelas dan tajam.',
    'इस छवि में समय-सारणी टेक्स्ट पहचाना नहीं जा सका। कृपया स्पष्ट छवि अपलोड करें।',
    '이미지에서 시간표 텍스트를 인식할 수 없습니다. 선명한 이미지인지 확인해 주세요.',
    '未能识别图片中的课表文字，请确保截图清晰完整。',
    '未能辨識圖片中的課表文字，請確保截圖清晰完整。',
    'Impossible de lire le texte de l’horaire. Vérifiez que l’image est bien nette.',
    'No se pudo reconocer el texto del horario. Asegúrate de que la imagen sea nítida.',
    'ไม่สามารถอ่านข้อความตารางเรียนในภาพนี้ได้ กรุณาใช้ภาพที่คมชัด',
    'تعذر التعرف على نصوص الجدول في هذه الصورة. يرجى استخدام صورة واضحة.'
  ],
  importUnavailableTitle: [
    'Import Temporarily Unavailable', 'スキャナーが一時的に混み合っています', 'Import Tidak Tersedia Sementara', 'Impor Sementara Tidak Tersedia',
    'आयात अस्थायी रूप से अनुपलब्ध', '일시적으로 가져올 수 없음', '识别服务暂时繁忙', '辨識服務暫時繁忙',
    'Importation temporairement indisponible', 'Importación temporalmente no disponible', 'ระบบนำเข้าไม่พร้อมใช้งานชั่วคราว', 'الاستيراد غير متاح مؤقتاً'
  ],
  importTrafficDesc: [
    'High server traffic right now. Please wait a moment and try again.',
    '現在アクセスが集中しています。少し待ってから再度お試しください。',
    'Trafik pelayan sedang tinggi. Sila tunggu sebentar dan cuba lagi.',
    'Lalu lintas server sedang padat. Mohon tunggu sebentar lalu coba lagi.',
    'अभी सर्वर पर अधिक ट्रैफ़िक है। कृपया थोड़ा इंतज़ार करें और पुनः प्रयास करें।',
    '현재 서버 요청이 많습니다. 잠시 후 다시 시도해 주세요.',
    '当前服务器访问量较大，请稍候片刻再试。',
    '目前伺服器訪問量較大，請稍候片刻再試。',
    'Forte affluence sur le serveur. Veuillez patienter quelques instants.',
    'Alto tráfico en el servidor ahora mismo. Espera un momento e inténtalo de nuevo.',
    'ขณะนี้มีผู้ใช้งานจำนวนมาก กรุณารอสักครู่แล้วลองใหม่อีกครั้ง',
    'يوجد ضغط عالٍ على الخادم حالياً. يرجى الانتظار قليلاً والمحاولة مجدداً.'
  ],
  importMaintenanceDesc: [
    'Schedule reader is undergoing quick maintenance. Please try again shortly.',
    'スキャナーのメンテナンス中です。まもなく再開しますので少々お待ちください。',
    'Pembaca jadual sedang diselenggara sebentar. Sila cuba sebentar lagi.',
    'Pembaca jadwal sedang dalam pemeliharaan singkat. Silakan coba sesaat lagi.',
    'शेड्यूल रीडर का त्वरित रखरखाव चल रहा है। कृपया थोड़ी देर में पुनः प्रयास करें।',
    '시간표 스캐너 점검 중입니다. 잠시 후 다시 시도해 주세요.',
    '课表识别服务正在短暂维护，请稍后再试。',
    '課表辨識服務正在短暫維護，請稍後再試。',
    'Le lecteur d’horaire est en maintenance rapide. Réessayez dans un instant.',
    'El lector de horarios está en mantenimiento breve. Inténtalo en unos minutos.',
    'ระบบอ่านตารางเรียนกำลังปรับปรุงชั่วคราว กรุณาลองใหม่ในอีกสักครู่',
    'قارئ الجداول قيد صيانة سريعة. يرجى المحاولة بعد قليل.'
  ],
  exportGeneratingWallpaper: [
    'Generating 4K Wallpaper...', '4K高画質壁紙を生成中...', 'Menjana Kertas Dinding 4K...', 'Membuat Wallpaper 4K...',
    '4K वॉलपेपर तैयार हो रहा है...', '4K 배경화면 생성 중...', '正在生成 4K 超清壁纸...', '正在產生 4K 超高畫質桌布...',
    'Génération du fond d’écran 4K...', 'Generando fondo 4K...', 'กำลังสร้างวอลเปเปอร์ 4K...', 'جارٍ إنشاء خلفية 4K...'
  ],
  exportGeneratingPdf: [
    'Generating PDF Document...', 'PDFドキュメントを生成中...', 'Menjana Dokumen PDF...', 'Membuat Dokumen PDF...',
    'PDF दस्तावेज़ तैयार हो रहा है...', 'PDF 문서 생성 중...', '正在生成 PDF 文档...', '正在產生 PDF 文件...',
    'Génération du document PDF...', 'Generando documento PDF...', 'กำลังสร้างเอกสาร PDF...', 'جارٍ إنشاء ملف PDF...'
  ],
  exportPrepLayout: [
    'Preparing layout & typography...', 'レイアウトとフォントを準備中...', 'Menyediakan susun atur & fon...', 'Menyiapkan tata letak & tipografi...',
    'लेआउट और फ़ॉन्ट तैयार हो रहे हैं...', '레이아웃 및 글꼴 준비 중...', '正在准备排版与字体...', '正在準備排版與字型...',
    'Préparation de la mise en page...', 'Preparando diseño y fuentes...', 'กำลังเตรียมเลย์เอาต์และฟอนต์...', 'جارٍ تجهيز التخطيط والخطوط...'
  ],
  exportBuildCanvas: [
    'Building high-resolution staging canvas...', '高解像度キャンバスを構築中...', 'Membina kanvas resolusi tinggi...', 'Membangun kanvas resolusi tinggi...',
    'उच्च-रिज़ॉल्यूशन कैनवास बन रहा है...', '고해상도 캔버스 구성 중...', '正在构建高分辨率画布...', '正在建構高解析度畫布...',
    'Construction du canevas HD...', 'Construyendo lienzo en alta resolución...', 'กำลังสร้างผืนผ้าใบความละเอียดสูง...', 'جارٍ بناء لوحة عالية الدقة...'
  ],
  exportRasterizing: [
    'Rasterizing ultra HD canvas & small text...', '超高精細テキストを描画中...', 'Meraster teks & kanvas Ultra HD...', 'Merender teks & kanvas Ultra HD...',
    'अल्ट्रा HD टेक्स्ट रेंडर हो रहा है...', '초고화질 텍스트 및 그래픽 렌더링 중...', '正在渲染超清画质与精细文字...', '正在渲染超高畫質與精細文字...',
    'Rendu Ultra HD des textes et détails...', 'Renderizando texto y detalles Ultra HD...', 'กำลังเรนเดอร์ภาพและตัวอักษรคมชัดพิเศษ...', 'جارٍ معالجة النصوص والتفاصيل فائقة الدقة...'
  ],
  shareOrSavePhotos: [
    'Share / Save to Photos', '共有・写真に保存', 'Kongsi / Simpan ke Foto', 'Bagikan / Simpan ke Foto',
    'शेयर करें / फ़ोटो में सेव करें', '공유 / 사진 앱에 저장', '分享 / 保存到相册', '分享 / 儲存到相簿',
    'Partager / Enregistrer dans Photos', 'Compartir / Guardar en Fotos', 'แชร์ / บันทึกลงอัลบั้มรูป', 'مشاركة / حفظ في الصور'
  ],
  shareOrSavePhotosSub: [
    'iOS Photos, AirDrop & Apps', '写真アプリ・AirDrop・SNS', 'Foto iOS, AirDrop & Aplikasi', 'Foto iOS, AirDrop & Aplikasi',
    'iOS फ़ोटो, AirDrop और ऐप्स', '사진 앱, AirDrop 및 메신저', '支持苹果相册、隔空投送与应用', '支援 iOS 相簿、AirDrop 與應用程式',
    'Photos iOS, AirDrop et applis', 'Fotos iOS, AirDrop y apps', 'แอปรูปภาพ, AirDrop และโซเชียล', 'تطبيق الصور وAirDrop والتطبيقات'
  ],
  exportReadyTitle: [
    'Wallpaper Ready!', '壁紙の準備ができました！', 'Kertas Dinding Siap!', 'Wallpaper Siap!',
    'वॉलपेपर तैयार है!', '배경화면 준비 완료!', '高清壁纸已生成！', '高畫質桌布已產生！',
    'Fond d’écran prêt !', '¡Fondo listo!', 'วอลเปเปอร์พร้อมแล้ว!', 'الخلفية جاهزة!'
  ],
  exportLongPressHint: [
    'Tap Share to Save to Photos, or press & hold the image above to save directly.',
    '「共有・写真に保存」をタップするか、上の画像を長押しして直接保存できます。',
    'Ketik Kongsi untuk Simpan ke Foto, atau tekan lama imej di atas untuk simpan terus.',
    'Ketuk Bagikan untuk Simpan ke Foto, atau tekan lama gambar di atas untuk menyimpan.',
    'फ़ोटो में सेव करने के लिए शेयर टैप करें, या सीधे सेव करने के लिए ऊपर की छवि को दबाए रखें।',
    '공유 버튼을 눌러 사진 앱에 저장하거나, 위 이미지를 길게 눌러 직접 저장하세요.',
    '点击下方“分享 / 保存到相册”，或直接长按上方图片即可保存至手机相册。',
    '點擊下方「分享 / 儲存到相簿」，或直接長按上方圖片即可儲存至手機相簿。',
    'Appuyez sur Partager pour enregistrer dans Photos, ou maintenez l’image appuyée.',
    'Toca Compartir para guardar en Fotos, o mantén presionada la imagen para guardarla.',
    'แตะแชร์เพื่อบันทึกลงรูปภาพ หรือแตะค้างที่รูปด้านบนเพื่อบันทึกโดยตรง',
    'اضغط على مشاركة للحفظ في الصور، أو اضغط مطولاً على الصورة أعلاه لحفظها مباشرة.'
  ],
  downloadFileBtn: [
    'Download File', 'ファイルを保存', 'Muat Turun Fail', 'Unduh File',
    'फ़ाइल डाउनलोड करें', '파일 다운로드', '下载文件', '下載檔案',
    'Télécharger', 'Descargar archivo', 'ดาวน์โหลดไฟล์', 'تنزيل الملف'
  ],
  copyImageBtn: [
    'Copy Image', '画像をコピー', 'Salin Imej', 'Salin Gambar',
    'छवि कॉपी करें', '이미지 복사', '复制图片', '複製圖片',
    'Copier l’image', 'Copiar imagen', 'คัดลอกรูปภาพ', 'نسخ الصورة'
  ],
  toastWallpaperSaved: [
    'Wallpaper exported in crisp HD!', '高画質壁紙を保存しました！', 'Kertas dinding HD berjaya disimpan!', 'Wallpaper HD berhasil disimpan!',
    'HD वॉलपेपर सेव हो गया!', '고화질 배경화면이 저장되었습니다!', '高清壁纸已成功导出！', '高畫質桌布已成功匯出！',
    'Fond d’écran HD exporté !', '¡Fondo HD exportado con éxito!', 'ส่งออกวอลเปเปอร์ HD เรียบร้อยแล้ว!', 'تم تصدير الخلفية بدقة عالية!'
  ],
  toastPdfSaved: [
    'PDF timetable saved!', 'PDF時間割を保存しました！', 'Jadual PDF berjaya disimpan!', 'Jadwal PDF berhasil disimpan!',
    'PDF समय-सारणी सेव हो गई!', 'PDF 시간표가 저장되었습니다!', 'PDF 课表已导出！', 'PDF 課表已匯出！',
    'emploi du temps PDF enregistré !', '¡Horario PDF guardado!', 'บันทึกไฟล์ตารางเรียน PDF แล้ว!', 'تم حفظ جدول PDF بنجاح!'
  ],
  toastImageCopied: [
    'Wallpaper copied to clipboard!', '壁紙をクリップボードにコピーしました！', 'Kertas dinding disalin ke papan keratan!', 'Wallpaper disalin ke papan klip!',
    'वॉलपेपर क्लिपबोर्ड पर कॉपी हो गया!', '배경화면이 클립보드에 복사되었습니다!', '壁纸已复制到剪贴板！', '桌布已複製到剪貼簿！',
    'Image copiée dans le presse-papiers !', '¡Imagen copiada al portapapeles!', 'คัดลอกรูปวอลเปเปอร์ไปยังคลิปบอร์ดแล้ว!', 'تم نسخ الخلفية إلى الحافظة!'
  ],

  // Smartwatch Glance View
  watchFreeSchedule: [
    'Free Schedule', '空き日', 'Jadual Lapang', 'Jadwal Kosong',
    'खाली शेड्यूल', '수업 없음', '今日无课', '今日無課',
    'Journée libre', 'Día libre', 'ตารางว่าง', 'جدول فارغ'
  ],
  watchNoClassesOn: [
    'No Classes on {day}', '{day}の授業はありません', 'Tiada Kelas pada {day}', 'Tidak Ada Kelas ({day})',
    '{day} को कोई क्लास नहीं', '{day} 수업 없음', '{day} 没有课程', '{day} 沒有課程',
    'Aucun cours ({day})', 'Sin clases ({day})', 'ไม่มีเรียนวัน{day}', 'لا توجد محاضرات ({day})'
  ],
  watchEnjoyBreak: [
    'Enjoy your study break', 'ゆっくり休んでください ✨', 'Nikmati waktu rehat anda', 'Nikmati waktu istirahatmu',
    'अपने ब्रेक का आनंद लें', '여유로운 시간을 보내세요', '好好享受休息时光吧', '好好享受休息時光吧',
    'Profitez de votre pause', 'Disfruta tu descanso', 'พักผ่อนให้เต็มที่นะ', 'استمتع بوقت استراحتك'
  ],

  // Side Sliders Badges, Modes & Customizer Tools
  modeZoomTag: ['ZOOM', 'ズーム', 'ZUM', 'ZOOM', 'ज़ूम', '줌', '缩放', '縮放', 'ZOOM', 'ZOOM', 'ซูม', 'تكبير'],
  modeRadiusTag: ['RADIUS', '角丸', 'JEJARI', 'RADIUS', 'कोना', '곡률', '圆角', '圓角', 'RAYON', 'RADIO', 'มุมมน', 'حواف'],
  modeCardRTag: ['CARD R', 'カード角', 'BUCU KAD', 'SUDUT KRT', 'कार्ड कोना', '카드 곡률', '卡片角', '卡片角', 'CARTE R', 'RADIO TRJ', 'มุมการ์ด', 'زوايا بطاقة'],
  modeTableRTag: ['TABLE R', '表の角', 'BUCU JDL', 'SUDUT TBL', 'टेबल कोना', '표 곡률', '表格角', '表格角', 'GRILLE R', 'RADIO TBL', 'มุมตาราง', 'زوايا جدول'],
  modeFontAllTag: ['FONT ALL', '全文字', 'SEMUA FON', 'SEMUA FONT', 'सभी फ़ॉन्ट', '전체 글꼴', '全局字号', '全域字級', 'POLICE', 'FUENTE', 'ฟอนต์รวม', 'كل الخطوط'],
  modeCardFontTag: ['CARD FONT', 'カード字', 'FON KAD', 'FONT KRT', 'कार्ड फ़ॉन्ट', '카드 글꼴', '卡片字号', '卡片字級', 'TXT CARTE', 'TXT TARJ', 'ฟอนต์การ์ด', 'خط البطاقة'],
  modeHdrFontTag: ['HDR FONT', '見出し字', 'FON KEPALA', 'FONT HDR', 'हेडर फ़ॉन्ट', '헤더 글꼴', '表头字号', '表頭字級', 'TXT ENTÊTE', 'TXT ENCAB', 'ฟอนต์หัว', 'خط الرأس'],
  modeTtlFontTag: ['TTL FONT', '題字', 'FON TAJUK', 'FONT JDL', 'शीर्षक फ़ॉन्ट', '제목 글꼴', '标题字号', '標題字級', 'TXT TITRE', 'TXT TÍTULO', 'ฟอนต์ชื่อ', 'خط العنوان'],
  modeTmFontTag: ['TM FONT', '署名文字', 'FON TANDA', 'FONT TM', 'हस्ताक्षर', '서명 글꼴', '水印字号', '浮水印字', 'TXT SIGN', 'TXT MARCA', 'ฟอนต์ลายน้ำ', 'خط التوقيع'],
  modeWidthTag: ['WIDTH', '横幅', 'LEBAR', 'LEBAR', 'चौड़ाई', '너비', '宽度', '寬度', 'LARGEUR', 'ANCHO', 'ความกว้าง', 'العرض'],
  modeHeightTag: ['HEIGHT', '高さ', 'TINGGI', 'TINGGI', 'ऊंचाई', '높이', '行高', '行高', 'HAUTEUR', 'ALTO', 'ความสูง', 'الارتفاع'],
  modePosXTag: ['POS X', '横位置', 'POS X', 'POS X', 'X स्थिति', '가로 위치', '水平 X', '水平 X', 'POS X', 'POS X', 'แนวนอน X', 'موضع X'],
  modePosYTag: ['POS Y', '縦位置', 'POS Y', 'POS Y', 'Y स्थिति', '세로 위치', '垂直 Y', '垂直 Y', 'POS Y', 'POS Y', 'แนวตั้ง Y', 'موضع Y'],
  modeOpacAllTag: ['OPAC ALL', '全体透明', 'LEGAP SEMUA', 'OPAS SEMUA', 'कुल पारदर्शिता', '전체 투명', '整体透明', '整體透明', 'OPACITÉ', 'OPACIDAD', 'ความทึบรวม', 'شفافية الكل'],
  modeOpacGridTag: ['OPAC GRID', '枠透明', 'LEGAP GRID', 'OPAS GRID', 'ग्रिड पारदर्शिता', '격자 투명', '网格透明', '網格透明', 'OPAC GRIL', 'OPAC CUAD', 'ความทึบตาราง', 'شفافية الشبكة'],
  modeOpacHdrTag: ['OPAC HDR', '見出透明', 'LEGAP KPL', 'OPAS HDR', 'हेडर पारदर्शिता', '헤더 투명', '表头透明', '表頭透明', 'OPAC ENT', 'OPAC ENC', 'ความทึบหัว', 'شفافية الرأس'],
  modeOpacCardTag: ['OPAC CARD', 'カード透明', 'LEGAP KAD', 'OPAS KRT', 'कार्ड पारदर्शिता', '카드 투명', '卡片透明', '卡片透明', 'OPAC CRT', 'OPAC TRJ', 'ความทึบการ์ด', 'شفافية البطاقات'],
  modeOpacTtlTag: ['OPAC TTL', '題透明', 'LEGAP TJK', 'OPAS JDL', 'शीर्षक पारदर्शिता', '제목 투명', '标题透明', '標題透明', 'OPAC TITR', 'OPAC TÍT', 'ความทึบชื่อ', 'شفافية العنوان'],
  modeOpacTmTag: ['OPAC TM', '署名透明', 'LEGAP TM', 'OPAS TM', 'वाटरमार्क', '서명 투명', '水印透明', '浮水印透', 'OPAC SIGN', 'OPAC MRC', 'ความทึบลายน้ำ', 'شفافية التوقيع'],
  modeDimTag: ['DIM', '暗さ', 'MALAP', 'REDUP', 'डिम', '어둡기', '压暗', '壓暗', 'ASSOMBRIR', 'ATENUAR', 'ลดแสง', 'تعتيم'],
  modeBlurTag: ['BLUR', 'ぼかし', 'KABUR', 'BURAM', 'धुंधला', '흐림', '模糊', '模糊', 'FLOU', 'DESENFOQUE', 'เบลอ', 'ضبابية'],

  // Slider Toast Titles & Descriptions
  sliderZoomTitle: ['Canvas Zoom', 'キャンバスズーム', 'Zum Kanvas', 'Zoom Kanvas', 'कैनवास ज़ूम', '캔버스 확대/축소', '画布缩放', '畫布縮放', 'Zoom du canevas', 'Zoom del lienzo', 'ซูมหน้าจอจำลอง', 'تكبير وتصغير اللوحة'],
  sliderZoomDesc: ['Slide to zoom canvas in/out', 'スライドしてプレビューを拡大・縮小', 'Leret untuk zum masuk/keluar', 'Geser untuk memperbesar/kecil', 'ज़ूम इन/आउट करने के लिए स्लाइड करें', '슬라이드하여 화면 확대 및 축소', '上下滑动缩放预览视图', '上下滑動縮放預覽視圖', 'Glissez pour zoomer ou dézoomer', 'Desliza para acercar o alejar', 'เลื่อนเพื่อขยายหรือย่อหน้าจอ', 'اسحب لتكبير أو تصغير المعاينة'],
  sliderRadiusBothTitle: ['Corner Radius: Both', '角丸: 時間割＆カード', 'Jejari Bucu: Kedua-dua', 'Sudut: Tabel & Kartu', 'कोने की गोलाई: दोनों', '모서리 둥글기: 전체', '圆角：表格与卡片', '圓角：表格與卡片', 'Coins : Grille & Cartes', 'Radio: Tabla y Tarjetas', 'ความมนมุม: ทั้งคู่', 'استدارة الزوايا: الكل'],
  sliderRadiusCardsTitle: ['Corner Radius: Cards', '角丸: 講義カードのみ', 'Jejari Bucu: Kad Sahaja', 'Sudut: Kartu Saja', 'कोने की गोलाई: कार्ड', '모서리 둥글기: 카드만', '圆角：仅课程卡片', '圓角：僅課程卡片', 'Coins : Cartes seules', 'Radio: Solo Tarjetas', 'ความมนมุม: เฉพาะการ์ด', 'استدارة الزوايا: البطاقات'],
  sliderRadiusTableTitle: ['Corner Radius: Timetable', '角丸: 時間割フレーム', 'Jejari Bucu: Bingkai Jadual', 'Sudut: Bingkai Tabel', 'कोने की गोलाई: समय-सारणी', '모서리 둥글기: 시간표 테두리', '圆角：仅课表外框', '圓角：僅課表外框', 'Coins : Cadre seul', 'Radio: Marco de Tabla', 'ความมนมุม: ขอบตาราง', 'استدارة الزوايا: إطار الجدول'],
  sliderRadiusDesc: ['Slide to adjust corner roundness', 'スライドして角の丸みを調整', 'Leret untuk laras kebulatan bucu', 'Geser untuk mengatur kelengkungan sudut', 'कोनों की गोलाई बदलने के लिए स्लाइड करें', '슬라이드하여 모서리 곡률 조절', '滑动调节边角圆润程度', '滑動調節邊角圓潤程度', 'Glissez pour ajuster l’arrondi', 'Desliza para ajustar el redondeo', 'เลื่อนเพื่อปรับความมนของมุม', 'اسحب لضبط استدارة الحواف'],
  sliderFontAllTitle: ['Font Scale: All Elements', '文字サイズ: すべて', 'Skala Fon: Semua Elemen', 'Ukuran Font: Semua', 'फ़ॉन्ट आकार: सभी तत्व', '글꼴 크기: 전체 요소', '字体大小：全部元素', '字體大小：全部元素', 'Police : Tous les éléments', 'Fuente: Todos los elementos', 'ขนาดตัวอักษร: ทั้งหมด', 'حجم الخط: كل العناصر'],
  sliderFontCardsTitle: ['Font Scale: Course Cards', '文字サイズ: 講義カード', 'Skala Fon: Kad Kursus', 'Ukuran Font: Kartu Kuliah', 'फ़ॉन्ट आकार: कोर्स कार्ड', '글꼴 크기: 수업 카드', '字体大小：课程卡片', '字體大小：課程卡片', 'Police : Cartes de cours', 'Fuente: Tarjetas de curso', 'ขนาดตัวอักษร: การ์ดวิชา', 'حجم الخط: بطاقات المقررات'],
  sliderFontHdrTitle: ['Font Scale: Headers & Time', '文字サイズ: 曜日・時間列', 'Skala Fon: Pengepala & Masa', 'Ukuran Font: Hari & Jam', 'फ़ॉन्ट आकार: हेडर और समय', '글꼴 크기: 요일 및 시간', '字体大小：星期与时间栏', '字體大小：星期與時間欄', 'Police : Jours & Heures', 'Fuente: Encabezados y Hora', 'ขนาดตัวอักษร: หัวตารางและเวลา', 'حجم الخط: الأيام والأوقات'],
  sliderFontTtlTitle: ['Font Scale: Title Bar', '文字サイズ: タイトル', 'Skala Fon: Tajuk', 'Ukuran Font: Judul', 'फ़ॉन्ट आकार: शीर्षक बार', '글꼴 크기: 제목 표시줄', '字体大小：顶部主标题', '字體大小：頂部主標題', 'Police : Barre de titre', 'Fuente: Barra de título', 'ขนาดตัวอักษร: ชื่อตาราง', 'حجم الخط: شريط العنوان'],
  sliderFontTmTitle: ['Font Scale: Trademark', '文字サイズ: 署名・ロゴ', 'Skala Fon: Cap Dagang', 'Ukuran Font: Tanda Tangan', 'फ़ॉन्ट आकार: ट्रेडमार्क', '글꼴 크기: 서명/워터마크', '字体大小：底部署名水印', '字體大小：底部署名浮水印', 'Police : Signature', 'Fuente: Firma / Marca', 'ขนาดตัวอักษร: ลายน้ำ', 'حجم الخط: التوقيع'],
  sliderFontDesc: ['Slide to adjust font size', 'スライドして文字サイズを調整', 'Leret untuk laras saiz tulisan', 'Geser untuk mengatur ukuran teks', 'फ़ॉन्ट आकार बदलने के लिए स्लाइड करें', '슬라이드하여 글자 크기 조절', '上下滑动调节文字缩放比例', '上下滑動調節文字縮放比例', 'Glissez pour ajuster la taille du texte', 'Desliza para ajustar el tamaño de letra', 'เลื่อนเพื่อปรับขนาดตัวอักษร', 'اسحب لضبط حجم النص'],
  sliderWidthTitle: ['Timetable Width', '時間割の横幅', 'Lebar Jadual', 'Lebar Tabel', 'समय-सारणी चौड़ाई', '시간표 가로 너비', '课表整体宽度', '課表整體寬度', 'Largeur de l’horaire', 'Ancho del horario', 'ความกว้างตารางเรียน', 'عرض الجدول'],
  sliderWidthDesc: ['Slide to adjust timetable width (↔)', 'スライドして左右の横幅を調整 (↔)', 'Leret untuk laras lebar jadual (↔)', 'Geser untuk mengatur lebar tabel (↔)', 'चौड़ाई बदलने के लिए स्लाइड करें (↔)', '슬라이드하여 시간표 너비 조절 (↔)', '滑动调节课表左右宽度比例 (↔)', '滑動調節課表左右寬度比例 (↔)', 'Glissez pour régler la largeur (↔)', 'Desliza para ajustar el ancho (↔)', 'เลื่อนเพื่อปรับความกว้างตาราง (↔)', 'اسحب لضبط عرض الجدول (↔)'],
  sliderHeightTitle: ['Timetable Height', '1コマの縦幅', 'Tinggi Baris Jadual', 'Tinggi Baris Tabel', 'समय-सारणी ऊंचाई', '시간표 세로 행 높이', '课表单行高度', '課表單行高度', 'Hauteur des lignes', 'Alto de filas', 'ความสูงของแถวตาราง', 'ارتفاع صفوف الجدول'],
  sliderHeightDesc: ['Slide to adjust row height (↕)', 'スライドして1時間あたりの高さを調整 (↕)', 'Leret untuk laras tinggi baris (↕)', 'Geser untuk mengatur tinggi baris (↕)', 'पंक्ति की ऊंचाई बदलने के लिए स्लाइड करें (↕)', '슬라이드하여 시간표 행 높이 조절 (↕)', '滑动调节每节课的垂直高度 (↕)', '滑動調節每節課的垂直高度 (↕)', 'Glissez pour régler la hauteur (↕)', 'Desliza para ajustar el alto (↕)', 'เลื่อนเพื่อปรับความสูงแต่ละช่อง (↕)', 'اسحب لضبط ارتفاع الصفوف (↕)'],
  sliderPosXTitle: ['Timetable X-Position', '水平位置 (左右移動)', 'Kedudukan X Jadual', 'Posisi Horizontal (X)', 'क्षैतिज स्थिति (X)', '시간표 가로 위치 (X)', '课表水平位置 (X)', '課表水平位置 (X)', 'Position horizontale (X)', 'Posición horizontal (X)', 'ตำแหน่งแนวนอน (X)', 'الموضع الأفقي (X)'],
  sliderPosXDesc: ['Slide to offset timetable left/right (⬌)', 'スライドして時間割を左右に移動 (⬌)', 'Leret untuk gerakkan jadual ke kiri/kanan (⬌)', 'Geser tabel ke kiri atau kanan (⬌)', 'बाएं/दाएं खिसकाने के लिए स्लाइड करें (⬌)', '슬라이드하여 시간표를 좌우로 이동 (⬌)', '滑动微调课表左右偏移位置 (⬌)', '滑動微調課表左右偏移位置 (⬌)', 'Glissez pour déplacer à gauche/droite (⬌)', 'Desliza para mover a izq./der. (⬌)', 'เลื่อนเพื่อขยับตารางซ้าย/ขวา (⬌)', 'اسحب لتحريك الجدول يميناً أو يساراً (⬌)'],
  sliderPosYTitle: ['Timetable Y-Position', '垂直位置 (上下移動)', 'Kedudukan Y Jadual', 'Posisi Vertikal (Y)', 'लंबवत स्थिति (Y)', '시간표 세로 위치 (Y)', '课表垂直位置 (Y)', '課表垂直位置 (Y)', 'Position verticale (Y)', 'Posición vertical (Y)', 'ตำแหน่งแนวตั้ง (Y)', 'الموضع الرأسي (Y)'],
  sliderPosYDesc: ['Slide to offset timetable up/down (⬍)', 'スライドして時間割を上下に移動 (⬍)', 'Leret untuk gerakkan jadual atas/bawah (⬍)', 'Geser tabel ke atas atau bawah (⬍)', 'ऊपर/नीचे खिसकाने के लिए स्लाइड करें (⬍)', '슬라이드하여 시간표를 상하로 이동 (⬍)', '滑动避开锁屏时钟调整上下位置 (⬍)', '滑動避開鎖屏時鐘調整上下位置 (⬍)', 'Glissez pour déplacer en haut/bas (⬍)', 'Desliza para mover arriba/abajo (⬍)', 'เลื่อนเพื่อขยับตารางขึ้น/ลง (⬍)', 'اسحب لتحريك الجدول للأعلى أو الأسفل (⬍)'],
  sliderOpacAllTitle: ['Opacity: All Elements', '不透明度: 時間割全体', 'Kelegapan: Semua Elemen', 'Opasitas: Semua Elemen', 'पारदर्शिता: सभी तत्व', '투명도: 전체 시간표', '透明度：整个课表', '透明度：整個課表', 'Opacité : Tout l’horaire', 'Opacidad: Todo el horario', 'ความทึบแสง: ทั้งตาราง', 'الشفافية: كامل الجدول'],
  sliderOpacGridTitle: ['Opacity: Grid Slots', '不透明度: 空きマス・枠線', 'Kelegapan: Petak Grid', 'Opasitas: Kotak Grid', 'पारदर्शिता: ग्रिड स्लॉट', '투명도: 배경 격자', '透明度：背景网格线', '透明度：背景網格線', 'Opacité : Grille de fond', 'Opacidad: Cuadrícula', 'ความทึบแสง: ช่องตาราง', 'الشفافية: خطوط الشبكة'],
  sliderOpacHdrTitle: ['Opacity: Headers & Time', '不透明度: 曜日・時間ヘッダー', 'Kelegapan: Pengepala & Masa', 'Opasitas: Header & Jam', 'पारदर्शिता: हेडर और समय', '투명도: 요일 및 시간 헤더', '透明度：表头与时间栏', '透明度：表頭與時間欄', 'Opacité : En-têtes', 'Opacidad: Encabezados', 'ความทึบแสง: หัวตาราง', 'الشفافية: الرأس والأوقات'],
  sliderOpacCardTitle: ['Opacity: Course Cards', '不透明度: 講義カード', 'Kelegapan: Kad Kursus', 'Opasitas: Kartu Kuliah', 'पारदर्शिता: कोर्स कार्ड', '투명도: 수업 카드', '透明度：课程卡片', '透明度：課程卡片', 'Opacité : Cartes de cours', 'Opacidad: Tarjetas', 'ความทึบแสง: การ์ดวิชา', 'الشفافية: بطاقات المقررات'],
  sliderOpacTtlTitle: ['Opacity: Title Bar', '不透明度: タイトルバー', 'Kelegapan: Bar Tajuk', 'Opasitas: Baris Judul', 'पारदर्शिता: शीर्षक बार', '투명도: 제목 표시줄', '透明度：顶部标题栏', '透明度：頂部標題欄', 'Opacité : Barre de titre', 'Opacidad: Título', 'ความทึบแสง: แถบชื่อตาราง', 'الشفافية: شريط العنوان'],
  sliderOpacTmTitle: ['Opacity: Trademark', '不透明度: 署名・ロゴ', 'Kelegapan: Cap Dagang', 'Opasitas: Tanda Tangan', 'पारदर्शिता: वाटरमार्क', '투명도: 서명/워터마크', '透明度：底部署名水印', '透明度：底部署名浮水印', 'Opacité : Signature', 'Opacidad: Firma / Marca', 'ความทึบแสง: ลายน้ำ', 'الشفافية: التوقيع'],
  sliderOpacDesc: ['Slide to adjust transparency', 'スライドして透け感を調整', 'Leret untuk laras tahap ketelusan', 'Geser untuk mengatur transparansi', 'पारदर्शिता बदलने के लिए स्लाइड करें', '슬라이드하여 투명도 조절', '滑动调节背景透出程度', '滑動調節背景透出程度', 'Glissez pour régler la transparence', 'Desliza para ajustar la transparencia', 'เลื่อนเพื่อปรับระดับความโปร่งใส', 'اسحب لضبط درجة الشفافية'],
  sliderDimTitle: ['Wallpaper Dimming', '壁紙の暗さ調整', 'Malapkan Kertas Dinding', 'Peredupan Wallpaper', 'वॉलपेपर डिमिंग', '배경화면 어둡기 조절', '壁纸压暗遮罩', '桌布壓暗遮罩', 'Assombrissement du fond', 'Atenuación de fondo', 'ปรับความมืดวอลเปเปอร์', 'تعتيم الخلفية'],
  sliderDimDesc: ['Slide to adjust wallpaper darkness', 'スライドして壁紙のトーンを落ち着かせる', 'Leret untuk laras tahap kemalapan gambar', 'Geser untuk meredupkan kecerahan gambar', 'वॉलपेपर को गहरा करने के लिए स्लाइड करें', '슬라이드하여 배경화면 밝기 낮추기', '滑动压暗壁纸以突出课表文字', '滑動壓暗桌布以突顯課表文字', 'Glissez pour assombrir le fond d’écran', 'Desliza para oscurecer el fondo', 'เลื่อนเพื่อลดแสงพื้นหลังให้อ่านง่ายขึ้น', 'اسحب لتعتيم الخلفية وإبراز الجدول'],
  sliderBlurTitle: ['Wallpaper Blur', '壁紙のぼかし', 'Kabur Kertas Dinding', 'Buram Wallpaper', 'वॉलपेपर धुंधलापन', '배경화면 흐림 효과', '壁纸景深模糊', '桌布景深模糊', 'Flou du fond d’écran', 'Desenfoque de fondo', 'เบลอภาพวอลเปเปอร์', 'ضبابية الخلفية'],
  sliderBlurDesc: ['Slide to adjust wallpaper blur intensity', 'スライドして背景のぼかし具合を調整', 'Leret untuk laras keamatan kabur latar', 'Geser untuk mengatur tingkat buram latar', 'धुंधलापन बढ़ाने/घटाने के लिए स्लाइड करें', '슬라이드하여 배경 흐림 강도 조절', '滑动调节壁纸毛玻璃模糊程度', '滑動調節桌布毛玻璃模糊程度', 'Glissez pour régler l’intensité du flou', 'Desliza para ajustar el desenfoque', 'เลื่อนเพื่อปรับความเบลอของวอลเปเปอร์', 'اسحب لضبط درجة ضبابية الخلفية'],

  // Customizer Tool Names & Descs
  toolZoomDesc: ['Scale & fit (40% - 150%)', '表示倍率の拡大・縮小 (40%〜150%)', 'Skala & muat (40% - 150%)', 'Skala tampilan (40% - 150%)', 'स्केल और फ़िट (40% - 150%)', '화면 배율 조절 (40% - 150%)', '画布视野缩放 (40% - 150%)', '畫布視野縮放 (40% - 150%)', 'Échelle du canevas (40% - 150%)', 'Escala del lienzo (40% - 150%)', 'ย่อ/ขยายขนาดมุมมอง (40% - 150%)', 'تكبير وتصغير العرض (40% - 150%)'],
  toolRadiusDesc: ['Roundness (frame & cards)', '外枠とカードの角丸調整', 'Kebulatan (bingkai & kad)', 'Kelengkungan (bingkai & kartu)', 'गोलाई (फ़्रेम और कार्ड)', '테두리 및 카드 모서리 곡률', '表格外框与卡片圆角', '表格外框與卡片圓角', 'Arrondi (cadre et cartes)', 'Redondeo (marco y tarjetas)', 'ความมนของกรอบและการ์ด', 'استدارة الإطار والبطاقات'],
  toolFontDesc: ['Typography scaling & drawer', '文字サイズ調整＆フォント選択', 'Saiz tulisan & pilihan fon', 'Ukuran teks & pilihan font', 'फ़ॉन्ट आकार और चयन', '글자 크기 조절 및 글꼴 메뉴', '字号缩放与字体选择面板', '字級縮放與字型選擇面板', 'Taille du texte et polices', 'Tamaño de letra y fuentes', 'ขนาดตัวอักษรและเมนูฟอนต์', 'حجم الخط وقائمة الخطوط'],
  toolLayoutName: ['Grid Layout', 'グリッド配置', 'Susun Atur Grid', 'Tata Letak Grid', 'ग्रिड लेआउट', '시간표 배치', '版面尺寸位置', '版面尺寸位置', 'Disposition grille', 'Diseño de cuadrícula', 'เลย์เอาต์ตาราง', 'تخطيط الشبكة'],
  toolLayoutDesc: ['Width, Height, X, Y & Days', '幅・高さ・位置・曜日の設定', 'Lebar, Tinggi, X, Y & Hari', 'Lebar, Tinggi, X, Y & Hari', 'चौड़ाई, ऊंचाई, X, Y और दिन', '너비, 높이, 위치 및 요일 설정', '宽高比例、偏移位置与星期', '寬高比例、偏移位置與星期', 'Largeur, Hauteur, X, Y et Jours', 'Ancho, Alto, X, Y y Días', 'ความกว้าง สูง ตำแหน่ง และวันเรียน', 'العرض والارتفاع والموضع والأيام'],
  toolOpacityName: ['Card Opacity', '不透明度', 'Kelegapan Kad', 'Opasitas Kartu', 'कार्ड पारदर्शिता', '투명도 조절', '元素透明度', '元素透明度', 'Opacité des cartes', 'Opacidad', 'ความโปร่งใส', 'شفافية العناصر'],
  toolOpacityDesc: ['Glass & card transparency', '時間割やカードの透け感調整', 'Ketelusan kaca & kad', 'Transparansi kaca & kartu', 'ग्लास और कार्ड पारदर्शिता', '배경 격자 및 카드 투명도', '调节网格、表头与卡片透光度', '調節網格、表頭與卡片透光度', 'Transparence verre et cartes', 'Transparencia de tabla y tarjetas', 'ปรับความโปร่งใสของตารางและการ์ด', 'ضبط شفافية الشبكة والبطاقات'],
  toolBlurName: ['Wallpaper Effects', '壁紙エフェクト', 'Kesan Kertas Dinding', 'Efek Wallpaper', 'वॉलपेपर प्रभाव', '배경화면 효과', '壁纸景深特效', '桌布景深特效', 'Effets fond d’écran', 'Efectos de fondo', 'เอฟเฟกต์วอลเปเปอร์', 'تأثيرات الخلفية'],
  toolBlurDesc: ['Wallpaper blur & dimming', '背景のぼかし＆暗さ調整', 'Kabur & malapkan latar', 'Buram & peredupan latar', 'वॉलपेपर धुंधलापन और डिमिंग', '배경 흐림 및 어둡기 조절', '壁纸毛玻璃模糊与压暗调节', '桌布毛玻璃模糊與壓暗調節', 'Flou et assombrissement', 'Desenfoque y atenuación', 'เบลอและลดความสว่างพื้นหลัง', 'ضبابية وتعتيم صورة الخلفية'],

  // Interactive Spotlight Tour (6 Steps)
  tourQuickGuide: [
    '✨ Quick Guide', '✨ クイックガイド', '✨ Panduan Pantas', '✨ Panduan Cepat',
    '✨ त्वरित गाइड', '✨ 빠른 가이드', '✨ 快速导览', '✨ 快速導覽',
    '✨ Guide rapide', '✨ Guía rápida', '✨ คู่มือเริ่มต้น', '✨ دليل سريع'
  ],
  tourStepBadge: [
    'Step {cur} of {total}', 'ステップ {cur} / {total}', 'Langkah {cur} drp {total}', 'Langkah {cur} dari {total}',
    'चरण {cur} / {total}', '{total}단계 중 {cur}단계', '第 {cur} / {total} 步', '第 {cur} / {total} 步',
    'Étape {cur} sur {total}', 'Paso {cur} de {total}', 'ขั้นตอน {cur} จาก {total}', 'الخطوة {cur} من {total}'
  ],
  tour1Tag: ['Left Sidebar', '左サイドバー', 'Bar Sisi Kiri', 'Bilah Sisi Kiri', 'बायां साइडबार', '왼쪽 사이드바', '左侧菜单栏', '左側選單欄', 'Menu gauche', 'Menú izquierdo', 'แถบเมนูซ้าย', 'القائمة اليسرى'],
  tour1Title: ['Language, Support & Info', '言語切替・サポート・アプリ情報', 'Bahasa, Sokongan & Info', 'Bahasa, Dukungan & Info', 'भाषा, सहयोग और जानकारी', '언어 설정 및 앱 안내', '多语言切换与关于应用', '多語言切換與關於應用', 'Langues, Soutien & Infos', 'Idiomas, Soporte e Info', 'เปลี่ยนภาษา สนับสนุน และข้อมูลแอป', 'اللغات والدعم ومعلومات التطبيق'],
  tour1Desc: [
    'Switch between 12 languages instantly via the Globe button, support Schedully, or learn more about what Schedully can do!',
    '地球儀アイコンから12言語へ瞬時に切り替えたり、開発者へのサポートや機能紹介を確認できます！',
    'Tukar antara 12 bahasa serta-merta melalui ikon Glob, sokong pembangun, atau lihat ciri penuh Schedully!',
    'Beralih ke 12 bahasa secara instan lewat ikon Globe, dukung pembuat, atau pelajari fitur lengkap Schedully!',
    'ग्लोब आइकन से तुरंत 12 भाषाओं में बदलें, निर्माता का सहयोग करें, और Schedully की विशेषताएं जानें!',
    '지구본 아이콘을 눌러 12개 언어로 즉시 전환하고, 후원 및 주요 기능을 확인해 보세요!',
    '点击地球图标即可在 12 种语言间即时切换，查看功能亮点或支持创作者！',
    '點擊地球圖示即可在 12 種語言間即時切換，查看功能亮點或支持創作者！',
    'Changez instantanément parmi 12 langues via l’icône Globe, soutenez le créateur et découvrez toutes les fonctions !',
    '¡Cambia entre 12 idiomas al instante con el icono del Globo, apoya al creador o descubre todo sobre Schedully!',
    'สลับภาษาได้ทันทีถึง 12 ภาษาผ่านไอคอนลูกโลก ร่วมสนับสนุนผู้พัฒนา และดูฟีเจอร์เด่นของแอป!',
    'بدّل فوراً بين 12 لغة عبر أيقونة الكرة الأرضية، وادعم المطور وتعرّف على مزايا التطبيق!'
  ],
  tour2Tag: ['Action Pills', '下部ツールバー', 'Bar Tindakan', 'Bilah Aksi', 'एक्शन टूलबार', '하단 액션 바', '底部快捷工具栏', '底部快速工具欄', 'Barre d’actions', 'Barra de acciones', 'แถบเครื่องมือด่วน', 'شريط الأدوات السريع'],
  tour2Title: ['Floating Theme, Add & Undo Toolbar', 'テーマ・講義追加・元に戻すバー', 'Tema, Tambah & Buat Asal', 'Tema, Tambah & Urungkan', 'थीम, कोर्स जोड़ें और अनडू बार', '테마·수업 추가·실행 취소 바', '主题配色、添加课程与撤销栏', '主題配色、新增課程與復原欄', 'Thèmes, Ajout & Historique', 'Temas, Agregar y Deshacer', 'แถบธีม เพิ่มวิชา และย้อนกลับ', 'شريط السمات والإضافة والتراجع'],
  tour2Desc: [
    'Pick 25+ palettes & custom colors, tap "+" to add courses, toggle Dark/Light mode, shuffle colors, or Undo & Redo any change!',
    '25種類以上の配色や壁紙抽出カラーを選び、「＋」で講義を追加、ダーク/ライト切替、元に戻す・やり直しもワンタップ！',
    'Pilih 25+ palet warna, tekan "+" untuk tambah kursus, tukar mod Gelap/Cerah, kocok warna, atau Buat Asal & Buat Semula!',
    'Pilih 25+ palet warna, ketuk "+" untuk tambah kuliah, ubah mode Gelap/Terang, acak warna, serta Undo & Redo kapan saja!',
    '25+ कलर पैलेट चुनें, "+" से कोर्स जोड़ें, डार्क/लाइट मोड बदलें, रंग शफ़ल करें या किसी भी बदलाव को अनडू/रीडू करें!',
    '25가지 이상의 팔레트와 배경화면 색상을 고르고, "+"로 수업 추가, 다크/라이트 전환, 실행 취소 및 다시 실행을 간편하게 쓰세요!',
    '精选 25+ 主题配色与壁纸取色，点击“+”添加课程，一键切换深浅模式、随机配色或随时撤销/重做！',
    '精選 25+ 主題配色與桌布取色，點擊「+」新增課程，一鍵切換深淺模式、隨機配色或隨時復原/重做！',
    'Choisissez parmi 25+ palettes, appuyez sur « + » pour ajouter un cours, basculez Clair/Sombre ou annulez vos actions !',
    '¡Elige entre 25+ paletas, pulsa "+" para añadir clases, alterna modo Claro/Oscuro, mezcla colores o Deshaz/Rehaz cambios!',
    'เลือกพาเลตต์สีกว่า 25 แบบ แตะ "+" เพื่อเพิ่มวิชา สลับโหมดมืด/สว่าง สุ่มสี หรือกดย้อนกลับ/ทำซ้ำได้ทันที!',
    'اختر من أكثر من 25 لوحة ألوان، واضغط "+" لإضافة مقرر، وبدّل الوضع الداكن/الفاتح أو تراجع عن أي خطوة!'
  ],
  tour3Tag: ['Canvas Controls', 'キャンバス設定', 'Kawalan Kanvas', 'Kontrol Kanvas', 'कैनवास नियंत्रण', '캔버스 컨트롤', '画布与设备控制', '畫布與裝置控制', 'Contrôles canevas', 'Controles de lienzo', 'ตั้งค่าหน้าจอจำลอง', 'تحكم اللوحة والجهاز'],
  tour3Title: ['Display & Device Mockups', '端末モデル＆タイトル設定', 'Model Peranti & Tajuk', 'Model Perangkat & Judul', 'डिवाइस मॉडल और शीर्षक नियंत्रण', '기기 모델 및 제목 설정', '设备模型切换与标题签名', '裝置模型切換與標題簽名', 'Modèles d’appareils & Titre', 'Modelos de dispositivo y Título', 'เลือกอุปกรณ์และตั้งชื่อตาราง', 'نماذج الأجهزة والعنوان'],
  tour3Desc: [
    'Switch between Phone, Tablet, Smartwatch, and Paper views, toggle lockscreen clock UI, and customize your title or signature!',
    'スマホ・タブレット・ウォッチ・用紙モデルを切り替え、ロック画面時計の表示/非表示やタイトル・署名を自由に編集できます！',
    'Tukar antara paparan Telefon, Tablet, Jam Pintar dan Kertas, kawal UI jam skrin kunci, serta sunting tajuk atau tandatangan!',
    'Beralih antara tampilan Ponsel, Tablet, Jam Pintar, dan Kertas, atur jam layar kunci, serta sesuaikan judul atau tanda tangan!',
    'फ़ोन, टैबलेट, स्मार्टवॉच और पेपर व्यू बदलें, लॉकस्क्रीन घड़ी चालू/बंद करें और अपना शीर्षक या हस्ताक्षर संपादित करें!',
    '스마트폰, 태블릿, 스마트워치, 종이 모드를 전환하고 잠금화면 시계 UI 표시 여부와 시간표 제목·서명을 꾸며보세요!',
    '自由切换手机、平板、手表与打印纸张预览，开关锁屏时钟组件，定制专属课表标题与底部签名！',
    '自由切換手機、平板、手錶與列印紙張預覽，開關鎖定畫面時鐘組件，自訂專屬課表標題與底部簽名！',
    'Basculez entre Téléphone, Tablette, Montre et Papier, affichez l’horloge verrouillée et personnalisez votre titre !',
    '¡Cambia entre Teléfono, Tableta, Reloj y Papel, activa el reloj de bloqueo y personaliza tu título o firma!',
    'สลับมุมมองโทรศัพท์ แท็บเล็ต สมาร์ทวอทช์ และกระดาษ เปิด/ปิดนาฬิกาหน้าจอล็อก และแก้ไขชื่อตารางหรือลายน้ำได้อิสระ!',
    'بدّل بين الهاتف واللوحي والساعة الذكية والورق، وتحكم بساعة شاشة القفل وعدّل عنوان الجدول وتوقيعك!'
  ],
  tour4Tag: ['Aspect Ratio', '画面比率', 'Nisbah Skrin', 'Rasio Layar', 'स्क्रीन अनुपात', '화면 비율', '屏幕比例预设', '螢幕比例預設', 'Format d’écran', 'Relación de aspecto', 'สัดส่วนหน้าจอ', 'أبعاد الشاشة'],
  tour4Title: ['Exact Screen Aspect Ratios', '端末ぴったりの画面比率', 'Nisbah Skrin Tepat', 'Rasio Layar Presisi', 'सटीक स्क्रीन अनुपात प्रीसेट', '정확한 기기 화면 비율', '精准适配手机平板屏幕比例', '精準適配手機平板螢幕比例', 'Formats d’écran sur mesure', 'Formatos de pantalla exactos', 'สัดส่วนหน้าจอตรงรุ่นเป๊ะ', 'نسب أبعاد مطابقة لجهازك'],
  tour4Desc: [
    'Pick Android 20:9, iOS 19.5:9, iPad 4:3, Watch shapes, or Auto Match for a 1:1 lockscreen fit with zero cropping!',
    'Android 20:9、iOS 19.5:9、iPad 4:3、ウォッチ形状や自動マッチから選んで、端が切れない完璧な壁紙を作成！',
    'Pilih Android 20:9, iOS 19.5:9, iPad 4:3, bentuk Jam atau Auto Padan supaya muat 1:1 tanpa terpotong pada skrin kunci!',
    'Pilih Android 20:9, iOS 19.5:9, iPad 4:3, bentuk Jam, atau Otomatis agar pas 1:1 di layar kunci tanpa terpotong!',
    'बिना किसी क्रॉपिंग के सटीक लॉकस्क्रीन फ़िट के लिए Android 20:9, iOS 19.5:9, iPad 4:3 या ऑटो मैच चुनें!',
    'Android 20:9, iOS 19.5:9, iPad 4:3 또는 자동 맞춤을 선택해 잘림 없이 딱 맞는 배경화면을 만드세요!',
    '支持 Android 20:9、iOS 19.5:9、iPad 4:3、手表表盘及自动屏幕匹配，1:1 完美贴合不裁切！',
    '支援 Android 20:9、iOS 19.5:9、iPad 4:3、手錶錶盤及自動螢幕符合，1:1 完美貼合不裁切！',
    'Choisissez Android 20:9, iOS 19.5:9, iPad 4:3 ou Auto pour un ajustement parfait sans aucun recadrage !',
    '¡Elige Android 20:9, iOS 19.5:9, iPad 4:3 o Auto para un ajuste exacto 1:1 sin recortes en tu pantalla!',
    'เลือกสัดส่วน Android 20:9, iOS 19.5:9, iPad 4:3 หรือปรับอัตโนมัติ เพื่อให้พอดีหน้าจอล็อก 1:1 ไม่โดนตัดขอบ!',
    'اختر أبعاد Android 20:9 أو iOS 19.5:9 أو iPad 4:3 أو المطابقة التلقائية لمقاس مثالي دون أي اقتصاص!'
  ],
  tour5Tag: ['Right Sidebar', '右サイドバー', 'Bar Sisi Kanan', 'Bilah Sisi Kanan', 'दायां साइडबार', '오른쪽 사이드바', '右侧课程管理', '右側課程管理', 'Panneau droit', 'Panel derecho', 'แถบจัดการวิชาขวา', 'لوحة المقررات اليمنى'],
  tour5Title: ['Course & Preset Manager', '講義リスト＆プリセット管理', 'Pengurus Kursus & Pratetap', 'Manajer Kuliah & Preset', 'कोर्स और प्रीसेट प्रबंधक', '수업 목록 및 프리셋 관리', '课程清单与多套预设管理', '課程清單與多套預設管理', 'Gestion des cours & préréglages', 'Gestor de cursos y ajustes', 'จัดการรายวิชาและพรีเซ็ต', 'إدارة المقررات والجداول'],
  tour5Desc: [
    'Search & edit courses inline, switch between multiple semester presets, and detect or auto-fix schedule overlaps!',
    '登録した講義の検索・個別編集、複数セメスターのプリセット切り替え、コマ被りの自動検出・解消が行えます！',
    'Cari & sunting kursus secara terus, tukar antara pratetap semester berbeza, dan kesan pertindihan masa secara automatik!',
    'Cari & edit mata kuliah secara langsung, simpan banyak preset semester, dan deteksi jadwal bentrok otomatis!',
    'कोर्स खोजें और संपादित करें, अलग-अलग सेमेस्टर प्रीसेट बदलें, और समय टकराव को तुरंत पहचानें व ठीक करें!',
    '수업을 검색하고 바로 수정하며, 학기별 프리셋 전환과 시간표 중복 자동 해결 기능을 활용할 수 있습니다!',
    '支持搜索与展开编辑每门课程、创建切换多学期课表预设，并实时检测与自动解决时间冲突！',
    '支援搜尋與展開編輯每門課程、建立切換多學期課表預設，並即時偵測與自動解決時間衝突！',
    'Recherchez et modifiez vos cours, gérez plusieurs préréglages de semestre et résolvez les conflits horaires !',
    '¡Busca y edita tus clases al instante, guarda múltiples horarios por semestre y resuelve cruces de horas!',
    'ค้นหาและแก้ไขรายละเอียดวิชาได้ทันที สลับพรีเซ็ตแยกตามเทอม และตรวจจับเวลาเรียนชนกันอัตโนมัติ!',
    'ابحث وعدّل مقرراتك مباشرة، وتنقّل بين جداول الفصول المختلفة واكتشف التعارضات الزمنية وعالجها تلقائياً!'
  ],
  tour6Tag: ['Top Import / Export', '上部インポート・出力', 'Import / Eksport Atas', 'Impor / Ekspor Atas', 'शीर्ष आयात / निर्यात', '상단 가져오기/내보내기', '顶部导入与导出', '頂部匯入與匯出', 'Import / Export haut', 'Importar / Exportar', 'ปุ่มนำเข้าและส่งออก', 'شريط الاستيراد والتصدير'],
  tour6Title: ['AI Scan, 4K Export & Cloud Sync', 'AI画像読取・4K保存・クラウド同期', 'Imbasan AI, Eksport 4K & Awan', 'Scan AI, Ekspor 4K & Sinkron Cloud', 'AI स्कैन, 4K निर्यात और क्लाउड सिंक', 'AI 스캔·4K 저장·클라우드 동기화', 'AI 识图导入、4K 导出与云同步', 'AI 識圖匯入、4K 匯出與雲端同步', 'Scan IA, Export 4K & Cloud', 'Escaneo IA, Exportación 4K y Nube', 'สแกน AI ส่งออก 4K และซิงค์คลาวด์', 'مسح ذكي وتصدير 4K ومزامنة سحابية'],
  tour6Desc: [
    'Import screenshots/CSV/.ics, export 4K PNG wallpapers, PDFs & calendar files, and sign in with Google to sync everywhere!',
    'スクショやCSV/.icsから一括インポートし、4K壁紙PNG・PDF・カレンダー形式で出力。Googleログインで全端末同期も可能！',
    'Import tangkapan skrin/CSV/.ics, muat turun kertas dinding 4K PNG, PDF & kalendar, serta log masuk Google untuk segerak awan!',
    'Impor screenshot/CSV/.ics, unduh wallpaper 4K PNG, PDF & kalender, serta masuk dengan Google untuk sinkronisasi semua perangkat!',
    'स्क्रीनशॉट/CSV/.ics आयात करें, 4K PNG वॉलपेपर, PDF और कैलेंडर डाउनलोड करें, और सभी डिवाइस पर सिंक करने के लिए Google से लॉग इन करें!',
    '스크린샷/CSV/.ics 파일로 시간표를 가져오고 4K 배경화면, PDF, 캘린더로 저장하세요. Google 로그인으로 기기 간 동기화도 됩니다!',
    '一键导入课表截图/CSV/.ics，导出 4K 锁屏壁纸、PDF 与日历文件，登录 Google 即可跨设备云端同步！',
    '一鍵匯入課表截圖/CSV/.ICS，匯出 4K 鎖定畫面桌布、PDF 與日曆檔案，登入 Google 即可跨裝置雲端同步！',
    'Importez captures/CSV/.ics, téléchargez en PNG 4K, PDF ou calendrier, et connectez Google pour tout synchroniser !',
    '¡Importa capturas/CSV/.ics, descarga fondos 4K PNG, PDF o calendario, e inicia sesión con Google para sincronizar todo!',
    'นำเข้าภาพถ่ายหน้าจอ/CSV/.ics ดาวน์โหลดวอลเปเปอร์ 4K PNG, PDF และปฏิทิน พร้อมล็อกอิน Google เพื่อซิงค์ข้ามอุปกรณ์!',
    'استورد لقطات الشاشة أو ملفات CSV/.ics، وحمّل خلفيات 4K وPDF والتقويم، وسجّل الدخول بحساب Google للمزامنة!'
  ],

  // Toasts, Alerts, Prompts & Confirmations
  toastColorsResynced: [
    'Theme & course colors resynced!', 'テーマと講義カラーを再同期しました！', 'Warna tema & kursus disegerakkan semula!', 'Warna tema & mata kuliah disinkronkan ulang!',
    'थीम और कोर्स के रंग फिर से सिंक हो गए!', '테마 및 수업 색상이 다시 동기화되었습니다!', '主题与课程配色已重新同步！', '主題與課程配色已重新同步！',
    'Couleurs du thème et des cours resynchronisées !', '¡Colores del tema y cursos resincronizados!', 'ซิงค์สีธีมและวิชาเรียนใหม่เรียบร้อย!', 'تمت إعادة مزامنة ألوان السمة والمقررات!'
  ],
  toastEyedropperUnsupported: [
    'EyeDropper not supported in this browser', 'このブラウザはスポイト機能に非対応です', 'Alat penyedut warna tidak disokong pelayar ini', 'Fitur pipet warna tidak didukung di browser ini',
    'इस ब्राउज़र में आईड्रॉपर समर्थित नहीं है', '이 브라우저에서는 스포이드 기능을 지원하지 않습니다', '当前浏览器暂不支持屏幕取色器', '目前瀏覽器暫不支援螢幕滴管取色',
    'Pipette non prise en charge par ce navigateur', 'Cuentagotas no compatible en este navegador', 'เบราว์เซอร์นี้ไม่รองรับเครื่องมือดูดสี', 'أداة انتقاء اللون غير مدعومة في هذا المتصفح'
  ],
  toastCourseColorsRandomized: [
    'Course colors shuffled!', '講義カードの配色をシャッフルしました！', 'Warna kursus telah dikocok!', 'Warna kartu kuliah diacak!',
    'कोर्स के रंग बदल दिए गए!', '수업 카드 색상이 랜덤 변경되었습니다!', '课程卡片颜色已随机焕新！', '課程卡片顏色已隨機煥新！',
    'Couleurs des cours mélangées !', '¡Colores de cursos mezclados!', 'สุ่มสีการ์ดวิชาเรียนใหม่แล้ว!', 'تم تبديل ألوان المقررات عشوائياً!'
  ],
  toastSlidersSaved: [
    'Side sliders layout saved!', 'サイドスライダーの配置を保存しました！', 'Susunan peluncur sisi disimpan!', 'Tata letak penggeser samping disimpan!',
    'साइड स्लाइडर लेआउट सहेजा गया!', '사이드 슬라이더 배치가 저장되었습니다!', '侧边滑块布局已保存！', '側邊滑桿佈局已儲存！',
    'Disposition des curseurs enregistrée !', '¡Diseño de deslizadores guardado!', 'บันทึกการจัดวางแถบเลื่อนแล้ว!', 'تم حفظ ترتيب أشرطة التمرير!'
  ],
  toastWallpaperRemoved: [
    'Wallpaper removed', '壁紙を削除しました', 'Kertas dinding dipadamkan', 'Wallpaper dihapus',
    'वॉलपेपर हटाया गया', '배경화면이 제거되었습니다', '已移除壁纸', '已移除桌布',
    'Fond d’écran supprimé', 'Fondo de pantalla eliminado', 'ลบวอลเปเปอร์แล้ว', 'تمت إزالة الخلفية'
  ],
  toastThemeReset: [
    'Theme reset to defaults!', 'テーマを初期設定に戻しました！', 'Tema ditetapkan semula ke asal!', 'Tema dikembalikan ke pengaturan awal!',
    'थीम डिफ़ॉल्ट पर रीसेट हो गई!', '테마가 기본값으로 초기화되었습니다!', '主题已恢复默认设置！', '主題已還原預設設定！',
    'Thème réinitialisé par défaut !', '¡Tema restablecido por defecto!', 'รีเซ็ตธีมเป็นค่าเริ่มต้นแล้ว!', 'تمت إعادة السمة إلى الوضع الافتراضي!'
  ],
  toastColorsReset: [
    'Colors reset to theme defaults!', 'カラーをテーマの標準に戻しました！', 'Warna ditetapkan semula ke tema asal!', 'Warna dikembalikan ke default tema!',
    'रंग थीम डिफ़ॉल्ट पर रीसेट हो गए!', '색상이 테마 기본값으로 초기화되었습니다!', '颜色已恢复为主题默认配色！', '顏色已還原為主題預設配色！',
    'Couleurs réinitialisées au thème !', '¡Colores restablecidos al tema!', 'รีเซ็ตสีกลับเป็นค่าเริ่มต้นของธีมแล้ว!', 'تمت استعادة الألوان الافتراضية للسمة!'
  ],
  toastWallpaperReset: [
    'Wallpaper reset to defaults!', '壁紙設定をリセットしました！', 'Kertas dinding ditetapkan semula!', 'Wallpaper diatur ulang ke default!',
    'वॉलपेपर डिफ़ॉल्ट पर रीसेट हो गया!', '배경화면이 초기화되었습니다!', '壁纸已恢复默认！', '桌布已還原預設！',
    'Fond d’écran réinitialisé !', '¡Fondo restablecido por defecto!', 'รีเซ็ตวอลเปเปอร์เป็นค่าเริ่มต้นแล้ว!', 'تمت إعادة ضبط الخلفية!'
  ],
  toastEnterCourseName: [
    'Please enter a course name!', '科目名を入力してください！', 'Sila masukkan nama kursus!', 'Silakan masukkan nama mata kuliah!',
    'कृपया कोर्स का नाम दर्ज करें!', '과목 이름을 입력해 주세요!', '请输入课程名称或代码！', '請輸入課程名稱或代碼！',
    'Veuillez saisir un nom de cours !', '¡Por favor ingresa el nombre del curso!', 'กรุณากรอกชื่อวิชาเรียน!', 'يرجى إدخال اسم المقرر!'
  ],
  toastCourseSaved: [
    'Course "{code}" saved to timetable!', '「{code}」を時間割に保存しました！', 'Kursus "{code}" disimpan ke jadual!', 'Mata kuliah "{code}" disimpan ke jadwal!',
    'कोर्स "{code}" समय-सारणी में सहेजा गया!', '"{code}" 수업이 시간표에 저장되었습니다!', '课程「{code}」已添加至课表！', '課程「{code}」已新增至課表！',
    'Cours « {code} » ajouté à l’horaire !', '¡Curso "{code}" guardado en el horario!', 'บันทึกวิชา "{code}" ลงตารางเรียนแล้ว!', 'تم حفظ المقرر "{code}" في الجدول!'
  ],
  toastTitleReset: [
    'Title layout reset to default!', 'タイトル配置を初期設定に戻しました！', 'Susun atur tajuk ditetapkan semula!', 'Tata letak judul diatur ulang!',
    'शीर्षक लेआउट डिफ़ॉल्ट पर रीसेट हुआ!', '제목 레이아웃이 초기화되었습니다!', '标题样式已恢复默认！', '標題樣式已還原預設！',
    'Disposition du titre réinitialisée !', '¡Diseño del título restablecido!', 'รีเซ็ตรูปแบบชื่อตารางแล้ว!', 'تمت إعادة ضبط تخطيط العنوان!'
  ],
  toastTrademarkReset: [
    'Trademark style reset to default!', '署名スタイルを初期設定に戻しました！', 'Gaya cap dagang ditetapkan semula!', 'Gaya tanda tangan diatur ulang!',
    'ट्रेडमार्क शैली रीसेट हो गई!', '서명 스타일이 초기화되었습니다!', '署名水印样式已恢复默认！', '署名浮水印樣式已還原預設！',
    'Style de signature réinitialisé !', '¡Estilo de firma restablecido!', 'รีเซ็ตรูปแบบลายน้ำแล้ว!', 'تمت إعادة ضبط نمط التوقيع!'
  ],
  toastWallpaperShuffled: [
    'Wallpaper palette shuffled!', '壁紙パレットの配色をシャッフルしました！', 'Palet kertas dinding dikocok!', 'Palet warna wallpaper diacak!',
    'वॉलपेपर पैलेट शफ़ल किया गया!', '배경화면 추출 색상이 셔플되었습니다!', '壁纸提取配色已随机切换！', '桌布擷取配色已隨機切換！',
    'Palette du fond d’écran mélangée !', '¡Paleta del fondo mezclada!', 'สลับชุดสีจากวอลเปเปอร์แล้ว!', 'تم تبديل تدرجات ألوان الخلفية!'
  ],
  toastThemeChanged: [
    'Theme: {name}', 'テーマ: {name}', 'Tema: {name}', 'Tema: {name}',
    'थीम: {name}', '테마: {name}', '当前主题：{name}', '目前主題：{name}',
    'Thème : {name}', 'Tema: {name}', 'ธีม: {name}', 'السمة: {name}'
  ],
  toastActionUndone: [
    'Action Undone', '元に戻しました', 'Tindakan Dibuat Asal', 'Tindakan Diurungkan',
    'पूर्ववत किया गया', '실행 취소됨', '已撤销上一步操作', '已復原上一步操作',
    'Action annulée', 'Acción deshecha', 'ย้อนกลับการกระทำแล้ว', 'تم التراجع عن الإجراء'
  ],
  toastActionRedone: [
    'Action Redone', 'やり直しました', 'Tindakan Dibuat Semula', 'Tindakan Diulangi',
    'पुनः किया गया', '다시 실행됨', '已重做操作', '已重做操作',
    'Action rétablie', 'Acción rehecha', 'ทำซ้ำการกระทำแล้ว', 'تمت إعادة الإجراء'
  ],
  toastMovedPeriod: [
    'Moved {code} to {day} (Period {period})', '「{code}」を{day}・{period}限に移動しました', 'Memindahkan {code} ke {day} (Waktu {period})', 'Memindahkan {code} ke {day} (Jam ke-{period})',
    '{code} को {day} (पीरियड {period}) में ले जाया गया', '{code} 수업을 {day} {period}교시로 이동했습니다', '已将「{code}」移至{day}（第{period}节）', '已將「{code}」移至{day}（第{period}節）',
    '{code} déplacé à {day} (Période {period})', '{code} movido al {day} (Período {period})', 'ย้าย {code} ไปวัน{day} (คาบ {period}) แล้ว', 'تم نقل {code} إلى {day} (الحصة {period})'
  ],
  toastMovedTime: [
    'Moved {code} to {day} {time}', '「{code}」を{day} {time}に移動しました', 'Memindahkan {code} ke {day} {time}', 'Memindahkan {code} ke {day} {time}',
    '{code} को {day} {time} पर ले जाया गया', '{code} 수업을 {day} {time}으로 이동했습니다', '已将「{code}」移至{day} {time}', '已將「{code}」移至{day} {time}',
    '{code} déplacé à {day} {time}', '{code} movido al {day} {time}', 'ย้าย {code} ไปวัน{day} {time} แล้ว', 'تم نقل {code} إلى {day} {time}'
  ],
  toastSwappedCourses: [
    'Swapped {c1} and {c2}', '「{c1}」と「{c2}」を入れ替えました', 'Menukar tempat {c1} dan {c2}', 'Menukar posisi {c1} dan {c2}',
    '{c1} और {c2} की जगह बदली गई', '{c1} 수업과 {c2} 수업 위치를 맞바꿨습니다', '已互换「{c1}」与「{c2}」的时间', '已互換「{c1}」與「{c2}」的時間',
    '{c1} et {c2} permutés', 'Se intercambiaron {c1} y {c2}', 'สลับเวลาเรียน {c1} กับ {c2} แล้ว', 'تم تبديل موعد {c1} و {c2}'
  ],
  toastShiftedPeriod: [
    'Shifted {code} to Period {period}', '「{code}」を{period}限に変更しました', 'Mengubah {code} ke Waktu {period}', 'Menggeser {code} ke Jam ke-{period}',
    '{code} को पीरियड {period} में शिफ्ट किया गया', '{code} 수업을 {period}교시로 변경했습니다', '已将「{code}」调整至第 {period} 节', '已將「{code}」調整至第 {period} 節',
    '{code} décalé à la période {period}', '{code} cambiado al período {period}', 'เลื่อน {code} ไปคาบที่ {period} แล้ว', 'تم تحريك {code} إلى الحصة {period}'
  ],
  toastShiftedTime: [
    'Shifted {code} {delta} ({time})', '「{code}」を{delta}調整しました ({time})', 'Menganjak {code} {delta} ({time})', 'Menggeser {code} {delta} ({time})',
    '{code} को {delta} खिसकाया गया ({time})', '{code} 시간을 {delta} 이동했습니다 ({time})', '已将「{code}」微调 {delta}（{time}）', '已將「{code}」微調 {delta}（{time}）',
    '{code} décalé de {delta} ({time})', '{code} desplazado {delta} ({time})', 'เลื่อนเวลา {code} {delta} ({time})', 'تم إزاحة {code} بمقدار {delta} ({time})'
  ],

  // Browser Alerts / Confirms / Prompts
  alertFontLoadError: [
    'Could not load font. Please ensure the file is a valid .ttf, .otf, or .woff2 font file.',
    'フォントを読み込めませんでした。有効な .ttf / .otf / .woff2 ファイルかご確認ください。',
    'Gagal memuatkan fon. Sila pastikan fail adalah format .ttf, .otf atau .woff2 yang sah.',
    'Gagal memuat font. Pastikan file berformat .ttf, .otf, atau .woff2 yang valid.',
    'फ़ॉन्ट लोड नहीं हो सका। कृपया सुनिश्चित करें कि फ़ाइल वैध .ttf, .otf या .woff2 है।',
    '글꼴을 불러올 수 없습니다. 올바른 .ttf, .otf, .woff2 파일인지 확인해 주세요.',
    '无法加载该字体文件，请确保上传有效的 .ttf、.otf 或 .woff2 格式文件。',
    '無法載入該字型檔案，請確保上傳有效的 .ttf、.otf 或 .woff2 格式檔案。',
    'Impossible de charger la police. Vérifiez qu’il s’agit d’un fichier .ttf, .otf ou .woff2 valide.',
    'No se pudo cargar la fuente. Asegúrate de usar un archivo .ttf, .otf o .woff2 válido.',
    'ไม่สามารถโหลดฟอนต์ได้ กรุณาตรวจสอบว่าเป็นไฟล์ .ttf, .otf หรือ .woff2 ที่ถูกต้อง',
    'تعذر تحميل الخط. يرجى التأكد من أن الملف بصيغة .ttf أو .otf أو .woff2 صالحة.'
  ],
  alertParserLoading: [
    'Schedule parser module is loading. Please select your file again.',
    'スケジュール解析モジュールを読み込み中です。もう一度ファイルを選択してください。',
    'Modul penghurai jadual sedang dimuatkan. Sila pilih fail anda sekali lagi.',
    'Modul pembaca jadwal sedang dimuat. Silakan pilih file Anda lagi.',
    'शेड्यूल पार्सर लोड हो रहा है। कृपया अपनी फ़ाइल फिर से चुनें।',
    '시간표 분석 모듈을 불러오는 중입니다. 파일을 다시 선택해 주세요.',
    '课表解析模块正在加载中，请重新选择一次文件。',
    '課表解析模組正在載入中，請重新選擇一次檔案。',
    'Module d’analyse en cours de chargement. Veuillez resélectionner votre fichier.',
    'El módulo lector se está cargando. Por favor selecciona tu archivo nuevamente.',
    'กำลังโหลดโมดูลอ่านตารางเรียน กรุณาเลือกไฟล์ของคุณอีกครั้ง',
    'جارٍ تحميل وحدة قراءة الجدول. يرجى اختيار الملف مرة أخرى.'
  ],
  alertNoIcsClasses: [
    'No classes found in this ICS file.', 'この .ics ファイル内に授業予定が見つかりませんでした。', 'Tiada kelas ditemui dalam fail ICS ini.', 'Tidak ada jadwal kelas ditemukan dalam file ICS ini.',
    'इस ICS फ़ाइल में कोई क्लास नहीं मिली।', '이 ICS 파일에서 수업 일정을 찾을 수 없습니다.', '在此 ICS 日历文件中未找到任何课程事件。', '在此 ICS 日曆檔案中找不到任何課程事件。',
    'Aucun cours trouvé dans ce fichier ICS.', 'No se encontraron clases en este archivo ICS.', 'ไม่พบข้อมูลวิชาเรียนในไฟล์ ICS นี้', 'لم يتم العثور على أي محاضرات في ملف ICS هذا.'
  ],
  alertNoCsvClasses: [
    'No readable classes found in CSV.', 'CSVファイルから読み取れる授業データが見つかりませんでした。', 'Tiada kelas yang boleh dibaca ditemui dalam CSV.', 'Tidak ada kelas yang dapat dibaca dalam file CSV.',
    'CSV में कोई पठनीय क्लास नहीं मिली।', 'CSV 파일에서 읽을 수 있는 수업을 찾지 못했습니다.', '未在 CSV 文件中识别到有效的课程记录。', '未在 CSV 檔案中辨識到有效的課程記錄。',
    'Aucun cours lisible trouvé dans le fichier CSV.', 'No se encontraron clases legibles en el archivo CSV.', 'ไม่พบข้อมูลวิชาเรียนที่อ่านได้ในไฟล์ CSV', 'لم يتم العثور على بيانات مقررات صالحة في ملف CSV.'
  ],
  alertParseError: [
    'Could not parse schedule file: {err}', 'スケジュールファイルを解析できませんでした: {err}', 'Gagal menghurai fail jadual: {err}', 'Gagal membaca file jadwal: {err}',
    'शेड्यूल फ़ाइल पढ़ी नहीं जा सकी: {err}', '시간표 파일을 분석할 수 없습니다: {err}', '无法解析课表文件：{err}', '無法解析課表檔案：{err}',
    'Impossible d’analyser le fichier d’horaire : {err}', 'No se pudo procesar el archivo de horario: {err}', 'ไม่สามารถอ่านไฟล์ตารางเรียนได้: {err}', 'تعذر تحليل ملف الجدول: {err}'
  ],
  confirmClearAll: [
    'Are you sure you want to clear all courses from your schedule?',
    '現在の時間割からすべての講義を消去してもよろしいですか？',
    'Adakah anda pasti mahu mengosongkan semua kursus daripada jadual anda?',
    'Apakah Anda yakin ingin menghapus semua mata kuliah dari jadwal Anda?',
    'क्या आप वाकई अपने शेड्यूल से सभी कोर्स हटाना चाहते हैं?',
    '현재 시간표에서 모든 수업을 삭제하시겠습니까?',
    '确定要清空当前课表中的所有课程吗？',
    '確定要清空目前課表中的所有課程嗎？',
    'Voulez-vous vraiment effacer tous les cours de votre horaire ?',
    '¿Estás seguro de que quieres borrar todos los cursos de tu horario?',
    'คุณแน่ใจหรือไม่ว่าต้องการล้างรายวิชาทั้งหมดออกจากตารางเรียน?',
    'هل أنت متأكد من رغبتك في مسح جميع المقررات من جدولك؟'
  ],
  alertClashResolved: [
    '✨ Schedule conflict resolved! Overlapping classes moved to open time slots.',
    '✨ 時間割の重複を自動解消しました！重なっていたコマを空き時間に移動しました。',
    '✨ Pertindihan jadual diselesaikan! Kelas bertindih dialihkan ke slot masa kosong.',
    '✨ Bentrok jadwal teratasi! Kelas yang tumpang tindih dipindahkan ke slot waktu kosong.',
    '✨ समय-सारणी टकराव हल हो गया! ओवरलैप कक्षाओं को खाली स्लॉट में स्थानांतरित किया गया।',
    '✨ 시간표 중복이 해결되었습니다! 겹치는 수업을 빈 시간대로 이동했습니다.',
    '✨ 课程冲突已自动解决！重叠课程已移至空闲时段。',
    '✨ 課程衝突已自動解決！重疊課程已移至空閒時段。',
    '✨ Conflit d’horaire résolu ! Les cours superposés ont été déplacés vers des créneaux libres.',
    '✨ ¡Conflicto de horario resuelto! Las clases superpuestas se movieron a horarios disponibles.',
    '✨ แก้ไขตารางเรียนชนกันแล้ว! ย้ายคาบที่ซ้อนไปยังช่วงเวลาว่างเรียบร้อย',
    '✨ تم حل تعارض الجدول! نُقلت المحاضرات المتداخلة إلى أوقات متاحة.'
  ],
  alertExportedIcs: [
    '📅 Exported .ics Calendar File! Open this file to import into Google Calendar or Apple Calendar.',
    '📅 カレンダー(.ics)を書き出しました！ファイルを開いてGoogleカレンダーやAppleカレンダーに追加できます。',
    '📅 Fail Kalendar .ics Dieksport! Buka fail ini untuk import ke Google Calendar atau Apple Calendar.',
    '📅 File Kalender .ics berhasil diekspor! Buka file ini untuk mengimpor ke Google Calendar atau Apple Calendar.',
    '📅 .ics कैलेंडर फ़ाइल निर्यात हो गई! इसे Google या Apple कैलेंडर में जोड़ने के लिए खोलें।',
    '📅 캘린더(.ics) 파일이 저장되었습니다! 파일을 열어 Google 캘린더나 Apple 캘린더에 등록하세요.',
    '📅 已导出 .ics 日历文件！打开该文件即可一键导入至苹果日历或 Google 日历。',
    '📅 已匯出 .ics 日曆檔案！開啟該檔案即可一鍵匯入至 Apple 日曆或 Google 日曆。',
    '📅 Fichier calendrier (.ics) exporté ! Ouvrez-le pour l’ajouter à Google Agenda ou Calendrier Apple.',
    '📅 ¡Archivo .ics exportado! Ábrelo para importarlo en Google Calendar o Apple Calendar.',
    '📅 ส่งออกไฟล์ปฏิทิน .ics แล้ว! เปิดไฟล์นี้เพื่อเพิ่มเข้า Google Calendar หรือ Apple Calendar ได้เลย',
    '📅 تم تصدير ملف التقويم (.ics)! افتح الملف لاستيراده في تقويم Google أو Apple.'
  ],
  alertExportedCsv: [
    '📊 Exported CSV File!', '📊 CSVファイルを書き出しました！', '📊 Fail CSV berjaya dieksport!', '📊 File CSV berhasil diekspor!',
    '📊 CSV फ़ाइल निर्यात हो गई!', '📊 CSV 파일 내보내기 완료!', '📊 已成功导出 CSV 课表文件！', '📊 已成功匯出 CSV 課表檔案！',
    '📊 Fichier CSV exporté avec succès !', '📊 ¡Archivo CSV exportado!', '📊 ส่งออกไฟล์ CSV เรียบร้อยแล้ว!', '📊 تم تصدير ملف CSV بنجاح!'
  ],
  alertExportImageFailed: [
    'Failed to export image. Please try again.', '画像の保存に失敗しました。もう一度お試しください。', 'Gagal mengeksport gambar. Sila cuba lagi.', 'Gagal mengekspor gambar. Silakan coba lagi.',
    'छवि निर्यात करने में विफल। कृपया पुनः प्रयास करें।', '이미지 저장에 실패했습니다. 다시 시도해 주세요.', '导出壁纸图片失败，请重试。', '匯出桌布圖片失敗，請重試。',
    'Échec de l’exportation de l’image. Veuillez réessayer.', 'Error al exportar la imagen. Inténtalo de nuevo.', 'ส่งออกรูปภาพไม่สำเร็จ กรุณาลองใหม่อีกครั้ง', 'فشل تصدير الصورة. يرجى المحاولة مرة أخرى.'
  ],
  alertExportPdfFailed: [
    'Failed to export PDF. Please try again.', 'PDFの保存に失敗しました。もう一度お試しください。', 'Gagal mengeksport PDF. Sila cuba lagi.', 'Gagal mengekspor PDF. Silakan coba lagi.',
    'PDF निर्यात करने में विफल। कृपया पुनः प्रयास करें।', 'PDF 저장에 실패했습니다. 다시 시도해 주세요.', '导出 PDF 失败，请重试。', '匯出 PDF 失敗，請重試。',
    'Échec de l’exportation du PDF. Veuillez réessayer.', 'Error al exportar el PDF. Inténtalo de nuevo.', 'ส่งออกไฟล์ PDF ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง', 'فشل تصدير ملف PDF. يرجى المحاولة مرة أخرى.'
  ],
  promptEditPresetName: [
    'Edit preset name (e.g. Semester 1, Exam Timetable):',
    'プリセット名を編集 (例: 春学期、テスト期間):',
    'Ubah nama pratetap (cth. Semester 1, Jadual Peperiksaan):',
    'Ubah nama preset (mis. Semester 1, Jadwal Ujian):',
    'प्रीसेट का नाम बदलें (उदा. सेमेस्टर 1, परीक्षा समय-सारणी):',
    '프리셋 이름 수정 (예: 1학기, 시험 시간표):',
    '修改预设名称（例如：大二上学期、考试周）：',
    '修改預設名稱（例如：大二上學期、考試週）：',
    'Modifier le nom du préréglage (ex. Semestre 1, Examens) :',
    'Editar nombre del ajuste (ej. Semestre 1, Exámenes):',
    'แก้ไขชื่อพรีเซ็ต (เช่น เทอม 1, ตารางสอบ):',
    'تعديل اسم الجدول المحفوظ (مثال: الفصل الأول، جدول الاختبارات):'
  ],
  promptNewPresetName: [
    'Enter a name for your new schedule preset (e.g. Semester 2, Exam Schedule):',
    '新しいプリセット名を入力してください (例: 秋学期、バイトシフト):',
    'Masukkan nama untuk pratetap jadual baharu anda (cth. Semester 2):',
    'Masukkan nama untuk preset jadwal baru Anda (mis. Semester 2):',
    'अपने नए शेड्यूल प्रीसेट का नाम दर्ज करें (उदा. सेमेस्टर 2):',
    '새 시간표 프리셋 이름을 입력하세요 (예: 2학기 시간표):',
    '请输入新课表预设的名称（例如：下学期课表）：',
    '請輸入新課表預設的名稱（例如：下學期課表）：',
    'Entrez un nom pour votre nouveau préréglage (ex. Semestre 2) :',
    'Ingresa un nombre para tu nuevo horario (ej. Semestre 2):',
    'ตั้งชื่อพรีเซ็ตตารางเรียนใหม่ของคุณ (เช่น เทอม 2):',
    'أدخل اسماً للجدول الجديد (مثال: الفصل الثاني):'
  ],
  confirmResetPreset: [
    'Reset preset "{name}"? This will clear all classes, wallpaper, and restore default styling.',
    'プリセット「{name}」を初期化しますか？登録された講義・壁紙が消去され、標準スタイルに戻ります。',
    'Tetapkan semula pratetap "{name}"? Ini akan mengosongkan semua kelas, kertas dinding dan memulihkan gaya asal.',
    'Atur ulang preset "{name}"? Semua kelas dan wallpaper akan dihapus serta kembali ke tampilan awal.',
    'क्या "{name}" प्रीसेट रीसेट करें? इससे सभी क्लास और वॉलपेपर साफ़ हो जाएंगे और डिफ़ॉल्ट स्टाइल वापस आ जाएगा।',
    '"{name}" 프리셋을 초기화하시겠습니까? 모든 수업과 배경화면이 지워지고 기본 스타일로 복원됩니다.',
    '确定要重置预设「{name}」吗？这将清空该预设下的所有课程与壁纸并恢复默认外观。',
    '確定要重設預設「{name}」嗎？這將清空該預設下的所有課程與桌布並還原預設外觀。',
    'Réinitialiser le préréglage « {name} » ? Tous les cours et le fond d’écran seront effacés.',
    '¿Restablecer el ajuste "{name}"? Se borrarán todas las clases, el fondo y volverá al estilo predeterminado.',
    'ต้องการรีเซ็ตพรีเซ็ต "{name}" หรือไม่? รายวิชาและวอลเปเปอร์ทั้งหมดจะถูกล้างกลับเป็นค่าเริ่มต้น',
    'هل تريد إعادة ضبط الجدول "{name}"؟ سيتم مسح جميع المقررات والخلفية واستعادة التصميم الافتراضي.'
  ],
  alertCannotDeleteDefault: [
    'The "Default" preset cannot be deleted. You can use "Reset Preset" instead to start fresh.',
    '「デフォルト」プリセットは削除できません。新しくやり直す場合は「プリセット初期化」をご利用ください。',
    'Pratetap "Lalai" tidak boleh dipadamkan. Anda boleh guna "Set Semula Pratetap" untuk mula semula.',
    'Preset "Default" tidak dapat dihapus. Gunakan "Reset Preset" untuk memulai dari awal.',
    '"डिफ़ॉल्ट" प्रीसेट को हटाया नहीं जा सकता। नया शुरू करने के लिए "प्रीसेट रीसेट करें" का उपयोग करें।',
    '"기본" 프리셋은 삭제할 수 없습니다. 처음부터 시작하려면 "프리셋 초기화"를 사용해 주세요.',
    '“默认课表”预设不可删除。如需清空重来，请使用“重置当前预设”。',
    '「預設課表」不可刪除。如需清空重來，請使用「重設目前預設」。',
    'Le préréglage « Par défaut » ne peut pas être supprimé. Utilisez « Réinitialiser » pour repartir à zéro.',
    'El ajuste "Predeterminado" no se puede eliminar. Usa "Restablecer ajuste" para empezar de cero.',
    'ไม่สามารถลบพรีเซ็ต "ค่าเริ่มต้น" ได้ คุณสามารถใช้ "รีเซ็ตพรีเซ็ต" เพื่อเริ่มต้นใหม่แทนได้',
    'لا يمكن حذف الجدول "الافتراضي". يمكنك استخدام "إعادة ضبط الجدول" للبدء من جديد.'
  ],
  confirmDeletePreset: [
    'Are you sure you want to delete "{name}"?',
    'プリセット「{name}」を削除してもよろしいですか？',
    'Adakah anda pasti mahu memadamkan "{name}"?',
    'Apakah Anda yakin ingin menghapus "{name}"?',
    'क्या आप वाकई "{name}" को हटाना चाहते हैं?',
    '정말 "{name}" 프리셋을 삭제하시겠습니까?',
    '确定要删除预设「{name}」吗？',
    '確定要刪除預設「{name}」嗎？',
    'Voulez-vous vraiment supprimer « {name} » ?',
    '¿Estás seguro de que deseas eliminar "{name}"?',
    'คุณแน่ใจหรือไม่ว่าต้องการลบพรีเซ็ต "{name}"?',
    'هل أنت متأكد من حذف "{name}"؟'
  ],
  confirmResetCloud: [
    'Are you sure you want to reset your account data in the cloud to fresh defaults? This will clear any presets, wallpaper, and classes.',
    'クラウド上のアカウントデータを初期状態にリセットしますか？保存された全プリセット、壁紙、講義が消去されます。',
    'Adakah anda pasti mahu menetapkan semula data akaun awan anda? Semua pratetap, kertas dinding dan kelas akan dipadamkan.',
    'Yakin ingin mengatur ulang data akun cloud Anda ke awal? Semua preset, wallpaper, dan kelas akan dihapus.',
    'क्या आप वाकई अपने क्लाउड खाते के डेटा को रीसेट करना चाहते हैं? इससे सभी प्रीसेट, वॉलपेपर और क्लास हट जाएंगे।',
    '클라우드 계정 데이터를 초기 상태로 리셋하시겠습니까? 저장된 모든 프리셋, 배경화면, 수업이 삭제됩니다.',
    '确定要重置您云端账户中的所有数据吗？这将清除所有预设、壁纸与课程记录。',
    '確定要重設您雲端帳戶中的所有資料嗎？這將清除所有預設、桌布與課程記錄。',
    'Voulez-vous vraiment réinitialiser vos données cloud ? Tous vos préréglages, fonds et cours seront effacés.',
    '¿Seguro que deseas restablecer tus datos en la nube? Se borrarán todos tus ajustes, fondos y clases.',
    'คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตข้อมูลบัญชีบนคลาวด์ทั้งหมด? พรีเซ็ต วอลเปเปอร์ และวิชาทั้งหมดจะถูกลบ',
    'هل أنت متأكد من إعادة ضبط بيانات حسابك السحابية بالكامل؟ سيتم مسح جميع الجداول والخلفيات والمقررات.'
  ],
  alertCloudResetDone: [
    'Account reset successfully! Fresh blank schedule is ready.',
    'アカウントデータを初期化しました！新しい白紙の時間割が準備できました。',
    'Akaun berjaya ditetapkan semula! Jadual baharu yang kosong sedia digunakan.',
    'Akun berhasil diatur ulang! Jadwal kosong yang baru siap digunakan.',
    'खाता सफलतापूर्वक रीसेट हो गया! नया खाली शेड्यूल तैयार है।',
    '계정 데이터가 초기화되었습니다! 새로운 빈 시간표가 준비되었습니다.',
    '云端账户已成功重置！全新空白课表已就绪。',
    '雲端帳戶已成功重設！全新空白課表已就緒。',
    'Compte réinitialisé avec succès ! Un nouvel horaire vierge est prêt.',
    '¡Cuenta restablecida con éxito! Tu nuevo horario en blanco está listo.',
    'รีเซ็ตข้อมูลบัญชีเรียบร้อยแล้ว! ตารางเรียนใหม่พร้อมใช้งาน',
    'تمت إعادة ضبط الحساب بنجاح! جدولك الجديد الفارغ جاهز الآن.'
  ],
  alertNoMatchingGroups: [
    'No matching classes found for the selected groups.',
    '選択されたクラス・組に一致する講義が見つかりませんでした。',
    'Tiada kelas sepadan ditemui untuk kumpulan yang dipilih.',
    'Tidak ditemukan kelas yang cocok untuk kelompok yang dipilih.',
    'चयनित समूहों के लिए कोई मेल खाने वाली क्लास नहीं मिली।',
    '선택한 분반에 해당하는 수업을 찾을 수 없습니다.',
    '未找到所选班级/组别对应的课程。',
    '找不到所選班級/組別對應的課程。',
    'Aucun cours correspondant aux groupes sélectionnés.',
    'No se encontraron clases para los grupos seleccionados.',
    'ไม่พบรายวิชาที่ตรงกับกลุ่มเรียนที่เลือก',
    'لم يتم العثور على محاضرات مطابقة للشعب المختارة.'
  ],
  alertClassesAlreadyExist: [
    'All selected classes are already in your timetable!',
    '選択された講義はすべて既に時間割に登録されています！',
    'Semua kelas yang dipilih sudah ada dalam jadual anda!',
    'Semua mata kuliah yang dipilih sudah ada di jadwal Anda!',
    'चयनित सभी क्लास पहले से ही आपकी समय-सारणी में मौजूद हैं!',
    '선택한 수업들이 이미 시간표에 모두 등록되어 있습니다!',
    '所选课程已全部在您的课表中！',
    '所選課程已全部在您的課表中！',
    'Tous les cours sélectionnés figurent déjà dans votre horaire !',
    '¡Todas las clases seleccionadas ya están en tu horario!',
    'รายวิชาที่เลือกทั้งหมดมีอยู่ในตารางเรียนของคุณแล้ว!',
    'جميع المقررات المختارة موجودة بالفعل في جدولك!'
  ],

  // Tooltips & Accessibility Labels
  tipShiftEarlier: ['Shift Earlier', '時間を前にずらす', 'Anjak Awal', 'Geser Lebih Awal', 'पहले शिफ्ट करें', '앞 시간으로 이동', '提前时间', '提前時間', 'Avancer l’horaire', 'Adelantar hora', 'เลื่อนเวลาเร็วขึ้น', 'تقديم الوقت'],
  tipShiftLater: ['Shift Later', '時間を後ろにずらす', 'Anjak Lewat', 'Geser Lebih Akhir', 'बाद में शिफ्ट करें', '뒤 시간으로 이동', '推迟时间', '推遲時間', 'Reculer l’horaire', 'Atrasar hora', 'เลื่อนเวลาช้าลง', 'تأخير الوقت'],
  tipOpenCourseEditor: ['Open in Course Editor', '講義エディタで開く', 'Buka dalam Penyunting Kursus', 'Buka di Editor Kuliah', 'कोर्स एडिटर में खोलें', '수업 편집기에서 열기', '在课程编辑器中打开', '在課程編輯器中開啟', 'Ouvrir dans l’éditeur', 'Abrir en el editor', 'เปิดในหน้าแก้ไขวิชา', 'فتح في محرر المقرر'],
  tipDeselect: ['Deselect', '選択解除', 'Nyahpilih', 'Batal Pilih', 'चयन हटाएं', '선택 해제', '取消选中', '取消選取', 'Désélectionner', 'Deseleccionar', 'ยกเลิกการเลือก', 'إلغاء التحديد'],
  tipRandomizeTheme: ['Shuffle Theme Palette', 'テーマ配色をシャッフル', 'Kocok Palet Tema', 'Acak Palet Tema', 'थीम पैलेट बदलें', '테마 팔레트 랜덤 변경', '随机切换主题配色', '隨機切換主題配色', 'Mélanger le thème', 'Cambiar paleta al azar', 'สุ่มพาเลตต์สีธีม', 'تبديل لوحة الألوان عشوائياً'],
  tipRandomizeCourses: ['Shuffle Course Card Colors', '講義カード色をシャッフル', 'Kocok Warna Kad Kursus', 'Acak Warna Kartu Kuliah', 'कोर्स कार्ड रंग बदलें', '수업 카드 색상 랜덤 변경', '随机切换课程卡片颜色', '隨機切換課程卡片顏色', 'Mélanger couleurs des cours', 'Mezclar colores de tarjetas', 'สุ่มสีการ์ดวิชาเรียน', 'تبديل ألوان البطاقات عشوائياً'],
  tipToggleThemeMode: ['Toggle Light / Dark Mode', 'ライト・ダークモード切替', 'Tukar Mod Cerah / Gelap', 'Ganti Mode Terang / Gelap', 'लाइट / डार्क मोड बदलें', '라이트 / 다크 모드 전환', '切换浅色 / 深色模式', '切換淺色 / 深色模式', 'Basculer mode Clair / Sombre', 'Alternar modo Claro / Oscuro', 'สลับโหมดสว่าง / มืด', 'تبديل الوضع الفاتح / الداكن'],
  tipCanvasControls: ['Canvas & Device Controls', '端末モデル・表示設定', 'Kawalan Kanvas & Peranti', 'Kontrol Kanvas & Perangkat', 'कैनवास और डिवाइस नियंत्रण', '캔버스 및 기기 설정', '设备模型与画布控制', '裝置模型與畫布控制', 'Contrôles canevas et appareil', 'Controles de lienzo y dispositivo', 'ตั้งค่าอุปกรณ์และหน้าจอ', 'إعدادات اللوحة والجهاز'],
  tipUndo: ['Undo (Ctrl+Z)', '元に戻す (Ctrl+Z)', 'Buat Asal (Ctrl+Z)', 'Urungkan (Ctrl+Z)', 'पूर्ववत करें (Ctrl+Z)', '실행 취소 (Ctrl+Z)', '撤销 (Ctrl+Z)', '復原 (Ctrl+Z)', 'Annuler (Ctrl+Z)', 'Deshacer (Ctrl+Z)', 'ย้อนกลับ (Ctrl+Z)', 'تراجع (Ctrl+Z)'],
  tipRedo: ['Redo (Ctrl+Y)', 'やり直す (Ctrl+Y)', 'Buat Semula (Ctrl+Y)', 'Ulangi (Ctrl+Y)', 'पुनः करें (Ctrl+Y)', '다시 실행 (Ctrl+Y)', '重做 (Ctrl+Y)', '重做 (Ctrl+Y)', 'Rétablir (Ctrl+Y)', 'Rehacer (Ctrl+Y)', 'ทำซ้ำ (Ctrl+Y)', 'إعادة (Ctrl+Y)'],
  tipTotalAddedCourses: ['Total Added Courses', '登録済みの講義数', 'Jumlah Kursus Ditambah', 'Total Mata Kuliah', 'कुल जोड़े गए कोर्स', '등록된 총 수업 수', '已添加课程总数', '已新增課程總數', 'Total des cours ajoutés', 'Total de cursos añadidos', 'จำนวนวิชาทั้งหมด', 'إجمالي المقررات المضافة'],
  tipSearchCourses: ['Search Courses', '講義を検索', 'Cari Kursus', 'Cari Mata Kuliah', 'कोर्स खोजें', '수업 검색', '搜索课程', '搜尋課程', 'Rechercher un cours', 'Buscar cursos', 'ค้นหารายวิชา', 'بحث في المقررات'],
  tipPresetActions: ['Preset Actions', 'プリセット操作', 'Tindakan Pratetap', 'Menu Preset', 'प्रीसेट विकल्प', '프리셋 메뉴', '预设管理菜单', '預設管理選單', 'Options du préréglage', 'Opciones de ajuste', 'จัดการพรีเซ็ต', 'خيارات الجدول المحفوظ'],
  tipSampleScreenColor: ['Sample Color from Screen', '画面から色をスポイト抽出', 'Ambil Warna dari Skrin', 'Ambil Warna dari Layar', 'स्क्रीन से रंग चुनें', '화면에서 색상 추출', '从屏幕吸取颜色', '從螢幕吸取顏色', 'Prélever une couleur à l’écran', 'Tomar color de la pantalla', 'ดูดสีจากหน้าจอ', 'التقاط لون من الشاشة'],
  tipMinimizePip: ['Minimize Preview', 'プレビューを最小化', 'Kecilkan Pratonton', 'Minimalkan Pratinjau', 'प्रीव्यू छोटा करें', '미리보기 최소화', '收起小窗预览', '收合小窗預覽', 'Réduire l’aperçu', 'Minimizar vista previa', 'ย่อหน้าต่างพรีวิว', 'تصغير المعاينة'],
  tipExpandPip: ['Expand Live Lockscreen Preview', 'ライブプレビューを展開', 'Besarkan Pratonton Skrin Kunci', 'Perbesar Pratinjau Layar Kunci', 'लाइव प्रीव्यू बड़ा करें', '실시간 잠금화면 미리보기 열기', '展开实时锁屏小窗', '展開即時鎖屏小窗', 'Agrandir l’aperçu en direct', 'Ampliar vista previa en vivo', 'ขยายหน้าต่างพรีวิวหน้าจอล็อก', 'توسيع معاينة شاشة القفل'],
  tipResetCourseForm: ['Reset Course Form', '入力フォームをクリア', 'Set Semula Borang Kursus', 'Bersihkan Formulir', 'कोर्स फ़ॉर्म रीसेट करें', '수업 입력 폼 초기화', '重置课程表单', '重設課程表單', 'Réinitialiser le formulaire', 'Limpiar formulario', 'ล้างข้อมูลแบบฟอร์ม', 'إعادة ضبط النموذج'],
  tipDeleteCourse: ['Delete Course', 'この講義を削除', 'Padam Kursus', 'Hapus Mata Kuliah', 'कोर्स हटाएं', '수업 삭제', '删除该课程', '刪除該課程', 'Supprimer le cours', 'Eliminar curso', 'ลบวิชานี้', 'حذف المقرر'],

  // App Tutorial Video Player & Sidebar Trigger
  tutorialBtn: [
    'Watch Tutorial', '使い方動画を見る', 'Tonton Tutorial', 'Tonton Tutorial',
    'ट्यूटोरियल देखें', '사용법 영상 보기', '观看使用教程', '觀看使用教學',
    'Voir le tutoriel', 'Ver Tutorial', 'ดูวิดีโอสอนใช้งาน', 'شاهد فيديو الشرح'
  ],
  tutorialBtnSub: [
    'Quick visual app walkthrough', '1分でわかる操作ガイド動画', 'Panduan video penggunaan pantas', 'Panduan video penggunaan singkat',
    'त्वरित विज़ुअल ऐप गाइड', '1분 핵심 사용법 영상 가이드', '快速可视化应用操作指南', '快速視覺化應用操作指南',
    'Guide vidéo rapide de l’application', 'Guía en video rápida de la app', 'วิดีโอแนะนำวิธีใช้งานแบบเข้าใจง่าย', 'دليل فيديو سريع لاستخدام التطبيق'
  ],
  tutorialBadge: [
    'Guide', 'ガイド', 'Panduan', 'Panduan',
    'गाइड', '가이드', '指南', '指南',
    'Guide', 'Guía', 'คู่มือ', 'دليل'
  ],
  tutorialModalTitle: [
    'Quick Start', 'クイックスタート', 'Mula Pantas', 'Mulai Cepat',
    'क्विक स्टार्ट', '빠른 시작', '快速入门', '快速入門',
    'Démarrage rapide', 'Inicio rápido', 'เริ่มต้นใช้งาน', 'البدء السريع'
  ],
  tutorialLaunchLiveTour: [
    'Interactive Live Tour', 'ライブ操作ツアーを開始', 'Jelajah Interaktif', 'Tur Interaktif Langsung',
    'इंटरैक्टिव लाइव टूर', '인터랙티브 투어 시작', '开启实时互动导览', '開啟即時互動導覽',
    'Visite interactive', 'Tour interactivo en vivo', 'เริ่มทัวร์แนะนำแบบโต้ตอบ', 'بدء الجولة التفاعلية'
  ],
  tutorialPlay: [
    'Play', '再生', 'Main', 'Putar',
    'चलाएं', '재생', '播放', '播放',
    'Lecture', 'Reproducir', 'เล่น', 'تشغيل'
  ],
  tutorialPause: [
    'Pause', '一時停止', 'Jeda', 'Jeda',
    'रोकें', '일시정지', '暂停', '暫停',
    'Pause', 'Pausar', 'หยุดชั่วคราว', 'إيقاف مؤقت'
  ],
  tutorialReplay: [
    'Replay', 'もう一度見る', 'Ulang', 'Putar Ulang',
    'फिर से चलाएं', '다시 보기', '重播', '重播',
    'Rejouer', 'Repetir', 'เล่นซ้ำ', 'إعادة التشغيل'
  ],
  tutCh1Short: ['1. Navigate', '1. 画面構成', '1. Navigasi', '1. Navigasi', '1. नेविगेशन', '1. 화면 탐색', '1. 界面导航', '1. 介面導覽', '1. Navigation', '1. Navegar', '1. การนำทาง', '1. التنقل'],
  tutCh1Title: [
    'Workspace & Top Navigation Bar', 'ワークスペースと上部ナビゲーション', 'Ruang Kerja & Bar Navigasi Atas', 'Ruang Kerja & Navigasi Atas',
    'वर्कस्पेस और शीर्ष नेविगेशन बार', '작업 공간 및 상단 내비게이션 바', '工作区与顶部快捷导航栏', '工作區與頂部快速導覽列',
    'Espace de travail & Barre supérieure', 'Espacio de trabajo y Barra superior', 'พื้นที่ทำงานและแถบนำทางด้านบน', 'مساحة العمل وشريط التنقل العلوي'
  ],
  tutCh1Sub: [
    'Use Top-Left for Menu & 12 Languages, Top-Center to Import or Export, and Top-Right for Cloud Login & Course List.',
    '左上からメニューと12言語切替、中央からインポート・出力、右上からログインと授業リストを開けます。',
    'Guna Kiri-Atas untuk Menu & 12 Bahasa, Tengah-Atas untuk Import/Eksport, dan Kanan-Atas untuk Log Masuk & Senarai Jadual.',
    'Gunakan Kiri-Atas untuk Menu & 12 Bahasa, Tengah-Atas untuk Impor/Ekspor, dan Kanan-Atas untuk Login & Daftar Jadwal.',
    'ऊपर बाएं से मेनू व 12 भाषाएं, बीच से आयात/निर्यात, और दाएं से क्लाउड लॉगिन व कोर्स सूची खोलें।',
    '좌측 상단에서 메뉴·12개 언어 전환, 중앙에서 가져오기/내보내기, 우측 상단에서 로그인 및 수업 목록을 엽니다.',
    '左上角打开菜单与 12 种语言切换，顶部中央一键导入/导出，右上角管理云端同步与课程清单。',
    '左上角開啟選單與 12 種語言切換，頂部中央一鍵匯入/匯出，右上角管理雲端同步與課程清單。',
    'En haut à gauche : Menu et 12 langues ; au centre : Importer/Exporter ; à droite : Connexion Cloud et Liste des cours.',
    'Arriba a la izquierda: Menú y 12 idiomas; al centro: Importar/Exportar; a la derecha: Cuenta en la nube y Lista de clases.',
    'มุมซ้ายบนสำหรับเมนูและเปลี่ยน 12 ภาษา ตรงกลางสำหรับนำเข้า/ส่งออก และมุมขวาบนสำหรับล็อกอินและรายการวิชา',
    'أعلى اليسار للقائمة و12 لغة، المنتصف للاستيراد والتصدير، وأعلى اليمين لتسجيل الدخول وقائمة المقررات.'
  ],
  tutCh2Short: ['2. Add & Import', '2. 追加・インポート', '2. Tambah & Import', '2. Tambah & Impor', '2. जोड़ें व आयात', '2. 추가 및 가져오기', '2. 添加与导入', '2. 新增與匯入', '2. Ajout & Import', '2. Añadir e Importar', '2. เพิ่มและนำเข้า', '2. إضافة واستيراد'],
  tutCh2Title: [
    'Add & Import Courses (AI OCR)', '「＋」講義追加・インポート・AI読取', 'Tambah & Import Kursus (AI OCR)', 'Tambah & Impor Kuliah (AI OCR)',
    'कोर्स जोड़ें व आयात करें (AI OCR)', '수업 추가 및 가져오기 (AI OCR)', '添加与导入课程 (AI 识图)', '新增與匯入課程 (AI 識圖)',
    'Ajouter & Importer des cours (IA)', 'Añadir e Importar clases (IA)', 'เพิ่มและนำเข้ารายวิชา (AI OCR)', 'إضافة واستيراد المقررات (AI)'
  ],
  tutCh2Sub: [
    'Tap the bottom "+" button to choose "Scan Screenshot (AI)" for instant OCR extraction (or CSV/.ics), or select "Add Manually" to set days & courses step by step!',
    '下部の「＋」ボタンから「スクショAI自動読取」を選んで画像・CSV・.icsを一発入力、または「手動で講義を追加」から1科目ずつ設定できます！',
    'Ketik butang "+" di bawah untuk memilih "Imbas Tangkapan Skrin (AI)" bagi ekstraksi pantas (atau CSV/.ics), atau pilih "Tambah Secara Manual"!',
    'Ketuk tombol "+" di bawah untuk memilih "Scan Screenshot (AI)" guna ekstraksi otomatis (atau CSV/.ics), atau pilih "Tambah Manual"!',
    'स्क्रीनशॉट, CSV या .ics तुरंत स्कैन करने के लिए नीचे "+" दबाकर "स्क्रीनशॉट स्कैन (AI)" चुनें, या "मैन्युअल रूप से जोड़ें" चुनें!',
    '하단 "+" 버튼을 눌러 "스크린샷 AI 스캔"으로 시간표 이미지·CSV·.ics를 자동 입력하거나, "직접 수업 추가"로 과목을 등록하세요!',
    '点击底部“+”按钮，选择“AI 截图智能识别”从截图、CSV 或 .ics 一键提取课表，或选择“手动添加课程”逐步创建！',
    '點擊底部「+」按鈕，選擇「AI 截圖智慧辨識」從截圖、CSV 或 .ics 一鍵擷取課表，或選擇「手動新增課程」逐步建立！',
    'Touchez « + » en bas puis choisissez « Scanner une capture (IA) » pour extraire vos cours d’une image/CSV/.ics, ou « Ajouter manuellement » !',
    '¡Pulsa el botón "+" abajo y elige "Escanear captura (IA)" para autocompletar desde una foto, CSV o .ics, o "Añadir manualmente"!',
    'แตะปุ่ม "+" ด้านล่างเพื่อเลือก "สแกนภาพตารางเรียน (AI)" ดึงวิชาจากรูปภาพ CSV หรือ .ics อัตโนมัติ หรือเลือก "เพิ่มวิชาด้วยตัวเอง"!',
    'اضغط زر "+" بالأسفل واختر "مسح لقطة الشاشة (AI)" لاستخراج جدولك فوراً من صورة أو CSV أو .ics، أو اختر "إضافة يدوية"!'
  ],
  tutCh3Short: ['3. Theme', '3. テーマ', '3. Tema', '3. Tema', '3. थीम', '3. 테마 꾸미기', '3. 主题美化', '3. 主題美化', '3. Thèmes', '3. Diseño', '3. แต่งธีม', '3. التصميم'],
  tutCh3Title: [
    'Customize Palettes, Wallpaper & Fonts', '配色パレット・壁紙抽出・フォント設定', 'Sesuaikan Palet, Kertas Dinding & Fon', 'Kustomisasi Palet, Wallpaper & Font',
    'पैलेट, वॉलपेपर और फ़ॉन्ट कस्टमाइज़ करें', '컬러 팔레트, 배경화면 및 폰트 커스텀', '定制主题配色、壁纸与字体特效', '自訂主題配色、桌布與字型特效',
    'Palettes, Fond d’écran & Polices', 'Paletas, Fondo de pantalla y Fuentes', 'ปรับแต่งโทนสี วอลเปเปอร์ และฟอนต์', 'تخصيص الألوان والخلفية والخطوط'
  ],
  tutCh3Sub: [
    'Open the bottom-left Palette icon for 25+ curated themes, upload custom photo wallpapers with auto-extracted colors, and adjust side sliders!',
    '左下のパレットから25種以上のテーマ選択や写真壁紙の自動色抽出が可能。左右スライダーで余白・角丸・透明度・ぼかしも自在に調整！',
    'Buka ikon Palet kiri-bawah untuk 25+ tema, muat naik foto kertas dinding dengan warna pintar, dan laraskan peluncur sisi!',
    'Buka ikon Palet kiri-bawah untuk 25+ tema estetis, unggah foto wallpaper, serta atur ukuran, sudut, dan transparansi lewat slider samping!',
    '25+ थीम के लिए नीचे-बाएं पैलेट आइकन खोलें, फोटो वॉलपेपर अपलोड करें और साइड स्लाइडर्स से ब्लर, कॉर्नर व फ़ॉन्ट आकार बदलें!',
    '좌측 하단 팔레트 아이콘으로 25+ 테마와 사진 배경화면을 적용하고, 양옆 슬라이더로 크기·투명도·블러·모서리 둥글기를 조절하세요!',
    '点击左下角调色盘体验 25+ 精选主题与自定义照片壁纸自动取色，滑动两侧滑块精细调节圆角、透明度、字号与模糊度！',
    '點擊左下角調色盤體驗 25+ 精選主題與自訂照片桌布自動取色，滑動兩側滑桿精細調節圓角、透明度、字級與模糊度！',
    'Ouvrez la Palette en bas à gauche pour 25+ thèmes, importez une photo de fond et ajustez la taille, le flou et l’opacité !',
    '¡Abre el icono de Paleta abajo a la izquierda para 25+ temas, sube tu foto de fondo y ajusta bordes, opacidad y desenfoque!',
    'แตะไอคอนจานสีมุมซ้ายล่างเพื่อเลือกกว่า 25 ธีม อัปโหลดรูปวอลเปเปอร์ดูดสีอัตโนมัติ และเลื่อนแถบข้างเพื่อปรับความเบลอและมุมโค้ง!',
    'افتح أيقونة الألوان أسفل اليسار لاختيار أكثر من 25 سمة، وارفع صورة خلفية مع ضبط الشفافية والتمويه والزوايا عبر الأشرطة الجانبية!'
  ],
  tutCh4Short: ['4. Devices', '4. 端末切替', '4. Peranti', '4. Perangkat', '4. डिवाइस', '4. 기기 전환', '4. 设备预览', '4. 裝置預覽', '4. Appareils', '4. Modelos', '4. อุปกรณ์', '4. الأجهزة'],
  tutCh4Title: [
    'Switch Device Mockups & Edit Inline', '端末プレビュー切替＆カードの直接編集', 'Tukar Model Peranti & Sunting Terus', 'Ganti Model Perangkat & Edit Langsung',
    'डिवाइस मॉकअप बदलें और सीधे एडिट करें', '기기 목업 전환 및 시간표 직접 편집', '多设备预览切换与拖拽微调', '多裝置預覽切換與拖曳微調',
    'Aperçus d’appareils & Édition directe', 'Modelos de dispositivo y Edición directa', 'สลับโหมดอุปกรณ์และแก้ไขบนตารางทันที', 'تبديل نماذج الأجهزة والتعديل المباشر'
  ],
  tutCh4Sub: [
    'Tap Canvas Controls to switch between Phone, Tablet, Watch, and Paper, pick exact screen aspect ratios, and drag or tap any course card to edit!',
    'キャンバス設定からスマホ・タブレット・ウォッチ・印刷用紙を切り替え、画面比率も最適化。講義カードのドラッグ移動や直接タップ編集にも対応！',
    'Tukar antara Telefon, Tablet, Jam Pintar & Kertas, pilih nisbah skrin tepat, serta seret atau ketik mana-mana kad kursus untuk menyunting!',
    'Beralih antara Ponsel, Tablet, Jam Pintar & Kertas, pilih rasio layar presisi, dan seret atau ketuk kartu kuliah untuk mengedit langsung!',
    'फ़ोन, टैबलेट, वॉच और पेपर मोड में बदलें, सटीक स्क्रीन अनुपात चुनें, और किसी भी कोर्स कार्ड को ड्रैग या टैप करके तुरंत एडिट करें!',
    '캔버스 설정에서 폰·태블릿·워치·종이 모드로 전환하고 기기 화면 비율을 맞추세요. 시간표 카드를 드래그해 옮기거나 탭해 바로 편집할 수 있습니다!',
    '在手机、平板、智能手表和打印纸张间一键切换，匹配精准屏幕比例，还可在课表上直接拖拽移动或点击编辑任意课程卡片！',
    '在手機、平板、智慧手錶和列印紙張間一鍵切換，符合精準螢幕比例，還可在課表上直接拖曳移動或點擊編輯任意課程卡片！',
    'Passez du Téléphone à la Tablette, Montre ou Papier, choisissez le ratio exact et glissez-déposez vos cours directement !',
    '¡Cambia entre Teléfono, Tableta, Reloj y Papel, elige la proporción exacta y arrastra o toca cualquier clase para editarla!',
    'สลับมุมมองโทรศัพท์ แท็บเล็ต นาฬิกา และกระดาษ เลือกสัดส่วนหน้าจอตรงรุ่น และลากย้ายหรือแตะการ์ดวิชาเพื่อแก้ไขได้ทันที!',
    'بدّل بين الهاتف واللوحي والساعة والورق، واختر أبعاد شاشتك بدقة، واسحب أي بطاقة مقرر أو اضغط عليها لتعديلها فوراً!'
  ],
  tutCh5Short: ['5. Export', '5. 保存・同期', '5. Eksport', '5. Ekspor', '5. निर्यात', '5. 4K 저장', '5. 导出同步', '5. 匯出同步', '5. Exporter', '5. Exportar', '5. ส่งออก', '5. التصدير'],
  tutCh5Title: [
    'Export 4K Wallpaper, PDF, Calendar & Cloud', '4K高画質壁紙・PDF・カレンダー出力＆同期', 'Eksport Kertas Dinding 4K, PDF & Kalendar', 'Ekspor Wallpaper 4K, PDF, Kalender & Cloud',
    '4K वॉलपेपर, PDF, कैलेंडर निर्यात और क्लाउड', '4K 배경화면, PDF, 캘린더 저장 및 동기화', '导出 4K 锁屏壁纸、PDF、日历与云同步', '匯出 4K 鎖屏桌布、PDF、日曆與雲端同步',
    'Export 4K, PDF, Calendrier & Sync Cloud', 'Exportar Fondo 4K, PDF, Calendario y Nube', 'ส่งออกวอลเปเปอร์ 4K, PDF, ปฏิทิน และซิงค์', 'تصدير خلفية 4K وPDF والتقويم والمزامنة'
  ],
  tutCh5Sub: [
    'Click Export to save a crystal-clear 4K PNG lockscreen wallpaper, sync to Google/Apple Calendar (.ics), export PDF/CSV, or sign in to sync across devices!',
    '上部の「エクスポート」から超高精細4Kロック画面PNG、Google/Appleカレンダー(.ics)、PDF・CSVを保存。Googleログインでクラウド同期も完備！',
    'Klik Eksport untuk muat turun kertas dinding PNG 4K yang tajam, segerak ke Google/Apple Calendar (.ics), simpan PDF/CSV, atau log masuk untuk awan!',
    'Klik Ekspor untuk mengunduh wallpaper layar kunci 4K PNG super tajam, sinkron ke Google/Apple Calendar (.ics), simpan PDF/CSV, atau login Google!',
    'क्रिस्टल-क्लियर 4K PNG वॉलपेपर डाउनलोड करने, Google/Apple कैलेंडर (.ics), PDF या CSV सेव करने के लिए Export पर क्लिक करें!',
    '상단 내보내기를 눌러 초고화질 4K 잠금화면 PNG, Google/Apple 캘린더(.ics), PDF·CSV로 저장하고 Google 계정으로 안전하게 클라우드 동기화하세요!',
    '点击顶部“导出”即可下载超清 4K 锁屏壁纸 PNG、同步至苹果/谷歌日历 (.ics)、生成打印级 PDF/CSV，登录账号更可多端实时同步！',
    '點擊頂部「匯出」即可下載超清 4K 鎖定畫面桌布 PNG、同步至蘋果/Google 日曆 (.ics)、產生列印級 PDF/CSV，登入帳號更可多端即時同步！',
    'Cliquez sur Exporter pour enregistrer votre fond d’écran PNG 4K, synchroniser Google/Apple Agenda (.ics), créer un PDF ou sauvegarder dans le cloud !',
    '¡Haz clic en Exportar para guardar tu fondo de bloqueo 4K PNG, sincronizar con Google/Apple Calendar (.ics), crear PDF/CSV o guardar en la nube!',
    'กดปุ่ม ส่งออก เพื่อบันทึกภาพวอลเปเปอร์หน้าจอล็อก 4K PNG คมชัดสูง ซิงค์เข้าปฏิทิน (.ics) บันทึก PDF/CSV หรือล็อกอินเพื่อซิงค์ข้อมูลบนคลาวด์!',
    'اضغط تصدير لحفظ خلفية شاشة قفل بدقة 4K فائقة الوضوح، أو المزامنة مع تقويم Google/Apple (.ics) وحفظ PDF/CSV والمزامنة السحابية!'
  ],

  // ═══════════════════════════════════════════════════════════════
  // BASIC VS ADVANCED TUTORIAL GUIDES (8 SECTIONS)
  // ═══════════════════════════════════════════════════════════════
  tutorialBasicBtn: [
    'Quick Start', 'クイックスタート', 'Mula Pantas', 'Mulai Cepat',
    'क्विक स्टार्ट', '빠른 시작', '快速入门', '快速入門',
    'Démarrage rapide', 'Inicio rápido', 'เริ่มต้นใช้งาน', 'البدء السريع'
  ],
  tutorialBasicSub: [
    'Add, import & export your schedule', '講義の追加・読込・4K保存の基本', 'Tambah, import & eksport jadual anda', 'Tambah, impor & ekspor jadwal Anda',
    'शेड्यूल जोड़ें, आयात और निर्यात करें', '수업 추가, 가져오기 및 4K 내보내기', '添加、智能导入与导出你的课表', '新增、智慧匯入與匯出你的課表',
    'Ajouter, importer et exporter l’horaire', 'Añade, importa y exporta tu horario', 'เพิ่ม นำเข้า และส่งออกตารางเรียน', 'إضافة واستيراد وتصدير جدولك بسهولة'
  ],
  tutorialAdvBtn: [
    'Advanced Guide', '上級ガイド', 'Panduan Lanjutan', 'Panduan Lanjutan',
    'एडवांस्ड गाइड', '고급 가이드', '进阶指南', '進階指南',
    'Guide avancé', 'Guía Avanzada', 'คู่มือขั้นสูง', 'الدليل المتقدم'
  ],
  tutorialAdvSub: [
    'Slidebars, fonts, wallpaper & branding', 'スライダー・フォント・壁紙・署名設定', 'Bar gelungsur, fon, wallpaper & jenama', 'Slidebar, font, wallpaper & tanda tangan',
    'स्लाइडबार, फ़ॉन्ट, वॉलपेपर और ब्रांडिंग', '슬라이드바, 폰트, 배경화면 및 서명', '滑块栏、字体、壁纸与专属署名定制', '滑桿列、字型、桌布與專屬署名自訂',
    'Curseurs, polices, fond & signature', 'Barras, fuentes, fondo y firma propia', 'แถบเลื่อน ฟอนต์ วอลเปเปอร์ และลายน้ำ', 'الأشرطة والخطوط والخلفية والتوقيع'
  ],
  tutorialTabBasic: [
    'Quick Start', 'クイックスタート', 'Mula Pantas', 'Mulai Cepat',
    'क्विक स्टार्ट', '빠른 시작', '快速入门', '快速入門',
    'Démarrage rapide', 'Inicio rápido', 'เริ่มต้นใช้งาน', 'البدء السريع'
  ],
  tutorialTabAdv: [
    'Advanced Guide', '上級ガイド', 'Panduan Lanjutan', 'Panduan Lanjutan',
    'एडवांस्ड गाइड', '고급 가이드', '进阶指南', '進階指南',
    'Guide avancé', 'Guía Avanzada', 'คู่มือขั้นสูง', 'الدليل المتقدم'
  ],
  tutorialAdvModalTitle: [
    'Advanced Guide', '上級ガイド', 'Panduan Lanjutan', 'Panduan Lanjutan',
    'एडवांस्ड गाइड', '고급 가이드', '进阶指南', '進階指南',
    'Guide avancé', 'Guía Avanzada', 'คู่มือขั้นสูง', 'الدليل المتقدم'
  ],
  fabSpeedAiTitle: [
    'Scan Screenshot (AI)', 'スクショAI自動読取', 'Imbas Tangkapan Skrin (AI)', 'Scan Screenshot (AI)',
    'स्क्रीनशॉट स्कैन (AI)', '스크린샷 AI 스캔', 'AI 截图智能识别', 'AI 截圖智慧辨識',
    'Scanner une capture (IA)', 'Escanear captura (IA)', 'สแกนภาพตารางเรียน (AI)', 'مسح لقطة الشاشة (AI)'
  ],
  fabSpeedAiSub: [
    'Auto-fill from image, CSV or .ics', '画像・CSV・.icsから講義を自動入力', 'Isi automatik dari gambar, CSV atau .ics', 'Isi otomatis dari gambar, CSV atau .ics',
    'फ़ोटो, CSV या .ics से ऑटो-फ़िल करें', '이미지, CSV 또는 .ics로 자동 완성', '从图片、CSV 或 .ics 自动生成课表', '從圖片、CSV 或 .ics 自動產生課表',
    'Remplissage auto via image, CSV ou .ics', 'Autocompletar desde foto, CSV o .ics', 'ดึงวิชาอัตโนมัติจากรูปภาพ CSV หรือ .ics', 'ملء تلقائي من صورة أو CSV أو .ics'
  ],
  fabSpeedManualTitle: [
    'Add Manually', '手動で講義を追加', 'Tambah Secara Manual', 'Tambah Manual',
    'मैन्युअल रूप से जोड़ें', '직접 수업 추가', '手动添加课程', '手動新增課程',
    'Ajouter manuellement', 'Añadir manualmente', 'เพิ่มวิชาด้วยตัวเอง', 'إضافة يدوية'
  ],
  fabSpeedManualSub: [
    'Set up days, time & course cards', '曜日・時間・講義カードを1つずつ作成', 'Tetapkan hari, masa & kad kursus', 'Atur hari, jam & kartu mata kuliah',
    'दिन, समय और कोर्स कार्ड सेट करें', '요일, 시간 및 수업 카드 직접 입력', '自定义天数、时间段与课程卡片', '自訂天數、時段與課程卡片',
    'Configurer jours, heures et cours', 'Configura días, horas y clases', 'ตั้งค่าวัน เวลา และการ์ดวิชาเอง', 'ضبط الأيام والأوقات وبطاقات المقررات'
  ],

  // 1. Grid Layout (Width, Height, X, Y & Days)
  advCh1Short: ['1. Grid Layout', '1. グリッド配置', '1. Susun Grid', '1. Tata Grid', '1. ग्रिड लेआउट', '1. 그리드 배치', '1. 网格布局', '1. 網格佈局', '1. Grille & Jours', '1. Cuadrícula', '1. โครงตาราง', '1. تخطيط الشبكة'],
  advCh1Title: [
    'Grid Layout: Width, Height, X/Y Position & Days', 'グリッド配置：幅・高さ・X/Y位置＆曜日・時限設定', 'Susun Atur Grid: Lebar, Tinggi, Posisi X/Y & Hari', 'Grid Layout: Lebar, Tinggi, Posisi X/Y & Hari Aktif',
    'ग्रिड लेआउट: चौड़ाई, ऊंचाई, X/Y स्थान और दिन/समय', '그리드 레이아웃: 너비, 높이, X/Y 위치 및 요일 설정', '网格布局：宽度、高度、X/Y 偏移与天数/节次', '網格佈局：寬度、高度、X/Y 偏移與天數/節次',
    'Disposition de grille : Largeur, Hauteur, X/Y & Jours', 'Diseño de cuadrícula: Ancho, Alto, X/Y y Días', 'โครงสร้างตาราง: ความกว้าง สูง ตำแหน่ง X/Y และวันเรียน', 'تخطيط الشبكة: العرض والارتفاع والموضع X/Y والأيام'
  ],
  advCh1Sub: [
    'Select Grid Layout (✥) on the Slidebar to drag Timetable Width (↔), Height (↕), X-Offset (⬌) & Y-Offset (⬍), and tap the top 3×3 Grid circle to configure Days, 24H Clock, or School Periods!',
    'スライドバーの「グリッド配置(✥)」を選び、幅(↔)・高さ(↕)・横位置(⬌)・縦位置(⬍)を自在に調整！上の「3×3」丸ボタンから表示曜日や24時間制・時限モードも変更できます。',
    'Pilih Susun Atur Grid (✥) pada bar gelungsur untuk melaras Lebar (↔), Tinggi (↕), posisi X (⬌) & Y (⬍), serta ketik bulatan 3×3 di atas untuk Hari Aktif, Jam 24J atau Mod Waktu!',
    'Pilih Grid Layout (✥) pada slidebar untuk menggeser Lebar (↔), Tinggi (↕), posisi X (⬌) & Y (⬍), lalu ketuk lingkaran 3×3 di atas untuk mengatur Hari, Jam 24J, atau Mode Jam Pelajaran!',
    'स्लाइडबार पर Grid Layout (✥) चुनकर चौड़ाई (↔), ऊंचाई (↕), X (⬌) व Y (⬍) पोज़िशन सेट करें, और ऊपर 3×3 आइकन दबाकर दिन, 24H घड़ी या पीरियड मोड चुनें!',
    '슬라이드바에서 그리드 레이아웃(✥)을 선택해 너비(↔)·높이(↕)·X(⬌)·Y(⬍) 위치를 조절하고, 상단 3×3 아이콘을 눌러 요일, 24시간제 및 교시제를 설정하세요!',
    '点击滑块上的“网格布局(✥)”即可分别拖动调节课表宽度(↔)、高度(↕)、水平 X(⬌) 与垂直 Y(⬍) 位置；点击顶部 3×3 按钮还可设置显示天数、24H 或学校节次！',
    '點擊滑桿上的「網格佈局(✥)」即可分別拖動調節課表寬度(↔)、高度(↕)、水平 X(⬌) 與垂直 Y(⬍) 位置；點擊頂部 3×3 按鈕還可設定顯示天數、24H 或學校節次！',
    'Activez Grille (✥) sur le curseur pour régler Largeur (↔), Hauteur (↕) et positions X/Y, et touchez le cercle 3×3 en haut pour les Jours, le format 24h ou les Périodes !',
    '¡Elige Cuadrícula (✥) en la barra para ajustar Ancho (↔), Alto (↕) y posición X/Y, y toca el círculo 3×3 superior para configurar Días, formato 24h o Períodos!',
    'เลือกโหมดโครงตาราง (✥) บนแถบเลื่อนเพื่อปรับความกว้าง (↔) สูง (↕) ตำแหน่งแนวนอน X และแนวตั้ง Y พร้อมแตะปุ่มกลม 3×3 ด้านบนเพื่อตั้งค่าวันเรียนและระบบคาบ!',
    'اختر تخطيط الشبكة (✥) لضبط العرض (↔) والارتفاع (↕) والموضع الأفقي X والعمودي Y، واضغط دائرة 3×3 العلوية لضبط الأيام ونظام 24 ساعة أو الحصص!'
  ],

  // 2. Corner Radius (Roundness: Frame & Cards)
  advCh2Short: ['2. Corner Radius', '2. 角丸半径', '2. Bucu Bulat', '2. Corner Radius', '2. कॉर्नर गोलाई', '2. 모서리 둥글기', '2. 圆角弧度', '2. 圓角弧度', '2. Coins arrondis', '2. Bordes', '2. ความโค้งมุม', '2. استدارة الزوايا'],
  advCh2Title: [
    'Corner Radius: Frame & Course Card Roundness', '角丸半径：外枠フレーム＆講義カードの丸み調整', 'Jejari Sudut: Kebulatan Bingkai & Kad Kursus', 'Corner Radius: Kelengkungan Bingkai & Kartu Kuliah',
    'कॉर्नर रेडियस: फ्रेम और कोर्स कार्ड्स की गोलाई', '모서리 둥글기: 시간표 프레임 및 수업 카드 곡률', '圆角弧度：课表外框与课程卡片圆润度定制', '圓角弧度：課表外框與課程卡片圓潤度自訂',
    'Rayon des coins : Arrondi du cadre & des cartes', 'Radio de esquina: Redondez de marco y tarjetas', 'ความโค้งมุม: ปรับขอบมนกรอบตารางและการ์ดวิชา', 'نصف قطر الزاوية: استدارة الإطار وبطاقات المقررات'
  ],
  advCh2Sub: [
    'Tap Corner Radius (▢) to morph between crisp 0px square edges and soft 28px pills! Use the scope pills below to round Both Together, Outer Frame Only, or Course Cards Only!',
    '「角丸半径(▢)」を選んでシャープな0px直角から柔らかい28pxピル形状へ！下の対象切替から「両方一括」「外枠フレームのみ」「講義カードのみ」を個別に丸められます。',
    'Ketik Jejari Sudut (▢) untuk menukar antara bucu tajam 0px hingga kapsul lembut 28px! Pilih skop di bawah untuk Kedua-duanya, Bingkai Luar Sahaja, atau Kad Kursus Sahaja!',
    'Ketuk Corner Radius (▢) untuk mengatur sudut tajam 0px hingga kapsul lembut 28px! Gunakan tombol cakupan di bawah untuk Keduanya, Bingkai Saja, atau Kartu Kuliah Saja!',
    'तीखे 0px कोनों से लेकर सॉफ्ट 28px पिल शेप तक बदलने के लिए Corner Radius (▢) चुनें! नीचे दिए स्कोप से दोनों, केवल बाहरी फ्रेम, या केवल कोर्स कार्ड्स को गोल करें!',
    '모서리 둥글기(▢)를 눌러 깔끔한 0px 직각부터 부드러운 28px 캡슐형까지 조절하세요! 하단 범위 버튼으로 전체·외곽 프레임만·수업 카드만 따로 적용할 수 있습니다.',
    '点击“圆角弧度(▢)”可在利落直角(0px)与柔和胶囊圆角(28px)间自由过渡，并通过底部范围按钮独立控制“外框+卡片同步”、“仅课表外框”或“仅课程卡片”！',
    '點擊「圓角弧度(▢)」可在俐落直角(0px)與柔和膠囊圓角(28px)間自由過渡，並透過底部範圍按鈕獨立控制「外框+卡片同步」、「僅課表外框」或「僅課程卡片」！',
    'Touchez Coins arrondis (▢) pour passer d’angles vifs 0px à des pilules douces 28px, en ciblant Les deux, le Cadre seul ou les Cartes de cours uniquement !',
    '¡Toca Radio de esquina (▢) para pasar de bordes rectos 0px a cápsulas suaves de 28px, aplicando el redondeo a Ambos, Solo al marco o Solo a las tarjetas!',
    'แตะโหมดความโค้งมุม (▢) เพื่อปรับตั้งแต่ขอบเหลี่ยมคม 0px ไปจนถึงทรงแคปซูลมน 28px เลือกปรับได้ทั้งแบบพร้อมกัน เฉพาะกรอบนอก หรือเฉพาะการ์ดวิชาเรียน!',
    'اضغط استدارة الزوايا (▢) للتدرج بين الزوايا الحادة 0px والحواف الدائرية الناعمة 28px، مع إمكانية التطبيق على الإطار والبطاقات معاً أو كلٍ منهما منفرداً!'
  ],

  // 3. Canvas Zoom (Scale & Fit 40%-150% + Left/Right Bar Customizer)
  advCh3Short: ['3. Canvas Zoom', '3. 画面ズーム', '3. Zum Kanvas', '3. Canvas Zoom', '3. कैनवास ज़ूम', '3. 캔버스 줌', '3. 画布缩放', '3. 畫布縮放', '3. Zoom Toile', '3. Zoom Lienzo', '3. ซูมแคนวาส', '3. تكبير اللوحة'],
  advCh3Title: [
    'Canvas Zoom (40%–150%) & Left/Right Bar Organizer', '画面ズーム(40%〜150%)＆左右スライドバー配置カスタム', 'Zum Kanvas (40%–150%) & Penyusun Bar Kiri/Kanan', 'Canvas Zoom (40%–150%) & Pengatur Bar Kiri/Kanan',
    'कैनवास ज़ूम (40%–150%) और लेफ्ट/राइट बार कस्टमाइज़र', '캔버스 줌(40%–150%) 및 좌우 바 도구 배치 설정', '画布缩放 (40%–150%) 与左右滑块栏自由编排', '畫布縮放 (40%–150%) 與左右滑桿列自由編排',
    'Zoom Toile (40%–150%) & Organisation Gauche/Droite', 'Zoom de Lienzo (40%–150%) y Orden de Barras', 'ซูมแคนวาส (40%–150%) และจัดเรียงแถบซ้าย-ขวา', 'تكبير اللوحة (40%–150%) وتخصيص الشريط الأيسر والأيمن'
  ],
  advCh3Sub: [
    'Use Canvas Zoom (🔍) to scale & inspect your mockup from 40% to 150% (double-tap to reset)—and open Settings → Customize to drag, reorder, or hide any of the 6 tools across Left & Right Bars!',
    '「画面ズーム(🔍)」で40%〜150%まで拡大縮小（ダブルタップでリセット）！さらに歯車設定→「カスタマイズ」から6つの全ツールを左バー・右バー間で自由に並び替え・非表示にできます。',
    'Guna Zum Kanvas (🔍) untuk skala 40%–150% (dwiketik untuk set semula)—dan buka Tetapan → Sesuaikan untuk menyeret, menyusun atau menyembunyikan 6 alat antara Bar Kiri & Kanan!',
    'Gunakan Canvas Zoom (🔍) untuk memperbesar tampilan 40%–150% (ketuk 2× untuk reset)—serta buka Pengaturan → Kustomisasi untuk memindahkan atau menyembunyikan 6 alat di Bar Kiri & Kanan!',
    '40% से 150% तक ज़ूम करने के लिए Canvas Zoom (🔍) चलाएं, और Settings → Customize खोलकर सभी 6 टूल्स को Left Bar और Right Bar के बीच अपनी पसंद से ड्रैग या हाइड करें!',
    '캔버스 줌(🔍)으로 40%~150% 배율을 조절하고(더블탭 초기화), 우측 하단 설정 → 커스터마이즈에서 6가지 도구를 왼쪽 바·오른쪽 바 원하는 위치로 드래그하거나 숨기세요!',
    '使用“画布缩放(🔍)”在 40%–150% 间自由缩放预览（双击复位），还可在右下角设置 → 自定义中将全部 6 大工具在左侧栏与右侧栏之间自由拖拽排序或隐藏！',
    '使用「畫布縮放(🔍)」在 40%–150% 間自由縮放預覽（雙擊復位），還可在右下角設定 → 自訂中將全部 6 大工具在左側欄與右側欄之間自由拖曳排序或隱藏！',
    'Utilisez Zoom Toile (🔍) pour ajuster l’échelle de 40% à 150%, et ouvrez Paramètres → Personnaliser pour glisser ou masquer les 6 outils entre la Barre Gauche et Droite !',
    '¡Usa Zoom (🔍) para escalar el modelo entre 40% y 150%, y abre Ajustes → Personalizar para arrastrar, ordenar u ocultar las 6 herramientas entre Barra Izquierda y Derecha!',
    'ใช้โหมดซูมแคนวาส (🔍) ย่อ-ขยายดูรายละเอียดตั้งแต่ 40%–150% และเปิดเมนูตั้งค่า → ปรับแต่ง เพื่อลากย้ายสลับฝั่งหรือซ่อนเครื่องมือทั้ง 6 หมวดระหว่างแถบซ้ายและแถบขวา!',
    'استخدم تكبير اللوحة (🔍) للمعاينة بين 40% و150%، وافتح الإعدادات ← تخصيص لسحب وترتيب أو إخفاء أي من الأدوات الـ 6 بين الشريط الأيسر والأيمن!'
  ],

  // 4. Font Size & Font Customization (Typography Scaling, 15+ Fonts, Custom TTF/OTF & Shadow)
  advCh4Short: ['4. Fonts & Size', '4. 文字・フォント', '4. Fon & Saiz', '4. Font & Ukuran', '4. फ़ॉन्ट व साइज़', '4. 폰트·글자크기', '4. 字体与字号', '4. 字型與字級', '4. Polices & Taille', '4. Fuentes', '4. ฟอนต์ & ขนาด', '4. الخطوط والحجم'],
  advCh4Title: [
    'Font Size & Font Customization: Drawer, .TTF Import & Shadow', '文字サイズ＆フォント設定：15種以上・外部フォント読込・影', 'Saiz & Penyesuaian Fon: 15+ Gaya, Import .TTF & Bayang', 'Ukuran & Kustomisasi Font: Koleksi Font, Impor .TTF & Bayangan',
    'फ़ॉन्ट साइज़ और फ़ॉन्ट कस्टमाइज़ेशन: कस्टम .TTF और शैडो', '글자 크기 및 폰트 커스텀: 폰트 서랍, .TTF 업로드 & 그림자', '字号缩放与字体定制：15+ 字体库、导入 .TTF 与文字阴影', '字級縮放與字型自訂：15+ 字型庫、匯入 .TTF 與文字陰影',
    'Taille & Polices : 15+ Styles, Import .TTF/.OTF & Ombre', 'Tamaño y Fuentes: +15 Estilos, Subir .TTF/.OTF y Sombra', 'ขนาดและปรับแต่งฟอนต์: 15+ ฟอนต์สวย นำเข้า .TTF และเงา', 'حجم وتخصيص الخطوط: مكتبة الخطوط ورفع .TTF وظل النص'
  ],
  advCh4Sub: [
    'Select Font Size (Aa) to scale All, Cards, Headers, Title or ™ independently—then tap the top "Aa" drawer button to pick 15+ curated fonts, import custom .ttf/.otf/.woff files, & add Font Shadow!',
    '「文字サイズ(Aa)」で全体・カード・見出し・タイトル・署名別に拡大縮小！上の「Aa」丸ボタンを開けば15種以上の厳選フォント切替や手持ちの.ttf/.otf読込、文字シャドウ設定が可能です。',
    'Pilih Saiz Fon (Aa) untuk menskalakan teks mengikut bahagian—kemudian ketik butang laci "Aa" di atas untuk 15+ fon terpilih, muat naik fail .ttf/.otf sendiri & aktifkan Bayang Fon!',
    'Pilih Font Size (Aa) untuk mengatur ukuran teks per elemen—lalu ketuk tombol laci "Aa" di atas untuk memilih 15+ font estetis, mengimpor file .ttf/.otf sendiri, & menyalakan Bayangan Font!',
    'हर हिस्से का टेक्स्ट अलग-अलग बड़ा करने के लिए Font Size (Aa) चुनें—फिर ऊपर "Aa" ड्रॉअर खोलकर 15+ आकर्षक फ़ॉन्ट चुनें, अपनी .ttf/.otf फ़ाइल इम्पोर्ट करें और फ़ॉन्ट शैडो लगाएं!',
    '글자 크기(Aa) 모드로 전체·카드·헤더·타이틀·서명 크기를 각각 조절하고, 상단 "Aa" 서랍 버튼을 눌러 15+ 감성 폰트 선택, .ttf/.otf 파일 가져오기 및 글자 그림자를 적용하세요!',
    '选择“字号缩放(Aa)”可独立调节课程卡、表头、标题或签名字号；点击上方“Aa”抽屉按钮更能切换 15+ 款精选字体、导入本地 .ttf/.otf 字体文件并开启文字阴影！',
    '選擇「字級縮放(Aa)」可獨立調節課程卡、表頭、標題或簽名字級；點擊上方「Aa」抽屜按鈕更能切換 15+ 款精選字型、匯入本機 .ttf/.otf 字型檔並開啟文字陰影！',
    'Choisissez Taille (Aa) pour redimensionner chaque zone séparément, puis ouvrez le tiroir « Aa » en haut pour parcourir 15+ polices, importer un .ttf/.otf et activer l’ombre !',
    '¡Elige Tamaño de fuente (Aa) para escalar cada sección por separado, y abre el cajón "Aa" superior para probar +15 fuentes, importar tu .ttf/.otf y añadir sombra!',
    'เลือกขนาดฟอนต์ (Aa) เพื่อปรับขนาดแยกตามส่วน แล้วแตะปุ่มลิ้นชัก "Aa" ด้านบนเพื่อเลือกกว่า 15 ฟอนต์ นำเข้าไฟล์ .ttf/.otf ของคุณเอง และเปิดเอฟเฟกต์เงาตัวอักษร!',
    'اختر حجم الخط (Aa) لتكبير كل عنصر بشكل مستقل، ثم افتح درج "Aa" العلوي للاختيار من بين 15+ خطاً، أو استيراد ملف .ttf/.otf خاص بك وتفعيل ظل النص!'
  ],

  // 5. Wallpaper Import & Wallpaper Effects (Blur & Dimming)
  advCh5Short: ['5. Wallpaper FX', '5. 壁紙・ぼかし', '5. Wallpaper FX', '5. Wallpaper FX', '5. वॉलपेपर FX', '5. 배경화면 효과', '5. 壁纸与模糊', '5. 桌布與模糊', '5. Fond & Flou', '5. Fondo y FX', '5. วอลเปเปอร์', '5. الخلفية والتمويه'],
  advCh5Title: [
    'Wallpaper Import, Color Sync & Blur/Dimming Effects', '壁紙インポート・自動カラー同期＆ぼかし・暗さエフェクト', 'Import Wallpaper, Segerak Warna & Kesan Kabur/Malap', 'Impor Wallpaper, Sinkron Warna & Efek Blur/Redup',
    'वॉलपेपर इम्पोर्ट, ऑटो कलर सिंक और ब्लर/डिमिंग इफ़ेक्ट्स', '배경화면 가져오기, 자동 컬러 동기화 및 블러·어둡기 효과', '壁纸导入定制、智能取色与背景模糊/暗化特效', '桌布匯入自訂、智慧取色與背景模糊/暗化特效',
    'Import de Fond, Sync Couleurs & Effets Flou/Voile', 'Importar Fondo, Colores Auto y Efectos Blur/Brillo', 'นำเข้าวอลเปเปอร์ ดูดสีอัตโนมัติ และปรับเบลอ/ความมืด', 'استيراد الخلفية ومزامنة الألوان وتأثيرات التمويه والتعتيم'
  ],
  advCh5Sub: [
    'Import any custom photo via Top Import → Wallpaper or Palette Page 3 to auto-extract matching colors—then select Wallpaper Effects (💧) to smoothly scrub Gaussian Blur (px) & Dimming (%)!',
    '上部「インポート→壁紙」またはパレット3ページ目から写真を読み込み、調和するテーマ色を自動抽出！さらにスライドバーの「壁紙エフェクト(💧)」で背景ぼかし(px)と暗さ(%)を自在に調整できます。',
    'Muat naik foto melalui Import Atas → Wallpaper atau Halaman 3 Palet untuk warna pintar automatik—kemudian pilih Kesan Wallpaper (💧) bagi melaras Kabur (px) & Malap (%)!',
    'Unggah foto lewat tombol Impor → Wallpaper atau Halaman 3 Palet untuk menyinkronkan warna otomatis—lalu pilih Wallpaper Effects (💧) untuk mengatur tingkat Blur (px) & Redup (%)!',
    'मैचिंग रंग अपने-आप निकालने के लिए Top Import → Wallpaper से कोई भी फ़ोटो लगाएं—फिर Wallpaper Effects (💧) चुनकर स्मूथ बैकग्राउंड ब्लर (px) और डिमिंग (%) सेट करें!',
    '상단 가져오기 → 배경화면이나 팔레트 3페이지에서 사진을 올려 맞춤 테마 색상을 자동 추출한 뒤, 배경화면 효과(💧) 슬라이드바로 블러(px)와 어둡기(%)를 부드럽게 조절하세요!',
    '通过顶部“导入 → 壁纸”或调色盘第 3 页上传自定义照片即可智能提取全套配色，再点击滑块上的“壁纸特效(💧)”丝滑调节背景高斯模糊(px)与暗化对比度(%)！',
    '透過頂部「匯入 → 桌布」或調色盤第 3 頁上傳自訂照片即可智慧擷取全套配色，再點擊滑桿上的「桌布特效(💧)」絲滑調節背景高斯模糊(px)與暗化對比度(%)！',
    'Importez votre photo via Importer → Fond d’écran ou Palette Page 3 pour extraire les couleurs assorties, puis utilisez Effets de fond (💧) pour doser Flou (px) et Voile (%) !',
    '¡Importa cualquier foto desde Importar → Fondo o Paleta Página 3 para extraer colores automáticos, y usa Efectos de Fondo (💧) para graduar el Desenfoque (px) y Oscurecimiento (%)!',
    'นำเข้ารูปภาพผ่านปุ่ม นำเข้า → วอลเปเปอร์ หรือจานสีหน้า 3 เพื่อดึงโทนสีอัตโนมัติ แล้วเลือกโหมดเอฟเฟกต์วอลเปเปอร์ (💧) เพื่อลากปรับความเบลอ (px) และดิมแสงพื้นหลัง (%)!',
    'استورد أي صورة عبر استيراد ← الخلفية أو الصفحة 3 للألوان لاستخراج ألوان متناسقة تلقائياً، ثم اختر تأثيرات الخلفية (💧) لضبط التمويه (px) والتعتيم (%) بسلاسة!'
  ],

  // 6. Card Opacity (Glass & Card Transparency)
  advCh6Short: ['6. Card Opacity', '6. カード透明度', '6. Kelegapan', '6. Card Opacity', '6. कार्ड ओपैसिटी', '6. 카드 투명도', '6. 卡片透明度', '6. 卡片透明度', '6. Opacité', '6. Opacidad', '6. ความโปร่งใส', '6. شفافية البطاقات'],
  advCh6Title: [
    'Card Opacity: Frosted Liquid Glass & Scoped Transparency', 'カード透明度：リキッドガラス質感＆パーツ別の透過調整', 'Kelegapan Kad: Kaca Cecair & Ketelusan Mengikut Skop', 'Card Opacity: Efek Liquid Glass & Transparansi Spesifik',
    'कार्ड ओपैसिटी: लिक्विड ग्लास और अलग-अलग हिस्सों की पारदर्शिता', '카드 투명도: 리퀴드 글래스 및 영역별 개별 투명도 조절', '卡片透明度：液态毛玻璃质感与六大区域独立透明', '卡片透明度：液態毛玻璃質感與六大區域獨立透明',
    'Opacité des cartes : Verre liquide & Transparence ciblée', 'Opacidad de tarjetas: Liquid Glass y Transparencia por capas', 'ความโปร่งใสการ์ด: กระจก Liquid Glass และแยกปรับรายจุด', 'شفافية البطاقات: الزجاج السائل والتحكم الدقيق بالشفافية'
  ],
  advCh6Sub: [
    'Pair Liquid Glass style with Card Opacity (◐)! Choose ALL, Grid Lines Only, Day Headers, Active Course Cards, Title, or ™ to let your lockscreen wallpaper glow right through!',
    '「ガラス」スタイルと「カード透明度(◐)」の相性は抜群！全体・グリッド線のみ・曜日見出し・講義カード・タイトル・署名を個別に透過させ、壁紙が美しく透けるロック画面を作れます。',
    'Padankan gaya Kaca Cecair dengan Kelegapan Kad (◐)! Pilih SEMUA, Garis Grid, Pengepala Hari, Kad Kursus Aktif, Tajuk atau ™ supaya foto kertas dinding anda tampak menyerlah!',
    'Padukan gaya Liquid Glass dengan Card Opacity (◐)! Pilih SEMUA, Garis Grid Saja, Header Hari, Kartu Kuliah, Judul, atau ™ agar keindahan wallpaper menyatu sempurna!',
    'Liquid Glass स्टाइल के साथ Card Opacity (◐) आज़माएं! ALL, केवल ग्रिड लाइनें, हेडर, कोर्स कार्ड्स, टाइटल या ™ चुनकर अपने वॉलपेपर को खूबसूरती से झलकने दें!',
    '리퀴드 글래스 스타일과 카드 투명도(◐)를 함께 써보세요! 전체·그리드 선·요일 헤더·수업 카드·타이틀·서명 중 원하는 부분만 투명하게 만들어 배경화면을 돋보이게 합니다.',
    '开启“液态玻璃”主题并点击“卡片透明度(◐)”，可针对全部、仅网格底线、表头、课程卡片、标题栏或签名分别调节透明度，让你的壁纸通透闪耀！',
    '開啟「液態玻璃」主題並點擊「卡片透明度(◐)」，可針對全部、僅網格底線、表頭、課程卡片、標題列或簽名分別調節透明度，讓你的桌布通透閃耀！',
    'Associez le style Verre liquide à Opacité (◐) ! Réglez séparément TOUT, Grille seule, En-têtes, Cartes actives, Titre ou ™ pour laisser transparaître votre fond d’écran !',
    '¡Combina el estilo Liquid Glass con Opacidad (◐)! Ajusta TODO, Solo cuadrícula, Encabezados, Tarjetas activas, Título o ™ para lucir tu fondo de pantalla con total nitidez!',
    'จับคู่สไตล์กระจกใส Liquid Glass เข้ากับความโปร่งใสการ์ด (◐)! เลือกปรับแยกได้ทั้งทั้งหมด เส้นตาราง หัววัน การ์ดวิชา ชื่อตาราง หรือ ™ เพื่อโชว์วอลเปเปอร์สุดสวยด้านหลัง!',
    'ادمج نمط الزجاج السائل مع شفافية البطاقات (◐)! تحكم بشفافية الكل أو خطوط الشبكة أو الترويسة أو بطاقات المقررات أو العنوان أو ™ لتظهر خلفيتك بجمال فائق!'
  ],

  // 7. Title Customization
  advCh7Short: ['7. Title', '7. タイトル', '7. Tajuk', '7. Judul', '7. टाइटल', '7. 타이틀 설정', '7. 标题定制', '7. 標題自訂', '7. Titre', '7. Título', '7. ชื่อตาราง', '7. تخصيص العنوان'],
  advCh7Title: [
    'Title Customization: Merged vs Separated Floating Island', 'タイトル編集：一体型・分離アイランド＆角丸・間隔・幅調整', 'Penyesuaian Tajuk: Bercantum vs Pulau Terapung Terpisah', 'Kustomisasi Judul: Menyatu vs Pulau Mengambang Terpisah',
    'टाइटल कस्टमाइज़ेशन: मर्ज्ड बनाम सेपरेटेड फ़्लोटिंग आइलैंड', '타이틀 커스터마이징: 일체형 vs 분리형 아일랜드 세부 설정', '标题栏定制：一体式 vs 悬浮胶囊岛（圆角/间距/宽度）', '標題列自訂：一體式 vs 懸浮膠囊島（圓角/間距/寬度）',
    'Personnalisation du Titre : En-tête fusionné ou Îlot séparé', 'Personalización de Título: Unido vs Isla flotante separada', 'ปรับแต่งชื่อตาราง: แบบรวมติดตาราง vs ป้ายลอยแยกอิสระ', 'تخصيص العنوان: مدمج مع الجدول أو كبسولة عائمة منفصلة'
  ],
  advCh7Sub: [
    'Open Canvas Controls → Title to rename or toggle visibility with the Eye icon, switch from Merged header to a Separated floating pill, and dial in Corner Radius, Gap, Width % & Opacity!',
    'キャンバス設定→「タイトル」で名称変更や目のアイコンによる表示切替！「分離型」に切り替えると、角丸半径・グリッドとの隙間・横幅(%)・不透明度を1px単位で細かくデザインできます。',
    'Buka Kawalan Kanvas → Tajuk untuk menukar nama atau sembunyi dengan ikon Mata, tukar daripada Bercantum ke kapsul Terpisah, dan laraskan Jejari Sudut, Jarak, Lebar % & Kelegapan!',
    'Buka Kontrol Kanvas → Judul untuk mengganti teks atau visibilitas lewat ikon Mata, ubah dari Menyatu menjadi kapsul Terpisah, lalu atur Sudut, Jarak, Lebar % & Opasitas!',
    'कैनवास कंट्रोल → Title खोलकर नाम बदलें या आँख आइकन से छिपाएं/दिखाएं, Merged से Separated फ़्लोटिंग पिल चुनें, और कॉर्नर रेडियस, गैप, चौड़ाई % व ओपैसिटी सेट करें!',
    '캔버스 설정 → 타이틀에서 제목을 바꾸거나 눈 아이콘으로 표시를 전환하고, 분리형 아일랜드 모드로 바꿔 모서리 둥글기·간격·가로 너비(%)·투명도를 세밀하게 꾸며보세요!',
    '打开画布控制 →“标题”可随时重命名或点眼睛显隐，一键从“一体式”切换为“分离式悬浮岛”，并自由微调独立圆角、上下间距、宽度百分比与透明度！',
    '打開畫布控制 →「標題」可隨時重新命名或點眼睛顯隱，一鍵從「一體式」切換為「分離式懸浮島」，並自由微調獨立圓角、上下間距、寬度百分比與透明度！',
    'Dans Contrôles → Titre, modifiez le texte ou l’icône Œil, passez du mode Fusionné à un îlot Séparé flottant, et ajustez Arrondi, Écart, Largeur % et Opacité !',
    '¡Abre Controles → Título para renombrar u ocultar con el Ojo, cambia de encabezado Unido a cápsula Separada, y personaliza Radio, Espacio, Ancho % y Opacidad!',
    'เปิดตั้งค่าแคนวาส → ชื่อตาราง เพื่อแก้ข้อความหรือกดรูปตาซ่อน/แสดง สลับจากหัวตารางแบบรวมเป็นป้ายแคปซูลแยกอิสระ พร้อมปรับมุมโค้ง ระยะห่าง ความกว้าง % และความโปร่งใส!',
    'افتح عناصر التحكم ← العنوان لتعديل الاسم أو إخفائه بأيقونة العين، وبدّل من الترويسة المدمجة إلى كبسولة منفصلة مع ضبط الزوايا والمسافة والعرض % والشفافية!'
  ],

  // 8. Trademark Customization
  advCh8Short: ['8. Trademark', '8. 署名カスタム', '8. Tanda Nama', '8. Trademark', '8. ट्रेडमार्क', '8. 서명 커스텀', '8. 签名定制', '8. 簽名自訂', '8. Signature', '8. Marca', '8. ลายน้ำเครดิต', '8. التوقيع الشخصي'],
  advCh8Title: [
    'Trademark Customization: Personal Signature & Pill Badge', '署名（トレードマーク）編集：オリジナル署名＆枠付きバッジ', 'Penyesuaian Tanda Dagangan: Tandatangan & Lencana Kapsul', 'Kustomisasi Trademark: Tanda Tangan Pribadi & Badge Kapsul',
    'ट्रेडमार्क कस्टमाइज़ेशन: पर्सनल सिग्नेचर और बॉर्डर बैज', '트레이드마크 커스텀: 나만의 하단 서명 및 테두리 배지', '签名与商标定制：底部专属署名与精致边框徽章', '簽名與商標自訂：底部專屬署名與精緻邊框徽章',
    'Signature personnalisée : Texte libre & Badge encadré', 'Personalización de Marca: Firma personal e Insignia inferior', 'ปรับแต่งลายน้ำ: ข้อความเครดิตส่วนตัวและป้ายแคปซูลมีกรอบ', 'تخصيص التوقيع الشخصي: نص حر أو شارة سفلية مؤطرة'
  ],
  advCh8Sub: [
    'Switch to the Trademark tab in Canvas Controls, tap the Eye icon to display your signature beneath the timetable, and customize it as Borderless text or a Bordered badge with custom Radius, Gap & Width!',
    'キャンバス設定の「トレードマーク」タブで目のアイコンをONにして時間割の下に署名を表示！枠なしテキストまたは枠付きバッジを選べ、角丸・間隔・横幅・色まで自由にカスタム可能です。',
    'Tukar ke tab Tanda Dagangan dalam Kawalan Kanvas, ketik ikon Mata untuk memaparkan tandatangan di bawah jadual, sama ada teks Tanpa Bingkai atau Lencana Berbingkai tersuai!',
    'Beralih ke tab Trademark di Kontrol Kanvas, ketuk ikon Mata untuk menampilkan tanda tangan di bawah jadwal, baik sebagai teks Tanpa Bingkai maupun Badge Berbingkai kustom!',
    'कैनवास कंट्रोल में Trademark टैब चुनें, आँख आइकन दबाकर समय-सारणी के नीचे अपना सिग्नेचर दिखाएं, और उसे Borderless टेक्स्ट या कस्टम रेडियस व गैप वाले Bordered बैज में ढालें!',
    '캔버스 설정의 트레이드마크 탭에서 눈 아이콘을 켜 시간표 하단에 나만의 서명을 띄우고, 깔끔한 텍스트형 또는 모서리·간격·너비 조절이 가능한 테두리 배지로 완성하세요!',
    '在画布控制切换至“签名/商标”标签并点亮眼睛图标，即可在课表下方展示你的专属署名，支持极简无边框文字或自定义圆角、间距与宽度的精致徽章样式！',
    '在畫布控制切換至「簽名/商標」標籤並點亮眼睛圖示，即可在課表下方展示你的專屬署名，支援極簡無邊框文字或自訂圓角、間距與寬度的精緻徽章樣式！',
    'Passez à l’onglet Signature dans Contrôles, activez l’Œil pour afficher votre griffe sous l’horaire, en texte Sans bordure ou en Badge encadré avec rayon, écart et largeur sur mesure !',
    '¡Cambia a la pestaña Marca en Controles, activa el icono de Ojo para lucir tu firma bajo el horario, como texto Sin borde o Insignia con borde, radio y ancho a medida!',
    'สลับไปที่แท็บ ลายน้ำ ในตั้งค่าแคนวาส แตะรูปตาเพื่อแสดงชื่อหรือเครดิตใต้ตาราง เลือกแต่งได้ทั้งข้อความไร้กรอบมินิมอล หรือป้ายแคปซูลมีกรอบที่ปรับความโค้งและระยะห่างได้เอง!',
    'انتقل إلى تبويب العلامة الشخصية في عناصر التحكم وفعّل أيقونة العين لإظهار توقيعك أسفل الجدول، كنص حر بدون إطار أو كشارة مؤطرة باستدارة ومسافة وعرض مخصص!'
  ]
};
// Build translations object
const translations = {};
ORDER.forEach((langCode, idx) => {
  const meta = langsMeta[langCode];
  const ui = {};
  for (const [key, arr] of Object.entries(DICT)) {
    ui[key] = arr[idx] !== undefined ? arr[idx] : arr[0];
  }
  translations[langCode] = {
    name: meta.name,
    nativeSub: meta.nativeSub,
    locale: meta.locale,
    dir: meta.dir,
    days: meta.days,
    daysShort: meta.daysShort,
    daysFull: meta.daysFull,
    months: meta.months,
    ui
  };
});

window.SchedullyI18n = {
  currentLang: (function() {
    try {
      const saved = localStorage.getItem('schedully_language');
      if (saved) return saved;
    } catch (e) {}
    return 'en';
  })(),

  aliases: {
    'jp': 'ja',
    'my': 'ms',
    'in': 'hi',
    'kr': 'ko',
    'cn': 'zh-cn',
    'zh': 'zh-cn',
    'tw': 'zh-tw',
    'hk': 'zh-tw',
    'sa': 'ar',
    'en-slang': 'en'
  },

  translations: translations,

  resolveLangCode(code) {
    if (!code) return 'en';
    const clean = String(code).trim().toLowerCase();
    if (this.translations[clean]) return clean;
    if (this.aliases[clean] && this.translations[this.aliases[clean]]) return this.aliases[clean];
    const base = clean.split('-')[0];
    if (this.translations[base]) return base;
    if (this.aliases[base] && this.translations[this.aliases[base]]) return this.aliases[base];
    return 'en';
  },

  t(key, paramsOrFallback = '', maybeParams = null) {
    const code = this.resolveLangCode(this.currentLang);
    const lang = this.translations[code] || this.translations.en;
    const ui = lang.ui || {};
    const enUi = (this.translations.en && this.translations.en.ui) || {};

    let fallback = '';
    let params = null;
    if (paramsOrFallback && typeof paramsOrFallback === 'object') {
      params = paramsOrFallback;
    } else {
      fallback = paramsOrFallback || '';
      if (maybeParams && typeof maybeParams === 'object') {
        params = maybeParams;
      }
    }

    let str = (ui[key] !== undefined ? ui[key] : (enUi[key] !== undefined ? enUi[key] : (fallback || key)));
    if (params && typeof str === 'string') {
      Object.keys(params).forEach(k => {
        str = str.split('{' + k + '}').join(String(params[k]));
      });
    }
    return str;
  },

  get(key, params = null) {
    return this.t(key, '', params);
  },

  getLocale() {
    const code = this.resolveLangCode(this.currentLang);
    return (this.translations[code] && this.translations[code].locale) || 'en-US';
  },

  getDayName(dayKey, full = false) {
    if (!dayKey) return '';
    const normMap = {
      monday: 'Mon', mon: 'Mon', isnin: 'Mon', senin: 'Mon',
      tuesday: 'Tue', tue: 'Tue', selasa: 'Tue',
      wednesday: 'Wed', wed: 'Wed', rabu: 'Wed',
      thursday: 'Thu', thu: 'Thu', khamis: 'Thu', kamis: 'Thu',
      friday: 'Fri', fri: 'Fri', jumaat: 'Fri', jumat: 'Fri',
      saturday: 'Sat', sat: 'Sat', sabtu: 'Sat',
      sunday: 'Sun', sun: 'Sun', ahad: 'Sun', minggu: 'Sun'
    };
    const clean = String(dayKey).trim().toLowerCase();
    const canonical = normMap[clean] || (String(dayKey).charAt(0).toUpperCase() + String(dayKey).slice(1, 3).toLowerCase());
    const code = this.resolveLangCode(this.currentLang);
    const lang = this.translations[code] || this.translations.en;
    if (full && lang.daysFull && lang.daysFull[canonical]) {
      return lang.daysFull[canonical];
    }
    return (lang.days && lang.days[canonical]) || dayKey;
  },

  getDayShort(dayKey) {
    const code = this.resolveLangCode(this.currentLang);
    const lang = this.translations[code] || this.translations.en;
    return (lang.daysShort && lang.daysShort[dayKey]) || (lang.days && lang.days[dayKey]) || String(dayKey).charAt(0);
  },

  isDefaultUntitled(val) {
    if (!val) return true;
    const trimmed = String(val).trim();
    if (trimmed === 'Untitled') return true;
    return Object.values(this.translations).some(l => l.ui && l.ui.untitled === trimmed);
  },

  isDefaultPresetLabel(val) {
    if (!val) return true;
    const trimmed = String(val).trim();
    if (trimmed === 'Default') return true;
    return Object.values(this.translations).some(l => l.ui && l.ui.defaultPresetName === trimmed);
  },

  formatClockOptionLabel(hour24, clockFmt = '12', includeMidnightNote = false) {
    const h = Number(hour24);
    if (String(clockFmt) === '24') {
      const hh = (h === 24) ? '24:00' : String(h).padStart(2, '0') + ':00';
      return hh;
    }
    const displayH = h > 12 ? (h === 24 ? 12 : h - 12) : (h === 0 ? 12 : h);
    const isPm = (h >= 12 && h < 24);
    const code = this.resolveLangCode(this.currentLang);
    let periodStr = isPm ? 'PM' : 'AM';
    if (code === 'ja') periodStr = isPm ? '午後' : '午前';
    else if (code === 'ko') periodStr = isPm ? '오후' : '오전';
    else if (code === 'zh-cn' || code === 'zh-tw') periodStr = isPm ? '下午' : '上午';
    else if (code === 'ms') periodStr = isPm ? (h >= 19 ? 'MLM' : (h === 12 ? 'TGH' : 'PTG')) : 'PG';
    else if (code === 'ar') periodStr = isPm ? 'م' : 'ص';

    if (code === 'ja' || code === 'ko' || code === 'zh-cn' || code === 'zh-tw') {
      return periodStr + ' ' + String(displayH).padStart(2, '0') + ':00';
    }
    return String(displayH).padStart(2, '0') + ':00 ' + periodStr;
  },

  setLanguage(langCode) {
    const resolved = this.resolveLangCode(langCode);
    if (!this.translations[resolved]) return;
    const prevLang = this.currentLang;
    this.currentLang = resolved;
    try {
      localStorage.setItem('schedully_language', resolved);
    } catch (e) {}

    this.applyTranslations(prevLang);

    if (window.schedullyApp && typeof window.schedullyApp._stagePending === 'function') {
      window.schedullyApp._stagePending(true);
    }
  },

  applyTranslations() {
    const resolved = this.resolveLangCode(this.currentLang);
    this.currentLang = resolved;
    const lang = this.translations[resolved] || this.translations.en;
    const ui = lang.ui || {};
    const enUi = (this.translations.en && this.translations.en.ui) || {};

    // 0. Update <html lang="..."> and directionality for Arabic / RTL & CJK typography
    document.documentElement.setAttribute('lang', resolved);
    document.documentElement.setAttribute('dir', lang.dir || 'ltr');
    document.body?.classList.toggle('rtl-lang', lang.dir === 'rtl');

    // Update top globe badge if present
    const globeCodeBadge = document.getElementById('active-lang-code-badge');
    if (globeCodeBadge) {
      const shortMap = {
        'en': 'EN', 'ja': 'JP', 'ms': 'MY', 'id': 'ID', 'hi': 'IN',
        'ko': 'KR', 'zh-cn': 'CN', 'zh-tw': 'TW', 'fr': 'FR', 'es': 'ES', 'th': 'TH', 'ar': 'AR'
      };
      globeCodeBadge.innerText = shortMap[resolved] || resolved.toUpperCase();
    }

    // 1. Update Language Modal active states & checkmarks
    document.querySelectorAll('.lang-option-pill').forEach(btn => {
      const code = this.resolveLangCode(btn.getAttribute('data-lang'));
      const isSelected = (code === resolved);
      btn.classList.toggle('active', isSelected);
      const checkIcon = btn.querySelector('.lang-check-icon');
      if (checkIcon) checkIcon.classList.toggle('hidden', !isSelected);
    });

    // 2. Update elements with data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = ui[key] !== undefined ? ui[key] : enUi[key];
      if (text !== undefined) {
        el.innerText = text;
      }
    });

    // 3. Update dock-icon-btn labels & badges
    document.querySelectorAll('.dock-icon-btn').forEach(btn => {
      const key = btn.getAttribute('data-dock-key');
      if (key && (ui[key] || enUi[key])) {
        const localizedLabel = ui[key] || enUi[key];
        btn.setAttribute('data-dock-label', localizedLabel);
        const span = btn.querySelector('.dock-icon-label');
        if (span) span.innerText = localizedLabel;
      }
    });

    // 4. Update current active dock section title badge
    const activeDockBtn = document.querySelector('.dock-icon-btn.dock-active');
    if (activeDockBtn) {
      const activeLabel = activeDockBtn.getAttribute('data-dock-label');
      const titleBadge = document.getElementById('theme-dock-section-title');
      if (titleBadge && activeLabel) {
        titleBadge.innerText = activeLabel;
      }
    }

    // 5. Update input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const text = ui[key] !== undefined ? ui[key] : enUi[key];
      if (text !== undefined) {
        el.setAttribute('placeholder', text);
      }
    });

    // 6. Update tooltips / titles & aria-labels
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const text = ui[key] !== undefined ? ui[key] : enUi[key];
      if (text !== undefined) {
        el.setAttribute('title', text);
        if (el.hasAttribute('aria-label')) {
          el.setAttribute('aria-label', text);
        }
      }
    });

    // 7. Update Day Checkboxes & Chips across Floating Panels & Wizard
    document.querySelectorAll('.floating-day-label').forEach(lbl => {
      const chk = lbl.querySelector('input[type="checkbox"]');
      const span = lbl.querySelector('span');
      if (chk && span && chk.value) {
        span.innerText = this.getDayName(chk.value, false);
        lbl.setAttribute('title', this.getDayName(chk.value, true));
      }
    });
    document.querySelectorAll('.floating-day-chip-label').forEach(lbl => {
      const chk = lbl.querySelector('input[type="checkbox"]');
      const span = lbl.querySelector('.floating-day-chip-pill');
      if (chk && span && chk.value) {
        span.innerText = this.getDayShort(chk.value);
        lbl.setAttribute('title', this.getDayName(chk.value, true));
      }
    });

    // 8. Localize Time Select Options & Period Select Options
    const app = window.schedullyApp;
    const clockFmt = (app && app.clockFormat) ? String(app.clockFormat) : '12';
    ['floating-grid-start-time', 'floating-grid-end-time', 'floating-wizard-grid-start-time', 'floating-wizard-grid-end-time', 'floating-input-start-time', 'floating-input-end-time'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      Array.from(sel.options).forEach(opt => {
        const parts = String(opt.value || '').split(':');
        if (parts.length >= 1 && !isNaN(parseInt(parts[0], 10))) {
          const hr = parseInt(parts[0], 10);
          opt.textContent = this.formatClockOptionLabel(hr, clockFmt);
        }
      });
    });

    // Total Periods Dropdowns
    ['floating-grid-total-periods', 'floating-wizard-grid-total-periods', 'grid-total-periods-select'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      Array.from(sel.options).forEach(opt => {
        const n = parseInt(opt.value, 10);
        if (!isNaN(n)) {
          opt.textContent = this.t('nPeriodsOption', { n });
        }
      });
    });

    // Period Preset Duration Dropdowns
    const presetKeyMap = {
      '90m-900': 'preset90m900',
      '90m-850': 'preset90m850',
      '90m-830': 'preset90m830',
      '90m-800': 'preset90m800',
      '50m-school': 'preset50mSchool',
      '60m-standard': 'preset60mStandard'
    };
    ['floating-grid-period-preset', 'floating-wizard-grid-period-preset', 'grid-period-preset-select'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      Array.from(sel.options).forEach(opt => {
        const tKey = presetKeyMap[opt.value];
        if (tKey) opt.textContent = this.t(tKey);
      });
    });

    // Period Slot Dropdowns
    ['floating-input-period-select'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      Array.from(sel.options).forEach(opt => {
        const n = parseInt(opt.value, 10);
        const st = opt.getAttribute('data-start') || '';
        const en = opt.getAttribute('data-end') || '';
        if (!isNaN(n) && st && en) {
          opt.textContent = this.t('periodSlotOption', { n, start: st, end: en });
        }
      });
    });

    // 9. Update Auth Outside Label (Login vs Profile)
    const authOutsideLabel = document.getElementById('user-auth-outside-label');
    if (authOutsideLabel) {
      const isLoggedIn = !!(window.schedullyFirebase && window.schedullyFirebase.currentUser);
      const authKey = isLoggedIn ? 'profile' : 'login';
      authOutsideLabel.setAttribute('data-i18n', authKey);
      authOutsideLabel.innerText = this.t(authKey);
    }

    // 10. Sync Default Untitled Timetable Title & Preset Dropdown if unmodified by user
    if (app) {
      if (this.isDefaultUntitled(app.timetableTitleText)) {
        const localizedUntitled = this.t('untitled');
        app.timetableTitleText = localizedUntitled;
        if (app.lockTitleText) app.lockTitleText.innerText = localizedUntitled;
        if (app.inputTitleStage && app.currentTitleBarMode !== 'trademark') {
          app.inputTitleStage.value = localizedUntitled;
        }
      }
      if (typeof app.syncTitleBarModeUI === 'function') {
        app.syncTitleBarModeUI();
      }
      if (typeof app.syncFloatingEditorUI === 'function') {
        app.syncFloatingEditorUI();
      }
      if (typeof app.updatePresetSelectDropdown === 'function') {
        app.updatePresetSelectDropdown();
      }

      // Sync Theme Style Badge (Default vs Glass)
      const styleLabel = document.getElementById('floating-active-theme-style-label');
      if (styleLabel) {
        const isGlass = document.body.classList.contains('theme-style-glass');
        styleLabel.innerText = isGlass ? this.t('styleBadgeGlass') : this.t('styleBadgeDefault');
      }

      // Sync Stage Device Preview Header Label
      const stageLabel = document.getElementById('stage-device-label');
      if (stageLabel) {
        const dev = app.activeDevice || 'phone';
        if (dev === 'tablet') stageLabel.innerText = this.t('liveTabletPreview');
        else if (dev === 'watch') stageLabel.innerText = this.t('liveWatchPreview');
        else if (dev === 'paper') stageLabel.innerText = this.t('livePaperPreview');
        else stageLabel.innerText = this.t('livePhonePreview');
      }

      // Update Quick Time Format Preview Badge
      const quickBadge = document.getElementById('quick-time-preview-badge');
      if (quickBadge) {
        const mode = app.cardTimeDisplayType || 'start';
        if (mode === 'both') quickBadge.innerText = this.t('startAndEnd');
        else if (mode === 'end') quickBadge.innerText = this.t('endOnly');
        else quickBadge.innerText = this.t('startOnly');
      }

      // Update Lockscreen Clock & Date, Side Sliders, Watch Day Pills, Timetable Grid, Class List & Ratios
      if (typeof app.updateClock === 'function') app.updateClock();
      if (typeof app.syncLeftFxSlider === 'function') app.syncLeftFxSlider(false);
      if (typeof app.syncRightSlider === 'function') app.syncRightSlider(false);
      if (typeof app.setupWatchGlanceEvents === 'function') app.setupWatchGlanceEvents();
      if (typeof app.renderAll === 'function') {
        app.renderAll();
      } else {
        if (typeof app.renderTimetableGrid === 'function') app.renderTimetableGrid();
        if (typeof app.renderClassList === 'function') app.renderClassList();
      }
      if (typeof app.updateCanvasScreenRatio === 'function') app.updateCanvasScreenRatio();
    }

    // 11. Re-render active Tour Step or Tutorial Video Modal if open
    if (window.schedullyTour && window.isTourActive && typeof window.schedullyTour.renderStep === 'function') {
      window.schedullyTour.renderStep();
    }
    if (app && typeof app.refreshTutorialModalLocale === 'function') {
      app.refreshTutorialModalLocale();
    }

    // 12. Re-sync Liquid Glass Segmented Slider thumbs for new localized text widths
    if (typeof window.syncGlassSliders === 'function') {
      requestAnimationFrame(() => window.syncGlassSliders());
      setTimeout(() => window.syncGlassSliders(), 120);
    }
  }
};
})();