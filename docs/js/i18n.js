/**
 * لغة الموقع (عربي / إنجليزي) + الوضع الداكن
 */
(function () {
  const STORAGE_LANG = "malaeb_lang";
  const STORAGE_THEME = "malaeb_theme";

  const FIELD_KEYS = {
    "ملعب كرة قدم": "booking.fieldFootball",
    "ملعب كرة سلة": "booking.fieldBasket",
    "ملعب متعدد الاستخدام": "booking.fieldMulti",
  };

  const STATUS_KEYS = {
    مؤكد: "status.confirmed",
    مكتمل: "status.done",
    ملغي: "status.cancelled",
  };

  const dict = {
    ar: {
      "brand.name": "ملاعب حائل",
      "brand.logoAlt": "شعار أمانة منطقة حائل",
      "nav.about": "عن الأمانة والمدينة الذكية",
      "nav.booking": "حجز الملاعب",
      "nav.login": "الدخول عبر توكلنا",
      "nav.employee": "دخول الموظف",
      "nav.dashboard": "لوحة التحكم",
      "footer.text": "منصة ملاعب حائل – لحجز وإدارة المرافق الرياضية البلدية",
      "theme.toDark": "تفعيل الوضع الداكن",
      "theme.toLight": "تفعيل الوضع الفاتح",
      "a11y.mainNav": "القائمة الرئيسية",

      "home.heroTitle": "تطبيق ملاعب حائل لحجز وإدارة المرافق الرياضية البلدية",
      "home.heroLead":
        "منصة إلكترونية لحجز الملاعب والمرافق الرياضية التابعة للأمانة، وإدارة جداول الحجوزات، والدفع الإلكتروني. يمكن الدخول إليها كمرحلة أولى عبر خدماتي في توكلنا لخدمات أمانة منطقة حائل.",
      "home.ctaBooking": "ابدأ الحجز الآن",
      "home.ctaLogin": "الدخول عبر توكلنا",
      "home.aboutTitle": "المدينة الذكية في حائل",
      "home.aboutText":
        "تسعى أمانة منطقة حائل عبر مبادرات المدينة الذكية إلى تطوير الخدمات البلدية الرقمية، وتحسين جودة الحياة، وتسهيل وصول المواطنين والمقيمين إلى المرافق العامة بطرق حديثة وسهلة. وتندرج منصة «ملاعب حائل» ضمن هذه الجهود لتوفير تجربة حجز إلكترونية شفافة وسريعة للمرافق الرياضية البلدية.",
      "home.aboutBtn": "زيارة موقع أمانة منطقة حائل",
      "home.aboutCaption": "حائل – معلم المدينة ومنتزهاتها ضمن هوية المنطقة",
      "home.aboutImgAlt": "معلم خريطة حائل المضيء في أحد منتزهات المدينة",

      "booking.title": "حجز الملاعب",
      "booking.intro": "اختر الحديقة، حدد التاريخ ونوع الملعب، ثم اختر الوقت المتاح من جدول الحجوزات.",
      "booking.mapTitle": "حدائق حائل على الخريطة",
      "booking.mapIframeTitle": "خريطة حدائق حائل",
      "booking.mapTitleOf": "خريطة {name}",
      "booking.mapLocationOf": "موقع {name} على الخريطة",
      "booking.parkFallback": "الحديقة",
      "booking.scheduleTitle": "جدول الحجوزات والأوقات",
      "booking.scheduleHint": "اختر حديقة وتاريخاً ونوع ملعب لعرض الأوقات المتاحة",
      "booking.legendAvailable": "متاح",
      "booking.legendBooked": "محجوز",
      "booking.legendSelected": "اختيارك",
      "booking.colTime": "الوقت",
      "booking.colStatus": "الحالة",
      "booking.colChoose": "اختيار",
      "booking.formTitle": "نموذج الحجز",
      "booking.username": "اسم المستخدم",
      "booking.usernamePh": "أدخل اسمك الكامل",
      "booking.park": "الحديقة المختارة",
      "booking.parkPh": "اختر من البطاقات أو القائمة",
      "booking.field": "نوع الملعب",
      "booking.fieldPh": "اختر نوع الملعب",
      "booking.fieldFootball": "ملعب كرة قدم",
      "booking.fieldBasket": "ملعب كرة سلة",
      "booking.fieldMulti": "ملعب متعدد الاستخدام",
      "booking.date": "تاريخ الحجز",
      "booking.time": "الوقت المختار",
      "booking.timePh": "اختر وقتاً من الجدول",
      "booking.hours": "عدد الساعات",
      "booking.hoursNote": "كل خانة في الجدول تمثل ساعة واحدة",
      "booking.submit": "تأكيد الحجز",
      "booking.choose": "اختر",
      "booking.unavailable": "غير متاح",
      "booking.available": "متاح",
      "booking.booked": "محجوز",
      "booking.summaryTitle": "ملخص الحجز",
      "booking.summaryUser": "المستخدم: {value}",
      "booking.summaryPark": "الحديقة: {value}",
      "booking.summaryField": "الملعب: {value}",
      "booking.summaryDate": "التاريخ: {value}",
      "booking.summaryTime": "الوقت: من {start} إلى {end}",

      "park.salam.name": "حديقة السلام",
      "park.salam.location": "حي السلام – حائل",
      "park.salam.description":
        "حديقة واسعة تضم ملاعب متعددة ومساحات خضراء مناسبة للعائلات والرياضيين.",
      "park.prince.name": "حديقة الأمير",
      "park.prince.location": "حي الأمير – حائل",
      "park.prince.description":
        "مرافق رياضية حديثة بإضاءة مسائية ومسارات للمشي حول الملاعب.",
      "park.municipality.name": "حديقة البلدية",
      "park.municipality.location": "وسط حائل",
      "park.municipality.description":
        "حديقة مركزية قريبة من الخدمات، مثالية للحجوزات السريعة والمباريات الودية.",

      "login.title": "الدخول عبر توكلنا",
      "login.intro":
        "كمرحلة أولى، يتم الدخول إلى منصة «ملاعب حائل» من خلال خدماتي في توكلنا التابعة لخدمات أمانة منطقة حائل (محاكاة للربط الرسمي).",
      "login.serviceTitle": "خدماتي – أمانة منطقة حائل",
      "login.serviceDesc": "خدمة: حجز المرافق الرياضية البلدية (ملاعب حائل)",
      "login.point1": "الدخول بهوية المستخدم المسجّلة في توكلنا",
      "login.point2": "لا حاجة لإنشاء حساب منفصل في هذه المرحلة",
      "login.point3": "الربط الكامل مع توكلنا جاهز للتطوير لاحقاً",
      "login.btn": "الدخول عبر خدماتي في توكلنا",
      "login.hint": "هذه محاكاة لبوابة الدخول عبر توكلنا لأغراض العرض والتجربة.",
      "login.verifyTitle": "تأكيد الهوية عبر توكلنا",
      "login.verifyText": "جارٍ التحقق من حسابك في خدماتي وربطه بخدمة أمانة منطقة حائل…",
      "login.statusIdle": "التحقق من الهوية…",
      "login.statusVerify": "التحقق من الهوية عبر توكلنا…",
      "login.statusLink": "ربط الخدمة بـ خدماتي – أمانة منطقة حائل…",
      "login.success":
        "تم تسجيل الدخول بنجاح عبر خدماتي في توكلنا. أهلاً بك في منصة ملاعب حائل – أمانة منطقة حائل.",
      "login.continue": "متابعة إلى الحجز",
      "login.logout": "تسجيل خروج تجريبي",
      "login.crumbTawakkalna": "توكلنا",
      "login.crumbMyServices": "خدماتي",
      "login.crumbMunicipality": "أمانة منطقة حائل",
      "login.sourceLabel": "المصدر:",
      "login.sourceValue": "توكلنا ← خدماتي ← أمانة منطقة حائل",
      "login.serviceLabel": "الخدمة:",
      "login.serviceValue": "ملاعب حائل",
      "login.linkStatusLabel": "حالة الربط:",
      "login.linkStatusValue": "مفعّل (مرحلة أولية / تجريبية)",
      "a11y.servicePath": "مسار الخدمة",

      "emp.title": "دخول الموظف",
      "emp.intro": "ادخل إلى لوحة التحكم لإدارة الحجوزات والحدائق.",
      "emp.username": "اسم المستخدم",
      "emp.password": "كلمة المرور",
      "emp.submit": "دخول لوحة التحكم",
      "emp.hint": "للتجربة: المستخدم employee / كلمة المرور 1234",
      "emp.staffName": "موظف الأمانة",

      "dash.title": "لوحة تحكم الموظف",
      "dash.welcomePrefix": "مرحباً",
      "dash.welcomeSuffix": "يمكنك متابعة الحجوزات وإضافة الحدائق من هنا.",
      "dash.logout": "تسجيل الخروج",
      "dash.parksCount": "عدد الحدائق",
      "dash.bookingsCount": "إجمالي الحجوزات",
      "dash.confirmedCount": "حجوزات مؤكدة",
      "dash.tabBookings": "الحجوزات",
      "dash.tabParks": "الحدائق",
      "dash.bookingsTitle": "قائمة الحجوزات",
      "dash.parksTitle": "الحدائق المسجلة",
      "dash.addParkTitle": "إضافة حديقة جديدة",
      "dash.colUser": "المستخدم",
      "dash.colPark": "الحديقة",
      "dash.colField": "الملعب",
      "dash.colDate": "التاريخ",
      "dash.colTime": "الوقت",
      "dash.colHours": "الساعات",
      "dash.colStatus": "الحالة",
      "dash.colUpdate": "تحديث",
      "dash.save": "حفظ",
      "dash.noBookings": "لا توجد حجوزات حالياً.",
      "dash.parkName": "اسم الحديقة",
      "dash.parkNamePh": "مثال: حديقة النسيم",
      "dash.parkLocation": "الموقع",
      "dash.parkLocationPh": "مثال: حي النسيم – حائل",
      "dash.parkDesc": "الوصف",
      "dash.parkDescPh": "وصف مختصر عن الحديقة والمرافق",
      "dash.mapQuery": "نص البحث في الخريطة",
      "dash.mapQueryPh": "مثال: حديقة النسيم حائل",
      "dash.lat": "خط العرض (Latitude)",
      "dash.lng": "خط الطول (Longitude)",
      "dash.addParkBtn": "إضافة الحديقة",

      "status.confirmed": "مؤكد",
      "status.done": "مكتمل",
      "status.cancelled": "ملغي",

      "msg.slotUnavailable": "هذا الوقت غير متاح. اختر وقتاً بلون أخضر.",
      "msg.slotSelected": "تم اختيار الوقت {time}. أكمل البيانات ثم اضغط تأكيد الحجز.",
      "msg.fillAll": "يرجى تعبئة جميع الحقول واختيار وقت من الجدول.",
      "msg.slotBooked": "هذا الوقت محجوز، يرجى اختيار وقت آخر.",
      "msg.scheduleOf": "جدول {park} – {field} – {date}",
      "msg.confirmFailed": "تعذر تأكيد الحجز.",
      "msg.networkError": "حدث خطأ في الاتصال. حاول مرة أخرى.",

      "api.parkNotFound": "الحديقة غير موجودة.",
      "api.fillFields": "يرجى تعبئة جميع الحقول بشكل صحيح.",
      "api.bookingOk": "تم تأكيد حجزك، شكراً لاستخدامك منصة ملاعب حائل🤍",
      "api.slotTaken": "هذا الوقت محجوز مسبقاً",

      "flash.loginRequired": "يرجى تسجيل الدخول كموظف أولاً.",
      "flash.empLoginOk": "تم تسجيل الدخول بنجاح إلى لوحة التحكم.",
      "flash.empLoginBad": "اسم المستخدم أو كلمة المرور غير صحيحة.",
      "flash.logoutOk": "تم تسجيل الخروج.",
      "flash.badCoords": "إحداثيات غير صحيحة.",
      "flash.parkRequired": "يرجى تعبئة اسم الحديقة والموقع والوصف.",
      "flash.parkAdded": "تمت إضافة الحديقة «{name}» بنجاح.",
      "flash.parkAddFail": "تعذر إضافة الحديقة. ربما الاسم مستخدم مسبقاً.",
      "flash.statusUpdated": "تم تحديث حالة الحجز.",
    },
    en: {
      "brand.name": "Malaeb Hail",
      "brand.logoAlt": "Hail Region Municipality Logo",
      "nav.about": "About Municipality & Smart City",
      "nav.booking": "Book Fields",
      "nav.login": "Login via Tawakkalna",
      "nav.employee": "Employee Login",
      "nav.dashboard": "Dashboard",
      "footer.text": "Malaeb Hail – Booking and managing municipal sports facilities",
      "theme.toDark": "Enable dark mode",
      "theme.toLight": "Enable light mode",
      "a11y.mainNav": "Main navigation",

      "home.heroTitle": "Malaeb Hail App for Booking and Managing Municipal Sports Facilities",
      "home.heroLead":
        "An electronic platform for booking municipality sports fields and facilities, managing schedules, and e-payment. Initial access is available through Tawakkalna My Services for Hail Region Municipality.",
      "home.ctaBooking": "Start Booking",
      "home.ctaLogin": "Login via Tawakkalna",
      "home.aboutTitle": "Smart City in Hail",
      "home.aboutText":
        "Hail Region Municipality develops digital municipal services through Smart City initiatives to improve quality of life and make public facilities easier to access. Malaeb Hail is part of these efforts to provide a transparent and fast electronic booking experience.",
      "home.aboutBtn": "Visit Hail Region Municipality Website",
      "home.aboutCaption": "Hail – city landmark and parks reflecting regional identity",
      "home.aboutImgAlt": "Illuminated Hail map landmark in a city park",

      "booking.title": "Field Booking",
      "booking.intro": "Choose a park, set the date and field type, then pick an available time slot.",
      "booking.mapTitle": "Hail Parks on the Map",
      "booking.mapIframeTitle": "Hail parks map",
      "booking.mapTitleOf": "Map of {name}",
      "booking.mapLocationOf": "{name} location on the map",
      "booking.parkFallback": "Park",
      "booking.scheduleTitle": "Booking Schedule & Times",
      "booking.scheduleHint": "Select a park, date, and field type to view available times",
      "booking.legendAvailable": "Available",
      "booking.legendBooked": "Booked",
      "booking.legendSelected": "Selected",
      "booking.colTime": "Time",
      "booking.colStatus": "Status",
      "booking.colChoose": "Choose",
      "booking.formTitle": "Booking Form",
      "booking.username": "Full Name",
      "booking.usernamePh": "Enter your full name",
      "booking.park": "Selected Park",
      "booking.parkPh": "Choose from cards or list",
      "booking.field": "Field Type",
      "booking.fieldPh": "Select field type",
      "booking.fieldFootball": "Football Field",
      "booking.fieldBasket": "Basketball Court",
      "booking.fieldMulti": "Multi-purpose Court",
      "booking.date": "Booking Date",
      "booking.time": "Selected Time",
      "booking.timePh": "Choose a time from the schedule",
      "booking.hours": "Number of Hours",
      "booking.hoursNote": "Each schedule slot represents one hour",
      "booking.submit": "Confirm Booking",
      "booking.choose": "Select",
      "booking.unavailable": "Unavailable",
      "booking.available": "Available",
      "booking.booked": "Booked",
      "booking.summaryTitle": "Booking Summary",
      "booking.summaryUser": "User: {value}",
      "booking.summaryPark": "Park: {value}",
      "booking.summaryField": "Field: {value}",
      "booking.summaryDate": "Date: {value}",
      "booking.summaryTime": "Time: from {start} to {end}",

      "park.salam.name": "Al-Salam Park",
      "park.salam.location": "Al-Salam District – Hail",
      "park.salam.description":
        "A spacious park with multiple fields and green areas suitable for families and athletes.",
      "park.prince.name": "Prince Park",
      "park.prince.location": "Prince District – Hail",
      "park.prince.description":
        "Modern sports facilities with evening lighting and walking paths around the fields.",
      "park.municipality.name": "Municipality Park",
      "park.municipality.location": "Central Hail",
      "park.municipality.description":
        "A central park close to services, ideal for quick bookings and friendly matches.",

      "login.title": "Login via Tawakkalna",
      "login.intro":
        "As an initial stage, access to Malaeb Hail is through Tawakkalna My Services under Hail Region Municipality (official integration simulation).",
      "login.serviceTitle": "My Services – Hail Region Municipality",
      "login.serviceDesc": "Service: Municipal sports facilities booking (Malaeb Hail)",
      "login.point1": "Sign in with your Tawakkalna identity",
      "login.point2": "No separate account is required at this stage",
      "login.point3": "Full Tawakkalna integration can be added later",
      "login.btn": "Continue with Tawakkalna My Services",
      "login.hint": "This is a simulated Tawakkalna gateway for demo purposes.",
      "login.verifyTitle": "Identity verification via Tawakkalna",
      "login.verifyText": "Verifying your account in My Services and linking it to Hail Municipality…",
      "login.statusIdle": "Verifying identity…",
      "login.statusVerify": "Verifying identity via Tawakkalna…",
      "login.statusLink": "Linking the service to My Services – Hail Region Municipality…",
      "login.success":
        "Logged in successfully via Tawakkalna My Services. Welcome to Malaeb Hail – Hail Region Municipality.",
      "login.continue": "Continue to Booking",
      "login.logout": "Demo Logout",
      "login.crumbTawakkalna": "Tawakkalna",
      "login.crumbMyServices": "My Services",
      "login.crumbMunicipality": "Hail Region Municipality",
      "login.sourceLabel": "Source:",
      "login.sourceValue": "Tawakkalna ← My Services ← Hail Region Municipality",
      "login.serviceLabel": "Service:",
      "login.serviceValue": "Malaeb Hail",
      "login.linkStatusLabel": "Link status:",
      "login.linkStatusValue": "Active (initial / demo stage)",
      "a11y.servicePath": "Service path",

      "emp.title": "Employee Login",
      "emp.intro": "Sign in to the dashboard to manage bookings and parks.",
      "emp.username": "Username",
      "emp.password": "Password",
      "emp.submit": "Enter Dashboard",
      "emp.hint": "Demo: username employee / password 1234",
      "emp.staffName": "Municipality Staff",

      "dash.title": "Employee Dashboard",
      "dash.welcomePrefix": "Welcome",
      "dash.welcomeSuffix": "you can monitor bookings and add parks here.",
      "dash.logout": "Logout",
      "dash.parksCount": "Parks",
      "dash.bookingsCount": "Total Bookings",
      "dash.confirmedCount": "Confirmed Bookings",
      "dash.tabBookings": "Bookings",
      "dash.tabParks": "Parks",
      "dash.bookingsTitle": "Bookings List",
      "dash.parksTitle": "Registered Parks",
      "dash.addParkTitle": "Add New Park",
      "dash.colUser": "User",
      "dash.colPark": "Park",
      "dash.colField": "Field",
      "dash.colDate": "Date",
      "dash.colTime": "Time",
      "dash.colHours": "Hours",
      "dash.colStatus": "Status",
      "dash.colUpdate": "Update",
      "dash.save": "Save",
      "dash.noBookings": "No bookings yet.",
      "dash.parkName": "Park Name",
      "dash.parkNamePh": "Example: Al-Naseem Park",
      "dash.parkLocation": "Location",
      "dash.parkLocationPh": "Example: Al-Naseem District – Hail",
      "dash.parkDesc": "Description",
      "dash.parkDescPh": "Short description of the park and facilities",
      "dash.mapQuery": "Map search text",
      "dash.mapQueryPh": "Example: Al-Naseem Park Hail",
      "dash.lat": "Latitude",
      "dash.lng": "Longitude",
      "dash.addParkBtn": "Add Park",

      "status.confirmed": "Confirmed",
      "status.done": "Completed",
      "status.cancelled": "Cancelled",

      "msg.slotUnavailable": "This time is unavailable. Choose a green slot.",
      "msg.slotSelected": "Time {time} selected. Complete the form and confirm booking.",
      "msg.fillAll": "Please fill all fields and choose a time from the schedule.",
      "msg.slotBooked": "This time is booked. Please choose another slot.",
      "msg.scheduleOf": "Schedule: {park} – {field} – {date}",
      "msg.confirmFailed": "Could not confirm the booking.",
      "msg.networkError": "A connection error occurred. Please try again.",

      "api.parkNotFound": "Park not found.",
      "api.fillFields": "Please fill all fields correctly.",
      "api.bookingOk": "Your booking is confirmed. Thank you for using Malaeb Hail🤍",
      "api.slotTaken": "This time slot is already booked",

      "flash.loginRequired": "Please sign in as an employee first.",
      "flash.empLoginOk": "Signed in successfully to the dashboard.",
      "flash.empLoginBad": "Incorrect username or password.",
      "flash.logoutOk": "Signed out successfully.",
      "flash.badCoords": "Invalid coordinates.",
      "flash.parkRequired": "Please fill park name, location, and description.",
      "flash.parkAdded": "Park «{name}» was added successfully.",
      "flash.parkAddFail": "Could not add the park. The name may already be used.",
      "flash.statusUpdated": "Booking status updated.",
    },
  };

  function getLang() {
    return localStorage.getItem(STORAGE_LANG) === "en" ? "en" : "ar";
  }

  function getTheme() {
    return localStorage.getItem(STORAGE_THEME) === "dark" ? "dark" : "light";
  }

  function hasKey(key) {
    return Boolean(dict.ar[key] || dict.en[key]);
  }

  function t(key, vars) {
    const lang = getLang();
    let str = (dict[lang] && dict[lang][key]) || (dict.ar && dict.ar[key]) || key;
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }

  function translateField(value) {
    const key = FIELD_KEYS[value];
    return key ? t(key) : value;
  }

  function translateStatus(value) {
    const key = STATUS_KEYS[value];
    return key ? t(key) : value;
  }

  function translatePark(parkId, prop, fallback) {
    const key = `park.${parkId}.${prop}`;
    return hasKey(key) ? t(key) : fallback || "";
  }

  function resolveFlash(raw) {
    if (!raw) return "";
    if (raw.includes("::")) {
      const [key, ...rest] = raw.split("::");
      return t(key, { name: rest.join("::") });
    }
    return hasKey(raw) ? t(raw) : raw;
  }

  function applyLanguage(lang) {
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return;
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-option]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n-option"));
    });

    document.querySelectorAll("[data-i18n-park]").forEach((el) => {
      const host = el.closest("[data-park-id]");
      const parkId = host?.getAttribute("data-park-id") || el.getAttribute("data-park-id");
      const prop = el.getAttribute("data-i18n-park");
      if (!parkId || !prop) return;
      const translated = translatePark(parkId, prop, el.tagName === "IMG" ? el.getAttribute("alt") : el.textContent);
      if (!translated) return;
      if (el.tagName === "IMG") el.setAttribute("alt", translated);
      else el.textContent = translated;
    });

    document.querySelectorAll("[data-i18n-park-option]").forEach((el) => {
      const parkId = el.getAttribute("data-park-id");
      if (!parkId) return;
      const translated = translatePark(parkId, "name", el.textContent);
      if (translated) el.textContent = translated;
    });

    document.querySelectorAll("[data-i18n-field]").forEach((el) => {
      if (!el.getAttribute("data-field-ar")) {
        el.setAttribute("data-field-ar", el.textContent.trim());
      }
      el.textContent = translateField(el.getAttribute("data-field-ar"));
    });

    document.querySelectorAll("[data-status]").forEach((el) => {
      el.textContent = translateStatus(el.getAttribute("data-status"));
    });

    document.querySelectorAll("[data-i18n-flash]").forEach((el) => {
      el.textContent = resolveFlash(el.getAttribute("data-i18n-flash"));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    applyThemeLabels();
    document.dispatchEvent(new CustomEvent("malaeb:langchange", { detail: { lang } }));
  }

  function applyTheme(theme) {
    localStorage.setItem(STORAGE_THEME, theme);
    document.documentElement.classList.toggle("theme-dark", theme === "dark");
    applyThemeLabels();
  }

  function applyThemeLabels() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const dark = getTheme() === "dark";
    btn.setAttribute("aria-label", dark ? t("theme.toLight") : t("theme.toDark"));
    btn.setAttribute("title", dark ? t("theme.toLight") : t("theme.toDark"));
  }

  function initControls() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    const themeBtn = document.getElementById("theme-toggle");
    themeBtn?.addEventListener("click", () => {
      applyTheme(getTheme() === "dark" ? "light" : "dark");
    });

    applyLanguage(getLang());
    applyTheme(getTheme());
  }

  window.MalaebI18n = {
    t,
    getLang,
    getTheme,
    applyLanguage,
    applyTheme,
    translateField,
    translateStatus,
    translatePark,
    resolveFlash,
    hasKey,
  };

  document.addEventListener("DOMContentLoaded", initControls);
})();
