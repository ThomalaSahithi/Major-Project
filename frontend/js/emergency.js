// Enhanced Emergency Module with Proper Translations
const Emergency = {
    emergencyContacts: {
        india: {
            police: '100',
            ambulance: '102',
            fire: '101',
            womenHelpline: '1091',
            childHelpline: '1098',
            disasterManagement: '108',
            poisonControl: '1066',
            mentalHealth: '104',
            bloodBank: '1910',
            emergencyRelief: '1070',
            seniorCitizen: '1090',
            missingChildren: '1094',
            railwayHelpline: '1512',
            roadAccident: '1073',
            touristHelpline: '1363'
        }
    },
    
    init() {
        console.log('Emergency module initializing...');
        this.setupLocationServices();
        this.setupQuickDial();
        this.loadEmergencyContacts();
    },
    
    // Get translated text with fallback
    t(key, fallback = '') {
        if (window.i18n && window.i18n.t) {
            const translated = window.i18n.t(key);
            // If translation returns the key itself, use fallback
            return translated !== key ? translated : (fallback || key);
        }
        return fallback || key;
    },
    
    setupLocationServices() {
        if (navigator.geolocation) {
            navigator.permissions.query({ name: 'geolocation' }).then(result => {
                if (result.state === 'prompt') {
                    console.log('Location permission can be requested for emergencies');
                }
            }).catch(() => {});
        }
    },
    
    setupQuickDial() {
        const quickDialButtons = document.querySelectorAll('.quick-dial');
        quickDialButtons.forEach(button => {
            const onclick = button.getAttribute('onclick');
            if (onclick) {
                const match = onclick.match(/'([^']+)'/);
                if (match) {
                    const number = match[1];
                    button.setAttribute('data-number', number);
                    
                    // Update button text based on language
                    const service = button.classList[1];
                    const span = button.querySelector('span');
                    if (span) {
                        span.textContent = this.getServiceName(service);
                    }
                }
            }
        });
    },
    
    getServiceName(service) {
        const names = {
            'ambulance': this.t('emergency.ambulance', 'Ambulance'),
            'police': this.t('emergency.police', 'Police'),
            'fire': this.t('emergency.fire', 'Fire'),
            'women': this.t('emergency.women', 'Women Helpline'),
            'child': this.t('emergency.child', 'Child Helpline'),
            'poison': this.t('emergency.poison', 'Poison Control')
        };
        return names[service] || service;
    },
    
    loadEmergencyContacts() {
        this.displayEmergencyContacts(this.emergencyContacts.india);
        this.displayQuickAccessPanel(this.emergencyContacts.india);
    },
    
    displayEmergencyContacts(contacts) {
        const grid = document.getElementById('emergencyGrid');
        if (!grid) {
            console.error('Emergency grid not found');
            return;
        }
        
        let html = '';
        
        const contactInfo = {
            police: { icon: 'fa-shield-alt', color: '#2196F3' },
            ambulance: { icon: 'fa-ambulance', color: '#4CAF50' },
            fire: { icon: 'fa-fire-extinguisher', color: '#FF5722' },
            womenHelpline: { icon: 'fa-female', color: '#E91E63' },
            childHelpline: { icon: 'fa-child', color: '#FF9800' },
            disasterManagement: { icon: 'fa-house-damage', color: '#795548' },
            poisonControl: { icon: 'fa-skull-crossbones', color: '#9C27B0' },
            mentalHealth: { icon: 'fa-heart', color: '#3F51B5' },
            bloodBank: { icon: 'fa-tint', color: '#D32F2F' },
            emergencyRelief: { icon: 'fa-hand-holding-heart', color: '#FF7043' }
        };
        
        let index = 0;
        for (const [key, value] of Object.entries(contacts)) {
            const info = contactInfo[key] || { icon: 'fa-phone-alt', color: '#757575' };
            const displayName = this.getContactDisplayName(key);
            
            html += `
                <div class="emergency-card" style="border-left-color: ${info.color}; animation-delay: ${index * 0.1}s">
                    <div class="emergency-icon" style="background: ${info.color}20; color: ${info.color};">
                        <i class="fas ${info.icon}"></i>
                    </div>
                    <div class="emergency-details">
                        <h3>${displayName}</h3>
                        <p class="emergency-number">${value}</p>
                        <button class="emergency-call-btn" onclick="Emergency.callNumber('${value}')">
                            <i class="fas fa-phone"></i> ${this.t('emergency.callNow', 'Call Now')}
                        </button>
                    </div>
                </div>
            `;
            index++;
        }
        
        grid.innerHTML = html;
    },
    
    getContactDisplayName(key) {
        const names = {
            'police': this.t('emergency.police', 'Police'),
            'ambulance': this.t('emergency.ambulance', 'Ambulance'),
            'fire': this.t('emergency.fire', 'Fire'),
            'womenHelpline': this.t('emergency.women', 'Women Helpline'),
            'childHelpline': this.t('emergency.child', 'Child Helpline'),
            'disasterManagement': this.t('emergency.disaster', 'Disaster Management'),
            'poisonControl': this.t('emergency.poison', 'Poison Control'),
            'mentalHealth': this.t('emergency.mentalHealth', 'Mental Health'),
            'bloodBank': this.t('emergency.bloodBank', 'Blood Bank'),
            'emergencyRelief': this.t('emergency.relief', 'Emergency Relief')
        };
        return names[key] || key.replace(/([A-Z])/g, ' $1').trim();
    },
    
    displayQuickAccessPanel(contacts) {
        const panel = document.getElementById('emergencyPanelContent');
        if (!panel) return;
        
        let html = '';
        
        const emergencyKeys = ['police', 'ambulance', 'fire', 'womenHelpline', 'childHelpline', 'poisonControl'];
        
        for (const key of emergencyKeys) {
            if (contacts[key]) {
                const displayName = this.getContactDisplayName(key);
                html += `
                    <div class="quick-emergency-item">
                        <span class="quick-emergency-name">${displayName}</span>
                        <span class="quick-emergency-number">${contacts[key]}</span>
                        <button class="quick-call-btn" onclick="Emergency.callNumber('${contacts[key]}')">
                            <i class="fas fa-phone"></i>
                        </button>
                    </div>
                `;
            }
        }
        
        panel.innerHTML = html;
    },
    
    callNumber(number) {
        const message = this.t('emergency.callConfirm', 'Call {number}?').replace('{number}', number);
        if (confirm(message)) {
            window.location.href = `tel:${number}`;
        }
    },
    
    shareLocation() {
        if (!navigator.geolocation) {
            alert(this.t('emergency.geolocationNotSupported', 'Geolocation is not supported by your browser'));
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
                const message = `🚨 ${this.t('emergency.location', 'EMERGENCY LOCATION')}\n📍 Google Maps: ${mapsUrl}\n📍 Coordinates: ${lat}, ${lng}\n🕐 ${this.t('common.time', 'Time')}: ${new Date().toLocaleString()}`;
                
                navigator.clipboard.writeText(message).then(() => {
                    alert(this.t('emergency.locationCopied', 'Location copied to clipboard!'));
                }).catch(() => {
                    prompt(this.t('emergency.copyLocation', 'Copy this location:'), message);
                });
                
                console.log('Emergency location shared:', lat, lng);
            },
            error => {
                alert(this.t('emergency.locationError', 'Could not get your location') + ': ' + this.getLocationErrorMessage(error));
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    },
    
    getLocationErrorMessage(error) {
        switch(error.code) {
            case error.PERMISSION_DENIED:
                return this.t('emergency.permissionDenied', 'Please allow location access');
            case error.POSITION_UNAVAILABLE:
                return this.t('emergency.positionUnavailable', 'Location unavailable');
            case error.TIMEOUT:
                return this.t('emergency.timeout', 'Request timed out');
            default:
                return error.message;
        }
    }
};

// Global functions
window.openEmergencyPanel = function() {
    const panel = document.getElementById('emergencyPanel');
    if (panel) {
        panel.classList.add('active');
        
        // Auto-hide after 30 seconds
        setTimeout(() => {
            panel.classList.remove('active');
        }, 30000);
    }
};

window.closeEmergencyPanel = function() {
    const panel = document.getElementById('emergencyPanel');
    if (panel) {
        panel.classList.remove('active');
    }
};

window.callNumber = function(number) {
    if (window.Emergency) {
        Emergency.callNumber(number);
    }
};

window.shareLocation = function() {
    if (window.Emergency) {
        Emergency.shareLocation();
    }
};

// Initialize emergency module
document.addEventListener('DOMContentLoaded', () => {
    window.Emergency = Emergency;
    // Wait for i18n to load
    setTimeout(() => {
        Emergency.init();
    }, 800);
});