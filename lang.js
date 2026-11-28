// lang.js - Bilingual Support (EN / AR) for Path Finder BH
(function () {
  const dictionary = {
    // Navbar & Common
    "Universities": "الجامعات",
    "Home": "الرئيسية",
    "More": "المزيد",
    "← Back": "رجوع →",
    "Reset": "إعادة ضبط",
    "🔍 Search": "🔍 بحث",

    // index.html
    "Welcome to Path Finder BH": "مرحباً بك في Path Finder BH",
    "We help you choose your university major in Bahrain": "نساعدك في اختيار تخصصك الجامعي المناسب في البحرين",
    "Browse Universities": "تصفح الجامعات والتخصصات",
    "Major Quiz": "اختبار تحديد الميول",
    "Application Deadlines": "مواعيد التقديم للجامعات",
    "Campus Tours": "الجولات الافتراضية للحرم الجامعي",
    "Student Opinions": "آراء وتجارب الطلبة",

    // browse.html
    "Browse Universities & Majors": "تصفح الجامعات والتخصصات",
    "Tap any major for details": "اضغط على أي تخصص للتفاصيل",
    "Select a Major to Open its Page:": "اختر تخصصاً لفتح صفحته:",
    "Majors ▾": "التخصصات ▾",
    "Open →": "فتح ←",
    "All Languages": "جميع اللغات",
    "All Sectors": "جميع القطاعات",
    "All Annual Tuition Fees (BHD)": "جميع الرسوم السنوية (د.ب)",
    "Under 1,000 BHD / Year": "أقل من 1,000 د.ب / سنة",
    "1,000 – 3,000 BHD / Year": "1,000 – 3,000 د.ب / سنة",
    "3,000 – 5,000 BHD / Year": "3,000 – 5,000 د.ب / سنة",
    "Above 5,000 BHD / Year": "أكثر من 5,000 د.ب / سنة",
    "No universities or majors found matching your search.": "لم يتم العثور على جامعات أو تخصصات مطابقة لبحثك.",

    // major-details.html
    "Major Overview": "نظرة عامة على التخصص",
    "📅 Academic System": "📅 النظام الأكاديمي",
    "💰 Estimated Annual Fee": "💰 الرسوم السنوية التقديرية",
    "🎓 Degree Level": "🎓 الدرجة العلمية",
    "Undergraduate / Academic Program": "بكالوريوس / برنامج أكاديمي",
    "🌐 Open Official University Program Page": "🌐 فتح صفحة البرنامج في موقع الجامعة الرسمي",

    // deadlines.html
    "📅 Official Bahrain Admission Dates": "📅 مواعيد القبول الرسمية في جامعات البحرين",
    "Official Published Dates": "تواريخ رسمية معتمدة",
    "All (16)": "الكل (16)",
    "🟢 Open": "🟢 مفتوح",
    "🔴 Closed": "🔴 مغلق",
    "University Website ↗": "موقع الجامعة ↗",
    "No universities match your search.": "لا توجد جامعات مطابقة لبحثك.",

    // campus-tours.html
    "360° Campus Tours & Videos": "جولات 360° وفيديوهات الحرم الجامعي",
    "Explore Bahrain Campuses": "استكشف الجامعات في البحرين",
    "Take a 360° virtual tour or watch official campus walkthrough videos": "خذ جولة افتراضية بزاوية 360° أو شاهد جولات الفيديو الرسمية للحرم الجامعي",
    "Tap any university to explore": "اضغط على أي جامعة للاستكشاف",
    "360° & Video ▾": "360° وفيديو ▾",
    "🌐 Open 360° Map View": "🌐 فتح عرض الخريطة 360°",
    "🌐 Official 360° Virtual Tour": "🌐 الجولة الافتراضية الرسمية 360°",
    "▶️ Official Campus Video": "▶️ فيديو الحرم الجامعي الرسمي",
    "Visit Official Website ↗": "زيارة الموقع الرسمي ↗",

    // opinions.html & share-opinion.html
    "Share Experience": "شارك تجربتك",
    "Real student reviews": "تجارب حقيقية من الطلبة",
    "Your Status": "وضعك الدراسي",
    "Current Student": "طالب حالي",
    "Senior Student": "طالب خريج / سنة أخيرة",
    "Graduate": "خريج",
    "Batch / Year": "الدفعة / السنة",
    "Hardest Part of the Major": "أصعب جزء في التخصص",
    "Study Nature (Practical vs Theory)": "طبيعة الدراسة (عملي أم نظري)",
    "Job Market & Career Paths": "سوق العمل والفرص الوظيفية",
    "Your Advice to New Students *": "نصيحتك للطلبة المستجدين *",
    "Post Experience": "نشر التجربة",

    // quiz.html
    "Major Aptitude Quiz": "اختبار تحديد الميول الجامعية",
    "🎯 Discover Your Ideal Major": "🎯 اكتشف تخصصك الجامعي المثالي",
    "Answer 30 tailored questions to match your personality, strengths, and career goals with Bahrain's 170+ university programs.": "أجب على 30 سؤالاً مصمماً لمطابقة شخصيتك ونقاط قوتك وأهدافك المهنية مع أكثر من 170 تخصصاً في البحرين.",
    "← Previous": "السابق →",
    "Next Question →": "← السؤال التالي",
    "Show Top 10 Majors 🎯": "عرض أفضل 10 تخصصات 🎯",
    "🏆 Your Top 10 Matched Majors": "🏆 أفضل 10 تخصصات مناسبة لك",
    "Based on your 30 answers, here are the best university programs in Bahrain for you:": "بناءً على إجاباتك الـ 30، هذه أفضل التخصصات الجامعية المناسبة لك في البحرين:",
    "Explore in Universities Directory →": "استكشف في دليل الجامعات ←",
    "🔄 Retake Quiz": "🔄 إعادة الاختبار",

    // more.html
    "More & Support": "المزيد والدعم الفني",
    "🎨 Appearance & Language": "🎨 المظهر واللغة",
    "Dark Mode": "الوضع الليلي",
    "Switch between light & dark theme": "التبديل بين الوضع الفاتح والداكن",
    "Language": "اللغة",
    "Switch between Arabic & English": "التبديل بين العربية والإنجليزية",
    "📞 Technical Support & Contact": "📞 الدعم الفني والتواصل",
    "📱 Support Phone": "📱 هاتف الدعم",
    "💬 WhatsApp Helpdesk": "💬 واتساب المساعدة",
    "✉️ Email Support": "✉️ البريد الإلكتروني",
    "ℹ️ About Path Finder BH": "ℹ️ عن Path Finder BH",
    "An interactive guide built to help high school students in Bahrain explore 16 universities, 170+ majors, admission deadlines, campus tours, and real student reviews.": "دليل تفاعلي صُمم لمساعدة طلبة الثانوية في البحرين على استكشاف 16 جامعة، وأكثر من 170 تخصصاً، ومواعيد القبول، والجولات الافتراضية، وآراء الطلبة الحقيقية."
  };

  const placeholders = {
    "Search University (e.g., UOB, UTB, Polytechnic)...": "ابحث عن جامعة (مثل: UOB, UTB, بوليتكنك)...",
    "Search ANY Major (e.g., Business Informatics, Law)...": "ابحث عن أي تخصص (مثل: معلوماتية الأعمال، قانون)...",
    "Search university (e.g., UOB, Polytechnic, UTB)...": "ابحث عن جامعة (مثل: UOB, بوليتكنك, UTB)...",
    "Search university campus (e.g., UOB, UTB, AUBH)...": "ابحث عن حرم جامعي (مثل: UOB, UTB, AUBH)...",
    "Search major...": "ابحث عن تخصص...",
    "e.g., Math courses, graduation project...": "مثال: مواد الرياضيات، مشروع التخرج...",
    "e.g., 70% Practical labs & 30% Theory": "مثال: 70% مختبرات عملية و 30% نظري",
    "e.g., Software Developer, Systems Analyst...": "مثال: مطور برمجيات، محلل نظم...",
    "Share your honest advice...": "شارك نصيحتك الصادقة للطلبة..."
  };

  function applyLanguage(lang) {
    localStorage.setItem("pathFinderLang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    if (lang === "ar") {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      let node;
      while ((node = walker.nextNode())) {
        const trimmed = node.nodeValue.trim();
        if (trimmed && dictionary[trimmed]) {
          node.nodeValue = node.nodeValue.replace(trimmed, dictionary[trimmed]);
        }
      }
      document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
        const ph = el.getAttribute("placeholder");
        if (placeholders[ph]) {
          el.setAttribute("placeholder", placeholders[ph]);
        }
      });
    }
  }

  window.toggleSiteLanguage = function () {
    const current = localStorage.getItem("pathFinderLang") || "en";
    const next = current === "en" ? "ar" : "en";
    localStorage.setItem("pathFinderLang", next);
    location.reload();
  };

  document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("pathFinderLang") || "en";
    if (savedLang === "ar") {
      applyLanguage("ar");
    }
  });
})();
