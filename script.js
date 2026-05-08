/**
 * LMPTR - Moroccan Road Transport Professionals Association
 * Main JavaScript File
 * Features: i18n, Dark Mode, Loader, GSAP Animations
 */

// ============================================================
// CONFIGURATION
// ============================================================
const LOGO_URL = 'https://scontent.frba1-4.fna.fbcdn.net/v/t39.30808-6/600309605_1567804547560317_1483376982856427600_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=OEfx8we5Y48Q7kNvwGk2cbY&_nc_oc=Adp9D7vwI4Od1ouwpjvhBtRq4NB6TAiws7bV9ZexRHj_np0i_gONjZWCOQ4ah_aSieI&_nc_zt=23&_nc_ht=scontent.frba1-4.fna&_nc_gid=nXELZ3PbB3bGTlHWXzyrtg&_nc_ss=7b289&oh=00_Af1wB_MNJNr9E-fPx6GXl9ZSYsc5fRK3gepfDStyWFWSuA&oe=69F28F36';

// ============================================================
// EMAILJS CONFIGURATION
// Replace these with your actual EmailJS credentials:
// 1. Sign up at https://www.emailjs.com/
// 2. Create an Email Service (e.g., Gmail)
// 3. Create an Email Template with variables: officeType, sector, location, fullName, phone
// 4. Get your Public Key from Account > API Keys
// ============================================================
const EMAILJS_PUBLIC_KEY = 'jjlCpWNDEimft5yD9';
const EMAILJS_SERVICE_ID = 'service_fia3ozm';
const EMAILJS_TEMPLATE_ID = 'template_1biywti';

// Initialize EmailJS after DOM is ready
function initEmailJS() {
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
}

// ============================================================
// TRANSLATIONS (I18N)
// ============================================================
const translations = {
    ar: {
        associationName: ' الرابطة المغربية لمهنيي النقل الطرقي',
        associationShort: 'LMPTR',
        navHome: 'الرئيسية',
        navAbout: 'من نحن',
        navServices: 'خدماتنا',
        navGallery: 'معرض الصور',
        navContact: 'اتصل بنا',
        heroBadge: 'جمعية مهنية معتمدة',
        heroTitle1: 'الرابطة المغربية',
        heroTitle2: 'لمهنيي النقل الطرقي',
        heroSubtitle: 'نعمل معاً من أجل تطوير قطاع النقل الطرقي وتحسين ظروف مهنيي النقل بالمغرب 🚛',
        ctaContact: '📞 تواصل معنا',
        ctaNetwork:  ' انضم للرابطة',
        aboutLabel: 'من نحن',
        aboutTitle: 'نمثل مصالح مهنيي النقل الطرقي في المغرب ',
        aboutDesc1: 'تأسست الرابطة المغربية لمهنيي النقل الطرقي بهدف الدفاع عن حقوق ومصالح مهنيي النقل الطرقي بالمملكة المغربية، وتعمل على تطوير هذا القطاع الحيوي والهام في الاقتصاد الوطني.',
        aboutDesc2: 'نسعى جاهدين لتحسين ظروف العمل لمهنيي النقل، وتعزيز السلامة الطرقية، والمساهمة في التنمية المستدامة للبلاد من خلال قطاع نقل حديث ومنظم.',
        statMembers: 'عضو نشط',
        statYears: 'سنوات الخبرة',
        location: 'المملكة المغربية',
        galleryLabel: 'معرض الصور',
        galleryTitle: 'لحظات من فعالياتنا 📸',
        galleryDesc: 'صور من أبرز الفعاليات والأنشطة التي نظمتها الرابطة',
        galleryHover: 'اضغط للتكبير',
        facebookTitle: 'تابعنا على فيسبوك 👍',
        facebookDesc: 'كن على اطلاع بآخر أخبارنا وفعالياتنا وانضم إلى مجتمعنا على فيسبوك',
        facebookCardText: 'الرابطة المغربية لمهنيي النقل الطرقي - معاً من أجل قطاع نقل حديث ومنظم',
        facebookBtn: 'Suivez-nous sur Facebook',
        contactLabel: 'اتصل بنا',
        contactTitle: 'نحن هنا لمساعدتك 📞',
        contactDesc: 'لا تتردد في التواصل معنا لأي استفسار أو معلومة',
        emailLabel: 'البريد الإلكتروني',
        phoneLabel: 'الهاتف',
        facebookLabel: 'فيسبوك',
        addressLabel: 'العنوان',
        addressValue: 'المملكة المغربية 🇲🇦',
        formName: 'الاسم الكامل',
        formNamePlaceholder: 'أدخل اسمك الكامل',
        formEmail: 'البريد الإلكتروني',
        formEmailPlaceholder: 'أدخل بريدك الإلكتروني',
        formMessage: 'الرسالة',
        formMessagePlaceholder: 'اكتب رسالتك هنا...',
        formSubmit: 'إرسال الرسالة 📨',
        footerDesc: 'الرابطة المغربية لمهنيي النقل الطرقي - نعمل معاً من أجل مستقبل أفضل',
        footerLinks: 'روابط سريعة',
        footerContact: 'تواصل معنا',
        footerRights: 'جميع الحقوق محفوظة © 2026 LMPTR',
        navNetwork: 'الانضمام للرابطة',
        navStatutes: 'القانون الأساسي',
        networkLabel: 'الانضمام للرابطة',
        networkTitle: 'طلب تأسيس فروع مكاتب (وطنية/جهوية/إقليمة/محلية)',
        networkSubtitle: 'كن ممثلاً لمهنيي النقل في منطقتك – قدم طلب إحداث مكتب',
        networkCta: 'طلب تاسيس مكتب',
        networkPromo: 'تعلن الجمعية عن فتح باب الترشيح لإحداث مكاتب على مختلف المستويات الترابية والقطاعات المهنية. إذا كنت مهتماً بتنظيم العمل النقابي والجمعوي في منطقتك والدفاع عن حقوق المهنيين، يرجى ملء النموذج أدناه.',
        officeTypeLabel: 'نوع المكتب',
        officeTypePlaceholder: '-- اختر نوع المكتب --',
        officeTypeNational: 'مكتب وطني',
        officeTypeRegional: 'مكتب جهوي',
        officeTypeProvincial: 'مكتب إقليمي',
        officeTypeLocal: 'مكتب محلي',
        sectorLabel: 'القطاع',
        sectorPlaceholder: '-- اختر القطاع --',
        sectorpublic: 'النقل العمومي للمسافرين بين المدن',
        sectorrural: 'النقل الطرقي للبضائع لحساب الغير',
        sectorroutier: 'نقل المستخدمين لحساب الغير',
        sectorpersonnel: 'النقل المدرسي لحساب الغير',
        sectorscolaire: 'النقل السياحي',
        sectorTaxi:'سيارة أجرة',
        sectorTransport: 'حافلات النقل العمومي الحضري',
        sectorother: 'آخر',
        locationLabel: 'الموقع (الجهة / المدينة / الإقليم)',
        locationPlaceholder: 'مثال: فاس، الرباط، الدار البيضاء...',
        networkFormName: 'الاسم الكامل',
        networkFormNamePlaceholder: 'أدخل اسمك الكامل',
        networkFormPhone: 'رقم الهاتف',
        networkFormPhonePlaceholder: '+212 6XX XXX XXX',
        networkFormSubmit: 'إرسال الطلب 📨',
        formSending: 'جاري الإرسال...',
        formSuccess: 'تم الإرسال بنجاح!',
        formError: 'فشل الإرسال، يرجى المحاولة لاحقاً'
    },
    fr: {
        associationName: 'Ligue Marocaine des Professionnels du Transport Routier',
        associationShort: 'LMPTR',
        navHome: 'Accueil',
        navAbout: 'À propos',
        navServices: 'Services',
        navGallery: 'Galerie',
        navContact: 'Contact',
        heroBadge: 'Association Professionnelle Agréée',
        heroTitle1: 'La Ligue Marocaine',
        heroTitle2: 'des Professionnels du Transport Routier',
        heroSubtitle: 'Nous travaillons ensemble pour développer le secteur du transport routier et améliorer les conditions des professionnels au Maroc 🚛',
        ctaContact: '📞 Contactez-nous',
        ctaNetwork: '🚀 Rejoignez le réseau',
        aboutLabel: 'À propos',
        aboutTitle: 'Nous représentons les intérêts des professionnels du transport routier au Maroc 🇲🇦',
        aboutDesc1: 'La Ligue Marocaine des Professionnels du Transport Routier a été créée pour défendre les droits et intérêts des professionnels du transport routier au Royaume du Maroc, et œuvre au développement de ce secteur vital pour l\'économie nationale.',
        aboutDesc2: 'Nous nous efforçons d\'améliorer les conditions de travail des professionnels du transport, de renforcer la sécurité routière et de contribuer au développement durable du pays à travers un secteur de transport moderne et organisé.',
        statMembers: 'Membres Actifs',
        statYears: 'Années d\'Expérience',
        location: 'Royaume du Maroc',
        galleryLabel: 'Galerie Photos',
        galleryTitle: 'Moments de nos événements 📸',
        galleryDesc: 'Photos des meilleurs événements et activités organisés par la ligue',
        galleryHover: 'Cliquez pour agrandir',
        facebookTitle: 'Suivez-nous sur Facebook 👍',
        facebookDesc: 'Restez informé de nos dernières actualités et événements et rejoignez notre communauté sur Facebook',
        facebookCardText: 'La Ligue Marocaine des Professionnels du Transport Routier - Ensemble pour un secteur de transport moderne et organisé',
        facebookBtn: 'Suivez-nous sur Facebook',
        contactLabel: 'Contact',
        contactTitle: 'Nous sommes là pour vous aider 📞',
        contactDesc: 'N\'hésitez pas à nous contacter pour toute question ou information',
        emailLabel: 'Email',
        phoneLabel: 'Téléphone',
        facebookLabel: 'Facebook',
        addressLabel: 'Adresse',
        addressValue: 'Royaume du Maroc 🇲🇦',
        formName: 'Nom Complet',
        formNamePlaceholder: 'Entrez votre nom complet',
        formEmail: 'Adresse Email',
        formEmailPlaceholder: 'Entrez votre adresse email',
        formMessage: 'Message',
        formMessagePlaceholder: 'Écrivez votre message ici...',
        formSubmit: 'Envoyer le Message 📨',
        footerDesc: 'Ligue Marocaine des Professionnels du Transport Routier - Ensemble pour un avenir meilleur',
        footerLinks: 'Liens Rapides',
        footerContact: 'Contactez-nous',
        footerRights: 'Tous droits réservés © 2026 LMPTR',
        navNetwork: 'Rejoignez l\'association',
        navStatutes: 'Statuts',
        networkTitle: 'Demande de création de bureaux (nationaux / régionaux / provinciaux / locaux)',
        networkSubtitle: 'Soyez représentant des professionnels du transport dans votre région – Soumettez votre demande de création',
        networkCta: 'Demande de création d\'un bureau',
        networkPromo: 'L\'association annonce l\'ouverture des candidatures pour l\'établissement de bureaux à divers niveaux territoriaux et secteurs professionnels. Si vous êtes intéressé par l\'organisation du travail syndical et associatif dans votre région et la défense des droits des professionnels, veuillez remplir le formulaire ci-dessous.',
        officeTypeLabel: 'Type de Bureau',
        officeTypePlaceholder: '-- Sélectionnez le type de bureau --',
        officeTypeNational: 'Bureau National',
        officeTypeRegional: 'Bureau Régional',
        officeTypeProvincial: 'Bureau Provincial',
        officeTypeLocal: 'Bureau Local',
        sectorPlaceholder: 'Secteur',
        sectorpublic: 'Transport public interurbain de voyageurs',
        sectorrural: 'Transport routier de marchandises pour compte de tiers',
        sectorroutier: 'Transport de personnel pour compte de tiers',
        sectorpersonnel: 'Transport scolaire pour compte de tiers',
        sectorscolaire: 'Transport touristique',
        sectorTaxi:'Taxi',
        sectorTransport: 'Transport public urbain par autobus',
        sectorother: 'Autre',
        locationLabel: 'Localisation (Région / Ville / Province)',
        locationPlaceholder: 'Ex: Fès, Rabat, Casablanca...',
        networkFormName: 'Nom Complet',
        networkFormNamePlaceholder: 'Entrez votre nom complet',
        networkFormPhone: 'Numéro de Téléphone',
        networkFormPhonePlaceholder: '+212 6XX XXX XXX',
        networkFormSubmit: 'Envoyer la Demande 📨',
        formSending: 'Envoi en cours...',
        formSuccess: 'Envoyé avec succès!',
        formError: 'Échec de l\'envoi, veuillez réessayer plus tard'
    },
    en: {
        associationName: 'Moroccan Road Transport Professionals Association',
        associationShort: 'LMPTR',
        navHome: 'Home',
        navAbout: 'About',
        navServices: 'Services',
        navGallery: 'Gallery',
        navContact: 'Contact',
        heroBadge: 'Certified Professional Association',
        heroTitle1: 'The Moroccan League',
        heroTitle2: 'of Road Transport Professionals',
        heroSubtitle: 'We work together to develop the road transport sector and improve conditions for professionals in Morocco 🚛',
        ctaContact: '📞 Contact Us',
        ctaNetwork: '🚀 Join the Network',
        aboutLabel: 'About Us',
        aboutTitle: 'We represent the interests of road transport professionals in Morocco 🇲🇦',
        aboutDesc1: 'The Moroccan Road Transport Professionals Association was established to defend the rights and interests of road transport professionals in the Kingdom of Morocco, and works to develop this vital and important sector in the national economy.',
        aboutDesc2: 'We strive to improve working conditions for transport professionals, enhance road safety, and contribute to the sustainable development of the country through a modern and organized transport sector.',
        statMembers: 'Active Members',
        statYears: 'Years of Experience',
        location: 'Kingdom of Morocco',
        galleryLabel: 'Photo Gallery',
        galleryTitle: 'Moments from our events 📸',
        galleryDesc: 'Photos from the best events and activities organized by the association',
        galleryHover: 'Click to enlarge',
        facebookTitle: 'Follow us on Facebook 👍',
        facebookDesc: 'Stay informed about our latest news and events and join our community on Facebook',
        facebookCardText: 'Moroccan Road Transport Professionals Association - Together for a modern and organized transport sector',
        facebookBtn: 'Follow us on Facebook',
        contactLabel: 'Contact Us',
        contactTitle: 'We are here to help you 📞',
        contactDesc: 'Do not hesitate to contact us for any inquiry or information',
        emailLabel: 'Email',
        phoneLabel: 'Phone',
        facebookLabel: 'Facebook',
        addressLabel: 'Address',
        addressValue: 'Kingdom of Morocco 🇲🇦',
        formName: 'Full Name',
        formNamePlaceholder: 'Enter your full name',
        formEmail: 'Email Address',
        formEmailPlaceholder: 'Enter your email address',
        formMessage: 'Message',
        formMessagePlaceholder: 'Write your message here...',
        formSubmit: 'Send Message 📨',
        footerDesc: 'Moroccan Road Transport Professionals Association - Working together for a better future',
        footerLinks: 'Quick Links',
        footerContact: 'Contact Us',
        footerRights: 'All rights reserved © 2026 LMPTR',
        navNetwork: 'Join the Network',
        navStatutes: 'Statutes',
        networkTitle: 'Request for establishing (national / regional / provincial / local) offices',
        networkSubtitle: 'Be a representative of transport professionals in your area – Submit your establishment request',
        networkCta: 'Request for establishing an office',
        networkPromo: 'The association announces the opening of applications for establishing offices at various territorial levels and professional sectors. If you are interested in organizing union and associative work in your area and defending the rights of professionals, please fill out the form below.',
        officeTypeLabel: 'Office Type',
        officeTypePlaceholder: '-- Select office type --',
        officeTypeNational: 'National Office',
        officeTypeRegional: 'Regional Office',
        officeTypeProvincial: 'Provincial Office',
        officeTypeLocal: 'Local Office',
        sectorPlaceholder: 'Sector',
        sectorpublic: 'Intercity public passenger transport',
        sectorrural: 'Road freight transport for hire or reward',
        sectorroutier: 'Employee transport for hire or reward',
        sectorpersonnel: 'School transport for hire or reward',
        sectorscolaire: 'Tourist transport',
        sectorTaxi:'Taxi services',
        sectorTransport: 'Urban public bus transport',
        sectorother: 'Other',
        locationLabel: 'Location (Region / City / Province)',
        locationPlaceholder: 'Ex: Fes, Rabat, Casablanca...',
        networkFormName: 'Full Name',
        networkFormNamePlaceholder: 'Enter your full name',
        networkFormPhone: 'Phone Number',
        networkFormPhonePlaceholder: '+212 6XX XXX XXX',
        networkFormSubmit: 'Submit Request 📨',
        formSending: 'Sending...',
        formSuccess: 'Sent successfully!',
        formError: 'Failed to send, please try again later'
    }
};

// ============================================================
// STATE
// ============================================================
let currentLang = localStorage.getItem('lmptr-lang') || 'ar';
let isDark = localStorage.getItem('lmptr-theme') === 'dark';

// ============================================================
// DOM REFERENCES
// ============================================================
const htmlEl = document.documentElement;

const mobileMenu = document.getElementById('mobileMenu');
const navbar = document.getElementById('navbar');
const loader = document.getElementById('loader');

// ============================================================
// LOADER
// ============================================================
function initLoader() {
    if (!loader) return;
    const maxLoaderTime = setTimeout(() => hideLoader(), 2500);
    window.addEventListener('load', () => {
        clearTimeout(maxLoaderTime);
        setTimeout(hideLoader, 600);
    });
}

function hideLoader() {
    if (!loader) return;
    loader.classList.add('hidden');
    setTimeout(() => initHeroAnimations(), 200);
}

// ============================================================
// LANGUAGE SWITCHER
// ============================================================
function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('lmptr-lang', lang);
    htmlEl.lang = lang;
    htmlEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const langFlags = { ar: '🇲🇦', fr: '🇫🇷', en: '🇬🇧' };
    document.getElementById('currentLang').textContent = langFlags[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.style.transition = 'opacity 0.2s ease';
            el.style.opacity = '0.5';
            setTimeout(() => { el.textContent = translations[lang][key]; el.style.opacity = '1'; }, 100);
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) el.placeholder = translations[lang][key];
    });
    // Translate <option> elements that have data-i18n attributes
    document.querySelectorAll('option[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    langDropdown.classList.remove('active');
    initScrollAnimations();
}

function initLanguageSwitcher() {
    langBtn.addEventListener('click', (e) => { e.stopPropagation(); langDropdown.classList.toggle('active'); });
    document.addEventListener('click', () => langDropdown.classList.remove('active'));
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
    });
}

// ============================================================
// DARK MODE
// ============================================================
/* Dark mode functionality removed */


// ============================================================
// MOBILE MENU
// ============================================================
function initMobileMenu() {
    const mobileMenuOverlay = document.getElementById('mobileMenu-overlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    // Toggle menu with hamburger button
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    
    // Close with overlay click
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    
    // Close with close button
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    
    // Close with menu links
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close function
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================

function initNavbarScroll() {
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Add scrolled class
        navbar.classList.toggle('scrolled', currentScrollY > 50);
        
        // Hide/show animation
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}


// ============================================================
// GSAP ANIMATIONS
// ============================================================
function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;
    document.body.classList.add('gsap-active');
    const tl = gsap.timeline();
    tl.from('.hero-badge', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' })
      .from('.hero-title span', { opacity: 0, y: 50, duration: 1, stagger: 0.2, ease: 'power3.out' }, '-=0.4')
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-buttons a', { opacity: 0, y: 20, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' }, '-=0.4');
}

function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.about-content > *', { scrollTrigger: { trigger: '#about', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, x: -50, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    gsap.from('.about-image', { scrollTrigger: { trigger: '#about', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, x: 50, duration: 1, ease: 'power3.out' });
    gsap.from('.contact-info > div', { scrollTrigger: { trigger: '#contact', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, x: -40, duration: 0.7, stagger: 0.15, ease: 'power3.out' });
    gsap.from('.contact-form', { scrollTrigger: { trigger: '#contact', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, x: 40, duration: 0.8, ease: 'power3.out' });
    gsap.from('.gallery-item', { scrollTrigger: { trigger: '#gallery', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, y: 50, duration: 0.7, stagger: 0.12, ease: 'power3.out' });
    gsap.from('#facebook h2, #facebook p, .fb-card', { scrollTrigger: { trigger: '#facebook', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, y: 40, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    gsap.from('#network h2, #network > div > p, #networkCta', { scrollTrigger: { trigger: '#network', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0, y: 40, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    gsap.from('.network-form', { scrollTrigger: { trigger: '#networkForm', start: 'top 85%', toggleActions: 'play none none none' }, opacity: 0, y: 50, duration: 0.9, ease: 'power3.out' });
}

// ============================================================
// NETWORK FORM
// ============================================================
function initNetworkForm() {
    const form = document.getElementById('officeRequestForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const requiredFields = form.querySelectorAll('[required]');
        let valid = true;
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                valid = false;
                field.classList.add('ring-2', 'ring-red-500');
                setTimeout(() => field.classList.remove('ring-2', 'ring-red-500'), 2000);
            }
        });
        if (!valid) return;

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        const sendingMsg = translations[currentLang].formSending || (currentLang === 'ar' ? 'جاري الإرسال...' : currentLang === 'fr' ? 'Envoi en cours...' : 'Sending...');
        const successMsg = translations[currentLang].formSuccess || (currentLang === 'ar' ? 'تم الإرسال بنجاح!' : currentLang === 'fr' ? 'Envoyé avec succès!' : 'Sent successfully!');
        const errorMsg = translations[currentLang].formError || (currentLang === 'ar' ? 'فشل الإرسال، يرجى المحاولة لاحقاً' : currentLang === 'fr' ? 'Échec de l\'envoi, veuillez réessayer plus tard' : 'Failed to send, please try again later');

        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> ' + sendingMsg;

        // Check if EmailJS is configured
        if (typeof emailjs === 'undefined' || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
            console.warn('EmailJS not configured. Please set EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, and EMAILJS_TEMPLATE_ID in script.js');
            // Fallback: simulate success for demo
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check mr-2"></i> ' + successMsg;
                setTimeout(() => { form.reset(); btn.disabled = false; btn.innerHTML = originalText; }, 2500);
            }, 1500);
            return;
        }

        // Gather form data
        const formData = {
            officeType: form.querySelector('[name="officeType"]').value,
            sector: form.querySelector('[name="sector"]').value,
            location: form.querySelector('[name="location"]').value,
            fullName: form.querySelector('[name="fullName"]').value,
            phone: form.querySelector('[name="phone"]').value,
            to_email: "contact.lmptr@gmail.com",
            reply_to: form.querySelector('[name="fullName"]').value,
            language: currentLang
        };
        // Send via EmailJS
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData)
            .then(() => {
                btn.innerHTML = '<i class="fas fa-check mr-2"></i> ' + successMsg;
                btn.classList.remove('from-green-500', 'to-green-600');
                btn.classList.add('from-blue-500', 'to-blue-600');
                setTimeout(() => {
                    form.reset();
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.classList.remove('from-blue-500', 'to-blue-600');
                    btn.classList.add('from-green-500', 'to-green-600');
                }, 2500);
            })
            .catch((error) => {
                console.error('EmailJS Error:', error);
                btn.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i> ' + errorMsg;
                btn.classList.remove('from-green-500', 'to-green-600');
                btn.classList.add('from-red-500', 'to-red-600');
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.classList.remove('from-red-500', 'to-red-600');
                    btn.classList.add('from-green-500', 'to-green-600');
                }, 3000);
            });
    });
}

// ============================================================
// CONTACT FORM
// ============================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> جاري الإرسال...';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check mr-2"></i> تم الإرسال بنجاح!';
            btn.classList.remove('from-blue-500', 'to-blue-600');
            btn.classList.add('from-green-500', 'to-green-600');
            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.textContent = originalText;
                btn.classList.remove('from-green-500', 'to-green-600');
                btn.classList.add('from-blue-500', 'to-blue-600');
            }, 2000);
        }, 1500);
    });
}

// ============================================================
// LIGHTBOX
// ============================================================
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (!lightbox || galleryItems.length === 0) return;
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => {
        const img = item.querySelector('.gallery-img');
        return img ? img.src : '';
    }).filter(src => src);

    function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = images[currentIndex];
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
        updateCounter();
    }
    function closeLightbox() {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    }
    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
        updateCounter();
    }
    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
        updateCounter();
    }
    function updateCounter() {
        if (lightboxCounter) lightboxCounter.textContent = (currentIndex + 1) + ' / ' + images.length;
    }

    galleryItems.forEach((item, index) => item.addEventListener('click', () => openLightbox(index)));
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
    lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showNext();
        if (e.key === 'ArrowRight') showPrev();
    });
}

// ============================================================
// SMOOTH SCROLL
// ============================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// ============================================================
// LOGO INJECTION
// ============================================================
function injectLogos() {
    document.querySelectorAll('.navbar-logo, .hero-logo, .loader-logo').forEach(img => {
        if (img) { img.src = LOGO_URL; img.alt = 'LMPTR Logo'; }
    });
}

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    injectLogos();

    // Initialize loader
    initLoader();

    // Initialize language (must happen before animations)
    setLanguage(currentLang);

// Initialize UI
    initLanguageSwitcher();
    initMobileMenu();
    initNavbarScroll();
    initNetworkForm();
    initContactForm();
    initSmoothScroll();

    // Initialize lightbox
    initLightbox();

    // Initialize EmailJS
    initEmailJS();

    // Initialize animations (after a small delay to ensure DOM is ready)
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
});

