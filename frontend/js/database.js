// Enhanced Database Module with Health Tracker
const Database = {
    // User data storage
    users: JSON.parse(localStorage.getItem('users')) || [],
    
    // Chat history storage
    chatHistory: JSON.parse(localStorage.getItem('chatHistory')) || {},
    
    // User preferences
    userPreferences: JSON.parse(localStorage.getItem('userPreferences')) || {},
    
    // Health tracking data
    healthData: JSON.parse(localStorage.getItem('healthData')) || {},
    
    // Save user data
    saveUser(userData) {
        const existingIndex = this.users.findIndex(u => u.email === userData.email);
        if (existingIndex >= 0) {
            this.users[existingIndex] = { ...this.users[existingIndex], ...userData };
        } else {
            this.users.push(userData);
        }
        localStorage.setItem('users', JSON.stringify(this.users));
        return userData;
    },
    
    // Get user by email
    getUser(email) {
        return this.users.find(u => u.email === email);
    },
    
    // Get user by ID
    getUserById(id) {
        return this.users.find(u => u.id === id);
    },
    
    // Save chat message for user
    saveChatMessage(userId, message, isUser) {
        if (!this.chatHistory[userId]) {
            this.chatHistory[userId] = [];
        }
        this.chatHistory[userId].push({
            text: message,
            isUser: isUser,
            timestamp: new Date().toISOString()
        });
        // Keep only last 100 messages
        if (this.chatHistory[userId].length > 100) {
            this.chatHistory[userId] = this.chatHistory[userId].slice(-100);
        }
        localStorage.setItem('chatHistory', JSON.stringify(this.chatHistory));
        console.log('Chat message saved for user:', userId);
    },
    
    // Get chat history for user
    getChatHistory(userId) {
        return this.chatHistory[userId] || [];
    },
    
    // Clear chat history for user
    clearChatHistory(userId) {
        this.chatHistory[userId] = [];
        localStorage.setItem('chatHistory', JSON.stringify(this.chatHistory));
    },
    
    // Save health data for user
    saveHealthData(userId, data) {
        console.log('Saving health data for user:', userId, data);
        
        if (!this.healthData[userId]) {
            this.healthData[userId] = [];
        }
        
        const entry = {
            ...data,
            timestamp: new Date().toISOString(),
            id: Date.now()
        };
        
        this.healthData[userId].push(entry);
        localStorage.setItem('healthData', JSON.stringify(this.healthData));
        
        console.log('Health data saved:', entry);
        console.log('All health data for user:', this.healthData[userId]);
        
        return entry;
    },
    
    // Get health data for user
    getHealthData(userId) {
        console.log('Getting health data for user:', userId);
        console.log('Data found:', this.healthData[userId] || []);
        return this.healthData[userId] || [];
    },
    
    // Get latest health data for user
    getLatestHealthData(userId) {
        const data = this.getHealthData(userId);
        return data.length > 0 ? data[data.length - 1] : null;
    },
    
    // Get health data by date range
    getHealthDataByDateRange(userId, startDate, endDate) {
        const data = this.getHealthData(userId);
        return data.filter(entry => {
            const entryDate = new Date(entry.timestamp);
            return entryDate >= startDate && entryDate <= endDate;
        });
    },
    
    // Delete health data entry
    deleteHealthDataEntry(userId, entryId) {
        if (!this.healthData[userId]) return false;
        
        const index = this.healthData[userId].findIndex(e => e.id === entryId);
        if (index !== -1) {
            this.healthData[userId].splice(index, 1);
            localStorage.setItem('healthData', JSON.stringify(this.healthData));
            return true;
        }
        return false;
    },
    
    // Save user preference
    saveUserPreference(userId, key, value) {
        if (!this.userPreferences[userId]) {
            this.userPreferences[userId] = {};
        }
        this.userPreferences[userId][key] = value;
        localStorage.setItem('userPreferences', JSON.stringify(this.userPreferences));
    },
    
    // Get user preference
    getUserPreference(userId, key) {
        return this.userPreferences[userId]?.[key];
    },
    
    // Get all diseases (simplified version)
    getAllDiseases() {
        return [
            {
                id: 'covid19',
                name: 'COVID-19',
                category: 'infectious',
                description: 'COVID-19 is a respiratory illness caused by the SARS-CoV-2 virus. It can range from mild to severe.',
                symptoms: ['Fever', 'Cough', 'Shortness of breath', 'Fatigue', 'Loss of taste or smell'],
                causes: 'Caused by infection with the SARS-CoV-2 virus',
                prevention: ['Vaccination', 'Mask wearing', 'Hand hygiene'],
                treatment: 'Rest, fluids, and symptomatic treatment',
                whenToSeeDoctor: 'If you have difficulty breathing',
                emergency: true
            },
            {
                id: 'influenza',
                name: 'Influenza (Flu)',
                category: 'infectious',
                description: 'Influenza is a viral infection that attacks your respiratory system.',
                symptoms: ['Fever', 'Cough', 'Sore throat', 'Muscle aches', 'Fatigue'],
                causes: 'Caused by influenza viruses',
                prevention: ['Annual flu vaccine', 'Hand washing'],
                treatment: 'Rest, fluids, antivirals if started early',
                whenToSeeDoctor: 'If symptoms are severe'
            },
            {
                id: 'diabetes',
                name: 'Diabetes Mellitus',
                category: 'chronic',
                description: 'Diabetes is a chronic condition affecting how your body turns food into energy.',
                symptoms: ['Increased thirst', 'Frequent urination', 'Increased hunger', 'Fatigue'],
                causes: 'Insulin resistance or deficiency',
                prevention: ['Healthy weight', 'Regular exercise', 'Balanced diet'],
                treatment: 'Insulin, oral medications, lifestyle changes',
                whenToSeeDoctor: 'If you have symptoms or risk factors',
                emergency: true
            },
            {
                id: 'hypertension',
                name: 'Hypertension',
                category: 'cardiovascular',
                description: 'High blood pressure is a common condition where blood pressure is consistently too high.',
                symptoms: ['Often no symptoms', 'Severe headache', 'Shortness of breath'],
                causes: 'Primary or secondary to other conditions',
                prevention: ['Healthy diet', 'Regular exercise', 'Limit alcohol'],
                treatment: 'Lifestyle changes, medications',
                whenToSeeDoctor: 'Regular screening',
                emergency: true
            },
            {
                id: 'asthma',
                name: 'Asthma',
                category: 'respiratory',
                description: 'Asthma is a condition where airways narrow and swell, making breathing difficult.',
                symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing'],
                causes: 'Airway inflammation and constriction',
                prevention: ['Avoid triggers', 'Use preventive medications'],
                treatment: 'Inhalers, long-term control medications',
                whenToSeeDoctor: 'If symptoms worsen',
                emergency: true
            }
        ];
    },
    
    // Search diseases
    searchDiseases(query) {
        query = query.toLowerCase();
        return this.getAllDiseases().filter(d => 
            d.name.toLowerCase().includes(query) || 
            d.description.toLowerCase().includes(query) ||
            (d.symptoms && d.symptoms.some(s => s.toLowerCase().includes(query)))
        );
    },
    
    // Get disease by ID
    getDiseaseById(id) {
        return this.getAllDiseases().find(d => d.id === id);
    }
};

// Initialize database
window.Database = Database;
console.log('Database initialized');