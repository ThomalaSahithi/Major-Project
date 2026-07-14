// Doctors Consultation Module
const DoctorsModule = {
    doctors: [
        {
            id: 1,
            name: 'Dr. Rajesh Kumar',
            specialty: 'Cardiologist',
            specialtyKey: 'cardiologist',
            qualification: 'MBBS, MD (Cardiology)',
            experience: '15 years',
            hospital: 'City Heart Institute',
            address: '123 Main Street, Cityville',
            phone: '+91 98765 43210',
            email: 'dr.rajesh@example.com',
            available: 'Mon-Fri, 10AM-6PM',
            rating: 4.8,
            consultations: 1200,
            fee: '₹800',
            languages: ['English', 'Hindi']
        },
        {
            id: 2,
            name: 'Dr. Priya Sharma',
            specialty: 'Neurologist',
            specialtyKey: 'neurologist',
            qualification: 'MBBS, DM (Neurology)',
            experience: '12 years',
            hospital: 'Brain & Spine Clinic',
            address: '456 Park Avenue, Townsville',
            phone: '+91 98765 43211',
            email: 'dr.priya@example.com',
            available: 'Mon-Sat, 11AM-7PM',
            rating: 4.9,
            consultations: 950,
            fee: '₹1000',
            languages: ['English', 'Hindi', 'Tamil']
        },
        {
            id: 3,
            name: 'Dr. Suresh Patel',
            specialty: 'General Physician',
            specialtyKey: 'general',
            qualification: 'MBBS, MD (Internal Medicine)',
            experience: '20 years',
            hospital: 'Community Health Center',
            address: '789 Health Street, Medical District',
            phone: '+91 98765 43212',
            email: 'dr.suresh@example.com',
            available: 'Mon-Sat, 9AM-8PM',
            rating: 4.7,
            consultations: 2500,
            fee: '₹500',
            languages: ['English', 'Hindi', 'Gujarati']
        },
        {
            id: 4,
            name: 'Dr. Anjali Desai',
            specialty: 'Pediatrician',
            specialtyKey: 'pediatrician',
            qualification: 'MBBS, MD (Pediatrics)',
            experience: '10 years',
            hospital: 'Little Stars Children Hospital',
            address: '321 Kids Lane, Child City',
            phone: '+91 98765 43213',
            email: 'dr.anjali@example.com',
            available: 'Mon-Fri, 10AM-5PM, Sat 10AM-2PM',
            rating: 4.9,
            consultations: 1800,
            fee: '₹700',
            languages: ['English', 'Hindi', 'Marathi']
        },
        {
            id: 5,
            name: 'Dr. Vikram Singh',
            specialty: 'Dermatologist',
            specialtyKey: 'dermatologist',
            qualification: 'MBBS, MD (Dermatology)',
            experience: '8 years',
            hospital: 'Skin Care Clinic',
            address: '555 Beauty Lane, Fashion Town',
            phone: '+91 98765 43214',
            email: 'dr.vikram@example.com',
            available: 'Tue-Sun, 11AM-8PM',
            rating: 4.6,
            consultations: 850,
            fee: '₹600',
            languages: ['English', 'Hindi', 'Punjabi']
        },
        {
            id: 6,
            name: 'Dr. Meera Reddy',
            specialty: 'Gynecologist',
            specialtyKey: 'gynecologist',
            qualification: 'MBBS, MS (OBG)',
            experience: '14 years',
            hospital: 'Women Care Center',
            address: '777 Motherhood Avenue, Womens Town',
            phone: '+91 98765 43215',
            email: 'dr.meera@example.com',
            available: 'Mon-Sat, 10AM-6PM',
            rating: 4.8,
            consultations: 2100,
            fee: '₹900',
            languages: ['English', 'Hindi', 'Telugu']
        },
        {
            id: 7,
            name: 'Dr. Arun Nair',
            specialty: 'Orthopedic',
            specialtyKey: 'orthopedic',
            qualification: 'MBBS, MS (Orthopedics)',
            experience: '16 years',
            hospital: 'Bone & Joint Clinic',
            address: '999 Fracture Road, Health City',
            phone: '+91 98765 43216',
            email: 'dr.arun@example.com',
            available: 'Mon-Fri, 9AM-5PM',
            rating: 4.7,
            consultations: 1650,
            fee: '₹850',
            languages: ['English', 'Malayalam', 'Tamil']
        },
        {
            id: 8,
            name: 'Dr. Sunita Gupta',
            specialty: 'Psychiatrist',
            specialtyKey: 'psychiatrist',
            qualification: 'MBBS, MD (Psychiatry)',
            experience: '11 years',
            hospital: 'Mind Wellness Center',
            address: '123 Peace Street, Mental Health Complex',
            phone: '+91 98765 43217',
            email: 'dr.sunita@example.com',
            available: 'Mon-Sat, 11AM-7PM',
            rating: 4.9,
            consultations: 720,
            fee: '₹950',
            languages: ['English', 'Hindi', 'Bengali']
        },
        {
            id: 9,
            name: 'Dr. Ramesh Iyer',
            specialty: 'ENT Specialist',
            specialtyKey: 'ent',
            qualification: 'MBBS, MS (ENT)',
            experience: '13 years',
            hospital: 'Ear Nose Throat Clinic',
            address: '444 Sound Avenue, Hearing District',
            phone: '+91 98765 43218',
            email: 'dr.ramesh@example.com',
            available: 'Mon-Sat, 10AM-7PM',
            rating: 4.6,
            consultations: 1450,
            fee: '₹700',
            languages: ['English', 'Tamil', 'Hindi']
        },
        {
            id: 10,
            name: 'Dr. Kavita Joshi',
            specialty: 'Ophthalmologist',
            specialtyKey: 'ophthalmologist',
            qualification: 'MBBS, MS (Ophthalmology)',
            experience: '9 years',
            hospital: 'Vision Care Center',
            address: '666 Eye Street, Sight City',
            phone: '+91 98765 43219',
            email: 'dr.kavita@example.com',
            available: 'Mon-Fri, 10AM-6PM, Sat 10AM-2PM',
            rating: 4.8,
            consultations: 980,
            fee: '₹750',
            languages: ['English', 'Hindi', 'Marathi']
        },
        {
    id: 11,
    name: 'Dr. Amit Verma',
    specialty: 'Urologist',
    specialtyKey: 'urologist',
    qualification: 'MBBS, MS (Urology)',
    experience: '11 years',
    hospital: 'Advanced Urology Center',
    address: '101 Kidney Street, Health City',
    phone: '+91 98765 43220',
    email: 'dr.amit@example.com',
    available: 'Mon-Sat, 10AM-6PM',
    rating: 4.7,
    consultations: 1100,
    fee: '₹900',
    languages: ['English', 'Hindi']
},
{
    id: 12,
    name: 'Dr. Neha Kulkarni',
    specialty: 'Endocrinologist',
    specialtyKey: 'endocrinologist',
    qualification: 'MBBS, DM (Endocrinology)',
    experience: '9 years',
    hospital: 'Hormone Care Clinic',
    address: '202 Diabetes Road, Med City',
    phone: '+91 98765 43221',
    email: 'dr.neha@example.com',
    available: 'Mon-Fri, 10AM-5PM',
    rating: 4.8,
    consultations: 900,
    fee: '₹1000',
    languages: ['English', 'Hindi', 'Marathi']
},
{
    id: 13,
    name: 'Dr. Ritu Malhotra',
    specialty: 'Oncologist',
    specialtyKey: 'oncologist',
    qualification: 'MBBS, MD (Oncology)',
    experience: '14 years',
    hospital: 'Cancer Care Institute',
    address: '303 Hope Avenue, Care City',
    phone: '+91 98765 43222',
    email: 'dr.ritu@example.com',
    available: 'Mon-Sat, 11AM-6PM',
    rating: 4.9,
    consultations: 1600,
    fee: '₹1200',
    languages: ['English', 'Hindi']
},
{
    id: 14,
    name: 'Dr. Sameer Khan',
    specialty: 'Pulmonologist',
    specialtyKey: 'pulmonologist',
    qualification: 'MBBS, MD (Pulmonology)',
    experience: '10 years',
    hospital: 'Lung Care Center',
    address: '404 Breath Road, City Center',
    phone: '+91 98765 43223',
    email: 'dr.sameer@example.com',
    available: 'Mon-Sat, 10AM-7PM',
    rating: 4.6,
    consultations: 870,
    fee: '₹800',
    languages: ['English', 'Hindi', 'Urdu']
},
{
    id: 15,
    name: 'Dr. Pooja Nair',
    specialty: 'Nephrologist',
    specialtyKey: 'nephrologist',
    qualification: 'MBBS, DM (Nephrology)',
    experience: '13 years',
    hospital: 'Kidney Care Hospital',
    address: '505 Renal Street, Med Town',
    phone: '+91 98765 43224',
    email: 'dr.pooja@example.com',
    available: 'Mon-Fri, 9AM-5PM',
    rating: 4.8,
    consultations: 1400,
    fee: '₹1100',
    languages: ['English', 'Hindi', 'Malayalam']
},
{
    id: 16,
    name: 'Dr. Karan Mehta',
    specialty: 'Gastroenterologist',
    specialtyKey: 'gastroenterologist',
    qualification: 'MBBS, DM (Gastroenterology)',
    experience: '12 years',
    hospital: 'Digestive Health Clinic',
    address: '606 Stomach Lane, Care City',
    phone: '+91 98765 43225',
    email: 'dr.karan@example.com',
    available: 'Mon-Sat, 10AM-6PM',
    rating: 4.7,
    consultations: 1300,
    fee: '₹950',
    languages: ['English', 'Hindi', 'Gujarati']
},
{
    id: 17,
    name: 'Dr. Alok Mishra',
    specialty: 'Neurosurgeon',
    specialtyKey: 'neurosurgeon',
    qualification: 'MBBS, MCh (Neurosurgery)',
    experience: '18 years',
    hospital: 'Neuro Care Institute',
    address: '707 Brain Avenue, Health Hub',
    phone: '+91 98765 43226',
    email: 'dr.alok@example.com',
    available: 'Mon-Fri, 10AM-4PM',
    rating: 4.9,
    consultations: 2000,
    fee: '₹1500',
    languages: ['English', 'Hindi']
},
{
    id: 18,
    name: 'Dr. Shalini Rao',
    specialty: 'Rheumatologist',
    specialtyKey: 'rheumatologist',
    qualification: 'MBBS, MD (Rheumatology)',
    experience: '8 years',
    hospital: 'Joint Care Clinic',
    address: '808 Arthritis Road, Med City',
    phone: '+91 98765 43227',
    email: 'dr.shalini@example.com',
    available: 'Mon-Sat, 11AM-6PM',
    rating: 4.6,
    consultations: 600,
    fee: '₹850',
    languages: ['English', 'Hindi', 'Kannada']
},
{
    id: 19,
    name: 'Dr. Vinod Chatterjee',
    specialty: 'Hematologist',
    specialtyKey: 'hematologist',
    qualification: 'MBBS, DM (Hematology)',
    experience: '15 years',
    hospital: 'Blood Care Center',
    address: '909 Plasma Street, Health City',
    phone: '+91 98765 43228',
    email: 'dr.vinod@example.com',
    available: 'Mon-Fri, 10AM-5PM',
    rating: 4.8,
    consultations: 1250,
    fee: '₹1100',
    languages: ['English', 'Hindi', 'Bengali']
},
{
    id: 20,
    name: 'Dr. Sneha Iyer',
    specialty: 'Dietitian',
    specialtyKey: 'dietitian',
    qualification: 'BSc, MSc (Nutrition)',
    experience: '7 years',
    hospital: 'Healthy Life Clinic',
    address: '111 Nutrition Road, Fit City',
    phone: '+91 98765 43229',
    email: 'dr.sneha@example.com',
    available: 'Mon-Sat, 9AM-6PM',
    rating: 4.5,
    consultations: 780,
    fee: '₹500',
    languages: ['English', 'Hindi', 'Tamil']
},
{
    id: 21,
    name: 'Dr. Harish Bansal',
    specialty: 'Cardiac Surgeon',
    specialtyKey: 'cardiacSurgeon',
    qualification: 'MBBS, MCh (Cardiac Surgery)',
    experience: '20 years',
    hospital: 'Heart Surgery Center',
    address: '222 Bypass Road, Metro City',
    phone: '+91 98765 43230',
    email: 'dr.harish@example.com',
    available: 'Mon-Fri, 10AM-3PM',
    rating: 4.9,
    consultations: 3000,
    fee: '₹2000',
    languages: ['English', 'Hindi']
},
{
    id: 22,
    name: 'Dr. Nikhil Joshi',
    specialty: 'Sports Medicine',
    specialtyKey: 'sportsmedicine',
    qualification: 'MBBS, MD (Sports Medicine)',
    experience: '9 years',
    hospital: 'Sports Injury Clinic',
    address: '333 Athlete Street, Fit Town',
    phone: '+91 98765 43231',
    email: 'dr.nikhil@example.com',
    available: 'Mon-Sat, 10AM-7PM',
    rating: 4.7,
    consultations: 820,
    fee: '₹700',
    languages: ['English', 'Hindi', 'Marathi']
},
{
    id: 23,
    name: 'Dr. Farah Ali',
    specialty: 'Radiologist',
    specialtyKey: 'radiologist',
    qualification: 'MBBS, MD (Radiology)',
    experience: '11 years',
    hospital: 'Imaging Diagnostics Center',
    address: '444 Scan Road, Med City',
    phone: '+91 98765 43232',
    email: 'dr.farah@example.com',
    available: 'Mon-Fri, 10AM-6PM',
    rating: 4.6,
    consultations: 1400,
    fee: '₹900',
    languages: ['English', 'Hindi', 'Urdu']
},
{
    id: 24,
    name: 'Dr. Prakash Deshmukh',
    specialty: 'Anesthesiologist',
    specialtyKey: 'anesthesiologist',
    qualification: 'MBBS, MD (Anesthesia)',
    experience: '17 years',
    hospital: 'Surgical Care Hospital',
    address: '555 Operation Lane, Care City',
    phone: '+91 98765 43233',
    email: 'dr.prakash@example.com',
    available: 'Mon-Sat, 9AM-5PM',
    rating: 4.8,
    consultations: 1900,
    fee: '₹1000',
    languages: ['English', 'Hindi', 'Marathi']
},
{
    id: 25,
    name: 'Dr. Rohan Kapoor',
    specialty: 'Plastic Surgeon',
    specialtyKey: 'plasticsurgeon',
    qualification: 'MBBS, MCh (Plastic Surgery)',
    experience: '10 years',
    hospital: 'Aesthetic Care Center',
    address: '666 Beauty Avenue, Metro City',
    phone: '+91 98765 43234',
    email: 'dr.rohan@example.com',
    available: 'Tue-Sun, 11AM-7PM',
    rating: 4.7,
    consultations: 1050,
    fee: '₹1300',
    languages: ['English', 'Hindi']
}
    ],
    
    init() {
        this.loadDoctors();
    },
    
    loadDoctors() {
        const grid = document.getElementById('doctorsGrid');
        if (!grid) return;
        
        this.displayDoctors(this.doctors);
    },
    
    displayDoctors(doctors) {
        const grid = document.getElementById('doctorsGrid');
        if (!grid) return;
        
        let html = '';
        
        doctors.forEach((doctor, index) => {
            html += `
                <div class="doctor-card" data-specialty="${doctor.specialtyKey}" style="animation-delay: ${index * 0.1}s">
                    <div class="doctor-header">
                        <div class="doctor-avatar">
                            <i class="fas fa-user-md"></i>
                        </div>
                        <h3>${doctor.name}</h3>
                        <p class="doctor-specialty">${doctor.specialty}</p>
                    </div>
                    <div class="doctor-body">
                        <div class="doctor-info">
                            <i class="fas fa-graduation-cap"></i>
                            <span>${doctor.qualification}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-briefcase"></i>
                            <span>${doctor.experience} experience</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-hospital"></i>
                            <span>${doctor.hospital}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${doctor.address}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-phone"></i>
                            <span>${doctor.phone}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-clock"></i>
                            <span>${doctor.available}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-star" style="color: gold;"></i>
                            <span>${doctor.rating} (${doctor.consultations}+ patients)</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-rupee-sign"></i>
                            <span>${doctor.fee}</span>
                        </div>
                        <div class="doctor-info">
                            <i class="fas fa-language"></i>
                            <span>${doctor.languages.join(', ')}</span>
                        </div>
                        <div class="doctor-actions">
                            <button class="doctor-btn call" onclick="callDoctor('${doctor.phone}')">
                                <i class="fas fa-phone-alt"></i> Call
                            </button>
                            <button class="doctor-btn chat" onclick="chatWithDoctor('${doctor.name}')">
                                <i class="fas fa-comment"></i> Chat
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        grid.innerHTML = html;
    },
    
    searchDoctors() {
        const searchTerm = document.getElementById('doctorSearch').value.toLowerCase();
        
        if (searchTerm.length < 2) {
            this.displayDoctors(this.doctors);
            return;
        }
        
        const filtered = this.doctors.filter(doctor => 
            doctor.name.toLowerCase().includes(searchTerm) ||
            doctor.specialty.toLowerCase().includes(searchTerm) ||
            doctor.hospital.toLowerCase().includes(searchTerm)
        );
        this.displayDoctors(filtered);
    },
    
    filterDoctors(category) {
        document.querySelectorAll('#doctorFilters .category-filter').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        if (category === 'all') {
            this.displayDoctors(this.doctors);
        } else {
            const filtered = this.doctors.filter(d => d.specialtyKey === category);
            this.displayDoctors(filtered);
        }
    }
};

// Global functions
window.callDoctor = function(phone) {
    if (confirm(`Call ${phone}?`)) {
        window.location.href = `tel:${phone}`;
    }
};

window.chatWithDoctor = function(doctorName) {
    alert(`Starting chat with ${doctorName}. This feature will be available soon!`);
    changePage('chatbot');
    setTimeout(() => {
        document.getElementById('chatInput').value = `I'd like to consult with ${doctorName}`;
    }, 500);
};

window.searchDoctors = function() {
    DoctorsModule.searchDoctors();
};

window.filterDoctors = function(category) {
    DoctorsModule.filterDoctors(category);
};

// Initialize doctors module
document.addEventListener('DOMContentLoaded', () => {
    window.DoctorsModule = DoctorsModule;
    DoctorsModule.init();
});