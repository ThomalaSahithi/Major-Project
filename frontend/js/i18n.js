// Enhanced Internationalization Module
const i18n = {
    currentLang: 'en',
    translations: {
        common: {},
        diseases: {},
        firstaid: {}
    },
    
    supportedLanguages: {
        'en': { name: 'English', flag: '🇬🇧' },
        'hi': { name: 'हिंदी', flag: '🇮🇳' },
        'te': { name: 'తెలుగు', flag: '🇮🇳' },
        'mr': { name: 'मराठी', flag: '🇮🇳' },
        'or': { name: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
        'bn': { name: 'বাংলা', flag: '🇮🇳' }
    },
    
    async init() {
        console.log('i18n initializing...');
        
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && this.supportedLanguages[savedLang]) {
            this.currentLang = savedLang;
            const selector = document.getElementById('languageSelector');
            if (selector) selector.value = savedLang;
        }
        
        await this.loadAllTranslations();
        this.updatePageContent();
        this.updateHomePage();
        
        // Notify other modules that i18n is ready
        window.dispatchEvent(new CustomEvent('i18n-ready'));
        
        // Listen for page changes
        document.addEventListener('pageChanged', (e) => {
            const pageId = e.detail.pageId;
            if (pageId === 'homePage') {
                this.updateHomePage();
            } else if (pageId === 'hospitals') {
                this.updateHospitalsPage();
            } else if (pageId === 'doctors') {
                this.updateDoctorsPage();
            } else if (pageId === 'emergency') {
                this.updateEmergencyPage();
            } else if (pageId === 'firstaid') {
                this.updateFirstAidPage();
            } else if (pageId === 'chatbot') {
                this.updateChatbotWelcome();
            }
        });
    },
    
    async loadAllTranslations() {
        await this.loadTranslation('common');
        await this.loadTranslation('diseases');
        await this.loadTranslation('firstaid');
    },
    
    async loadTranslation(type) {
        try {
            const response = await fetch(`locales/${this.currentLang}/${type}.json`);
            if (!response.ok) throw new Error('Translation file not found');
            
            const data = await response.json();
            this.translations[type] = data;
            console.log(`Loaded ${type} for ${this.currentLang}`);
            
        } catch (error) {
            console.error(`Failed to load ${type} for ${this.currentLang}:`, error);
            
            // Fallback to English
            if (this.currentLang !== 'en') {
                try {
                    const response = await fetch(`locales/en/${type}.json`);
                    const data = await response.json();
                    this.translations[type] = data;
                } catch (fallbackError) {
                    this.translations[type] = {};
                }
            } else {
                this.translations[type] = {};
            }
        }
    },
    
    async changeLanguage(lang) {
        if (!this.supportedLanguages[lang]) {
            console.error('Unsupported language:', lang);
            return;
        }
        
        console.log('Changing language to:', lang);
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        
        // Update selector
        const selector = document.getElementById('languageSelector');
        if (selector) selector.value = lang;
        
        await this.loadAllTranslations();
        
        // Update ALL content
        this.updatePageContent();
        this.updateNavLinks();
        this.updateHomePage();
        
        // Update auth page if visible
        const authPage = document.getElementById('authPage');
        if (authPage && authPage.style.display !== 'none') {
            this.updateAuthPage();
        }
        
        // Update modals
        this.updateModals();
        
        // Update current page
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            const pageId = activePage.id;
            if (pageId === 'homePage') this.updateHomePage();
            else if (pageId === 'hospitalsPage') this.updateHospitalsPage();
            else if (pageId === 'doctorsPage') this.updateDoctorsPage();
            else if (pageId === 'emergencyPage') this.updateEmergencyPage();
            else if (pageId === 'firstaidPage') this.updateFirstAidPage();
            else if (pageId === 'chatbotPage') this.updateChatbotWelcome();
        }
        
        // Update SOS button
        const sosSpan = document.querySelector('.sos-button span');
        if (sosSpan) sosSpan.innerHTML = this.t('emergency.sos');
        
        // Dispatch event
        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));
    },
    
    updatePageContent() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getNestedTranslation(this.translations.common, key);
            if (translation && translation !== key) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'BUTTON' || element.tagName === 'A') {
                    element.innerHTML = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = this.getNestedTranslation(this.translations.common, key);
            if (translation && translation !== key) {
                element.placeholder = translation;
            }
        });
        
        const pageTitle = document.querySelector('.page.active .page-title');
        if (pageTitle) {
            const pageId = document.querySelector('.page.active')?.id;
            if (pageId) {
                const key = pageId.replace('Page', '.title');
                const translation = this.getNestedTranslation(this.translations.common, key);
                if (translation && translation !== key) {
                    pageTitle.textContent = translation;
                }
            }
        }
        
        document.title = `HealthAware+ - ${this.supportedLanguages[this.currentLang].name}`;
    },
    
    updateNavLinks() {
        const navLinks = document.querySelectorAll('.nav-link');
        const navKeys = ['nav.home', 'nav.diseases', 'nav.videos', 'nav.hospitals', 
                         'nav.chatbot', 'nav.firstaid', 'nav.doctors', 'nav.emergency'];
        
        navLinks.forEach((link, index) => {
            if (index < navKeys.length) {
                link.textContent = this.t(navKeys[index]);
            }
        });
    },
    
    updateAuthPage() {
        const authSubtitles = document.querySelectorAll('.auth-subtitle');
        if (authSubtitles.length >= 2) {
            authSubtitles[0].textContent = this.t('auth.loginSubtitle');
            authSubtitles[1].textContent = this.t('auth.signupSubtitle');
        }
        
        const loginBtn = document.querySelector('#loginForm button[type="submit"]');
        const signupBtn = document.querySelector('#signupForm button[type="submit"]');
        if (loginBtn) loginBtn.innerHTML = this.t('auth.login');
        if (signupBtn) signupBtn.innerHTML = this.t('auth.signup');
        
        const footerPs = document.querySelectorAll('.auth-footer p');
        const footerAs = document.querySelectorAll('.auth-footer a');
        if (footerPs.length >= 2) {
            footerPs[0].textContent = this.t('auth.noAccount');
            footerPs[1].textContent = this.t('auth.haveAccount');
        }
        if (footerAs.length >= 2) {
            footerAs[0].innerHTML = this.t('auth.signup');
            footerAs[1].innerHTML = this.t('auth.login');
        }
        
        const forgotLink = document.querySelector('.auth-link-small');
        if (forgotLink) forgotLink.innerHTML = this.t('auth.forgotPassword');
    },
    
    updateModals() {
        // Forgot password modal
        const forgotModal = document.getElementById('forgotPasswordModal');
        if (forgotModal) {
            const forgotTitle = forgotModal.querySelector('h2');
            if (forgotTitle) forgotTitle.textContent = this.t('auth.forgotPassword');
            
            const forgotStep1P = forgotModal.querySelector('#forgotPasswordStep1 p');
            if (forgotStep1P) forgotStep1P.textContent = this.t('auth.enterEmail');
            
            const securityQuestionOptions = forgotModal.querySelectorAll('#securityQuestion option');
            if (securityQuestionOptions.length >= 5) {
                securityQuestionOptions[0].textContent = this.t('auth.questionPet');
                securityQuestionOptions[1].textContent = this.t('auth.questionSchool');
                securityQuestionOptions[2].textContent = this.t('auth.questionMother');
                securityQuestionOptions[3].textContent = this.t('auth.questionCity');
                securityQuestionOptions[4].textContent = this.t('auth.questionMovie');
            }
            
            const verifyBtn = forgotModal.querySelector('#forgotPasswordStep1 .auth-btn:first-child');
            if (verifyBtn) verifyBtn.innerHTML = this.t('auth.verify');
            
            const sendOtpBtn = forgotModal.querySelector('#forgotPasswordStep1 .auth-btn:last-child');
            if (sendOtpBtn) sendOtpBtn.innerHTML = this.t('auth.sendOtp');
            
            const step2P = forgotModal.querySelector('#forgotPasswordStep2 p');
            if (step2P) step2P.textContent = this.t('auth.enterNewPassword');
            
            const resetBtn = forgotModal.querySelector('#forgotPasswordStep2 .auth-btn');
            if (resetBtn) resetBtn.innerHTML = this.t('auth.resetPassword');
            
            const step3H3 = forgotModal.querySelector('#forgotPasswordStep3 h3');
            if (step3H3) step3H3.textContent = this.t('auth.passwordResetSuccess');
            
            const step3P = forgotModal.querySelector('#forgotPasswordStep3 p');
            if (step3P) step3P.textContent = this.t('auth.loginWithNewPassword');
            
            const closeBtn = forgotModal.querySelector('#forgotPasswordStep3 .auth-btn');
            if (closeBtn) closeBtn.innerHTML = this.t('auth.close');
            
            const backToLogin = forgotModal.querySelector('.auth-footer .auth-link');
            if (backToLogin) backToLogin.innerHTML = this.t('auth.backToLogin');
        }
        
        // OTP modal
        const otpModal = document.getElementById('otpModal');
        if (otpModal) {
            const otpTitle = otpModal.querySelector('h2');
            if (otpTitle) otpTitle.textContent = this.t('auth.otpVerification');
            
            const otpP = otpModal.querySelector('p');
            if (otpP) otpP.textContent = this.t('auth.enterOtp');
            
            const verifyBtn = otpModal.querySelector('.auth-btn');
            if (verifyBtn) verifyBtn.innerHTML = this.t('auth.verify');
            
            const resendSpan = otpModal.querySelector('.resend-otp span');
            if (resendSpan) resendSpan.textContent = this.t('auth.didntReceive');
            
            const resendLink = otpModal.querySelector('.resend-otp a');
            if (resendLink) resendLink.innerHTML = this.t('auth.resend');
        }
        
        // Tracker modal
        const trackerModal = document.getElementById('trackerModal');
        if (trackerModal) {
            const trackerTitle = trackerModal.querySelector('h2');
            if (trackerTitle) trackerTitle.textContent = this.t('tracker.title');
            
            const labels = trackerModal.querySelectorAll('.tracker-form label');
            if (labels.length >= 5) {
                labels[0].textContent = this.t('tracker.bloodPressure');
                labels[1].textContent = this.t('tracker.heartRate');
                labels[2].textContent = this.t('tracker.temperature');
                labels[3].textContent = this.t('tracker.weight');
                labels[4].textContent = this.t('tracker.symptoms');
            }
            
            const saveBtn = trackerModal.querySelector('.auth-btn');
            if (saveBtn) saveBtn.innerHTML = this.t('tracker.save');
        }
    },
    
    updateHomePage() {
        const welcomeH1 = document.querySelector('.welcome-hero h1');
        const welcomeP = document.querySelector('.welcome-hero p');
        if (welcomeH1) welcomeH1.textContent = this.t('home.welcome');
        if (welcomeP) welcomeP.textContent = this.t('home.subtitle');
        
        const statLabels = document.querySelectorAll('.stat-label');
        if (statLabels.length >= 4) {
            statLabels[0].textContent = this.t('home.stats.diseases');
            statLabels[1].textContent = this.t('home.stats.firstaid');
            statLabels[2].textContent = this.t('home.stats.videos');
            statLabels[3].textContent = this.t('home.stats.doctors');
        }
        
        const sosButton = document.querySelector('.sos-button span');
        if (sosButton) sosButton.innerHTML = this.t('emergency.sos');
        
        const featureCards = document.querySelectorAll('.feature-card');
        if (featureCards.length >= 8) {
            const featureTitles = [
                'home.features.diseases', 'home.features.videos', 'home.features.hospitals',
                'home.features.chatbot', 'home.features.firstaid', 'home.features.doctors',
                'home.features.emergency', 'home.features.tracker'
            ];
            
            const featureDescs = [
                'home.features.diseasesDesc', 'home.features.videosDesc', 'home.features.hospitalsDesc',
                'home.features.chatbotDesc', 'home.features.firstaidDesc', 'home.features.doctorsDesc',
                'home.features.emergencyDesc', 'home.features.trackerDesc'
            ];
            
            featureCards.forEach((card, index) => {
                if (index < featureTitles.length) {
                    const titleEl = card.querySelector('h3');
                    const descEl = card.querySelector('p');
                    if (titleEl) titleEl.textContent = this.t(featureTitles[index]);
                    if (descEl) descEl.textContent = this.t(featureDescs[index]);
                }
            });
        }
    },
    
    updateHospitalsPage() {
        const pageTitle = document.querySelector('#hospitalsPage .page-title');
        if (pageTitle) pageTitle.textContent = this.t('hospitals.title');
        
        const findBtn = document.querySelector('#hospitalsPage .map-btn span');
        if (findBtn) findBtn.innerHTML = this.t('hospitals.findNearby');
    },
    
    updateDoctorsPage() {
        const pageTitle = document.querySelector('#doctorsPage .page-title');
        if (pageTitle) pageTitle.textContent = this.t('doctors.title');
        
        const searchInput = document.getElementById('doctorSearch');
        if (searchInput) searchInput.placeholder = this.t('doctors.searchPlaceholder');
    },
    
    updateEmergencyPage() {
        const pageTitle = document.querySelector('#emergencyPage .page-title');
        if (pageTitle) pageTitle.textContent = this.t('emergency.title');
        
        const instruction = document.querySelector('#emergencyPage .emergency-banner p');
        if (instruction) instruction.textContent = this.t('emergency.instruction');
        
        const quickDial = document.querySelector('#emergencyPage .emergency-quick-dial h3');
        if (quickDial) quickDial.textContent = this.t('emergency.quickDial');
        
        const quickDialButtons = document.querySelectorAll('#emergencyPage .quick-dial span');
        if (quickDialButtons.length >= 6) {
            quickDialButtons[0].textContent = this.t('emergency.ambulance');
            quickDialButtons[1].textContent = this.t('emergency.police');
            quickDialButtons[2].textContent = this.t('emergency.fire');
            quickDialButtons[3].textContent = this.t('emergency.women');
            quickDialButtons[4].textContent = this.t('emergency.child');
            quickDialButtons[5].textContent = this.t('emergency.poison');
        }
        
        const shareLocation = document.querySelector('#emergencyPage .emergency-location h3');
        if (shareLocation) shareLocation.textContent = this.t('emergency.shareLocation');
        
        const shareBtn = document.querySelector('#emergencyPage .emergency-location-btn span');
        if (shareBtn) shareBtn.innerHTML = this.t('emergency.share');
    },
    
    updateFirstAidPage() {
        const pageTitle = document.querySelector('#firstaidPage .page-title');
        if (pageTitle) pageTitle.textContent = this.t('firstaid.title');
        
        const searchInput = document.getElementById('firstAidSearch');
        if (searchInput) searchInput.placeholder = this.t('firstaid.searchPlaceholder');
    },
    
    updateChatbotWelcome() {
        const welcomeMessage = document.querySelector('.bot-message .message-content');
        if (welcomeMessage) {
            welcomeMessage.textContent = this.t('chatbot.welcome');
        }
    },
    
    getNestedTranslation(obj, key) {
        if (!obj) return key;
        return key.split('.').reduce((o, i) => o?.[i], obj) || key;
    },
    
    t(key) {
        return this.getNestedTranslation(this.translations.common, key);
    },
    
    getCurrentLanguageName() {
        return this.supportedLanguages[this.currentLang].name;
    },
    
    getCurrentLanguageFlag() {
        return this.supportedLanguages[this.currentLang].flag;
    }
};

// Assign to window immediately so other scripts can reference window.i18n at parse time
window.i18n = i18n;

// Initialize i18n on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    i18n.init();
});

// Global function to change language
window.changeLanguage = async function(lang) {
    await i18n.changeLanguage(lang);
};