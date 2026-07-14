// Main Application Module with Profile Integration and Location-Based Hospitals
const app = {
    currentPage: 'home',
    map: null,
    markers: [],
    userLocation: null,
    searchRadius: 5, // km
    
    hospitals: [], // Will be populated dynamically

    videos: [
        { id: 1, title: "How to Do CPR (Adult)", description: "Step by step CPR for adults", category: "firstaid", url: "https://www.youtube.com/embed/-NodDRTsV88", duration: "6:10" },
        { id: 2, title: "Hands Only CPR", description: "Hands-only CPR for bystanders", category: "firstaid", url: "https://www.youtube.com/embed/6eRwgM2Pa4o", duration: "1:30" },
        { id: 3, title: "CPR for Children", description: "CPR for child and infant", category: "firstaid", url: "https://www.youtube.com/embed/Plse2FOkV4Q", duration: "5:20" },
        { id: 4, title: "How to Help Choking Adult", description: "Heimlich maneuver steps", category: "firstaid", url: "https://www.youtube.com/embed/PA9hpOnvtCk", duration: "3:40" },
        { id: 5, title: "How to Help Choking Baby", description: "Choking first aid for infants", category: "firstaid", url: "https://www.youtube.com/embed/ePodw7L_mFM", duration: "4:00" },
        { id: 6, title: "First Aid for Bleeding", description: "Stop bleeding and bandage", category: "firstaid", url: "https://www.youtube.com/embed/NxO5LvgqZe0", duration: "4:30" },
        { id: 7, title: "First Aid for Burns", description: "Burn treatment at home", category: "firstaid", url: "https://www.youtube.com/embed/0h3vWZsK1dA", duration: "3:15" },
        { id: 8, title: "First Aid for Fracture", description: "How to handle broken bone", category: "firstaid", url: "https://www.youtube.com/embed/8GQ1nX0p3vM", duration: "5:00" },
        { id: 9, title: "First Aid for Nose Bleed", description: "Stop nose bleeding", category: "firstaid", url: "https://www.youtube.com/embed/0g7k1F8kW5E", duration: "2:20" },
        { id: 10, title: "First Aid for Snake Bite", description: "Emergency steps for snake bite", category: "firstaid", url: "https://www.youtube.com/embed/7d3Xz1bQZ5M", duration: "4:10" },
        { id: 11, title: "First Aid for Dog Bite", description: "Clean and treat dog bite", category: "firstaid", url: "https://www.youtube.com/embed/6mZb6cG7ZyA", duration: "3:00" },
        { id: 12, title: "First Aid for Electric Shock", description: "What to do in electric shock", category: "firstaid", url: "https://www.youtube.com/embed/0wZ0qZp6JpA", duration: "3:50" },
        { id: 13, title: "First Aid for Drowning", description: "Rescue and CPR steps", category: "firstaid", url: "https://www.youtube.com/embed/DV7rH2G7k1E", duration: "5:40" },
        { id: 14, title: "First Aid for Heart Attack", description: "Emergency response for heart attack", category: "firstaid", url: "https://www.youtube.com/embed/gDwt7dD3awc", duration: "3:30" },
        { id: 15, title: "First Aid for Stroke", description: "FAST method for stroke", category: "firstaid", url: "https://www.youtube.com/embed/0H3cW0gJ7w8", duration: "3:10" },
        { id: 16, title: "First Aid for Seizure", description: "How to help during seizure", category: "firstaid", url: "https://www.youtube.com/embed/4y5H2E3Yk7k", duration: "4:00" },
        { id: 17, title: "First Aid for High Fever", description: "Manage fever safely", category: "firstaid", url: "https://www.youtube.com/embed/3Qx8FQxZ9zE", duration: "2:50" },
        { id: 18, title: "First Aid for Low Blood Sugar", description: "Hypoglycemia treatment", category: "firstaid", url: "https://www.youtube.com/embed/6rQ2k3p0Q0E", duration: "3:20" },
        { id: 19, title: "First Aid for Asthma Attack", description: "Asthma emergency steps", category: "firstaid", url: "https://www.youtube.com/embed/2n9k0Y7Qk2k", duration: "3:40" },
        { id: 20, title: "First Aid for Allergic Reaction", description: "Anaphylaxis response", category: "firstaid", url: "https://www.youtube.com/embed/M1k3Zk7Hk9A", duration: "3:10" },
        { id: 21, title: "How to Wash Hands Properly", description: "Hand hygiene steps", category: "hygiene", url: "https://www.youtube.com/embed/3PmVJQUCm4E", duration: "1:20" },
        { id: 22, title: "How to Use Hand Sanitizer", description: "Correct sanitizer use", category: "hygiene", url: "https://www.youtube.com/embed/6aWkH0s7Q5M", duration: "1:00" },
        { id: 23, title: "How to Wear Mask Properly", description: "Mask wearing steps", category: "hygiene", url: "https://www.youtube.com/embed/ciUniZGD4tY", duration: "1:10" },
        { id: 24, title: "How to Remove Mask Safely", description: "Safe mask removal", category: "hygiene", url: "https://www.youtube.com/embed/OABvzu9e-hw", duration: "1:05" },
        { id: 25, title: "How to Clean a Wound", description: "Basic wound care", category: "firstaid", url: "https://www.youtube.com/embed/5s8E9K9JQ7A", duration: "3:00" },
        { id: 26, title: "First Aid for Sprain", description: "RICE method", category: "firstaid", url: "https://www.youtube.com/embed/Z3Zp0kQkFqM", duration: "2:40" },
        { id: 27, title: "First Aid for Heat Stroke", description: "Heat emergency steps", category: "firstaid", url: "https://www.youtube.com/embed/1Qp6WQqkX0E", duration: "3:30" },
        { id: 28, title: "First Aid for Hypothermia", description: "Cold exposure treatment", category: "firstaid", url: "https://www.youtube.com/embed/rk3PqX5pE4k", duration: "3:10" },
        { id: 29, title: "First Aid for Food Poisoning", description: "What to do in food poisoning", category: "firstaid", url: "https://www.youtube.com/embed/8xk2M1VZ9nA", duration: "2:50" },
        { id: 30, title: "First Aid for Diarrhea", description: "ORS and dehydration prevention", category: "firstaid", url: "https://www.youtube.com/embed/2mQqZkE0F4k", duration: "2:30" },
        { id: 31, title: "How to Use Inhaler", description: "Correct inhaler technique", category: "firstaid", url: "https://www.youtube.com/embed/QjZp0QwFZ5Q", duration: "2:20" },
        { id: 32, title: "How to Check Blood Pressure", description: "BP check at home", category: "general", url: "https://www.youtube.com/embed/0kH1yJZx7VQ", duration: "3:00" },
        { id: 33, title: "How to Check Blood Sugar", description: "Glucose testing steps", category: "general", url: "https://www.youtube.com/embed/1p2Z3Qx9K0E", duration: "3:10" },
        { id: 34, title: "How to Use Thermometer", description: "Measure body temperature", category: "general", url: "https://www.youtube.com/embed/F9QZpX3E4Yk", duration: "2:00" },
        { id: 35, title: "How to Apply Bandage", description: "Bandaging techniques", category: "firstaid", url: "https://www.youtube.com/embed/kQ2MZxE1p7Q", duration: "2:40" },
        { id: 36, title: "First Aid for Eye Injury", description: "Eye injury care", category: "firstaid", url: "https://www.youtube.com/embed/7QpZx2M1E0k", duration: "3:00" },
        { id: 37, title: "First Aid for Head Injury", description: "Head trauma response", category: "firstaid", url: "https://www.youtube.com/embed/3E0kQZp1M2A", duration: "3:20" },
        { id: 38, title: "First Aid for Chest Pain", description: "Chest pain emergency steps", category: "firstaid", url: "https://www.youtube.com/embed/9QpZ0kE1M2Q", duration: "2:50" },
        { id: 39, title: "First Aid for Vomiting", description: "Care during vomiting", category: "firstaid", url: "https://www.youtube.com/embed/2E0QkZp1M9A", duration: "2:10" },
        { id: 40, title: "First Aid for Dehydration", description: "Prevent dehydration", category: "firstaid", url: "https://www.youtube.com/embed/0QkZp1M2E9A", duration: "2:30" },
        { id: 41, title: "First Aid for Fainting", description: "What to do if someone faints", category: "firstaid", url: "https://www.youtube.com/embed/M2QkZp1E0A9", duration: "2:20" },
        { id: 42, title: "First Aid for Panic Attack", description: "Calming techniques", category: "mentalhealth", url: "https://www.youtube.com/embed/Zp1M2Qk0E9A", duration: "3:00" },
        { id: 43, title: "Breathing Exercise for Lungs", description: "Simple breathing exercise", category: "fitness", url: "https://www.youtube.com/embed/1ZpM2QkE0A9", duration: "4:00" },
        { id: 44, title: "Simple Home Exercise", description: "Beginner workout", category: "fitness", url: "https://www.youtube.com/embed/2QkZp1M0E9A", duration: "5:00" },
        { id: 45, title: "How to Reduce Stress", description: "Stress management tips", category: "mentalhealth", url: "https://www.youtube.com/embed/ZpM2Qk1E0A9", duration: "4:30" },
        { id: 46, title: "How to Sleep Better", description: "Improve sleep quality", category: "mentalhealth", url: "https://www.youtube.com/embed/QkZp1M2E0A9", duration: "4:10" },
        { id: 47, title: "Healthy Eating Basics", description: "Balanced diet guide", category: "nutrition", url: "https://www.youtube.com/embed/p1M2QkZ0E9A", duration: "5:20" },
        { id: 48, title: "How to Drink Enough Water", description: "Hydration tips", category: "nutrition", url: "https://www.youtube.com/embed/M2QkZp1E0A9", duration: "3:00" },
        { id: 49, title: "Daily Healthy Routine", description: "Healthy lifestyle routine", category: "fitness", url: "https://www.youtube.com/embed/QkZp1M2E9A0", duration: "6:00" },
        { id: 50, title: "How to Quit Smoking", description: "Stop smoking tips", category: "mentalhealth", url: "https://www.youtube.com/embed/4QkZp1M2E0A", duration: "5:30" }
    ],
    
    init() {
        console.log('App initializing with location-based features...');
        this.setupEventListeners();
        this.loadVideos();
        this.addAnimationObservers();
        this.checkSavedPage();
        this.setupProfileMenu();
        this.setupLocationModal();
        this.addHospitalControls();
        
        // Listen for language changes
window.addEventListener('languageChanged', () => {
    if (this.currentPage === 'hospitals' && this.hospitals.length > 0) {
        this.updateHospitalStats(this.hospitals);
    }
});
        
    },
    
    setupEventListeners() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const onclick = link.getAttribute('onclick');
                if (onclick) {
                    const match = onclick.match(/'([^']+)'/);
                    if (match) {
                        const page = match[1];
                        this.changePage(page);
                    }
                }
            });
        });
        
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && this.currentPage === 'hospitals') {
                setTimeout(() => this.refreshMap(), 100);
            }
        });
        
        // Close modals on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    },
    
    setupProfileMenu() {
        console.log('Setting up profile menu...');
        const userProfile = document.querySelector('.user-profile');
        if (!userProfile) {
            console.error('User profile element not found');
            return;
        }
        
        // Remove existing dropdown if any
        const existingDropdown = document.getElementById('profileDropdown');
        if (existingDropdown) {
            existingDropdown.remove();
        }
        
        // Create profile dropdown
        const dropdown = document.createElement('div');
        dropdown.id = 'profileDropdown';
        dropdown.className = 'profile-dropdown';
        dropdown.innerHTML = `
            <div class="profile-dropdown-item" onclick="viewProfile()">
                <i class="fas fa-user"></i> ${this.t('profile.view')}
            </div>
            <div class="profile-dropdown-item" onclick="viewHealthHistory()">
                <i class="fas fa-heart"></i> ${this.t('profile.healthHistory')}
            </div>
            <div class="profile-dropdown-item" onclick="openHealthTracker()">
                <i class="fas fa-chart-line"></i> ${this.t('tracker.title')}
            </div>
            <div class="profile-dropdown-divider"></div>
            <div class="profile-dropdown-item" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> ${this.t('auth.logout')}
            </div>
        `;
        
        userProfile.appendChild(dropdown);
        console.log('Profile dropdown created');
        
        // Toggle dropdown on click
        userProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!userProfile.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    },
    
    setupLocationModal() {
        // Check if modal already exists
        if (document.getElementById('locationModal')) return;
        
        const modal = document.createElement('div');
        modal.id = 'locationModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="closeLocationModal()">&times;</span>
                <h3><i class="fas fa-map-marker-alt"></i> Find Hospitals Near You</h3>
                <p>To show hospitals near your location, we need your permission to access your location.</p>
                <div class="location-options">
                    <button class="auth-btn" onclick="requestLocation()">
                        <i class="fas fa-location-arrow"></i> Allow Location Access
                    </button>
                    <button class="auth-btn secondary" onclick="useDefaultLocation()">
                        <i class="fas fa-map"></i> Use Default Location
                    </button>
                </div>
                <p class="location-note"><i class="fas fa-info-circle"></i> Your location is never stored and only used to find nearby hospitals.</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add loading spinner
        const spinner = document.createElement('div');
        spinner.id = 'loadingSpinner';
        spinner.className = 'loading-spinner';
        spinner.style.display = 'none';
        spinner.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Finding nearby hospitals...';
        document.body.appendChild(spinner);
        
        // Add no results message
        const noResults = document.createElement('div');
        noResults.id = 'noHospitalsMessage';
        noResults.className = 'no-results';
        noResults.style.display = 'none';
        noResults.innerHTML = `
            <i class="fas fa-hospital"></i>
            <h3>No hospitals found nearby</h3>
            <p>Try increasing the search radius or check your internet connection.</p>
            <button class="auth-btn" onclick="retryLocationSearch()">Retry</button>
        `;
        document.body.appendChild(noResults);
    },
    
    updatePageContent() {
        // Update profile dropdown if it exists
        const profileDropdown = document.getElementById('profileDropdown');
        if (profileDropdown) {
            const items = profileDropdown.querySelectorAll('.profile-dropdown-item');
            if (items.length >= 4) {
                items[0].innerHTML = `<i class="fas fa-user"></i> ${this.t('profile.view')}`;
                items[1].innerHTML = `<i class="fas fa-heart"></i> ${this.t('profile.healthHistory')}`;
                items[2].innerHTML = `<i class="fas fa-chart-line"></i> ${this.t('tracker.title')}`;
                items[3].innerHTML = `<i class="fas fa-sign-out-alt"></i> ${this.t('auth.logout')}`;
            }
        }
        
        // Update hospital stats if on hospitals page
        if (this.currentPage === 'hospitals' && this.hospitals.length > 0) {
            this.updateHospitalStats(this.hospitals);
        }
    },
    
    changePage(pageId) {
        const currentPage = document.querySelector('.page.active');
        if (currentPage) {
            currentPage.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                currentPage.classList.remove('active');
                currentPage.style.animation = '';
            }, 300);
        }
        
        setTimeout(() => {
            const selectedPage = document.getElementById(pageId + 'Page');
            if (selectedPage) {
                selectedPage.classList.add('active');
                selectedPage.style.animation = 'fadeIn 0.5s ease';
                
                // If hospitals page, show location modal
                if (pageId === 'hospitals' && !this.userLocation) {
                    setTimeout(() => this.showLocationModal(), 500);
                }
            }
        }, 300);
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const onclick = link.getAttribute('onclick');
            if (onclick && onclick.includes(pageId)) {
                link.classList.add('active');
            }
        });
        
        this.currentPage = pageId;
        
        if (window.auth && window.auth.currentUser) {
            localStorage.setItem('lastPage', pageId);
        }
        
        if (pageId === 'hospitals') {
            setTimeout(() => this.initMap(), 350);
        } else if (pageId === 'videos') {
            this.loadVideos();
        } else if (pageId === 'diseases' && window.diseasesModule) {
            window.diseasesModule.loadDiseases();
        } else if (pageId === 'firstaid') {
            this.loadFirstAidProcedures();
        } else if (pageId === 'doctors' && window.DoctorsModule) {
            window.DoctorsModule.loadDoctors();
        }
        
        // Dispatch event for i18n to update content
        window.dispatchEvent(new CustomEvent('pageChanged', { 
            detail: { pageId: pageId } 
        }));
    },
    
    addHospitalControls() {
        const hospitalsPage = document.getElementById('hospitalsPage');
        if (!hospitalsPage) return;
        
        // Add emergency banner
        const banner = document.createElement('div');
        banner.className = 'emergency-banner';
        banner.innerHTML = `
            <div class="emergency-banner-content">
                <i class="fas fa-ambulance"></i>
                <div>
                    <h3>Emergency? Need immediate help?</h3>
                    <p>Find the nearest hospital with 24/7 emergency services</p>
                </div>
            </div>
            <button onclick="showLocationModal()"><i class="fas fa-search"></i> Find Nearby Hospitals</button>
        `;
        
        hospitalsPage.insertBefore(banner, hospitalsPage.firstChild);
        
        // Add stats container
        const statsContainer = document.createElement('div');
        statsContainer.id = 'hospitalStats';
        statsContainer.className = 'hospital-stats';
        hospitalsPage.insertBefore(statsContainer, document.getElementById('hospitalMap'));
        
        // Add filter controls
        const filterDiv = document.createElement('div');
        filterDiv.className = 'hospital-filters';
        filterDiv.innerHTML = `
            <button class="hospital-filter-btn active" onclick="filterHospitalsByType('all')"><i class="fas fa-hospital"></i> All</button>
            <button class="hospital-filter-btn" onclick="filterHospitalsByType('hospital')"><i class="fas fa-hospital"></i> Hospitals</button>
            <button class="hospital-filter-btn" onclick="filterHospitalsByType('clinic-medical')"><i class="fas fa-clinic-medical"></i> Clinics</button>
        `;
        
        // Add sort and radius controls
        const controlDiv = document.createElement('div');
        controlDiv.className = 'radius-control';
        controlDiv.innerHTML = `
            <label>
                <i class="fas fa-search-radius"></i> Search Radius: 
                <span id="radiusValue" class="radius-value">5 km</span>
            </label>
            <input type="range" id="radiusSlider" min="1" max="20" value="5" step="0.5">
            
            <div class="sort-control">
                <select id="sortSelect" class="sort-select">
                    <option value="distance">Sort by Distance</option>
                    <option value="name">Sort by Name</option>
                </select>
            </div>
        `;
        
        // Add controls before hospitals list
        const hospitalsList = document.getElementById('hospitalsList');
        if (hospitalsList) {
            hospitalsPage.insertBefore(filterDiv, hospitalsList);
            hospitalsPage.insertBefore(controlDiv, hospitalsList);
            
            // Add event listeners
            document.getElementById('radiusSlider').addEventListener('input', (e) => {
                document.getElementById('radiusValue').textContent = e.target.value + ' km';
                this.searchRadius = parseFloat(e.target.value);
                if (this.userLocation) {
                    this.fetchNearbyHospitals(this.userLocation.lat, this.userLocation.lng, this.searchRadius);
                }
            });
            
            document.getElementById('sortSelect').addEventListener('change', (e) => {
                this.sortHospitalsBy(e.target.value);
            });
            
            document.querySelectorAll('.hospital-filter-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.hospital-filter-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    const type = e.target.getAttribute('onclick').match(/'([^']+)'/)[1];
                    this.filterHospitalsByType(type);
                });
            });
        }
        
        // Add legend
        const legend = document.createElement('div');
        legend.className = 'map-legend';
        legend.innerHTML = `
            <h4><i class="fas fa-map-signs"></i> Map Legend</h4>
            <div class="legend-items">
                <div class="legend-item hospital"><i class="fas fa-hospital"></i> Hospital</div>
                <div class="legend-item clinic"><i class="fas fa-clinic-medical"></i> Clinic</div>
                <div class="legend-item pharmacy"><i class="fas fa-pills"></i> Pharmacy</div>
                <div class="legend-item ambulance"><i class="fas fa-ambulance"></i> Ambulance</div>
                <div class="legend-item fire"><i class="fas fa-fire-extinguisher"></i> Fire Station</div>
                <div class="legend-item police"><i class="fas fa-shield-alt"></i> Police Station</div>
                <div class="legend-item user"><i class="fas fa-user-circle"></i> Your Location</div>
            </div>
        `;
        
        hospitalsPage.appendChild(legend);
    },
    
    t(key) {
        if (window.i18n && window.i18n.t) {
            return window.i18n.t(key);
        }
        // Fallback translations
        const fallbacks = {
            'profile.view': 'View Profile',
            'profile.healthHistory': 'Health History',
            'tracker.title': 'Health Tracker',
            'auth.logout': 'Logout',
            'hospitals.open24hours': 'Open 24/7',
            'hospitals.youAreHere': 'You are here',
            'common.noData': 'No data available'
        };
        return fallbacks[key] || key;
    },
    
    addAnimationObservers() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeIn 0.5s ease';
                    entry.target.style.opacity = '1';
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll('.feature-card, .disease-card, .firstaid-card, .doctor-card, .video-card, .hospital-card, .emergency-card').forEach(card => {
            observer.observe(card);
        });
    },
    
    checkSavedPage() {
        if (window.auth && window.auth.currentUser) {
            this.changePage('home');
            localStorage.removeItem('lastPage');
        }
    },
    
    showLocationModal() {
        const modal = document.getElementById('locationModal');
        if (modal) {
            modal.style.display = 'block';
        }
    },
    
    closeLocationModal() {
        const modal = document.getElementById('locationModal');
        if (modal) {
            modal.style.display = 'none';
        }
    },
    
    requestLocation() {
        this.closeLocationModal();
        document.getElementById('loadingSpinner').style.display = 'block';
        
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            document.getElementById('loadingSpinner').style.display = 'none';
            this.useDefaultLocation();
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            position => {
                this.userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                // Fetch real hospitals from Overpass API
                this.fetchNearbyHospitals(this.userLocation.lat, this.userLocation.lng, this.searchRadius);
            },
            error => {
                document.getElementById('loadingSpinner').style.display = 'none';
                console.error('Geolocation error:', error);
                
                let errorMessage = 'Unable to get your location. ';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage += 'Please allow location access.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage += 'Location information unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage += 'Location request timed out.';
                        break;
                    default:
                        errorMessage += 'Please try again.';
                }
                
                alert(errorMessage);
                this.useDefaultLocation();
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    },
    
    useDefaultLocation() {
        this.closeLocationModal();
        // Default to New Delhi
        this.userLocation = {
            lat: 28.6139,
            lng: 77.2090
        };
        this.fetchNearbyHospitals(this.userLocation.lat, this.userLocation.lng, this.searchRadius);
    },
    
    async fetchNearbyHospitals(lat, lng, radius) {
        document.getElementById('loadingSpinner').style.display = 'block';
        document.getElementById('noHospitalsMessage').style.display = 'none';
        
        try {
            // Overpass API query for hospitals and clinics
            const overpassQuery = `
                [out:json];
                (
                  node["amenity"="hospital"](around:${radius * 1000},${lat},${lng});
                  way["amenity"="hospital"](around:${radius * 1000},${lat},${lng});
                  node["amenity"="clinic"](around:${radius * 1000},${lat},${lng});
                  way["amenity"="clinic"](around:${radius * 1000},${lat},${lng});
                  node["healthcare"](around:${radius * 1000},${lat},${lng});
                  way["healthcare"](around:${radius * 1000},${lat},${lng});
                );
                out body;
                >;
                out skel qt;
            `;
            
            const response = await fetch('https://overpass-api.de/api/interpreter', {
                method: 'POST',
                body: overpassQuery,
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            
            const data = await response.json();
            
            if (data.elements && data.elements.length > 0) {
                this.hospitals = this.processHospitalData(data.elements, lat, lng);
                this.displayRealHospitals(this.hospitals);
                this.updateMapWithHospitals(this.hospitals, lat, lng);
            } else {
                document.getElementById('noHospitalsMessage').style.display = 'block';
                // Fallback to mock data
                this.displayMockHospitals();
            }
        } catch (error) {
            console.error('Error fetching hospitals:', error);
            document.getElementById('noHospitalsMessage').style.display = 'block';
            // Fallback to mock data
            this.displayMockHospitals();
        } finally {
            document.getElementById('loadingSpinner').style.display = 'none';
        }
    },
    
    processHospitalData(elements, userLat, userLng) {
        const hospitals = [];
        
        elements.forEach(element => {
            if (element.type === 'node' || (element.type === 'way' && element.lat && element.lon)) {
                const lat = element.lat || element.center?.lat;
                const lon = element.lon || element.center?.lon;
                
                if (lat && lon) {
                    const distance = this.calculateDistance(userLat, userLng, lat, lon);
                    
                    hospitals.push({
                        name: element.tags?.name || 'Unnamed Healthcare Facility',
                        address: this.getAddressFromTags(element.tags),
                        phone: element.tags?.phone || element.tags?.['contact:phone'] || 'Contact info unavailable',
                        emergency: element.tags?.emergency === 'yes' ? '24/7 Emergency' : 'Emergency services may vary',
                        lat: lat,
                        lng: lon,
                        open24hours: element.tags?.opening_hours?.toLowerCase().includes('24/7') || false,
                        specialties: this.extractSpecialties(element.tags),
                        distance: distance.toFixed(1),
                        type: element.tags?.amenity || element.tags?.healthcare || 'hospital'
                    });
                }
            }
        });
        
        // Sort by distance
        return hospitals.sort((a, b) => a.distance - b.distance);
    },
    
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    },
    
    getAddressFromTags(tags) {
        if (!tags) return 'Address unavailable';
        
        const parts = [];
        if (tags['addr:street']) {
            parts.push(tags['addr:street']);
            if (tags['addr:housenumber']) {
                parts.unshift(tags['addr:housenumber']);
            }
        }
        if (tags['addr:city']) parts.push(tags['addr:city']);
        if (tags['addr:postcode']) parts.push(tags['addr:postcode']);
        
        return parts.length > 0 ? parts.join(', ') : 'Address unavailable';
    },
    
    extractSpecialties(tags) {
        if (tags?.healthcare_specialty) {
            return tags.healthcare_specialty.split(';').map(s => s.trim());
        }
        return ['General Medicine'];
    },
    
    displayRealHospitals(hospitals) {
        const listContainer = document.getElementById('hospitalsList');
        if (!listContainer) return;
        
        if (hospitals.length === 0) {
            listContainer.innerHTML = '<div class="no-results">No hospitals found in this area</div>';
            return;
        }
        
        let html = '';
        
        hospitals.forEach((hospital, index) => {
            const openStatus = this.checkOpenStatus(hospital);
            
            html += `
                <div class="hospital-card ${hospital.distance < 2 ? 'nearby' : ''} ${hospital.emergency.includes('24/7') ? 'emergency-available' : ''}" 
                     style="animation: slideIn 0.5s ease ${index * 0.1}s both;">
                    <span class="distance-badge">${hospital.distance} km</span>
                    <h3><i class="fas fa-${hospital.type === 'clinic' ? 'clinic-medical' : 'hospital'}"></i> ${hospital.name}</h3>
                    <p><i class="fas fa-map-marker-alt"></i> ${hospital.address}</p>
                    <p><i class="fas fa-phone"></i> ${hospital.phone}</p>
                    <p><i class="fas fa-ambulance"></i> ${hospital.emergency}</p>
                    <p><i class="fas fa-stethoscope"></i> ${hospital.specialties.join(', ')}</p>
                    <span class="open-status ${openStatus.isOpen ? 'open' : 'closed'}">
                        <i class="fas ${openStatus.isOpen ? 'fa-clock' : 'fa-clock'}"></i> 
                        ${openStatus.text}
                    </span>
                </div>
            `;
        });
        
        listContainer.innerHTML = html;
        this.updateHospitalStats(hospitals);
    },
    
    displayMockHospitals() {
        // Fallback to mock data if API fails
        const mockHospitals = [
            {
                name: "City General Hospital",
                address: "123 Main Street, Cityville",
                phone: "+91 98765 43210",
                emergency: "24/7 Emergency",
                lat: this.userLocation?.lat ? this.userLocation.lat + 0.01 : 28.6239,
                lng: this.userLocation?.lng ? this.userLocation.lng - 0.01 : 77.1990,
                open24hours: true,
                specialties: ["Emergency", "Cardiology", "Pediatrics"],
                distance: this.calculateDistance(
                    this.userLocation?.lat || 28.6139,
                    this.userLocation?.lng || 77.2090,
                    this.userLocation?.lat ? this.userLocation.lat + 0.01 : 28.6239,
                    this.userLocation?.lng ? this.userLocation.lng - 0.01 : 77.1990
                ).toFixed(1),
                type: "hospital"
            },
            {
                name: "Community Medical Center",
                address: "456 Oak Avenue, Townsville",
                phone: "+91 98765 43211",
                emergency: "Emergency: 6AM-10PM",
                lat: this.userLocation?.lat ? this.userLocation.lat - 0.02 : 28.5939,
                lng: this.userLocation?.lng ? this.userLocation.lng + 0.02 : 77.2290,
                open24hours: false,
                specialties: ["General Medicine", "Orthopedics", "Dermatology"],
                distance: this.calculateDistance(
                    this.userLocation?.lat || 28.6139,
                    this.userLocation?.lng || 77.2090,
                    this.userLocation?.lat ? this.userLocation.lat - 0.02 : 28.5939,
                    this.userLocation?.lng ? this.userLocation.lng + 0.02 : 77.2290
                ).toFixed(1),
                type: "hospital"
            },
            {
                name: "Sunrise Clinic",
                address: "789 Pine Street",
                phone: "+91 98765 43212",
                emergency: "Emergency: 8AM-8PM",
                lat: this.userLocation?.lat ? this.userLocation.lat + 0.015 : 28.6289,
                lng: this.userLocation?.lng ? this.userLocation.lng + 0.005 : 77.2140,
                open24hours: false,
                specialties: ["General Medicine", "Pediatrics"],
                distance: this.calculateDistance(
                    this.userLocation?.lat || 28.6139,
                    this.userLocation?.lng || 77.2090,
                    this.userLocation?.lat ? this.userLocation.lat + 0.015 : 28.6289,
                    this.userLocation?.lng ? this.userLocation.lng + 0.005 : 77.2140
                ).toFixed(1),
                type: "clinic"
            }
        ];
        
        this.hospitals = mockHospitals;
        this.displayRealHospitals(mockHospitals);
        this.updateMapWithHospitals(mockHospitals, this.userLocation.lat, this.userLocation.lng);
    },
    
    checkOpenStatus(hospital) {
        if (hospital.open24hours) {
            return { isOpen: true, text: 'Open 24/7' };
        }
        
        const now = new Date();
        const hours = now.getHours();
        
        // Simple check - assume 9 AM to 9 PM for non-24h facilities
        if (hours >= 9 && hours < 21) {
            return { isOpen: true, text: 'Open now' };
        } else {
            return { isOpen: false, text: 'Closed now' };
        }
    },
    
    updateHospitalStats(hospitals) {
        const statsContainer = document.getElementById('hospitalStats');
        if (!statsContainer) return;
        
        const totalHospitals = hospitals.length;
        const emergencyAvailable = hospitals.filter(h => h.emergency.includes('24/7')).length;
        const nearbyCount = hospitals.filter(h => parseFloat(h.distance) < 3).length;
        
        statsContainer.innerHTML = `
            <div class="stat-card">
                <i class="fas fa-hospital"></i>
                <div class="stat-number">${totalHospitals}</div>
                <div class="stat-label">Hospitals Found</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-ambulance"></i>
                <div class="stat-number">${emergencyAvailable}</div>
                <div class="stat-label">24/7 Emergency</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-walking"></i>
                <div class="stat-number">${nearbyCount}</div>
                <div class="stat-label">Within 3km</div>
            </div>
        `;
    },
    
    initMap() {
        if (!document.getElementById('hospitalMap')) return;
        
        if (this.map) {
            this.map.remove();
        }
        
        // Initialize map with default view
        const defaultLat = this.userLocation?.lat || 28.6139;
        const defaultLng = this.userLocation?.lng || 77.2090;
        
        this.map = L.map('hospitalMap').setView([defaultLat, defaultLng], 12);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);
        
        this.markers = [];
        
        // If we have hospitals, display them
        if (this.hospitals.length > 0 && this.userLocation) {
            this.updateMapWithHospitals(this.hospitals, this.userLocation.lat, this.userLocation.lng);
        }
    },
    
    updateMapWithHospitals(hospitals, userLat, userLng) {
        if (!this.map) {
            this.initMap();
            return;
        }
        
        // Clear existing markers
        if (this.markers) {
            this.markers.forEach(marker => marker.remove());
        }
        this.markers = [];
        
        // Add user location marker
        const userIcon = L.divIcon({
            className: 'custom-marker user-marker',
            html: '<i class="fas fa-user-circle"></i>',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });
        
        const userMarker = L.marker([userLat, userLng], { icon: userIcon })
            .addTo(this.map)
            .bindPopup('<strong>You are here</strong>');
        this.markers.push(userMarker);
        
        // Add hospital markers
        hospitals.forEach(hospital => {
            const markerColor = hospital.emergency.includes('24/7') ? 'emergency-marker' : '';
            const icon = L.divIcon({
                className: `custom-marker ${markerColor}`,
                html: `<i class="fas fa-${hospital.type === 'clinic' ? 'clinic-medical' : 'hospital'}"></i>`,
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            });
            
            const marker = L.marker([hospital.lat, hospital.lng], { icon })
                .addTo(this.map)
                .bindPopup(`
                    <strong>${hospital.name}</strong>
                    <p><i class="fas fa-map-marker-alt"></i> ${hospital.address}</p>
                    <p><i class="fas fa-phone"></i> ${hospital.phone}</p>
                    <p><i class="fas fa-ambulance"></i> ${hospital.emergency}</p>
                    <p><i class="fas fa-route"></i> Distance: ${hospital.distance} km</p>
                `);
            
            this.markers.push(marker);
        });
        
        // Fit map to show all markers
        if (this.markers.length > 1) {
            const group = L.featureGroup(this.markers);
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
    },
    
    filterHospitalsByType(type) {
        const cards = document.querySelectorAll('.hospital-card');
        
        cards.forEach(card => {
            const icon = card.querySelector('h3 i');
            if (type === 'all' || icon.classList.contains(`fa-${type}`)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    },
    
    sortHospitalsBy(sortBy) {
        const container = document.getElementById('hospitalsList');
        const cards = Array.from(container.children);
        
        cards.sort((a, b) => {
            if (sortBy === 'distance') {
                const distA = parseFloat(a.querySelector('.distance-badge').textContent);
                const distB = parseFloat(b.querySelector('.distance-badge').textContent);
                return distA - distB;
            } else if (sortBy === 'name') {
                const nameA = a.querySelector('h3').textContent;
                const nameB = b.querySelector('h3').textContent;
                return nameA.localeCompare(nameB);
            }
            return 0;
        });
        
        container.innerHTML = '';
        cards.forEach(card => container.appendChild(card));
    },
    
    refreshMap() {
        if (this.map) {
            this.map.invalidateSize();
        }
    },
    
    closeAllModals() {
        const modals = ['locationModal', 'diseaseModal', 'trackerModal', 'profileModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal) modal.style.display = 'none';
        });
        
        const emergencyPanel = document.getElementById('emergencyPanel');
        if (emergencyPanel) emergencyPanel.classList.remove('active');
    },
    
    loadVideos() {
        this.displayVideos(this.videos);
    },
    
    displayVideos(videos) {
        const container = document.getElementById('videosGrid');
        if (!container) return;
        
        let html = '';
        
        videos.forEach((video, index) => {
            html += `
                <div class="video-card" onclick="window.open('${video.url}', '_blank')" data-category="${video.category}" style="animation: fadeIn 0.5s ease ${index * 0.1}s both;">
                    <div class="video-thumbnail">
                        <i class="fas fa-play-circle"></i>
                        <span class="video-duration">${video.duration}</span>
                    </div>
                    <div class="video-info">
                        <h3 class="video-title">${video.title}</h3>
                        <p class="video-description">${video.description}</p>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    },
    
    searchVideos() {
        const searchTerm = document.getElementById('videoSearch').value.toLowerCase();
        
        if (searchTerm.length < 2) {
            this.displayVideos(this.videos);
            return;
        }
        
        const filtered = this.videos.filter(v => 
            v.title.toLowerCase().includes(searchTerm) || 
            v.description.toLowerCase().includes(searchTerm)
        );
        this.displayVideos(filtered);
    },
    
    filterVideos(category) {
        document.querySelectorAll('#videoFilters .category-filter').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        if (category === 'all') {
            this.displayVideos(this.videos);
        } else {
            const filtered = this.videos.filter(v => v.category === category);
            this.displayVideos(filtered);
        }
    },
    
    loadFirstAidProcedures() {
        if (!window.i18n) return;
        
        const procedures = window.i18n.translations?.firstaid || {};
        this.displayFirstAidProcedures(Object.values(procedures));
    },
    
    displayFirstAidProcedures(procedures) {
        const container = document.getElementById('firstaidGrid');
        if (!container) return;
        
        if (procedures.length === 0) {
            container.innerHTML = '<div class="loading">' + this.t('common.noData') + '</div>';
            return;
        }
        
        let html = '';
        
        procedures.forEach((procedure, index) => {
            let stepsHtml = '';
            if (procedure.steps && Array.isArray(procedure.steps)) {
                procedure.steps.forEach((step, stepIndex) => {
                    stepsHtml += `
                        <div class="firstaid-step" style="animation-delay: ${stepIndex * 0.1}s">
                            <h4><i class="fas fa-arrow-right" style="color: var(--primary); margin-right: 10px;"></i> Step ${stepIndex + 1}</h4>
                            <p>${step}</p>
                        </div>
                    `;
                });
            }
            
            html += `
                <div class="firstaid-card" data-category="${procedure.category || 'general'}" style="animation-delay: ${index * 0.1}s">
                    <div class="firstaid-header">
                        <i class="fas fa-kit-medical"></i>
                        <h3>${procedure.title || 'First Aid Procedure'}</h3>
                    </div>
                    <div class="firstaid-body">
                        ${stepsHtml}
                        ${procedure.warning ? `
                        <div class="firstaid-warning">
                            <i class="fas fa-exclamation-triangle"></i> ${procedure.warning}
                        </div>
                        ` : ''}
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    },
    
    searchFirstAid() {
        const searchTerm = document.getElementById('firstAidSearch').value.toLowerCase();
        const cards = document.querySelectorAll('.firstaid-card');
        
        cards.forEach((card, index) => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if (title.includes(searchTerm) || searchTerm === '') {
                card.style.display = 'block';
                card.style.animation = `slideInRight 0.5s ease ${index * 0.1}s both`;
            } else {
                card.style.display = 'none';
            }
        });
    },
    
    filterFirstAid(category) {
        document.querySelectorAll('#firstAidFilters .category-filter').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        const cards = document.querySelectorAll('.firstaid-card');
        
        cards.forEach((card, index) => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = `slideInRight 0.5s ease ${index * 0.1}s both`;
            } else {
                card.style.display = 'none';
            }
        });
    }
};

// Global functions
window.changePage = function(pageId) {
    if (app) {
        app.changePage(pageId);
    }
};

window.searchVideos = function() {
    if (app) {
        app.searchVideos();
    }
};

window.filterVideos = function(category) {
    if (app) {
        app.filterVideos(category);
    }
};

window.searchFirstAid = function() {
    if (app) {
        app.searchFirstAid();
    }
};

window.filterFirstAid = function(category) {
    if (app) {
        app.filterFirstAid(category);
    }
};

window.findNearbyHospitals = function() {
    if (app) {
        app.showLocationModal();
    }
};

window.showLocationModal = function() {
    if (app) {
        app.showLocationModal();
    }
};

window.closeLocationModal = function() {
    if (app) {
        app.closeLocationModal();
    }
};

window.requestLocation = function() {
    if (app) {
        app.requestLocation();
    }
};

window.useDefaultLocation = function() {
    if (app) {
        app.useDefaultLocation();
    }
};

window.retryLocationSearch = function() {
    if (app) {
        document.getElementById('noHospitalsMessage').style.display = 'none';
        app.requestLocation();
    }
};

window.filterHospitalsByType = function(type) {
    if (app) {
        app.filterHospitalsByType(type);
    }
};

window.sortHospitalsBy = function(sortBy) {
    if (app) {
        app.sortHospitalsBy(sortBy);
    }
};

window.toggleUserMenu = function() {
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
};

window.openHealthTracker = function() {
    document.getElementById('trackerModal').style.display = 'block';
};

window.closeTrackerModal = function() {
    document.getElementById('trackerModal').style.display = 'none';
};

window.saveHealthData = function() {
    if (!window.auth || !window.auth.currentUser) {
        alert(i18n ? i18n.t('auth.loginRequired') : 'Please login first');
        return;
    }
    
    const data = {
        bloodPressure: document.getElementById('bpInput').value,
        heartRate: document.getElementById('hrInput').value,
        temperature: document.getElementById('tempInput').value,
        weight: document.getElementById('weightInput').value,
        symptoms: document.getElementById('symptomsInput').value,
        timestamp: new Date().toISOString()
    };
    
    if (window.Database) {
        const saved = Database.saveHealthData(window.auth.currentUser.id, data);
        console.log('Health data saved:', saved);
        
        alert(i18n ? i18n.t('tracker.saved') : 'Health data saved successfully!');
        closeTrackerModal();
        
        // Clear form
        document.getElementById('bpInput').value = '';
        document.getElementById('hrInput').value = '';
        document.getElementById('tempInput').value = '';
        document.getElementById('weightInput').value = '';
        document.getElementById('symptomsInput').value = '';
        
        // Update profile if open
        const profileModal = document.getElementById('profileModal');
        if (profileModal && profileModal.style.display === 'block') {
            viewProfile();
        }
    }
};

window.viewProfile = function() {
    if (!window.auth || !window.auth.currentUser) {
        alert(i18n ? i18n.t('auth.loginRequired') : 'Please login first');
        return;
    }
    
    console.log('Opening profile...');
    showProfileModal();
};

function showProfileModal() {
    if (!window.auth || !window.auth.currentUser) return;
    
    const user = window.auth.currentUser;
    const healthData = window.Database ? Database.getHealthData(user.id) : [];
    const latestHealth = healthData.length > 0 ? healthData[healthData.length - 1] : null;
    
    // Create profile modal if it doesn't exist
    let profileModal = document.getElementById('profileModal');
    if (!profileModal) {
        profileModal = document.createElement('div');
        profileModal.id = 'profileModal';
        profileModal.className = 'modal';
        profileModal.innerHTML = `
            <div class="modal-content modal-lg">
                <span class="close" onclick="closeProfileModal()">&times;</span>
                <div id="profileContent"></div>
            </div>
        `;
        document.body.appendChild(profileModal);
    }
    
    const content = document.getElementById('profileContent');
    
    // Build health history HTML
    let healthHistoryHtml = '';
    if (healthData.length > 0) {
        healthHistoryHtml = '<h4>Recent Entries</h4><div class="health-history-list">';
        // Show last 5 entries
        const recentEntries = healthData.slice(-5).reverse();
        recentEntries.forEach(entry => {
            const date = new Date(entry.timestamp).toLocaleString();
            healthHistoryHtml += `
                <div class="health-history-item">
                    <div class="health-history-date">${date}</div>
                    <div class="health-history-data">
                        ${entry.bloodPressure ? `BP: ${entry.bloodPressure} | ` : ''}
                        ${entry.heartRate ? `HR: ${entry.heartRate} | ` : ''}
                        ${entry.temperature ? `Temp: ${entry.temperature}°F | ` : ''}
                        ${entry.weight ? `Weight: ${entry.weight}kg` : ''}
                    </div>
                    ${entry.symptoms ? `<div class="health-history-symptoms">Symptoms: ${entry.symptoms}</div>` : ''}
                </div>
            `;
        });
        healthHistoryHtml += '</div>';
    } else {
        healthHistoryHtml = '<p>No health data yet. Use the Health Tracker to add entries.</p>';
    }
    
    let latestHealthHtml = '';
    if (latestHealth) {
        latestHealthHtml = `
            <div class="latest-health">
                <h4>Latest Reading</h4>
                <p><strong>Date:</strong> ${new Date(latestHealth.timestamp).toLocaleString()}</p>
                ${latestHealth.bloodPressure ? `<p><strong>Blood Pressure:</strong> ${latestHealth.bloodPressure}</p>` : ''}
                ${latestHealth.heartRate ? `<p><strong>Heart Rate:</strong> ${latestHealth.heartRate} bpm</p>` : ''}
                ${latestHealth.temperature ? `<p><strong>Temperature:</strong> ${latestHealth.temperature}°F</p>` : ''}
                ${latestHealth.weight ? `<p><strong>Weight:</strong> ${latestHealth.weight} kg</p>` : ''}
                ${latestHealth.symptoms ? `<p><strong>Symptoms:</strong> ${latestHealth.symptoms}</p>` : ''}
            </div>
        `;
    }
    
    content.innerHTML = `
        <h2>User Profile</h2>
        <div class="profile-info">
            <div class="profile-avatar-large">
                <i class="fas fa-user-circle"></i>
            </div>
            <div class="profile-details">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone || 'N/A'}</p>
                <p><strong>Member Since:</strong> ${new Date(user.createdAt).toLocaleDateString()}</p>
                <p><strong>Total Health Entries:</strong> ${healthData.length}</p>
            </div>
        </div>
        
        <div class="profile-health">
            <h3>Health Data</h3>
            ${latestHealthHtml}
            <div class="health-history">
                ${healthHistoryHtml}
            </div>
            <div class="profile-actions">
                <button class="auth-btn" onclick="openHealthTracker()">Add New Entry</button>
                <button class="auth-btn" onclick="askChatbotAboutHealth()">Ask Chatbot About My Health</button>
                <button class="auth-btn" onclick="exportUserData()">Export My Data</button>
            </div>
        </div>
    `;
    
    profileModal.style.display = 'block';
}

window.closeProfileModal = function() {
    document.getElementById('profileModal').style.display = 'none';
};

window.viewHealthHistory = function() {
    viewProfile();
};

window.askChatbotAboutHealth = function() {
    closeProfileModal();
    changePage('chatbot');
    setTimeout(() => {
        const chatInput = document.getElementById('chatInput');
        if (chatInput && window.HealthChatbot && window.auth && window.auth.currentUser) {
            const healthData = Database.getLatestHealthData(window.auth.currentUser.id);
            if (healthData) {
                let message = 'Based on my latest health data: ';
                if (healthData.bloodPressure) message += `BP ${healthData.bloodPressure}, `;
                if (healthData.heartRate) message += `HR ${healthData.heartRate}, `;
                if (healthData.temperature) message += `Temp ${healthData.temperature}, `;
                if (healthData.symptoms) message += `Symptoms: ${healthData.symptoms}`;
                chatInput.value = message;
            } else {
                chatInput.value = 'Tell me about my health data';
            }
            window.sendMessage();
        }
    }, 500);
};

window.exportUserData = function() {
    if (!window.auth || !window.auth.currentUser || !window.Database) return;
    
    const user = window.auth.currentUser;
    const chatHistory = Database.getChatHistory(user.id);
    const healthData = Database.getHealthData(user.id);
    
    const exportData = {
        user: {
            name: user.name,
            email: user.email,
            phone: user.phone,
            createdAt: user.createdAt
        },
        chatHistory: chatHistory,
        healthData: healthData,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `health_data_${user.name}_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.app = app;
    setTimeout(() => {
        app.init();
    }, 500);
});

// Close modals when clicking outside
window.onclick = function(event) {
    const diseaseModal = document.getElementById('diseaseModal');
    const trackerModal = document.getElementById('trackerModal');
    const emergencyPanel = document.getElementById('emergencyPanel');
    const profileModal = document.getElementById('profileModal');
    const locationModal = document.getElementById('locationModal');
    
    if (event.target === diseaseModal) {
        diseaseModal.style.display = 'none';
    }
    
    if (event.target === trackerModal) {
        trackerModal.style.display = 'none';
    }
    
    if (event.target === emergencyPanel) {
        emergencyPanel.classList.remove('active');
    }
    
    if (event.target === profileModal) {
        profileModal.style.display = 'none';
    }
    
    if (event.target === locationModal) {
        locationModal.style.display = 'none';
    }
};