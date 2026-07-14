// Fixed Diseases Module - Properly displays disease content
const diseasesModule = {
    diseases: [],
    diseasesMap: {},
    currentFilter: 'all',
    
    init() {
        console.log('Diseases module initializing...');
        this.loadDiseases();
    },
    
    loadDiseases() {
        const diseasesGrid = document.getElementById('diseasesGrid');
        if (!diseasesGrid) {
            console.error('Diseases grid not found');
            return;
        }
        
        diseasesGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i> ' + 
            (window.i18n ? window.i18n.t('common.loading') : 'Loading diseases...') + '</div>';
        
        // Clear existing data
        this.diseases = [];
        this.diseasesMap = {};
        
        // Try to get from i18n translations first
        if (window.i18n && window.i18n.translations && window.i18n.translations.diseases) {
            const diseasesData = window.i18n.translations.diseases;
            console.log('Loading diseases from i18n:', Object.keys(diseasesData).length);
            
            // Convert object to array and store with IDs
            for (const [id, disease] of Object.entries(diseasesData)) {
                // Make sure disease has all required fields
                const diseaseWithId = { 
                    ...disease, 
                    id: id,
                    // Ensure these fields exist
                    symptoms: disease.symptoms || [],
                    description: disease.description || 'No description available',
                    causes: disease.causes || 'Information not available',
                    riskFactors: disease.riskFactors || [],
                    prevention: disease.prevention || [],
                    treatment: disease.treatment || 'Information not available',
                    whenToSeeDoctor: disease.whenToSeeDoctor || 'Consult a doctor if symptoms persist',
                    complications: disease.complications || []
                };
                this.diseases.push(diseaseWithId);
                this.diseasesMap[id] = diseaseWithId;
                this.diseasesMap[disease.name] = diseaseWithId;
                this.diseasesMap[disease.name.toLowerCase()] = diseaseWithId;
            }
        }
        
        // If no diseases from i18n, fallback to database
        if (this.diseases.length === 0 && window.Database) {
            console.log('Falling back to database diseases');
            const dbDiseases = Database.getAllDiseases();
            this.diseases = dbDiseases;
            
            // Build map
            dbDiseases.forEach(disease => {
                const id = disease.id || this.generateId(disease.name);
                disease.id = id;
                this.diseasesMap[id] = disease;
                this.diseasesMap[disease.name] = disease;
                this.diseasesMap[disease.name.toLowerCase()] = disease;
            });
        }
        
        console.log('Loaded diseases:', this.diseases.length);
        this.displayDiseases(this.diseases);
    },
    
    displayDiseases(diseases) {
        const diseasesGrid = document.getElementById('diseasesGrid');
        if (!diseasesGrid) return;
        
        if (diseases.length === 0) {
            diseasesGrid.innerHTML = '<div class="loading">' + 
                (window.i18n ? window.i18n.t('common.noData') : 'No diseases found') + '</div>';
            return;
        }
        
        let html = '';
        
        diseases.forEach((disease, index) => {
            // Ensure disease has an ID
            const diseaseId = disease.id || this.generateId(disease.name);
            
            const symptomCount = disease.symptoms ? disease.symptoms.length : 0;
            const emergencyBadge = disease.emergency ? 
                '<span class="emergency-badge"><i class="fas fa-exclamation-triangle"></i> ' + 
                (window.i18n ? window.i18n.t('diseases.emergency') : 'Emergency') + '</span>' : '';
            
            // Get short description
            const shortDesc = disease.description ? 
                (disease.description.length > 120 ? disease.description.substring(0, 120) + '...' : disease.description) 
                : 'No description available';
            
            html += `
                <div class="disease-card" onclick="diseasesModule.showDiseaseDetail('${diseaseId}')" data-id="${diseaseId}" style="animation-delay: ${index * 0.1}s">
                    <h3>${disease.name || 'Unknown'}</h3>
                    <p>${shortDesc}</p>
                    <div class="symptoms-preview">
                        <i class="fas fa-stethoscope"></i> ${symptomCount} ${window.i18n ? window.i18n.t('diseases.symptoms') : 'symptoms'}
                        ${emergencyBadge}
                    </div>
                </div>
            `;
        });
        
        diseasesGrid.innerHTML = html;
    },
    
    generateId(name) {
        return name ? name.toLowerCase().replace(/[^a-z0-9]/g, '_') : 'disease_' + Date.now();
    },
    
    showDiseaseDetail(diseaseId) {
        console.log('Opening disease detail for:', diseaseId);
        
        // Try multiple ways to find the disease
        let disease = null;
        
        // Method 1: Direct lookup in map
        if (this.diseasesMap[diseaseId]) {
            disease = this.diseasesMap[diseaseId];
            console.log('Found disease by ID in map');
        }
        
        // Method 2: Search in diseases array by ID
        if (!disease) {
            disease = this.diseases.find(d => d.id === diseaseId);
            if (disease) console.log('Found disease by ID in array');
        }
        
        // Method 3: Search by name (case insensitive)
        if (!disease) {
            const searchId = diseaseId.toLowerCase().replace(/_/g, ' ');
            disease = this.diseases.find(d => 
                d.name && d.name.toLowerCase().includes(searchId)
            );
            if (disease) console.log('Found disease by name match');
        }
        
        if (!disease) {
            console.error('Disease not found:', diseaseId);
            alert('Disease information not found. Please try again.');
            return;
        }
        
        const modal = document.getElementById('diseaseModal');
        const detailDiv = document.getElementById('diseaseDetail');
        
        if (!modal || !detailDiv) {
            console.error('Modal elements not found');
            return;
        }
        
        // Build symptoms HTML
        let symptomsHtml = '';
        if (disease.symptoms && Array.isArray(disease.symptoms) && disease.symptoms.length > 0) {
            disease.symptoms.forEach(symptom => {
                symptomsHtml += `<li><i class="fas fa-check-circle" style="color: var(--success); margin-right: 10px;"></i>${symptom}</li>`;
            });
        } else {
            symptomsHtml = '<li>No symptom information available</li>';
        }
        
        // Build risk factors HTML
        let riskFactorsHtml = '';
        if (disease.riskFactors && Array.isArray(disease.riskFactors) && disease.riskFactors.length > 0) {
            disease.riskFactors.forEach(factor => {
                riskFactorsHtml += `<li><i class="fas fa-exclamation-triangle" style="color: var(--warning); margin-right: 10px;"></i>${factor}</li>`;
            });
        }
        
        // Build prevention HTML
        let preventionHtml = '';
        if (disease.prevention && Array.isArray(disease.prevention) && disease.prevention.length > 0) {
            disease.prevention.forEach(item => {
                preventionHtml += `<li><i class="fas fa-check" style="color: var(--success); margin-right: 10px;"></i>${item}</li>`;
            });
        }
        
        // Build complications HTML
        let complicationsHtml = '';
        if (disease.complications && Array.isArray(disease.complications) && disease.complications.length > 0) {
            disease.complications.forEach(item => {
                complicationsHtml += `<li><i class="fas fa-times-circle" style="color: var(--danger); margin-right: 10px;"></i>${item}</li>`;
            });
        }
        
        detailDiv.innerHTML = `
            <div style="position: relative;">
                ${disease.emergency ? 
                    '<div style="background: var(--danger); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-exclamation-triangle" style="font-size: 1.5rem;"></i> <span style="font-weight: 600;">' + (window.i18n ? window.i18n.t('diseases.emergencyWarning') : 'THIS CONDITION MAY REQUIRE EMERGENCY MEDICAL ATTENTION') + '</span></div>' : ''}
                
                <h2 style="color: var(--primary); margin-bottom: 1.5rem; font-size: 2rem; border-bottom: 3px solid var(--primary-light); padding-bottom: 0.5rem;">${disease.name}</h2>
                
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-info-circle"></i> Description</h3>
                    <p style="line-height: 1.8; background: var(--gray-light); padding: 1.5rem; border-radius: 10px;">${disease.description || 'No description available'}</p>
                </div>
                
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-thermometer-half"></i> Symptoms</h3>
                    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px;">
                        ${symptomsHtml}
                    </ul>
                </div>
                
                ${disease.causes ? `
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-dna"></i> Causes</h3>
                    <p style="line-height: 1.8; background: var(--info-light); padding: 1.5rem; border-radius: 10px;">${disease.causes}</p>
                </div>
                ` : ''}
                
                ${riskFactorsHtml ? `
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-exclamation-triangle"></i> Risk Factors</h3>
                    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px;">
                        ${riskFactorsHtml}
                    </ul>
                </div>
                ` : ''}
                
                ${preventionHtml ? `
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-shield-alt"></i> Prevention</h3>
                    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px;">
                        ${preventionHtml}
                    </ul>
                </div>
                ` : ''}
                
                ${disease.treatment ? `
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-pills"></i> Treatment</h3>
                    <p style="line-height: 1.8; background: var(--success-light); padding: 1.5rem; border-radius: 10px;">${disease.treatment}</p>
                </div>
                ` : ''}
                
                ${complicationsHtml ? `
                <div class="disease-section" style="margin-bottom: 2rem;">
                    <h3 style="color: var(--secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-exclamation-circle"></i> Complications</h3>
                    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px;">
                        ${complicationsHtml}
                    </ul>
                </div>
                ` : ''}
                
                ${disease.whenToSeeDoctor ? `
                <div class="disease-section" style="margin-top: 2rem; padding: 1.5rem; background: var(--warning-light); border-radius: 10px; border-left: 5px solid var(--warning);">
                    <h3 style="color: var(--warning); margin-bottom: 1rem; display: flex; align-items: center; gap: 10px;"><i class="fas fa-user-md"></i> When to See a Doctor</h3>
                    <p style="line-height: 1.8;">${disease.whenToSeeDoctor}</p>
                </div>
                ` : ''}
                
                <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
                    <button class="auth-btn" onclick="window.changePage('doctors')" style="flex: 1; min-width: 200px; background: linear-gradient(135deg, var(--secondary), var(--secondary-dark));">
                        <i class="fas fa-user-md"></i> Consult a Doctor
                    </button>
                    ${disease.emergency ? `
                    <button class="auth-btn" onclick="window.openEmergencyPanel()" style="flex: 1; min-width: 200px; background: linear-gradient(135deg, var(--danger), #b71c1c);">
                        <i class="fas fa-ambulance"></i> Emergency Help
                    </button>
                    ` : ''}
                    <button class="auth-btn" onclick="window.askChatbotAboutDisease('${disease.name.replace(/'/g, "\\'")}')" style="flex: 1; min-width: 200px; background: linear-gradient(135deg, var(--primary), var(--primary-dark));">
                        <i class="fas fa-robot"></i> Ask Chatbot
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        
        // Add animation
        setTimeout(() => {
            document.querySelectorAll('.disease-section').forEach((section, index) => {
                section.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;
            });
        }, 100);
    },
    
    searchDiseases() {
        const searchTerm = document.getElementById('diseaseSearch').value.toLowerCase();
        
        if (searchTerm.length < 2) {
            this.displayDiseases(this.diseases);
            return;
        }
        
        const filtered = this.diseases.filter(d => 
            (d.name || '').toLowerCase().includes(searchTerm) || 
            (d.description || '').toLowerCase().includes(searchTerm) ||
            (d.symptoms && d.symptoms.some(s => s.toLowerCase().includes(searchTerm)))
        );
        
        this.displayDiseases(filtered);
    },
    
    filterDiseases(category) {
        this.currentFilter = category;
        
        document.querySelectorAll('#diseaseFilters .category-filter').forEach(btn => {
            btn.classList.remove('active');
        });
        if (event) event.target.classList.add('active');
        
        if (category === 'all') {
            this.displayDiseases(this.diseases);
        } else {
            const filtered = this.diseases.filter(d => d.category === category);
            this.displayDiseases(filtered);
        }
    }
};

// Global function to ask chatbot about a disease
window.askChatbotAboutDisease = function(diseaseName) {
    window.changePage('chatbot');
    setTimeout(() => {
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.value = `Tell me about ${diseaseName}`;
            window.sendMessage();
        }
    }, 500);
};

// Global functions
window.loadDiseases = function() {
    if (diseasesModule) {
        diseasesModule.loadDiseases();
    }
};

window.searchDiseases = function() {
    if (diseasesModule) {
        diseasesModule.searchDiseases();
    }
};

window.filterDiseases = function(category) {
    if (diseasesModule) {
        diseasesModule.filterDiseases(category);
    }
};

window.closeModal = function() {
    document.getElementById('diseaseModal').style.display = 'none';
};

// Initialize diseases module - wait for i18n translations to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.diseasesModule = diseasesModule;

    const tryInit = () => {
        if (window.i18n && window.i18n.translations && window.i18n.translations.diseases &&
            Object.keys(window.i18n.translations.diseases).length > 0) {
            diseasesModule.init();
        } else {
            diseasesModule.init(); // fallback to database
        }
    };

    if (window.i18n && window.i18n.translations &&
        Object.keys(window.i18n.translations.diseases || {}).length > 0) {
        // Translations already loaded
        tryInit();
    } else {
        // Wait for i18n-ready event
        window.addEventListener('i18n-ready', tryInit, { once: true });
        // Safety fallback in case event was already fired
        setTimeout(() => {
            if (!diseasesModule.diseases || diseasesModule.diseases.length === 0) {
                tryInit();
            }
        }, 1500);
    }

    // Reload diseases when language changes
    window.addEventListener('languageChanged', () => {
        diseasesModule.loadDiseases();
    });
});