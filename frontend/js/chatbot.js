// HealthAware+ AI Chatbot - Complete Multilingual Version with all 6 languages
// Supports: English, Hindi, Telugu, Marathi, Odia, Bengali

'use strict';

// i18n is initialized in i18n.js and assigned to window.i18n immediately.
// Chatbot.init() handles waiting for translations to fully load.
// Symptom keyword map: user phrase → model symptom name (with all 6 languages)
const SYMPTOM_MAP = {
    abdominal_pain: [
        // English
        'abdominal pain', 'stomach ache', 'stomach pain', 'belly pain', 'tummy pain',
        // Hindi
        'पेट दर्द', 'पेट में दर्द', 'पेट दुखना',
        // Telugu
        'కడుపు నొప్పి', 'పొట్ట నొప్పి', 'కడుపులో నొప్పి',
        // Marathi
        'पोटदुखी', 'ओटपोटदुखी', 'पोटात दुखणे',
        // Odia
        'ପେଟ ଯନ୍ତ୍ରଣା', 'ପେଟ ବ୍ୟଥା', 'ପେଟ ଦରଜ',
        // Bengali
        'পেট ব্যথা', 'পেটে ব্যথা', 'পেটের যন্ত্রণা'
    ],
    acidity: [
        // English
        'acidity', 'acid reflux', 'heartburn', 'sour stomach',
        // Hindi
        'एसिडिटी', 'खट्टी डकारें', 'सीने में जलन',
        // Telugu
        'ఆమ్లత్వం', 'యాసిడిటీ', 'గుండెల్లో మంట',
        // Marathi
        'आम्लपित्त', 'ऍसिडीटी', 'छातीत जळजळ',
        // Odia
        'ଏସିଡିଟି', 'ଅମ୍ଳତା', 'ଛାତି ଜ୍ୱାଳା',
        // Bengali
        'অম্বল', 'এসিডিটি', 'বুক জ্বালাপোড়া'
    ],
    anxiety: [
        // English
        'anxiety', 'anxious', 'nervous', 'panic attack',
        // Hindi
        'चिंता', 'बेचैनी', 'घबराहट', 'पैनिक अटैक',
        // Telugu
        'ఆందోళన', 'టెన్షన్', 'భయము', 'పానిక్ అటాక్',
        // Marathi
        'चिंता', 'काळजी', 'टेन्शन', 'पॅनिक अटॅक',
        // Odia
        'ଚିନ୍ତା', 'ଉଦ୍ବେଗ', 'ଟେନସନ', 'ପ୍ୟାନିକ ଆଟାକ୍',
        // Bengali
        'উদ্বেগ', 'চিন্তা', 'টেনশন', 'প্যানিক অ্যাটাক'
    ],
    back_pain: [
        // English
        'back pain', 'backache', 'lower back pain', 'upper back pain',
        // Hindi
        'पीठ दर्द', 'कमर दर्द', 'पीठ में दर्द',
        // Telugu
        'వెన్నునొప్పి', 'నడుమునొప్పి', 'వీపునొప్పి',
        // Marathi
        'पाठदुखी', 'कंबरदुखी', 'पाठीत दुखणे',
        // Odia
        'ପିଠି ଯନ୍ତ୍ରଣା', 'ଅଣ୍ଟା ଯନ୍ତ୍ରଣା', 'ପିଠି ଦରଜ',
        // Bengali
        'পিঠে ব্যথা', 'কোমর ব্যথা', 'পিঠের যন্ত্রণা'
    ],
    blackheads: [
        // English
        'blackheads',
        // Hindi
        'ब्लैकहेड्स', 'मुंहासे',
        // Telugu
        'బ్లాక్ హెడ్స్', 'మొటిమలు',
        // Marathi
        'ब्लॅकहेड्स', 'मुरुम',
        // Odia
        'ବ୍ଲାକହେଡସ୍', 'ବ୍ରଣ',
        // Bengali
        'ব্ল্যাকহেডস', 'ব্রণ'
    ],
    bladder_discomfort: [
        // English
        'bladder discomfort', 'bladder pain',
        // Hindi
        'मूत्राशय बेचैनी', 'मूत्राशय दर्द',
        // Telugu
        'మూత్రాశయం అసౌకర్యం', 'మూత్రాశయం నొప్పి',
        // Marathi
        'मूत्राशय अस्वस्थता', 'मूत्राशय दुखी',
        // Odia
        'ମୂତ୍ରାଶୟ ଅସୁବିଧା', 'ମୂତ୍ରାଶୟ ଯନ୍ତ୍ରଣା',
        // Bengali
        'মূত্রথলির অস্বস্তি', 'মূত্রথলিতে ব্যথা'
    ],
    blister: [
        // English
        'blister', 'blisters',
        // Hindi
        'छाला', 'फफोला',
        // Telugu
        'బొబ్బ', 'పొక్కు',
        // Marathi
        'फोड',
        // Odia
        'ଫୋଟକା',
        // Bengali
        'ফোস্কা'
    ],
    blood_in_sputum: [
        // English
        'blood in sputum', 'coughing blood',
        // Hindi
        'बलगम में खून', 'खून वाली खांसी',
        // Telugu
        'కఫంలో రక్తం', 'రక్తంతో కూడిన దగ్గు',
        // Marathi
        'कफात रक्त', 'रक्तासह खोकला',
        // Odia
        'କଫରେ ରକ୍ତ', 'ରକ୍ତ ସହ କାଶ',
        // Bengali
        'কফে রক্ত', 'রক্তাক্ত কাশি'
    ],
    bloody_stool: [
        // English
        'bloody stool', 'blood in stool', 'rectal bleeding',
        // Hindi
        'मल में खून', 'खूनी दस्त', 'मलद्वार से खून',
        // Telugu
        'మలంలో రక్తం', 'రక్తంతో కూడిన మలం',
        // Marathi
        'मलात रक्त', 'रक्तमय मल',
        // Odia
        'ମଳରେ ରକ୍ତ', 'ରକ୍ତାକ୍ତ ମଳ',
        // Bengali
        'মলে রক্ত', 'রক্তাক্ত মল'
    ],
    blurred_and_distorted_vision: [
        // English
        'blurred vision', 'blurry vision', 'vision problem', 'distorted vision',
        // Hindi
        'धुंधला दिखना', 'आँखों का धुंधलापन',
        // Telugu
        'అస్పష్ట దృష్టి', 'మసక దృష్టి',
        // Marathi
        'अस्पष्ट दृष्टी', 'धूसर दिसणे',
        // Odia
        'ଅସ୍ପଷ୍ଟ ଦୃଷ୍ଟି', 'ଧୂସର ଦେଖାଯିବା',
        // Bengali
        'ঝাপসা দৃষ্টি', 'অস্পষ্ট দেখা'
    ],
    breathlessness: [
        // English
        'breathlessness', 'shortness of breath', 'difficulty breathing', 
        'cant breathe', 'hard to breathe', 'breathing problem',
        // Hindi
        'सांस फूलना', 'सांस लेने में कठिनाई', 'साँस न आना',
        // Telugu
        'ఊపిరి ఆడకపోవడం', 'శ్వాస తీసుకోవడంలో ఇబ్బంది',
        // Marathi
        'श्वास घेण्यास त्रास', 'धाप लागणे',
        // Odia
        'ଶ୍ୱାସ କଷ୍ଟ', 'ନିଶ୍ୱାସ ନେବାରେ ଅସୁବିଧା',
        // Bengali
        'শ্বাসকষ্ট', 'শ্বাস নিতে কষ্ট হওয়া'
    ],
    brittle_nails: [
        // English
        'brittle nails', 'weak nails',
        // Hindi
        'भंगुर नाखून', 'कमजोर नाखून',
        // Telugu
        'పెళుసు గోర్లు', 'బలహీనమైన గోర్లు',
        // Marathi
        'ठिसूळ नखे', 'कमकुवत नखे',
        // Odia
        'ଭଙ୍ଗୁର ନଖ', 'ଦୁର୍ବଳ ନଖ',
        // Bengali
        'ভঙ্গুর নখ', 'দুর্বল নখ'
    ],
    bruising: [
        // English
        'bruising', 'bruise',
        // Hindi
        'खरोंच', 'चोट',
        // Telugu
        'గాయాలు', 'దెబ్బ',
        // Marathi
        'जखम',
        // Odia
        'କ୍ଷତ', 'ଆଘାତ',
        // Bengali
        'ক্ষত', 'আঘাত'
    ],
    burning_micturition: [
        // English
        'burning urination', 'burning when urinating', 'burning pee',
        // Hindi
        'पेशाब में जलन', 'जलन के साथ पेशाब',
        // Telugu
        'మూత్ర విసర్జనలో మంట', 'మంటతో కూడిన మూత్రం',
        // Marathi
        'मूत्रात जळजळ', 'जळजळ होऊन लघवी होणे',
        // Odia
        'ମୂତ୍ର ଜ୍ୱାଳା', 'ଜ୍ୱାଳା ସହ ମୂତ୍ର',
        // Bengali
        'প্রস্রাবে জ্বালা', 'জ্বালাপোড়া সহ প্রস্রাব'
    ],
    chest_pain: [
        // English
        'chest pain', 'chest tightness', 'chest pressure', 'chest ache',
        // Hindi
        'सीने में दर्द', 'छाती में दर्द', 'सीने में जकड़न',
        // Telugu
        'ఛాతీ నొప్పి', 'గుండెల్లో నొప్పి',
        // Marathi
        'छातीत दुखणे', 'वक्षस्थळ दुखी',
        // Odia
        'ଛାତି ଯନ୍ତ୍ରଣା', 'ବକ୍ଷସ୍ଥଳ ଯନ୍ତ୍ରଣା',
        // Bengali
        'বুকে ব্যথা', 'বক্ষস্থলে ব্যথা'
    ],
    chills: [
        // English
        'chills', 'shivering', 'feel cold', 'body chills',
        // Hindi
        'ठंड लगना', 'कंपकंपी', 'सर्दी लगना',
        // Telugu
        'చలి', 'వణుకు', 'చలిగా అనిపించడం',
        // Marathi
        'थंडी वाजणे', 'कापरे येणे',
        // Odia
        'ଥଣ୍ଡା ଲାଗିବା', 'କମ୍ପନ',
        // Bengali
        'ঠাণ্ডা লাগা', 'কাঁপুনি'
    ],
    cold_hands_and_feets: [
        // English
        'cold hands', 'cold feet',
        // Hindi
        'ठंडे हाथ', 'ठंडे पैर',
        // Telugu
        'చల్లని చేతులు', 'చల్లని పాదాలు',
        // Marathi
        'थंड हात', 'थंड पाय',
        // Odia
        'ଥଣ୍ଡା ହାତ', 'ଥଣ୍ଡା ଗୋଡ',
        // Bengali
        'ঠান্ডা হাত', 'ঠান্ডা পা'
    ],
    coma: [
        // English
        'coma', 'unconscious', 'unresponsive',
        // Hindi
        'कोमा', 'बेहोश', 'अचेत',
        // Telugu
        'కోమా', 'స్పృహ తప్పడం', 'స్పందించకపోవడం',
        // Marathi
        'कोमा', 'बेशुद्ध', 'प्रतिसाद न देणे',
        // Odia
        'କୋମା', 'ଅଚେତ', 'ପ୍ରତିକ୍ରିୟାହୀନ',
        // Bengali
        'কোমা', 'অচেতন', 'সাড়াহীন'
    ],
    congestion: [
        // English
        'congestion', 'blocked nose', 'stuffy nose', 'nasal congestion',
        // Hindi
        'नाक बंद', 'नाक का जाम', 'नाक में रुकावट',
        // Telugu
        'ముక్కు దిబ్బడ', 'ముక్కు మూసుకుపోవడం',
        // Marathi
        'नाक बंद होणे', 'नाकात रुकावट',
        // Odia
        'ନାକ ବନ୍ଦ', 'ନାକ ଅଟକ',
        // Bengali
        'নাক বন্ধ', 'নাকের ভিড়'
    ],
    constipation: [
        // English
        'constipation', 'constipated', 'no bowel movement',
        // Hindi
        'कब्ज', 'कब्जियत',
        // Telugu
        'మలబద్ధకం',
        // Marathi
        'बद्धकोष्ठता',
        // Odia
        'କୋଷ୍ଠକାଠିନ୍ୟ',
        // Bengali
        'কোষ্ঠকাঠিন্য'
    ],
    continuous_feel_of_urine: [
        // English
        'frequent urination urge', 'urgency to urinate',
        // Hindi
        'बार-बार पेशाब आना', 'पेशाब की तीव्र इच्छा',
        // Telugu
        'తరచుగా మూత్ర విసర్జన', 'మూత్ర విసర్జనకు తొందర',
        // Marathi
        'वारंवार लघवी होणे', 'लघवीची निकड',
        // Odia
        'ବାରମ୍ବାର ପରିସ୍ରା', 'ପରିସ୍ରା ତୀବ୍ର ଇଚ୍ଛା',
        // Bengali
        'ঘন ঘন প্রস্রাব', 'প্রস্রাবের তাড়না'
    ],
    continuous_sneezing: [
        // English
        'continuous sneezing', 'sneezing', 'sneezing a lot',
        // Hindi
        'लगातार छींक आना', 'बहुत ज्यादा छींक',
        // Telugu
        'నిరంతర తుమ్ములు', 'ఎక్కువగా తుమ్మడం',
        // Marathi
        'सतत शिंका येणे', 'खूप शिंका येणे',
        // Odia
        'ନିରନ୍ତର ଛିଙ୍କ', 'ବହୁତ ଛିଙ୍କ',
        // Bengali
        'ক্রমাগত হাঁচি', 'অনেক হাঁচি'
    ],
    cough: [
        // English
        'cough', 'coughing', 'dry cough', 'wet cough',
        // Hindi
        'खांसी', 'सूखी खांसी', 'गीली खांसी',
        // Telugu
        'దగ్గు', 'పొడి దగ్గు', 'తడి దగ్గు',
        // Marathi
        'खोकला', 'कोरडा खोकला', 'ओला खोकला',
        // Odia
        'କାଶ', 'ଶୁଖିଲା କାଶ', 'ଓଦା କାଶ',
        // Bengali
        'কাশি', 'শুকনো কাশি', 'ভিজা কাশি'
    ],
    cramps: [
        // English
        'cramps', 'muscle cramps', 'stomach cramps',
        // Hindi
        'ऐंठन', 'मांसपेशियों में ऐंठन', 'पेट में ऐंठन',
        // Telugu
        'తిమ్మిర్లు', 'కండరాల తిమ్మిర్లు', 'కడుపులో తిమ్మిర్లు',
        // Marathi
        'क्रॅम्प्स', 'स्नायू आकुंचन', 'पोटात आकुंचन',
        // Odia
        'କ୍ରାମ୍ପ', 'ମାଂସପେଶୀ ସଂକୋଚନ', 'ପେଟ ସଂକୋଚନ',
        // Bengali
        'ক্র্যাম্প', 'পেশী সংকোচন', 'পেটের ক্র্যাম্প'
    ],
    dark_urine: [
        // English
        'dark urine', 'brown urine',
        // Hindi
        'गहरा पेशाब', 'भूरा पेशाब',
        // Telugu
        'ముదురు మూత్రం', 'గోధుమ రంగు మూత్రం',
        // Marathi
        'गडद मूत्र', 'तपकिरी मूत्र',
        // Odia
        'ଗାଢ଼ ମୂତ୍ର', 'ବାଦାମୀ ମୂତ୍ର',
        // Bengali
        'গাঢ় প্রস্রাব', 'বাদামী প্রস্রাব'
    ],
    dehydration: [
        // English
        'dehydration', 'dehydrated', 'very thirsty',
        // Hindi
        'निर्जलीकरण', 'डिहाइड्रेशन', 'बहुत प्यास',
        // Telugu
        'నిర్జలీకరణం', 'చాలా దాహం',
        // Marathi
        'निर्जलीकरण', 'तहान लागणे',
        // Odia
        'ନିର୍ଜଳୀକରଣ', 'ଅତ୍ୟଧିକ ତୃଷ୍ଣା',
        // Bengali
        'নির্জলীকরণ', 'অতিরিক্ত তৃষ্ণা'
    ],
    depression: [
        // English
        'depression', 'depressed', 'very sad', 'hopeless',
        // Hindi
        'अवसाद', 'डिप्रेशन', 'उदास', 'निराश',
        // Telugu
        'డిప్రెషన్', 'నిరాశ', 'చాలా బాధ',
        // Marathi
        'औदासीन्य', 'डिप्रेशन', 'दुःखी',
        // Odia
        'ଅବସାଦ', 'ଡିପ୍ରେସନ', 'ଦୁଃଖ',
        // Bengali
        'বিষণ্নতা', 'ডিপ্রেশন', 'দুঃখ'
    ],
    diarrhoea: [
        // English
        'diarrhoea', 'diarrhea', 'loose stools', 'loose motion', 'watery stool',
        // Hindi
        'दस्त', 'डायरिया', 'पतला मल',
        // Telugu
        'విరేచనాలు', 'డయేరియా',
        // Marathi
        'जुलाब', 'डायरिया',
        // Odia
        'ଝାଡ଼ା', 'ଡାଇରିଆ',
        // Bengali
        'ডায়রিয়া', 'পাতলা পায়খানা'
    ],
    dizziness: [
        // English
        'dizziness', 'dizzy', 'lightheaded', 'head spinning',
        // Hindi
        'चक्कर', 'चक्कर आना',
        // Telugu
        'తల తిరగడం', 'వెర్టిగో',
        // Marathi
        'चक्कर येणे',
        // Odia
        'ମୁଣ୍ଡ ଘୂରା',
        // Bengali
        'মাথা ঘোরা'
    ],
    fatigue: [
        // English
        'fatigue', 'tired', 'exhausted', 'weakness', 'weak', 'low energy', 'always tired',
        // Hindi
        'थकान', 'कमजोरी', 'ऊर्जा की कमी', 'हमेशा थकान',
        // Telugu
        'అలసట', 'బలహీనత', 'శక్తి లేకపోవడం',
        // Marathi
        'थकवा', 'कमजोरी', 'ऊर्जा अभाव',
        // Odia
        'ଥକାପଣ', 'ଦୁର୍ବଳତା', 'ଶକ୍ତି ଅଭାବ',
        // Bengali
        'ক্লান্তি', 'দুর্বলতা', 'শক্তির অভাব'
    ],
    fever: [
        // English
        'fever', 'high temperature', 'temperature',
        // Hindi
        'बुखार', 'ताप',
        // Telugu
        'జ్వరం',
        // Marathi
        'ताप',
        // Odia
        'ଜ୍ୱର',
        // Bengali
        'জ্বর'
    ],
    headache: [
        // English
        'headache', 'head pain', 'head ache',
        // Hindi
        'सिरदर्द', 'सिर में दर्द',
        // Telugu
        'తలనొప్పి',
        // Marathi
        'डोकेदुखी',
        // Odia
        'ମୁଣ୍ଡ ବିନ୍ଧା',
        // Bengali
        'মাথাব্যথা'
    ],
    high_fever: [
        // English
        'high fever', 'very high temperature', 'severe fever', 'burning fever',
        // Hindi
        'तेज बुखार', 'अधिक तापमान',
        // Telugu
        'అధిక జ్వరం', 'తీవ్రమైన జ్వరం',
        // Marathi
        'तीव्र ताप', 'जास्त ताप',
        // Odia
        'ଉଚ୍ଚ ଜ୍ୱର', 'ତୀବ୍ର ଜ୍ୱର',
        // Bengali
        'উচ্চ জ্বর', 'তীব্র জ্বর'
    ],
    itching: [
        // English
        'itching', 'itch', 'itchy', 'itchy skin',
        // Hindi
        'खुजली',
        // Telugu
        'దురద',
        // Marathi
        'खाज सुटणे',
        // Odia
        'ଗଲୁ',
        // Bengali
        'চুলকানি'
    ],
    joint_pain: [
        // English
        'joint pain', 'joint ache', 'achy joints', 'sore joints',
        // Hindi
        'जोड़ों का दर्द', 'जोड़ों में दर्द',
        // Telugu
        'కీళ్ల నొప్పి', 'కీళ్ల వేదన',
        // Marathi
        'सांधेदुखी',
        // Odia
        'ଗଣ୍ଠି ଯନ୍ତ୍ରଣା',
        // Bengali
        'গাঁটে ব্যথা', 'জয়েন্টে ব্যথা'
    ],
    mild_fever: [
        // English
        'mild fever', 'low grade fever', 'slight fever',
        // Hindi
        'हल्का बुखार',
        // Telugu
        'తేలికపాటి జ్వరం',
        // Marathi
        'सौम्य ताप',
        // Odia
        'ସାମାନ୍ୟ ଜ୍ୱର',
        // Bengali
        'হালকা জ্বর'
    ],
    nausea: [
        // English
        'nausea', 'nauseous', 'feel sick', 'queasy',
        // Hindi
        'मतली', 'जी मिचलाना',
        // Telugu
        'వికారం', 'ఒంట్లో బాలేదు',
        // Marathi
        'मळमळ',
        // Odia
        'ବାନ୍ତି ଲାଗିବା',
        // Bengali
        'বমি বমি ভাব', 'গা গোলানো'
    ],
    skin_rash: [
        // English
        'skin rash', 'rash', 'rashes',
        // Hindi
        'त्वचा पर चकत्ते', 'दाने',
        // Telugu
        'చర్మంపై దద్దుర్లు', 'చర్మంపై దద్దురు',
        // Marathi
        'त्वचेवर पुरळ',
        // Odia
        'ଚର୍ମରେ ଦାଗ',
        // Bengali
        'ত্বকে ফুসকুড়ি', 'র্যাশ'
    ],
    vomiting: [
        // English
        'vomiting', 'vomit', 'throwing up', 'puking',
        // Hindi
        'उल्टी', 'वमन',
        // Telugu
        'వాంతులు', 'వాంతి',
        // Marathi
        'उलटी',
        // Odia
        'ବାନ୍ତି',
        // Bengali
        'বমি'
    ]
};

// Build reverse index for faster lookup
const PHRASE_INDEX = [];
for (const [symptom, phrases] of Object.entries(SYMPTOM_MAP)) {
    for (const phrase of phrases) {
        PHRASE_INDEX.push([phrase.toLowerCase(), symptom]);
    }
}
// Sort by length (longest first) to match more specific phrases first
PHRASE_INDEX.sort((a, b) => b[0].length - a[0].length);

// Emergency trigger words in multiple languages
const EMERGENCIES = [
    // English
    'chest pain', 'heart attack', 'stroke', 'not breathing', 
    'cant breathe', 'unconscious', 'severe bleeding', 'choking', 
    'poisoning', 'suicide', 'seizure',
    
    // Hindi
    'सीने में दर्द', 'हार्ट अटैक', 'दिल का दौरा', 'स्ट्रोक', 
    'सांस नहीं आ रही', 'बेहोश', 'खून बह रहा', 'गला घुटना',
    'जहर', 'आत्महत्या', 'दौरा',
    
    // Telugu
    'ఛాతీ నొప్పి', 'గుండెపోటు', 'స్ట్రోక్', 'ఊపిరి ఆడకపోవడం',
    'స్పృహ తప్పడం', 'తీవ్ర రక్తస్రావం', 'ఉక్కిరిబిక్కిరి', 'విషం',
    'ఆత్మహత్య', 'మూర్ఛ',
    
    // Marathi
    'छातीत दुखणे', 'हृदयविकाराचा झटका', 'स्ट्रोक', 'श्वास न येणे',
    'बेशुद्ध', 'तीव्र रक्तस्राव', 'गुदमरणे', 'विषबाधा',
    'आत्महत्या', 'अपस्मार',
    
    // Odia
    'ଛାତି ଯନ୍ତ୍ରଣା', 'ହୃଦ୍ଘାତ', 'ସ୍ଟ୍ରୋକ୍', 'ନିଶ୍ୱାସ ବନ୍ଦ',
    'ଅଚେତ', 'ତୀବ୍ର ରକ୍ତସ୍ରାବ', 'ଶ୍ୱାସରୁଦ୍ଧ', 'ବିଷ',
    'ଆତ୍ମହତ୍ୟା', 'ବାତ',
    
    // Bengali
    'বুকে ব্যথা', 'হার্ট অ্যাটাক', 'স্ট্রোক', 'শ্বাস বন্ধ',
    'অচেতন', 'তীব্র রক্তপাত', 'শ্বাসরোধ', 'বিষ',
    'আত্মহত্যা', 'খিঁচুনি'
];

// Translation keys for all languages
const TRANSLATIONS = {
    // English
    en: {
        ml: {
            title: 'ML DISEASE PREDICTION',
            predicted: 'Predicted Disease:',
            confidence: 'Confidence:',
            about: 'About this disease:',
            precautions: 'Recommended Precautions:',
            top: 'Top Possibilities:',
            symptoms: 'Symptoms analyzed:',
            disclaimer: '⚠️ DISCLAIMER: This is an AI prediction, not a medical diagnosis. Please consult a qualified doctor.',
            high: 'High',
            moderate: 'Moderate',
            low: 'Low'
        },
        chatbot: {
            welcome: '👋 Hello! I am your AI Health Assistant.\n\nI use a trained ML model (97.6% accuracy, 41 diseases) to predict diseases from your symptoms.\n\n**How to use:**\n• Describe symptoms: "I have fever, headache and body ache"\n• Ask about disease: "What is malaria?"\n• Get first aid: "First aid for burns"\n\nWhat symptoms are you experiencing?',
            thinking: 'Analyzing symptoms with ML model...',
            offline: 'SYMPTOM ANALYSIS (Offline Mode)',
            possible: 'Possible:',
            advice: 'Advice:',
            note: '💡 Note: Start Python ML API for 97.6% accurate predictions. Run: `python predict_api.py` in the ml-model folder',
            advice_fever_1: 'Rest and drink plenty of fluids',
            advice_fever_2: 'Take paracetamol for fever above 38.5°C',
            advice_fever_3: 'See a doctor if fever lasts more than 3 days',
            advice_fever_4: 'Get blood test to rule out dengue/typhoid',
            advice_resp_1: 'See a doctor promptly',
            advice_resp_2: 'Avoid cold air and smoke',
            advice_resp_3: 'Monitor breathing difficulty',
            advice_gi_1: 'Drink ORS to stay hydrated',
            advice_gi_2: 'Eat light foods - rice, banana, toast',
            advice_gi_3: 'See doctor if lasting more than 2 days',
            advice_joint_1: 'Rest the affected area',
            advice_joint_2: 'Apply ice or heat as comfortable',
            advice_joint_3: 'See doctor for persistent joint pain',
            advice_head_1: 'Rest in a dark quiet room',
            advice_head_2: 'Stay hydrated',
            advice_head_3: 'See doctor if severe or recurring',
            advice_skin_1: 'Keep skin clean and dry',
            advice_skin_2: 'Avoid scratching',
            advice_skin_3: 'See dermatologist if persistent',
            advice_default_0: 'Based on your symptoms, please consult a doctor for accurate diagnosis.',
            advice_default_label: 'General advice:',
            advice_default_1: 'Rest and stay hydrated',
            advice_default_2: 'Monitor your symptoms',
            advice_default_3: 'See a doctor if symptoms worsen',
            advice_cardiac_1: 'Sit down and stay calm',
            advice_cardiac_2: 'Loosen tight clothing',
            advice_cardiac_3: 'If unconscious - start CPR',
            advice_cardiac_sitting: 'Have person sit or lie down',
            advice_cardiac_cpr: 'If unconscious and not breathing - start CPR',
            advice_seizure_1: 'Clear area around the person',
            advice_seizure_2: 'Do NOT hold them down',
            advice_seizure_3: 'Do NOT put anything in mouth',
            advice_seizure_4: 'Call 102 if lasts more than 5 minutes',
            default: '🤖 **I can help you with:**\n\n1️⃣ **Symptom Analysis** (ML prediction)\n   Example: "I have fever, headache and body ache"\n\n2️⃣ **Disease Information**\n   Example: "What is malaria?"\n\n3️⃣ **First Aid**\n   Example: "First aid for burns"\n\n4️⃣ **Emergency Help**\n   Always available for emergencies\n\nDescribe your symptoms and I will predict possible diseases!'
        },
        emergency: {
            title: '🚨 EMERGENCY DETECTED',
            heart: '🫀 Possible Heart Attack:',
            stroke: '🧠 Possible Stroke - Remember FAST:',
            seizure: '⚡ Seizure Response:',
            call: '📞 Call ambulance: 102 NOW',
            while_waiting: 'While waiting:',
            fast_face: '• **F**ace drooping?',
            fast_arm: '• **A**rm weakness?',
            fast_speech: '• **S**peech slurred?',
            fast_time: '• **T**ime to call 102 NOW',
            crisis: '🆘 Crisis Support:',
            numbers: '📞 Emergency Numbers:',
            ambulance: 'Ambulance: 102',
            police: 'Police: 100',
            fire: 'Fire: 101',
            poison: 'Poison Control: 1066',
            icall: 'iCall: 9152987821',
            vandrevala: 'Vandrevala Foundation: 1860-2662-345 (24/7)',
            stay: 'Stay with the person',
            do_not_delay: '⚠️ Do not delay - call for help immediately.'
        },
        firstaid: {
            burns: '🔥 **First Aid for Burns:**\n\n1. Cool under running water for 10-15 minutes\n2. Cover with clean bandage\n3. Do NOT use ice, butter or toothpaste\n4. Do NOT burst blisters\n5. See doctor for severe burns',
            bleeding: '🩸 **First Aid for Bleeding:**\n\n1. Apply direct pressure with clean cloth\n2. Elevate wound above heart level\n3. Keep pressing - do not remove cloth\n4. Seek help for deep wounds',
            choking: '🆘 **First Aid for Choking:**\n\n1. Ask "Are you choking?"\n2. Give 5 firm back blows between shoulder blades\n3. Then 5 abdominal thrusts (Heimlich maneuver)\n4. Call **102** if not relieved',
            fracture: '🦴 **First Aid for Fracture:**\n\n1. Do NOT try to straighten the bone\n2. Immobilize with splint or padding\n3. Apply ice wrapped in cloth\n4. Seek medical help immediately',
            snake: '🐍 **First Aid for Snake Bite:**\n\n1. Keep person still and calm\n2. Immobilize the bitten limb below heart level\n3. Do NOT cut wound or suck venom\n4. Do NOT apply tourniquet\n5. Rush to hospital - call **102**',
            help: 'I can help with first aid for:\n• Burns\n• Bleeding/Cuts\n• Choking\n• Fractures\n• Snake Bite\n• Poisoning\n\nAsk: "First aid for burns" or "What to do for choking"'
        },
        diseases: {
            diabetes: '🩸 **Diabetes**\n\nDiabetes is a chronic condition where blood sugar is too high. Symptoms include frequent urination, excessive thirst, fatigue, and blurred vision. Managed with diet, exercise, and medication.',
            malaria: '🦟 **Malaria**\n\nMalaria is a mosquito-borne disease caused by Plasmodium parasites. Symptoms: high fever with chills, sweating, headache, muscle pain. Treated with antimalarial drugs.',
            dengue: '🦟 **Dengue**\n\nDengue is a mosquito-transmitted viral infection. Symptoms: sudden high fever, severe headache, pain behind eyes, joint pain, skin rash. Supportive care - rest, fluids, paracetamol.',
            typhoid: '🦠 **Typhoid**\n\nTyphoid fever is a bacterial infection from contaminated food or water. Symptoms: sustained fever, headache, stomach pain, weakness. Treated with antibiotics.',
            tuberculosis: '🫁 **Tuberculosis (TB)**\n\nTuberculosis is a bacterial lung infection. Symptoms: persistent cough for 3+ weeks, coughing blood, chest pain, weight loss, night sweats. Long-course antibiotic treatment.',
            pneumonia: '🫁 **Pneumonia**\n\nPneumonia is a lung infection where air sacs fill with fluid. Symptoms: cough with phlegm, fever, chills, breathlessness, chest pain. Treated with antibiotics.',
            asthma: '🫁 **Asthma**\n\nAsthma is a chronic lung disease with airway inflammation. Symptoms: wheezing, breathlessness, chest tightness, cough especially at night. Managed with inhalers.',
            hypertension: '❤️ **Hypertension**\n\nHigh blood pressure - often no symptoms but increases risk of heart attack and stroke. Regular monitoring and managed with lifestyle changes and medications.',
            jaundice: '💛 **Jaundice**\n\nJaundice causes yellowing of skin and eyes due to excess bilirubin. Can indicate liver disease, hepatitis, or bile duct issues. Needs medical evaluation.',
            aids: '🩺 **AIDS**\n\nAIDS is caused by HIV attacking the immune system. Spread via blood, sexual contact, breastfeeding. Managed with antiretroviral therapy (ART) - no cure but treatable.',
            covid: '🦠 **COVID-19**\n\nCOVID-19 is a viral respiratory illness. Symptoms: fever, cough, shortness of breath, loss of taste/smell. Prevention: vaccines, masks, social distancing.',
            flu: '🤒 **Influenza (Flu)**\n\nFlu is a viral respiratory infection. Symptoms: sudden fever, body aches, fatigue, cough. Annual vaccine recommended. Rest and fluids for recovery.',
            consult: '\n\n⚠️ Always consult a doctor for proper diagnosis and treatment.',
            help: 'I have information about:\n• Diabetes\n• Malaria\n• Dengue\n• Typhoid\n• Tuberculosis\n• Pneumonia\n• Asthma\n• Hypertension\n• Jaundice\n• AIDS\n• COVID-19\n• Flu\n\nAsk: "What is dengue?" or "Tell me about diabetes"'
        },
        symptoms: {
            abdominal_pain: 'abdominal pain',
            acidity: 'acidity',
            anxiety: 'anxiety',
            back_pain: 'back pain',
            blackheads: 'blackheads',
            bladder_discomfort: 'bladder discomfort',
            blister: 'blister',
            blood_in_sputum: 'blood in sputum',
            bloody_stool: 'bloody stool',
            blurred_and_distorted_vision: 'blurred vision',
            breathlessness: 'breathlessness',
            brittle_nails: 'brittle nails',
            bruising: 'bruising',
            burning_micturition: 'burning urination',
            chest_pain: 'chest pain',
            chills: 'chills',
            cold_hands_and_feets: 'cold hands and feet',
            coma: 'coma',
            congestion: 'congestion',
            constipation: 'constipation',
            continuous_feel_of_urine: 'frequent urination',
            continuous_sneezing: 'continuous sneezing',
            cough: 'cough',
            cramps: 'cramps',
            dark_urine: 'dark urine',
            dehydration: 'dehydration',
            depression: 'depression',
            diarrhoea: 'diarrhoea',
            dizziness: 'dizziness',
            fatigue: 'fatigue',
            fever: 'fever',
            headache: 'headache',
            high_fever: 'high fever',
            itching: 'itching',
            joint_pain: 'joint pain',
            mild_fever: 'mild fever',
            nausea: 'nausea',
            skin_rash: 'skin rash',
            vomiting: 'vomiting'
        }
    },
    
    // Hindi
    hi: {
        ml: {
            title: 'एमएल रोग भविष्यवाणी',
            predicted: 'अनुमानित रोग:',
            confidence: 'विश्वास स्तर:',
            about: 'इस रोग के बारे में:',
            precautions: 'अनुशंसित सावधानियां:',
            top: 'संभावित रोग:',
            symptoms: 'विश्लेषित लक्षण:',
            disclaimer: '⚠️ अस्वीकरण: यह एक एआई भविष्यवाणी है, चिकित्सा निदान नहीं। कृपया योग्य डॉक्टर से सलाह लें।',
            high: 'उच्च',
            moderate: 'मध्यम',
            low: 'निम्न'
        },
        chatbot: {
            welcome: '👋 नमस्ते! मैं आपका एआई स्वास्थ्य सहायक हूं।\n\nमैं आपके लक्षणों से रोगों की भविष्यवाणी करने के लिए प्रशिक्षित एमएल मॉडल (97.6% सटीकता, 41 रोग) का उपयोग करता हूं।\n\n**उपयोग कैसे करें:**\n• लक्षण बताएं: "मुझे बुखार, सिरदर्द और शरीर में दर्द है"\n• रोग के बारे में पूछें: "मलेरिया क्या है?"\n• प्राथमिक चिकित्सा प्राप्त करें: "जलने पर प्राथमिक उपचार"\n\nआप कौन से लक्षण अनुभव कर रहे हैं?',
            thinking: 'एमएल मॉडल के साथ लक्षणों का विश्लेषण किया जा रहा है...',
            offline: 'लक्षण विश्लेषण (ऑफलाइन मोड)',
            possible: 'संभावित:',
            advice: 'सलाह:',
            note: '💡 नोट: 97.6% सटीक भविष्यवाणियों के लिए पायथन एमएल एपीआई शुरू करें।',
            advice_fever_1: 'आराम करें और खूब पानी पिएं',
            advice_fever_2: '38.5°C से अधिक बुखार के लिए पेरासिटामोल लें',
            advice_fever_3: 'यदि बुखार 3 दिन से अधिक रहे तो डॉक्टर से मिलें',
            advice_fever_4: 'डेंगू/टाइफाइड से बचाव के लिए रक्त परीक्षण करवाएं',
            advice_resp_1: 'तुरंत डॉक्टर से मिलें',
            advice_resp_2: 'ठंडी हवा और धुएं से बचें',
            advice_resp_3: 'सांस लेने में कठिनाई की निगरानी करें',
            advice_gi_1: 'हाइड्रेटेड रहने के लिए ORS पिएं',
            advice_gi_2: 'हल्का खाना खाएं - चावल, केला, टोस्ट',
            advice_gi_3: 'यदि 2 दिन से अधिक रहे तो डॉक्टर से मिलें',
            advice_joint_1: 'प्रभावित क्षेत्र को आराम दें',
            advice_joint_2: 'आरामदायक तरीके से बर्फ या गर्मी लगाएं',
            advice_joint_3: 'लगातार जोड़ों के दर्द के लिए डॉक्टर से मिलें',
            advice_head_1: 'अंधेरे शांत कमरे में आराम करें',
            advice_head_2: 'हाइड्रेटेड रहें',
            advice_head_3: 'गंभीर या बार-बार होने पर डॉक्टर से मिलें',
            advice_skin_1: 'त्वचा को साफ और सूखा रखें',
            advice_skin_2: 'खुजलाने से बचें',
            advice_skin_3: 'लगातार समस्या के लिए त्वचा विशेषज्ञ से मिलें',
            advice_default_0: 'आपके लक्षणों के आधार पर, सटीक निदान के लिए डॉक्टर से मिलें।',
            advice_default_label: 'सामान्य सलाह:',
            advice_default_1: 'आराम करें और हाइड्रेटेड रहें',
            advice_default_2: 'अपने लक्षणों पर नज़र रखें',
            advice_default_3: 'यदि लक्षण बिगड़ें तो डॉक्टर से मिलें',
            advice_cardiac_1: 'बैठ जाएं और शांत रहें',
            advice_cardiac_2: 'तंग कपड़े ढीले करें',
            advice_cardiac_3: 'यदि बेहोश हों - CPR शुरू करें',
            advice_cardiac_sitting: 'व्यक्ति को बैठा या लेटा दें',
            advice_cardiac_cpr: 'यदि बेहोश और सांस न ले - CPR शुरू करें',
            advice_seizure_1: 'व्यक्ति के आसपास की जगह साफ करें',
            advice_seizure_2: 'उन्हें पकड़ें नहीं',
            advice_seizure_3: 'मुंह में कुछ न डालें',
            advice_seizure_4: '5 मिनट से अधिक रहने पर 102 कॉल करें',
            default: '🤖 **मैं आपकी मदद कर सकता हूं:**\n\n1️⃣ **लक्षण विश्लेषण** (एमएल भविष्यवाणी)\n   उदाहरण: "मुझे बुखार, सिरदर्द और शरीर में दर्द है"\n\n2️⃣ **रोग जानकारी**\n   उदाहरण: "मलेरिया क्या है?"\n\n3️⃣ **प्राथमिक चिकित्सा**\n   उदाहरण: "जलने पर प्राथमिक उपचार"\n\n4️⃣ **आपातकालीन सहायता**\n   हमेशा उपलब्ध\n\nअपने लक्षण बताएं और मैं संभावित रोगों की भविष्यवाणी करूंगा!'
        },
        emergency: {
            title: '🚨 आपातकालीन स्थिति',
            heart: '🫀 संभावित हार्ट अटैक:',
            stroke: '🧠 संभावित स्ट्रोक - FAST याद रखें:',
            seizure: '⚡ दौरे पर प्रतिक्रिया:',
            call: '📞 एम्बुलेंस कॉल करें: 102 अभी',
            while_waiting: 'इंतजार करते समय:',
            fast_face: '• **F** चेहरा झुका हुआ?',
            fast_arm: '• **A** हाथ कमजोर?',
            fast_speech: '• **S** वाणी लड़खड़ा रही?',
            fast_time: '• **T** समय 102 कॉल करने का',
            crisis: '🆘 संकट सहायता:',
            numbers: '📞 आपातकालीन नंबर:',
            ambulance: 'एम्बुलेंस: 102',
            police: 'पुलिस: 100',
            fire: 'अग्निशमन: 101',
            poison: 'विष नियंत्रण: 1066',
            icall: 'आईकॉल: 9152987821',
            vandrevala: 'वंद्रेवाला फाउंडेशन: 1860-2662-345 (24/7)',
            stay: 'व्यक्ति के साथ रहें',
            do_not_delay: '⚠️ देरी न करें - तुरंत मदद बुलाएं।'
        },
        firstaid: {
            burns: '🔥 **जलने पर प्राथमिक उपचार:**\n\n1. 10-15 मिनट बहते पानी के नीचे ठंडा करें\n2. साफ पट्टी से ढकें\n3. बर्फ, मक्खन या टूथपेस्ट का उपयोग न करें\n4. फफोले न फोड़ें\n5. गंभीर जलन पर डॉक्टर देखें',
            bleeding: '🩸 **रक्तस्राव पर प्राथमिक उपचार:**\n\n1. साफ कपड़े से सीधा दबाव डालें\n2. घाव को हृदय स्तर से ऊपर उठाएं\n3. दबाव बनाए रखें - कपड़ा न हटाएं\n4. गहरे घावों के लिए चिकित्सा सहायता लें',
            choking: '🆘 **दम घुटने पर प्राथमिक उपचार:**\n\n1. पूछें "क्या आपका दम घुट रहा है?"\n2. कंधे के ब्लेड के बीच 5 जोरदार थपकी दें\n3. फिर 5 पेट पर दबाव (हाइमलिक विधि)\n4. राहत न मिलने पर **102** कॉल करें',
            fracture: '🦴 **फ्रैक्चर पर प्राथमिक उपचार:**\n\n1. हड्डी सीधी करने की कोशिश न करें\n2. स्प्लिंट या पैडिंग से स्थिर करें\n3. कपड़े में लपेटकर बर्फ लगाएं\n4. तुरंत चिकित्सा सहायता लें',
            snake: '🐍 **सांप काटने पर प्राथमिक उपचार:**\n\n1. व्यक्ति को शांत और स्थिर रखें\n2. काटे गए अंग को हृदय स्तर से नीचे स्थिर करें\n3. घाव न काटें और न ही जहर चूसें\n4. टूर्निकेट न लगाएं\n5. अस्पताल ले जाएं - **102** कॉल करें',
            help: 'मैं प्राथमिक चिकित्सा के लिए मदद कर सकता हूं:\n• जलन\n• रक्तस्राव/कट\n• दम घुटना\n• फ्रैक्चर\n• सांप काटना\n• विषाक्तता\n\nपूछें: "जलने पर प्राथमिक उपचार" या "दम घुटने पर क्या करें"'
        },
        diseases: {
            diabetes: '🩸 **डायबिटीज**\n\nडायबिटीज एक पुरानी स्थिति है जहां रक्त शर्करा बहुत अधिक होती है। लक्षण: बार-बार पेशाब आना, अत्यधिक प्यास, थकान, धुंधली दृष्टि। आहार, व्यायाम और दवा से प्रबंधित किया जाता है।',
            malaria: '🦟 **मलेरिया**\n\nमलेरिया प्लास्मोडियम परजीवी के कारण होने वाली मच्छर जनित बीमारी है। लक्षण: ठंड लगकर तेज बुखार आना, पसीना, सिरदर्द, मांसपेशियों में दर्द। मलेरिया रोधी दवाओं से इलाज।',
            dengue: '🦟 **डेंगू**\n\nडेंगू मच्छर जनित वायरल संक्रमण है। लक्षण: अचानक तेज बुखार, गंभीर सिरदर्द, आंखों के पीछे दर्द, जोड़ों का दर्द, त्वचा पर चकत्ते। सहायक देखभाल - आराम, तरल पदार्थ, पैरासिटामोल।',
            typhoid: '🦠 **टाइफाइड**\n\nटाइफाइड बुखार दूषित भोजन या पानी से होने वाला जीवाणु संक्रमण है। लक्षण: लगातार बुखार, सिरदर्द, पेट दर्द, कमजोरी। एंटीबायोटिक दवाओं से इलाज।',
            tuberculosis: '🫁 **टीबी (क्षय रोग)**\n\nटीबी एक जीवाणु फेफड़ों का संक्रमण है। लक्षण: 3+ सप्ताह तक लगातार खांसी, खून वाली खांसी, सीने में दर्द, वजन कम होना, रात को पसीना। लंबे कोर्स की एंटीबायोटिक।',
            pneumonia: '🫁 **निमोनिया**\n\nनिमोनिया एक फेफड़ों का संक्रमण है जिसमें वायु थैली तरल से भर जाती हैं। लक्षण: कफ के साथ खांसी, बुखार, ठंड लगना, सांस फूलना, सीने में दर्द। एंटीबायोटिक से इलाज।',
            asthma: '🫁 **अस्थमा**\n\nअस्थमा एक दीर्घकालिक फेफड़ों की बीमारी है जिसमें वायुमार्ग में सूजन होती है। लक्षण: घरघराहट, सांस फूलना, सीने में जकड़न, विशेषकर रात में खांसी। इनहेलर से नियंत्रण।',
            hypertension: '❤️ **उच्च रक्तचाप**\n\nउच्च रक्तचाप - अक्सर कोई लक्षण नहीं होते लेकिन हार्ट अटैक और स्ट्रोक का खतरा बढ़ जाता है। नियमित निगरानी और जीवनशैली में बदलाव व दवाओं से नियंत्रण।',
            jaundice: '💛 **पीलिया**\n\nपीलिया में अतिरिक्त बिलीरुबिन के कारण त्वचा और आंखें पीली हो जाती हैं। यह लिवर रोग, हेपेटाइटिस या पित्त नली की समस्या का संकेत हो सकता है। चिकित्सा मूल्यांकन आवश्यक है।',
            aids: '🩺 **एड्स**\n\nएड्स एचआईवी द्वारा प्रतिरक्षा प्रणाली पर हमला करने से होता है। रक्त, यौन संपर्क, स्तनपान के माध्यम से फैलता है। एंटीरेट्रोवाइरल थेरेपी (एआरटी) से नियंत्रण - कोई इलाज नहीं लेकिन उपचार योग्य।',
            covid: '🦠 **कोविड-19**\n\nकोविड-19 एक वायरल श्वसन बीमारी है। लक्षण: बुखार, खांसी, सांस लेने में तकलीफ, स्वाद/गंध का चले जाना। रोकथाम: टीका, मास्क, सामाजिक दूरी।',
            flu: '🤒 **इन्फ्लुएंजा (फ्लू)**\n\nफ्लू एक वायरल श्वसन संक्रमण है। लक्षण: अचानक बुखार, शरीर में दर्द, थकान, खांसी। वार्षिक टीके की सिफारिश की जाती है। आराम और तरल पदार्थ से ठीक होना।',
            consult: '\n\n⚠️ उचित निदान और उपचार के लिए हमेशा डॉक्टर से सलाह लें।',
            help: 'मेरे पास जानकारी है:\n• डायबिटीज\n• मलेरिया\n• डेंगू\n• टाइफाइड\n• टीबी\n• निमोनिया\n• अस्थमा\n• हाइपरटेंशन\n• पीलिया\n• एड्स\n• कोविड-19\n• फ्लू\n\nपूछें: "डेंगू क्या है?" या "डायबिटीज के बारे में बताएं"'
        }
    },
    
    // Telugu
    te: {
        ml: {
            title: 'ఎమ్ఎల్ వ్యాధి అంచనా',
            predicted: 'అంచనా వేసిన వ్యాధి:',
            confidence: 'విశ్వాస స్థాయి:',
            about: 'ఈ వ్యాధి గురించి:',
            precautions: 'సిఫార్సు చేసిన జాగ్రత్తలు:',
            top: 'సంభావ్య వ్యాధులు:',
            symptoms: 'విశ్లేషించిన లక్షణాలు:',
            disclaimer: '⚠️ హెచ్చరిక: ఇది AI అంచనా మాత్రమే, వైద్య నిర్ధారణ కాదు. దయచేసి అర్హత కలిగిన డాక్టర్ను సంప్రదించండి.',
            high: 'అధిక',
            moderate: 'మధ్యస్థ',
            low: 'తక్కువ'
        },
        chatbot: {
            welcome: '👋 నమస్కారం! నేను మీ AI ఆరోగ్య సహాయకుడిని.\n\nమీ లక్షణాల నుండి వ్యాధులను అంచనా వేయడానికి నేను శిక్షణ పొందిన ML మోడల్ (97.6% ఖచ్చితత్వం, 41 వ్యాధులు) ఉపయోగిస్తాను.\n\n**ఎలా ఉపయోగించాలి:**\n• లక్షణాలు వివరించండి: "నాకు జ్వరం, తలనొప్పి మరియు శరీర నొప్పి ఉన్నాయి"\n• వ్యాధి గురించి అడగండి: "మలేరియా అంటే ఏమిటి?"\n• ప్రథమ చికిత్స పొందండి: "కాలిన గాయాలకు ప్రథమ చికిత్స"\n\nమీరు ఏ లక్షణాలను అనుభవిస్తున్నారు?',
            thinking: 'ML మోడల్‌తో లక్షణాలను విశ్లేషిస్తోంది...',
            offline: 'లక్షణాల విశ్లేషణ (ఆఫ్‌లైన్ మోడ్)',
            possible: 'సంభావ్య:',
            advice: 'సలహా:',
            note: '💡 గమనిక: 97.6% ఖచ్చితమైన అంచనాల కోసం Python ML APIని ప్రారంభించండి.',
            advice_fever_1: 'విశ్రాంతి తీసుకోండి మరియు పుష్కలంగా నీళ్ళు తాగండి',
            advice_fever_2: '38.5°C కంటే ఎక్కువ జ్వరానికి పారాసిటమాల్ తీసుకోండి',
            advice_fever_3: 'జ్వరం 3 రోజులకంటే ఎక్కువ ఉంటే డాక్టర్‌ను చూడండి',
            advice_fever_4: 'డెంగ్యూ/టైఫాయిడ్‌ను తోసిపుచ్చడానికి రక్త పరీక్ష చేయించుకోండి',
            advice_resp_1: 'వెంటనే డాక్టర్‌ను చూడండి',
            advice_resp_2: 'చల్లని గాలి మరియు పొగను నివారించండి',
            advice_resp_3: 'శ్వాస తీసుకోవడంలో ఇబ్బందిని పర్యవేక్షించండి',
            advice_gi_1: 'హైడ్రేటెడ్‌గా ఉండటానికి ORS తాగండి',
            advice_gi_2: 'తేలికైన ఆహారం తినండి - అన్నం, అరటిపండు, టోస్ట్',
            advice_gi_3: '2 రోజులకంటే ఎక్కువ ఉంటే డాక్టర్‌ను చూడండి',
            advice_joint_1: 'ప్రభావిత ప్రాంతాన్ని విశ్రమించండి',
            advice_joint_2: 'సౌకర్యంగా మంచు లేదా వేడిని వర్తించండి',
            advice_joint_3: 'నిరంతర కీళ్ళ నొప్పికి డాక్టర్‌ను చూడండి',
            advice_head_1: 'చీకటి నిశ్శబ్ద గదిలో విశ్రాంతి తీసుకోండి',
            advice_head_2: 'హైడ్రేటెడ్‌గా ఉండండి',
            advice_head_3: 'తీవ్రంగా లేదా పదే పదే వస్తే డాక్టర్‌ను చూడండి',
            advice_skin_1: 'చర్మాన్ని శుభ్రంగా మరియు పొడిగా ఉంచుకోండి',
            advice_skin_2: 'గోకడం మానుకోండి',
            advice_skin_3: 'నిరంతర సమస్య కోసం చర్మవ్యాధి నిపుణుడిని చూడండి',
            advice_default_0: 'మీ లక్షణాల ఆధారంగా, ఖచ్చితమైన రోగ నిర్ధారణ కోసం డాక్టర్‌ను సంప్రదించండి.',
            advice_default_label: 'సాధారణ సలహా:',
            advice_default_1: 'విశ్రాంతి తీసుకోండి మరియు హైడ్రేటెడ్‌గా ఉండండి',
            advice_default_2: 'మీ లక్షణాలను పర్యవేక్షించండి',
            advice_default_3: 'లక్షణాలు తీవ్రమైతే డాక్టర్‌ను చూడండి',
            advice_cardiac_1: 'కూర్చోండి మరియు శాంతంగా ఉండండి',
            advice_cardiac_2: 'బిగుతైన దుస్తులు వదులు చేయండి',
            advice_cardiac_3: 'స్పృహ తప్పితే - CPR ప్రారంభించండి',
            advice_cardiac_sitting: 'వ్యక్తిని కూర్చోబెట్టండి లేదా పడుకోబెట్టండి',
            advice_cardiac_cpr: 'స్పృహ తప్పి శ్వాస ఆగితే - CPR ప్రారంభించండి',
            advice_seizure_1: 'వ్యక్తి చుట్టూ ఉన్న ప్రాంతాన్ని ఖాళీ చేయండి',
            advice_seizure_2: 'వారిని పట్టుకోకండి',
            advice_seizure_3: 'నోటిలో ఏమీ పెట్టకండి',
            advice_seizure_4: '5 నిమిషాలకంటే ఎక్కువ ఉంటే 102కి కాల్ చేయండి',
            default: '🤖 **నేను మీకు సహాయం చేయగలను:**\n\n1️⃣ **లక్షణాల విశ్లేషణ** (ML అంచనా)\n   ఉదాహరణ: "నాకు జ్వరం, తలనొప్పి మరియు శరీర నొప్పి ఉన్నాయి"\n\n2️⃣ **వ్యాధి సమాచారం**\n   ఉదాహరణ: "మలేరియా అంటే ఏమిటి?"\n\n3️⃣ **ప్రథమ చికిత్స**\n   ఉదాహరణ: "కాలిన గాయాలకు ప్రథమ చికిత్స"\n\n4️⃣ **అత్యవసర సహాయం**\n   ఎప్పుడూ అందుబాటులో\n\nమీ లక్షణాలను వివరించండి, నేను సంభావ్య వ్యాధులను అంచనా వేస్తాను!'
        },
        emergency: {
            title: '🚨 అత్యవసర పరిస్థితి',
            heart: '🫀 సంభావ్య గుండెపోటు:',
            stroke: '🧠 సంభావ్య స్ట్రోక్ - FAST గుర్తుంచుకోండి:',
            seizure: '⚡ మూర్ఛకు ప్రతిస్పందన:',
            call: '📞 అంబులెన్స్ కాల్ చేయండి: 102 ఇప్పుడే',
            while_waiting: 'వేచి ఉండగా:',
            fast_face: '• **F** ముఖం వాలిపోతుందా?',
            fast_arm: '• **A** చేయి బలహీనంగా ఉందా?',
            fast_speech: '• **S** మాట్లాడటం వికారంగా ఉందా?',
            fast_time: '• **T** సమయం 102 కాల్ చేయడానికి',
            crisis: '🆘 సంక్షోభ సహాయం:',
            numbers: '📞 అత్యవసర నంబర్లు:',
            ambulance: 'అంబులెన్స్: 102',
            police: 'పోలీస్: 100',
            fire: 'ఫైర్: 101',
            poison: 'పాయిజన్ కంట్రోల్: 1066',
            icall: 'ఐకాల్: 9152987821',
            vandrevala: 'వాండ్రేవాలా ఫౌండేషన్: 1860-2662-345 (24/7)',
            stay: 'వ్యక్తితో ఉండండి',
            do_not_delay: '⚠️ ఆలస్యం చేయవద్దు - వెంటనే సహాయం పిలవండి.'
        },
        firstaid: {
            burns: '🔥 **కాలిన గాయాలకు ప్రథమ చికిత్స:**\n\n1. 10-15 నిమిషాలు ప్రవహించే నీటిలో చల్లబరచండి\n2. శుభ్రమైన కట్టుతో కప్పండి\n3. మంచు, వెన్న లేదా టూత్‌పేస్ట్ ఉపయోగించవద్దు\n4. బొబ్బలను పగలగొట్టవద్దు\n5. తీవ్రమైన కాలిన గాయాలకు డాక్టర్ను చూడండి',
            bleeding: '🩸 **రక్తస్రావానికి ప్రథమ చికిత్స:**\n\n1. శుభ్రమైన వస్త్రంతో నేరుగా ఒత్తిడి చేయండి\n2. గాయాన్ని గుండె స్థాయికి పైన ఉంచండి\n3. ఒత్తిడి కొనసాగించండి - వస్త్రం తొలగించవద్దు\n4. లోతైన గాయాలకు వైద్య సహాయం తీసుకోండి',
            choking: '🆘 **ఊపిరి ఆడకపోవడానికి ప్రథమ చికిత్స:**\n\n1. "మీకు ఊపిరి ఆడకపోతుందా?" అని అడగండి\n2. భుజం బ్లేడ్ల మధ్య 5 గట్టి వీపుపై కొట్టండి\n3. ఆపై 5 పొత్తికడుపుపై ఒత్తిడి (హీమ్లిచ్ విధానం)\n4. ఉపశమనం లేకపోతే **102** కాల్ చేయండి',
            fracture: '🦴 **పగుళ్లకు ప్రథమ చికిత్స:**\n\n1. ఎముకను నిటారు చేయడానికి ప్రయత్నించవద్దు\n2. స్ప్లింట్ లేదా ప్యాడింగ్‌తో స్థిరపరచండి\n3. గుడ్డలో చుట్టిన మంచు వేయండి\n4. వెంటనే వైద్య సహాయం తీసుకోండి',
            snake: '🐍 **పాము కాటుకు ప్రథమ చికిత్స:**\n\n1. వ్యక్తిని ప్రశాంతంగా ఉంచండి\n2. కరిచిన అవయవాన్ని గుండె స్థాయికి దిగువన స్థిరపరచండి\n3. గాయాన్ని కోయవద్దు లేదా విషాన్ని పీల్చవద్దు\n4. టూర్నికెట్ వేయవద్దు\n5. ఆసుపత్రికి తరలించండి - **102** కాల్ చేయండి',
            help: 'నేను ప్రథమ చికిత్స కోసం సహాయం చేయగలను:\n• కాలిన గాయాలు\n• రక్తస్రావం/కోతలు\n• ఊపిరి ఆడకపోవడం\n• పగుళ్లు\n• పాము కాటు\n• విషం\n\nఅడగండి: "కాలిన గాయాలకు ప్రథమ చికిత్స" లేదా "ఊపిరి ఆడకపోతే ఏమి చేయాలి"'
        },
        diseases: {
            diabetes: '🩸 **డయాబెటిస్**\n\nడయాబెటిస్ ఒక దీర్ఘకాలిక పరిస్థితి, ఇందులో రక్తంలో చక్కెర చాలా ఎక్కువగా ఉంటుంది. లక్షణాలు: తరచుగా మూత్రవిసర్జన, అధిక దాహం, అలసట, అస్పష్టమైన దృష్టి. ఆహారం, వ్యాయామం మరియు మందులతో నియంత్రించబడుతుంది.',
            malaria: '🦟 **మలేరియా**\n\nమలేరియా ప్లాస్మోడియం పరాన్నజీవి వలన కలిగే దోమల ద్వారా వ్యాపించే వ్యాధి. లక్షణాలు: చలితో కూడిన అధిక జ్వరం, చెమట, తలనొప్పి, కండరాల నొప్పి. మలేరియా నిరోధక మందులతో చికిత్స చేస్తారు.',
            dengue: '🦟 **డెంగ్యూ**\n\nడెంగ్యూ దోమల ద్వారా వ్యాపించే వైరల్ ఇన్ఫెక్షన్. లక్షణాలు: అకస్మాత్తుగా వచ్చే అధిక జ్వరం, తీవ్రమైన తలనొప్పి, కళ్ళ వెనుక నొప్పి, కీళ్ల నొప్పి, చర్మంపై దద్దుర్లు. సహాయక సంరక్షణ - విశ్రాంతి, ద్రవాలు, పారాసిటమాల్.',
            typhoid: '🦠 **టైఫాయిడ్**\n\nటైఫాయిడ్ జ్వరం కలుషితమైన ఆహారం లేదా నీటి ద్వారా వచ్చే బాక్టీరియల్ ఇన్ఫెక్షన్. లక్షణాలు: నిరంతర జ్వరం, తలనొప్పి, కడుపు నొప్పి, బలహీనత. యాంటీబయాటిక్స్‌తో చికిత్స.',
            tuberculosis: '🫁 **క్షయ (టిబి)**\n\nక్షయ ఒక బాక్టీరియల్ ఊపిరితిత్తుల ఇన్ఫెక్షన్. లక్షణాలు: 3+ వారాలకు పైగా నిరంతర దగ్గు, రక్తంతో కూడిన దగ్గు, ఛాతీ నొప్పి, బరువు తగ్గడం, రాత్రి చెమటలు. దీర్ఘకాల యాంటీబయాటిక్ చికిత్స.',
            pneumonia: '🫁 **న్యుమోనియా**\n\nన్యుమోనియా ఊపిరితిత్తుల సంక్రమణం, దీనిలో గాలి సంచులు ద్రవంతో నిండిపోతాయి. లక్షణాలు: కఫంతో దగ్గు, జ్వరం, చలి, ఊపిరి ఆడకపోవడం, ఛాతీ నొప్పి. యాంటీబయాటిక్స్‌తో చికిత్స.',
            asthma: '🫁 **ఆస్తమా**\n\nఆస్తమా ఒక దీర్ఘకాలిక ఊపిరితిత్తుల వ్యాధి, దీనిలో వాయుమార్గాల్లో మంట ఉంటుంది. లక్షణాలు: గురక, ఊపిరి ఆడకపోవడం, ఛాతీ బిగుతు, ముఖ్యంగా రాత్రి దగ్గు. ఇన్హేలర్లతో నియంత్రణ.',
            hypertension: '❤️ **హైపర్టెన్షన్**\n\nఅధిక రక్తపోటు - తరచుగా లక్షణాలు లేవు కానీ గుండెపోటు మరియు స్ట్రోక్ ప్రమాదాన్ని పెంచుతుంది. క్రమం తప్పకుండా పర్యవేక్షణ మరియు జీవనశైలి మార్పులు, మందులతో నియంత్రణ.',
            jaundice: '💛 **కామెర్లు**\n\nకామెర్లలో అదనపు బిలిరుబిన్ కారణంగా చర్మం మరియు కళ్ళు పసుపు రంగులోకి మారుతాయి. ఇది కాలేయ వ్యాధి, హెపటైటిస్ లేదా పిత్త నాళాల సమస్యను సూచించవచ్చు. వైద్య మూల్యాంకనం అవసరం.',
            aids: '🩺 **ఎయిడ్స్**\n\nఎయిడ్స్ HIV రోగనిరోధక వ్యవస్థపై దాడి చేయడం వలన వస్తుంది. రక్తం, లైంగిక సంపర్కం, తల్లి పాల ద్వారా వ్యాప్తి చెందుతుంది. యాంటీరెట్రోవైరల్ థెరపీ (ART) తో నియంత్రణ - నివారణ లేదు కానీ చికిత్స చేయవచ్చు.',
            covid: '🦠 **కోవిడ్-19**\n\nకోవిడ్-19 ఒక వైరల్ శ్వాసకోశ వ్యాధి. లక్షణాలు: జ్వరం, దగ్గు, ఊపిరి ఆడకపోవడం, రుచి/వాసన కోల్పోవడం. నివారణ: టీకాలు, మాస్క్లు, సామాజిక దూరం.',
            flu: '🤒 **ఇన్ఫ్లుయెంజా (ఫ్లూ)**\n\nఫ్లూ ఒక వైరల్ శ్వాసకోశ సంక్రమణం. లక్షణాలు: అకస్మాత్తుగా జ్వరం, శరీర నొప్పులు, అలసట, దగ్గు. వార్షిక వ్యాక్సిన్ సిఫార్సు చేయబడింది. విశ్రాంతి మరియు ద్రవాలతో కోలుకోవడం.',
            consult: '\n\n⚠️ సరైన నిర్ధారణ మరియు చికిత్స కోసం ఎల్లప్పుడూ డాక్టర్ను సంప్రదించండి.',
            help: 'నా దగ్గర సమాచారం ఉంది:\n• డయాబెటిస్\n• మలేరియా\n• డెంగ్యూ\n• టైఫాయిడ్\n• క్షయ\n• న్యుమోనియా\n• ఆస్తమా\n• హైపర్టెన్షన్\n• కామెర్లు\n• ఎయిడ్స్\n• కోవిడ్-19\n• ఫ్లూ\n\nఅడగండి: "డెంగ్యూ అంటే ఏమిటి?" లేదా "డయాబెటిస్ గురించి చెప్పండి"'
        }
    },
    
    // Marathi
    mr: {
        ml: {
            title: 'एमएल रोग अंदाज',
            predicted: 'अंदाजित रोग:',
            confidence: 'विश्वास पातळी:',
            about: 'या रोगाबद्दल:',
            precautions: 'शिफारस केलेली खबरदारी:',
            top: 'संभाव्य रोग:',
            symptoms: 'विश्लेषित लक्षणे:',
            disclaimer: '⚠️ अस्वीकरण: हा एआय अंदाज आहे, वैद्यकीय निदान नाही. कृपया पात्र डॉक्टरांचा सल्ला घ्या.',
            high: 'उच्च',
            moderate: 'मध्यम',
            low: 'कमी'
        },
        chatbot: {
            welcome: '👋 नमस्कार! मी तुमचा एआय आरोग्य सहाय्यक आहे.\n\nमी तुमच्या लक्षणांवरून रोगांचा अंदाज लावण्यासाठी प्रशिक्षित एमएल मॉडेल (97.6% अचूकता, 41 रोग) वापरतो.\n\n**कसे वापरावे:**\n• लक्षणे सांगा: "मला ताप, डोकेदुखी आणि अंगदुखी आहे"\n• रोगाबद्दल विचारा: "मलेरिया म्हणजे काय?"\n• प्रथमोपचार मिळवा: "भाजल्यावर प्रथमोपचार"\n\nतुम्हाला कोणती लक्षणे जाणवत आहेत?',
            thinking: 'एमएल मॉडेलसह लक्षणांचे विश्लेषण करत आहे...',
            offline: 'लक्षण विश्लेषण (ऑफलाइन मोड)',
            possible: 'शक्यता:',
            advice: 'सल्ला:',
            note: '💡 टीप: 97.6% अचूक अंदाजांसाठी पायथन एमएल एपीआय सुरू करा.',
            advice_fever_1: 'विश्रांती घ्या आणि भरपूर पाणी प्या',
            advice_fever_2: '38.5°C पेक्षा जास्त तापासाठी पॅरासिटामॉल घ्या',
            advice_fever_3: 'ताप 3 दिवसांपेक्षा जास्त राहिल्यास डॉक्टरांना भेटा',
            advice_fever_4: 'डेंग्यू/टायफॉइड नाकारण्यासाठी रक्त तपासणी करा',
            advice_resp_1: 'त्वरित डॉक्टरांना भेटा',
            advice_resp_2: 'थंड हवा आणि धुराटाळा',
            advice_resp_3: 'श्वासोच्छवासात अडचणीवर लक्ष ठेवा',
            advice_gi_1: 'हायड्रेटेड राहण्यासाठी ORS प्या',
            advice_gi_2: 'हलके पदार्थ खा - भात, केळी, टोस्ट',
            advice_gi_3: '2 दिवसांपेक्षा जास्त राहिल्यास डॉक्टरांना भेटा',
            advice_joint_1: 'प्रभावित भागाला विश्रांती द्या',
            advice_joint_2: 'आरामदायक प्रकारे बर्फ किंवा उष्णता लावा',
            advice_joint_3: 'सतत सांधेदुखीसाठी डॉक्टरांना भेटा',
            advice_head_1: 'अंधाऱ्या शांत खोलीत विश्रांती घ्या',
            advice_head_2: 'हायड्रेटेड राहा',
            advice_head_3: 'गंभीर किंवा वारंवार होत असल्यास डॉक्टरांना भेटा',
            advice_skin_1: 'त्वचा स्वच्छ आणि कोरडी ठेवा',
            advice_skin_2: 'खाजवणे टाळा',
            advice_skin_3: 'सतत समस्यासाठी त्वचारोगतज्ज्ञांना भेटा',
            advice_default_0: 'तुमच्या लक्षणांवर आधारित, अचूक निदानासाठी डॉक्टरांचा सल्ला घ्या.',
            advice_default_label: 'सामान्य सल्ला:',
            advice_default_1: 'विश्रांती घ्या आणि हायड्रेटेड राहा',
            advice_default_2: 'तुमच्या लक्षणांवर लक्ष ठेवा',
            advice_default_3: 'लक्षणे वाढल्यास डॉक्टरांना भेटा',
            advice_cardiac_1: 'बसा आणि शांत राहा',
            advice_cardiac_2: 'घट्ट कपडे सैल करा',
            advice_cardiac_3: 'बेशुद्ध असल्यास - CPR सुरू करा',
            advice_cardiac_sitting: 'व्यक्तीला बसवा किंवा झोपवा',
            advice_cardiac_cpr: 'बेशुद्ध आणि श्वास नसल्यास - CPR सुरू करा',
            advice_seizure_1: 'व्यक्तीभोवतीचा परिसर मोकळा करा',
            advice_seizure_2: 'त्यांना धरू नका',
            advice_seizure_3: 'तोंडात काहीही घालू नका',
            advice_seizure_4: '5 मिनिटांपेक्षा जास्त राहिल्यास 102 कॉल करा',
            default: '🤖 **मी तुम्हाला मदत करू शकतो:**\n\n1️⃣ **लक्षण विश्लेषण** (एमएल अंदाज)\n   उदाहरण: "मला ताप, डोकेदुखी आणि अंगदुखी आहे"\n\n2️⃣ **रोग माहिती**\n   उदाहरण: "मलेरिया म्हणजे काय?"\n\n3️⃣ **प्रथमोपचार**\n   उदाहरण: "भाजल्यावर प्रथमोपचार"\n\n4️⃣ **आणीबाणी मदत**\n   नेहमी उपलब्ध\n\nतुमची लक्षणे सांगा आणि मी संभाव्य रोगांचा अंदाज लावेन!'
        },
        emergency: {
            title: '🚨 आणीबाणीची स्थिती',
            heart: '🫀 संभाव्य हृदयविकाराचा झटका:',
            stroke: '🧠 संभाव्य स्ट्रोक - FAST लक्षात ठेवा:',
            seizure: '⚡ अपस्मारावर प्रतिक्रिया:',
            call: '📞 रुग्णवाहिका कॉल करा: 102 आता',
            while_waiting: 'प्रतीक्षा करताना:',
            fast_face: '• **F** चेहरा झुकलेला?',
            fast_arm: '• **A** हात कमकुवत?',
            fast_speech: '• **S** बोलणे अस्पष्ट?',
            fast_time: '• **T** वेळ 102 कॉल करण्याची',
            crisis: '🆘 संकट मदत:',
            numbers: '📞 आणीबाणी क्रमांक:',
            ambulance: 'रुग्णवाहिका: 102',
            police: 'पोलिस: 100',
            fire: 'अग्निशमन: 101',
            poison: 'विष नियंत्रण: 1066',
            icall: 'आयकॉल: 9152987821',
            vandrevala: 'वांद्रेवाला फाउंडेशन: 1860-2662-345 (24/7)',
            stay: 'व्यक्तीसोबत राहा',
            do_not_delay: '⚠️ उशीर करू नका - त्वरित मदत बोलवा.'
        },
        firstaid: {
            burns: '🔥 **भाजल्यावर प्रथमोपचार:**\n\n1. 10-15 मिनिटे वाहत्या पाण्याखाली थंड करा\n2. स्वच्छ पट्टीने झाकून ठेवा\n3. बर्फ, लोणी किंवा टूथपेस्ट वापरू नका\n4. फोड फोडू नका\n5. गंभीर भाजल्यास डॉक्टरकडे जा',
            bleeding: '🩸 **रक्तस्रावावर प्रथमोपचार:**\n\n1. स्वच्छ कपड्याने थेट दाब द्या\n2. जखम हृदयाच्या पातळीपेक्षा वर ठेवा\n3. दाब कायम ठेवा - कपडा काढू नका\n4. खोल जखमांसाठी वैद्यकीय मदत घ्या',
            choking: '🆘 **गुदमरल्यावर प्रथमोपचार:**\n\n1. विचारा "तुम्ही गुदमरत आहात का?"\n2. खांद्याच्या ब्लेडमध्ये 5 जोरदार पाठीवर थप्पडा\n3. नंतर 5 पोटावर दाब (हीमलिक पद्धत)\n4. आराम न मिळाल्यास **102** वर कॉल करा',
            fracture: '🦴 **फ्रॅक्चरवर प्रथमोपचार:**\n\n1. हाड सरळ करण्याचा प्रयत्न करू नका\n2. स्प्लिंट किंवा पॅडिंगने स्थिर करा\n3. कापडात गुंडाळलेला बर्फ लावा\n4. त्वरित वैद्यकीय मदत घ्या',
            snake: '🐍 **साप चावल्यावर प्रथमोपचार:**\n\n1. व्यक्तीला शांत आणि स्थिर ठेवा\n2. चावलेला अवयव हृदय पातळीखाली स्थिर करा\n3. जखम कापू नका किंवा विष शोषू नका\n4. टर्निकेट लावू नका\n5. रुग्णालयात न्या - **102** कॉल करा',
            help: 'मी प्रथमोपचारासाठी मदत करू शकतो:\n• भाजणे\n• रक्तस्राव/काप\n• गुदमरणे\n• फ्रॅक्चर\n• साप चावणे\n• विषबाधा\n\nविचारा: "भाजल्यावर प्रथमोपचार" किंवा "गुदमरल्यावर काय करावे"'
        },
        diseases: {
            diabetes: '🩸 **मधुमेह**\n\nमधुमेह ही एक दीर्घकालीन स्थिती आहे ज्यामध्ये रक्तातील साखर खूप जास्त असते. लक्षणे: वारंवार लघवी होणे, जास्त तहान लागणे, थकवा, अस्पष्ट दृष्टी. आहार, व्यायाम आणि औषधांद्वारे नियंत्रित केले जाते.',
            malaria: '🦟 **मलेरिया**\n\nमलेरिया हा प्लास्मोडियम परजीवीमुळे होणारा डासांजन्य आजार आहे. लक्षणे: थंडी वाजून तीव्र ताप येणे, घाम येणे, डोकेदुखी, स्नायू दुखी. मलेरियाविरोधी औषधांनी उपचार केले जातात.',
            dengue: '🦟 **डेंग्यू**\n\nडेंग्यू हा डासांद्वारे पसरणारा विषाणूजन्य संसर्ग आहे. लक्षणे: अचानक येणारा तीव्र ताप, तीव्र डोकेदुखी, डोळ्यांमागे वेदना, सांधेदुखी, त्वचेवर पुरळ. सहाय्यक काळजी - विश्रांती, द्रवपदार्थ, पॅरासिटामॉल.',
            typhoid: '🦠 **टायफॉइड**\n\nटायफॉइड ताप दूषित अन्न किंवा पाण्यामुळे होणारा जीवाणू संसर्ग आहे. लक्षणे: सतत ताप, डोकेदुखी, पोटदुखी, कमजोरी. प्रतिजैविकांनी उपचार.',
            tuberculosis: '🫁 **क्षय (टीबी)**\n\nक्षय हा जीवाणूंमुळे होणारा फुफ्फुसांचा संसर्ग आहे. लक्षणे: 3+ आठवडे सतत खोकला, रक्तासह खोकला, छातीत दुखणे, वजन कमी होणे, रात्री घाम येणे. दीर्घकालीन प्रतिजैविक उपचार.',
            pneumonia: '🫁 **न्यूमोनिया**\n\nन्यूमोनिया हा फुफ्फुसांचा संसर्ग आहे ज्यामध्ये हवेच्या पिशव्या द्रवाने भरतात. लक्षणे: कफासह खोकला, ताप, थंडी वाजणे, दम लागणे, छातीत दुखणे. प्रतिजैविकांनी उपचार.',
            asthma: '🫁 **दमा**\n\nदमा हा एक दीर्घकालीन फुफ्फुसाचा आजार आहे ज्यामध्ये वायुमार्गाला सूज येते. लक्षणे: घरघर, दम लागणे, छातीत घट्टपणा, विशेषतः रात्री खोकला. इनहेलरने नियंत्रण.',
            hypertension: '❤️ **उच्च रक्तदाब**\n\nउच्च रक्तदाब - बर्याचदा लक्षणे नसतात परंतु हृदयविकाराचा झटका आणि स्ट्रोकचा धोका वाढतो. नियमित निरीक्षण आणि जीवनशैलीतील बदल आणि औषधांद्वारे नियंत्रण.',
            jaundice: '💛 **कावीळ**\n\nकावीळमध्ये अतिरिक्त बिलीरुबिनमुळे त्वचा आणि डोळे पिवळे होतात. हे यकृत रोग, हिपॅटायटीस किंवा पित्त नलिकेच्या समस्या दर्शवू शकते. वैद्यकीय मूल्यांकन आवश्यक आहे.',
            aids: '🩺 **एड्स**\n\nएड्स एचआयव्ही द्वारे रोगप्रतिकारक शक्तीवर हल्ला केल्याने होतो. रक्त, लैंगिक संपर्क, स्तनपानाद्वारे पसरतो. अँटीरेट्रोव्हायरल थेरपी (एआरटी) द्वारे नियंत्रण - बरा नाही पण उपचार करण्यायोग्य.',
            covid: '🦠 **कोविड-१९**\n\nकोविड-१९ हा एक विषाणूजन्य श्वसन आजार आहे. लक्षणे: ताप, खोकला, दम लागणे, चव/वास जाणे. प्रतिबंध: लसी, मास्क, सामाजिक अंतर.',
            flu: '🤒 **इन्फ्लुएंझा (फ्लू)**\n\nफ्लू हा एक विषाणूजन्य श्वसन संसर्ग आहे. लक्षणे: अचानक ताप, शरीर दुखी, थकवा, खोकला. वार्षिक लसीची शिफारस केली जाते. विश्रांती आणि द्रवपदार्थांनी बरे होणे.',
            consult: '\n\n⚠️ योग्य निदान आणि उपचारांसाठी नेहमी डॉक्टरांचा सल्ला घ्या.',
            help: 'माझ्याकडे माहिती आहे:\n• मधुमेह\n• मलेरिया\n• डेंग्यू\n• टायफॉइड\n• क्षय\n• न्यूमोनिया\n• दमा\n• उच्च रक्तदाब\n• कावीळ\n• एड्स\n• कोविड-19\n• फ्लू\n\nविचारा: "डेंग्यू म्हणजे काय?" किंवा "मधुमेहाबद्दल सांगा"'
        }
    },
    
    // Odia
    or: {
        ml: {
            title: 'ଏମଏଲ ରୋଗ ପୂର୍ବାନୁମାନ',
            predicted: 'ଆକଳନ କରାଯାଇଥିବା ରୋଗ:',
            confidence: 'ବିଶ୍ୱାସ ସ୍ତର:',
            about: 'ଏହି ରୋଗ ବିଷୟରେ:',
            precautions: 'ସୁପାରିଶ କରାଯାଇଥିବା ସତର୍କତା:',
            top: 'ସମ୍ଭାବ୍ୟ ରୋଗ:',
            symptoms: 'ବିଶ୍ଳେଷଣ କରାଯାଇଥିବା ଲକ୍ଷଣ:',
            disclaimer: '⚠️ ଅସ୍ୱୀକାର: ଏହା ଏକ AI ପୂର୍ବାନୁମାନ, ଚିକିତ୍ସା ନିର୍ଣ୍ଣୟ ନୁହେଁ। ଦୟାକରି ଜଣେ ଯୋଗ୍ୟ ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।',
            high: 'ଉଚ୍ଚ',
            moderate: 'ମଧ୍ୟମ',
            low: 'ନିମ୍ନ'
        },
        chatbot: {
            welcome: '👋 ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କ AI ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ।\n\nଆପଣଙ୍କ ଲକ୍ଷଣରୁ ରୋଗର ପୂର୍ବାନୁମାନ କରିବାକୁ ମୁଁ ଏକ ପ୍ରଶିକ୍ଷିତ ML ମଡେଲ (97.6% ସଠିକତା, 41 ରୋଗ) ବ୍ୟବହାର କରେ।\n\n**କିପରି ବ୍ୟବହାର କରିବେ:**\n• ଲକ୍ଷଣ ବର୍ଣ୍ଣନା କରନ୍ତୁ: "ମୋର ଜ୍ୱର, ମୁଣ୍ଡ ବିନ୍ଧା ଏବଂ ଶରୀର ଯନ୍ତ୍ରଣା ଅଛି"\n• ରୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ: "ମ୍ୟାଲେରିଆ କଣ?"\n• ପ୍ରାଥମିକ ଚିକିତ୍ସା ପ୍ରାପ୍ତ କରନ୍ତୁ: "ପୋଡ଼ିବା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା"\n\nଆପଣ କେଉଁ ଲକ୍ଷଣ ଅନୁଭବ କରୁଛନ୍ତି?',
            thinking: 'ML ମଡେଲ ସହିତ ଲକ୍ଷଣ ବିଶ୍ଳେଷଣ କରାଯାଉଛି...',
            offline: 'ଲକ୍ଷଣ ବିଶ୍ଳେଷଣ (ଅଫଲାଇନ୍ ମୋଡ୍)',
            possible: 'ସମ୍ଭାବ୍ୟ:',
            advice: 'ପରାମର୍ଶ:',
            note: '💡 ଟିପ୍ପଣୀ: 97.6% ସଠିକ ପୂର୍ବାନୁମାନ ପାଇଁ Python ML API ଆରମ୍ଭ କରନ୍ତୁ।',
            advice_fever_1: 'ବିଶ୍ରାମ ନିଅନ୍ତୁ ଏବଂ ପ୍ରଚୁର ପାଣି ପିଅନ୍ତୁ',
            advice_fever_2: '38.5°C ରୁ ଅଧିକ ଜ୍ୱର ପାଇଁ ପ୍ୟାରାସିଟାମଲ ନିଅନ୍ତୁ',
            advice_fever_3: 'ଜ୍ୱର 3 ଦିନରୁ ଅଧିକ ରହିଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_fever_4: 'ଡେଙ୍ଗୁ/ଟାଇଫଏଡ ବାଦ ଦେବା ପାଇଁ ରକ୍ତ ପରୀକ୍ଷା କରନ୍ତୁ',
            advice_resp_1: 'ଶୀଘ୍ର ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_resp_2: 'ଥଣ୍ଡା ବାୟୁ ଏବଂ ଧୂଆଁ ଏଡ଼ାନ୍ତୁ',
            advice_resp_3: 'ନିଃଶ୍ୱାସ ଅସୁବିଧା ଉପରେ ନଜର ରଖନ୍ତୁ',
            advice_gi_1: 'ଜଳୀୟ ରହିବା ପାଇଁ ORS ପିଅନ୍ତୁ',
            advice_gi_2: 'ହାଲୁକା ଖାଦ୍ୟ ଖାଆନ୍ତୁ - ଭାତ, କଦଳୀ, ଟୋଷ୍ଟ',
            advice_gi_3: '2 ଦିନରୁ ଅଧିକ ରହିଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_joint_1: 'ପ୍ରଭାବିତ ଅଞ୍ଚଳକୁ ବିଶ୍ରାମ ଦିଅନ୍ତୁ',
            advice_joint_2: 'ସୁବିଧା ଅନୁଯାୟୀ ବରଫ ବା ଉଷ୍ଣତା ଲଗାନ୍ତୁ',
            advice_joint_3: 'ଲଗାତାର ଗଣ୍ଠି ଯନ୍ତ୍ରଣା ପାଇଁ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_head_1: 'ଅନ୍ଧାର ଶାନ୍ତ କୋଠରୀରେ ବିଶ୍ରାମ ନିଅନ୍ତୁ',
            advice_head_2: 'ଜଳୀୟ ରହନ୍ତୁ',
            advice_head_3: 'ଗୁରୁତର ବା ବାରମ୍ବାର ହେଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_skin_1: 'ଚର୍ମକୁ ସଫା ଏବଂ ଶୁଖିଲା ରଖନ୍ତୁ',
            advice_skin_2: 'ଚୁଳ୍କାଇବା ଏଡ଼ାନ୍ତୁ',
            advice_skin_3: 'ଲଗାତାର ସମସ୍ୟା ପାଇଁ ଚର୍ମ ବିଶେଷଜ୍ଞଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_default_0: 'ଆପଣଙ୍କ ଲକ୍ଷଣ ଉପରେ ଆଧାର କରି, ସଠିକ ରୋଗ ନିର୍ଣ୍ଣୟ ପାଇଁ ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।',
            advice_default_label: 'ସାଧାରଣ ପରାମର୍ଶ:',
            advice_default_1: 'ବିଶ୍ରାମ ନିଅନ୍ତୁ ଏବଂ ଜଳୀୟ ରହନ୍ତୁ',
            advice_default_2: 'ଆପଣଙ୍କ ଲକ୍ଷଣ ଉପରେ ନଜର ରଖନ୍ତୁ',
            advice_default_3: 'ଲକ୍ଷଣ ଖରାପ ହେଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ',
            advice_cardiac_1: 'ବସନ୍ତୁ ଏବଂ ଶାନ୍ତ ରହନ୍ତୁ',
            advice_cardiac_2: 'ଟାଇଟ ପୋଷାକ ଢିଲା କରନ୍ତୁ',
            advice_cardiac_3: 'ଅଚେତ ହେଲେ - CPR ଆରମ୍ଭ କରନ୍ତୁ',
            advice_cardiac_sitting: 'ବ୍ୟକ୍ତିଙ୍କୁ ବସାନ୍ତୁ ବା ଶୁଆନ୍ତୁ',
            advice_cardiac_cpr: 'ଅଚେତ ଏବଂ ନିଃଶ୍ୱାସ ନ ନେଲେ - CPR ଆରମ୍ଭ କରନ୍ତୁ',
            advice_seizure_1: 'ବ୍ୟକ୍ତି ଚାରିପଟ ଜାଗା ସଫା କରନ୍ତୁ',
            advice_seizure_2: 'ସେମାନଙ୍କୁ ଧରନ୍ତୁ ନାହିଁ',
            advice_seizure_3: 'ପାଟିରେ କିଛି ପୁରାନ୍ତୁ ନାହିଁ',
            advice_seizure_4: '5 ମିନିଟରୁ ଅଧିକ ରହିଲେ 102 କଲ କରନ୍ତୁ',
            default: '🤖 **ମୁଁ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିପାରିବି:**\n\n1️⃣ **ଲକ୍ଷଣ ବିଶ୍ଳେଷଣ** (ML ପୂର୍ବାନୁମାନ)\n   ଉଦାହରଣ: "ମୋର ଜ୍ୱର, ମୁଣ୍ଡ ବିନ୍ଧା ଏବଂ ଶରୀର ଯନ୍ତ୍ରଣା ଅଛି"\n\n2️⃣ **ରୋଗ ସୂଚନା**\n   ଉଦାହରଣ: "ମ୍ୟାଲେରିଆ କଣ?"\n\n3️⃣ **ପ୍ରାଥମିକ ଚିକିତ୍ସା**\n   ଉଦାହରଣ: "ପୋଡ଼ିବା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା"\n\n4️⃣ **ଜରୁରୀକାଳୀନ ସହାୟତା**\n   ସବୁବେଳେ ଉପଲବ୍ଧ\n\nଆପଣଙ୍କ ଲକ୍ଷଣ ବର୍ଣ୍ଣନା କରନ୍ତୁ, ମୁଁ ସମ୍ଭାବ୍ୟ ରୋଗର ପୂର୍ବାନୁମାନ କରିବି!'
        },
        emergency: {
            title: '🚨 ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତି',
            heart: '🫀 ସମ୍ଭାବ୍ୟ ହୃଦ୍ଘାତ:',
            stroke: '🧠 ସମ୍ଭାବ୍ୟ ଷ୍ଟ୍ରୋକ୍ - FAST ମନେରଖନ୍ତୁ:',
            seizure: '⚡ ବାତ ପ୍ରତିକ୍ରିୟା:',
            call: '📞 ଆମ୍ବୁଲାନ୍ସ କଲ୍ କରନ୍ତୁ: 102 ଏବେ',
            while_waiting: 'ଅପେକ୍ଷା କରିବା ସମୟରେ:',
            fast_face: '• **F** ମୁହଁ ଢଳି ଯାଉଛି?',
            fast_arm: '• **A** ହାତ ଦୁର୍ବଳ?',
            fast_speech: '• **S** କଥା ଲଗଡ଼ଗଡ଼?',
            fast_time: '• **T** ସମୟ 102 କଲ୍ କରିବାର',
            crisis: '🆘 ସଙ୍କଟ ସହାୟତା:',
            numbers: '📞 ଜରୁରୀକାଳୀନ ନମ୍ବର:',
            ambulance: 'ଆମ୍ବୁଲାନ୍ସ: 102',
            police: 'ପୋଲିସ: 100',
            fire: 'ଅଗ୍ନିଶମ: 101',
            poison: 'ବିଷ ନିୟନ୍ତ୍ରଣ: 1066',
            icall: 'ଆଇକଲ୍: 9152987821',
            vandrevala: 'ଭାଣ୍ଡ୍ରେୱାଲା ଫାଉଣ୍ଡେସନ୍: 1860-2662-345 (24/7)',
            stay: 'ବ୍ୟକ୍ତିଙ୍କ ସହ ରୁହନ୍ତୁ',
            do_not_delay: '⚠️ ବିଳମ୍ବ କରନ୍ତୁ ନାହିଁ - ତୁରନ୍ତ ସାହାଯ୍ୟ ଡାକନ୍ତୁ.'
        },
        firstaid: {
            burns: "🔥 **ପୋଡ଼ିବା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା:**\\n\\n1. 10-15 ମିନିଟ୍ ପାଇଁ ବହୁଥିବା ପାଣି ତଳେ ଥଣ୍ଡା କରନ୍ତୁ\\n2. ସଫା ବ୍ୟାଣ୍ଡେଜ୍ ଦ୍ୱାରା ଢାଙ୍କି ଦିଅନ୍ତୁ\\n3. ବରଫ, ବଟର କିମ୍ବା ଟୁଥପେଷ୍ଟ ବ୍ୟବହାର କରନ୍ତୁ ନାହିଁ\\n4. ଫୋଟକା ଫଟାଇବେ ନାହିଁ\\n5. ଗମ୍ଭୀର ପୋଡ଼ିବା ପାଇଁ ଡାକ୍ତର ଦେଖାନ୍ତୁ",
            bleeding: "🩸 **ରକ୍ତସ୍ରାବ ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା:**\\n\\n1. ସଫା କପଡ଼ା ସହିତ ସିଧା ଚାପ ଦିଅନ୍ତୁ\\n2. କ୍ଷତକୁ ହୃଦୟ ସ୍ତରଠାରୁ ଉପରେ ଉଠାନ୍ତୁ\\n3. ଚାପ ଜାରି ରଖନ୍ତୁ - କପଡ଼ା ହଟାନ୍ତୁ ନାହିଁ\\n4. ଗଭୀର କ୍ଷତ ପାଇଁ ଡାକ୍ତରୀ ସହାୟତା ନିଅନ୍ତୁ",
            choking: "🆘 **ଶ୍ୱାସରୁଦ୍ଧ ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା:**\\n\\n1. ପଚାରନ୍ତୁ \\\"ଆପଣଙ୍କ ଶ୍ୱାସ ରୁଦ୍ଧ ହେଉଛି କି?\\\"\\n2. କାନ୍ଧ ବ୍ଲେଡ୍ ମଧ୍ୟରେ 5 ଦୃଢ଼ ପିଠି ଚାପୁଡ଼ା ଦିଅନ୍ତୁ\\n3. ତାପରେ 5 ପେଟ ଚାପ (ହେଇମ୍ଲିକ୍ ପଦ୍ଧତି)\\n4. ଆରାମ ନହେଲେ **102** କଲ୍ କରନ୍ତୁ",
            fracture: "🦴 **ହାଡ଼ ଭାଙ୍ଗିବା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା:**\\n\\n1. ହାଡ଼ ସିଧା କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ ନାହିଁ\\n2. ସ୍ପ୍ଲିଣ୍ଟ କିମ୍ବା ପ୍ୟାଡିଂ ଦ୍ୱାରା ସ୍ଥିର କରନ୍ତୁ\\n3. କପଡ଼ାରେ ଗୁଡ଼ାଇ ବରଫ ଲଗାନ୍ତୁ\\n4. ତୁରନ୍ତ ଚିକିତ୍ସା ସହାୟତା ନିଅନ୍ତୁ",
            snake: "🐍 **ସାପ କାମୁଡ଼ା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା:**\\n\\n1. ବ୍ୟକ୍ତିଙ୍କୁ ଶାନ୍ତ ରଖନ୍ତୁ\\n2. କାମୁଡ଼ା ଅଙ୍ଗକୁ ହୃଦୟ ସ୍ତରଠାରୁ ତଳେ ସ୍ଥିର କରନ୍ତୁ\\n3. କ୍ଷତ କାଟନ୍ତୁ ନାହିଁ କିମ୍ବା ବିଷ ଚୂଷନ୍ତୁ ନାହିଁ\\n4. ଟର୍ନିକେଟ୍ ଲଗାନ୍ତୁ ନାହିଁ\\n5. ଡାକ୍ତରଖାନା ନିଅନ୍ତୁ - **102** କଲ୍ କରନ୍ତୁ",
            help: "ମୁଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା ପାଇଁ ସାହାଯ୍ୟ କରିପାରିବି:\\n• ପୋଡ଼ିବା\\n• ରକ୍ତସ୍ରାବ/କଟା\\n• ଶ୍ୱାସରୁଦ୍ଧ\\n• ହାଡ଼ ଭାଙ୍ଗିବା\\n• ସାପ କାମୁଡ଼ା\\n• ବିଷକ୍ରିୟା\\n\\nପଚାରନ୍ତୁ: \\\"ପୋଡ଼ିବା ପାଇଁ ପ୍ରାଥମିକ ଚିକିତ୍ସା\\\" କିମ୍ବା \\\"ଶ୍ୱାସରୁଦ୍ଧ ହେଲେ କଣ କରିବେ\\\""
        },
        diseases: {
            diabetes: "🩸 **ମଧୁମେହ**\\n\\nମଧୁମେହ ଏକ ଦୀର୍ଘକାଳୀନ ଅବସ୍ଥା ଯେଉଁଠାରେ ରକ୍ତଶର୍କରା ଅତ୍ୟଧିକ ହୋଇଯାଏ। ଲକ୍ଷଣ: ବାରମ୍ବାର ପରିସ୍ରା, ଅତ୍ୟଧିକ ତୃଷ୍ଣା, ଥକାପଣ, ଅସ୍ପଷ୍ଟ ଦୃଷ୍ଟି। ଖାଦ୍ୟ, ବ୍ୟାୟାମ ଏବଂ ଔଷଧ ଦ୍ୱାରା ନିୟନ୍ତ୍ରଣ କରାଯାଏ।",
            malaria: "🦟 **ମ୍ୟାଲେରିଆ**\\n\\nମ୍ୟାଲେରିଆ ପ୍ଲାସ୍ମୋଡିୟମ୍ ପରଜୀବୀ ଦ୍ୱାରା ହେଉଥିବା ମଶାବାହିତ ରୋଗ। ଲକ୍ଷଣ: ଥଣ୍ଡା ହୋଇ ତୀବ୍ର ଜ୍ୱର, ଝାଳ, ମୁଣ୍ଡ ବିନ୍ଧା, ମାଂସପେଶୀ ଯନ୍ତ୍ରଣା। ମ୍ୟାଲେରିଆ ପ୍ରତିରୋଧକ ଔଷଧ ଦ୍ୱାରା ଚିକିତ୍ସା।",
            dengue: "🦟 **ଡେଙ୍ଗୁ**\\n\\nଡେଙ୍ଗୁ ମଶାଦ୍ୱାରା ବ୍ୟାପିଥିବା ଭୂତାଣୁ ସଂକ୍ରମଣ। ଲକ୍ଷଣ: ହଠାତ୍ ତୀବ୍ର ଜ୍ୱର, ତୀବ୍ର ମୁଣ୍ଡ ବିନ୍ଧା, ଆଖି ପଛେ ଯନ୍ତ୍ରଣା, ଗଣ୍ଠି ଯନ୍ତ୍ରଣା, ଚର୍ମରେ ଦାଗ। ସହାୟକ ଯତ୍ନ - ବିଶ୍ରାମ, ତରଳ ପଦାର୍ଥ, ପାରାସିଟାମୋଲ।",
            typhoid: "🦠 **ଟାଇଫଏଡ**\\n\\nଟାଇଫଏଡ ଜ୍ୱର ଦୂଷିତ ଖାଦ୍ୟ କିମ୍ବା ପାଣି ଦ୍ୱାରା ହେଉଥିବା ଜୀବାଣୁ ସଂକ୍ରମଣ। ଲକ୍ଷଣ: ନିରନ୍ତର ଜ୍ୱର, ମୁଣ୍ଡ ବିନ୍ଧା, ପେଟ ଯନ୍ତ୍ରଣା, ଦୁର୍ବଳତା। ଆଣ୍ଟିବାୟୋଟିକ୍ ଦ୍ୱାରା ଚିକିତ୍ସା।",
            tuberculosis: "🫁 **ଯକ୍ଷ୍ମା (ଟିବି)**\\n\\nଯକ୍ଷ୍ମା ଏକ ଜୀବାଣୁ ଫୁସଫୁସ ସଂକ୍ରମଣ। ଲକ୍ଷଣ: 3+ ସପ୍ତାହ ନିରନ୍ତର କାଶ, ରକ୍ତ ସହ କାଶ, ଛାତି ଯନ୍ତ୍ରଣା, ଓଜନ ହ୍ରାସ, ରାତିରେ ଝାଳ। ଦୀର୍ଘକାଳୀନ ଆଣ୍ଟିବାୟୋଟିକ୍ ଚିକିତ୍ସା।",
            pneumonia: "🫁 **ନିମୋନିଆ**\\n\\nନିମୋନିଆ ଏକ ଫୁସଫୁସ ସଂକ୍ରମଣ ଯେଉଁଠାରେ ବାୟୁ କୋଷଗୁଡ଼ିକ ତରଳ ପଦାର୍ଥରେ ପରିପୂର୍ଣ୍ଣ ହୁଏ। ଲକ୍ଷଣ: କଫ ସହ କାଶ, ଜ୍ୱର, ଥଣ୍ଡା, ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ, ଛାତି ଯନ୍ତ୍ରଣା। ଆଣ୍ଟିବାୟୋଟିକ ଦ୍ୱାରା ଚିକିତ୍ସା।",
            asthma: "🫁 **ଆଜମା**\\n\\nଆଜମା ଏକ ଦୀର୍ଘକାଳୀନ ଫୁସଫୁସ ରୋଗ ଯେଉଁଥିରେ ବାୟୁପଥରେ ପ୍ରଦାହ ହୁଏ। ଲକ୍ଷଣ: ଘଡ଼ଘଡ଼ି ଶବ୍ଦ, ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ, ଛାତିରେ ଚାପ, ବିଶେଷକରି ରାତିରେ କାଶ। ଇନହେଲର ଦ୍ୱାରା ନିୟନ୍ତ୍ରଣ।",
            hypertension: "❤️ **ଉଚ୍ଚ ରକ୍ତଚାପ**\\n\\nଉଚ୍ଚ ରକ୍ତଚାପ - ପ୍ରାୟତଃ କୌଣସି ଲକ୍ଷଣ ନଥାଏ କିନ୍ତୁ ହୃଦ୍ଘାତ ଏବଂ ସ୍ଟ୍ରୋକର ଆଶଙ୍କା ବଢ଼ାଇଥାଏ। ନିୟମିତ ତଦାରଖ ଏବଂ ଜୀବନଶୈଳୀ ପରିବର୍ତ୍ତନ ଏବଂ ଔଷଧ ଦ୍ୱାରା ନିୟନ୍ତ୍ରଣ।",
            jaundice: "💛 **ଜଣ୍ଡିସ**\\n\\nଜଣ୍ଡିସରେ ଅତିରିକ୍ତ ବିଲିରୁବିନ କାରଣରୁ ଚର୍ମ ଏବଂ ଆଖି ହଳଦିଆ ହୋଇଯାଏ। ଏହା ଯକୃତ ରୋଗ, ହେପାଟାଇଟିସ୍ କିମ୍ବା ପିତ୍ତ ନଳୀ ସମସ୍ୟା ସୂଚାଇପାରେ। ଡାକ୍ତରୀ ମୂଲ୍ୟାୟନ ଆବଶ୍ୟକ।",
            aids: "🩺 **ଏଡସ**\\n\\nଏଡସ ଏଚଆଇଭି ଦ୍ୱାରା ରୋଗ ପ୍ରତିରୋଧକ ଶକ୍ତି ଉପରେ ଆକ୍ରମଣ କରିବା ଦ୍ୱାରା ହୁଏ। ରକ୍ତ, ଯୌନ ସମ୍ପର୍କ, ସ୍ତନ୍ୟପାନ ମାଧ୍ୟମରେ ବ୍ୟାପିଥାଏ। ଆଣ୍ଟିରେଟ୍ରୋଭାଇରାଲ ଥେରାପି (ଏଆରଟି) ଦ୍ୱାରା ନିୟନ୍ତ୍ରଣ - ଆରୋଗ୍ୟ ନାହିଁ କିନ୍ତୁ ଚିକିତ୍ସା ଯୋଗ୍ୟ।",
            covid: "🦠 **କୋଭିଡ-୧୯**\\n\\nକୋଭିଡ-୧୯ ଏକ ଭୂତାଣୁଜନିତ ଶ୍ୱାସକ୍ରିୟା ରୋଗ। ଲକ୍ଷଣ: ଜ୍ୱର, କାଶ, ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ, ସ୍ୱାଦ/ଗନ୍ଧ ଚାଲିଯିବା। ପ୍ରତିରୋଧ: ଟିକା, ମାସ୍କ, ସାମାଜିକ ଦୂରତା।",
            flu: "🤒 **ଇନ୍ଫ୍ଲୁଏଞ୍ଜା (ଫ୍ଲୁ)**\\n\\nଫ୍ଲୁ ଏକ ଭୂତାଣୁଜନିତ ଶ୍ୱାସକ୍ରିୟା ସଂକ୍ରମଣ। ଲକ୍ଷଣ: ହଠାତ୍ ଜ୍ୱର, ଶରୀର ଯନ୍ତ୍ରଣା, ଥକାପଣ, କାଶ। ବାର୍ଷିକ ଟିକା ସୁପାରିଶ କରାଯାଏ। ବିଶ୍ରାମ ଏବଂ ତରଳ ପଦାର୍ଥ ଦ୍ୱାରା ଆରୋଗ୍ୟ।",
            consult: "\\n\\n⚠️ ସଠିକ୍ ନିର୍ଣ୍ଣୟ ଏବଂ ଚିକିତ୍ସା ପାଇଁ ସର୍ବଦା ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।",
            help: "ମୋ ପାଖରେ ସୂଚନା ଅଛି:\\n• ମଧୁମେହ\\n• ମ୍ୟାଲେରିଆ\\n• ଡେଙ୍ଗୁ\\n• ଟାଇଫଏଡ\\n• ଯକ୍ଷ୍ମା\\n• ନିମୋନିଆ\\n• ଆଜମା\\n• ଉଚ୍ଚ ରକ୍ତଚାପ\\n• ଜଣ୍ଡିସ\\n• ଏଡସ\\n• କୋଭିଡ-୧୯\\n• ଫ୍ଲୁ\\n\\nପଚାରନ୍ତୁ: \\\"ଡେଙ୍ଗୁ କଣ?\\\" କିମ୍ବା \\\"ମଧୁମେହ ବିଷୟରେ କୁହନ୍ତୁ\\\""
        }
    },
    
    // Bengali
    bn: {
        ml: {
            title: 'এমএল রোগ পূর্বাভাস',
            predicted: 'অনুমিত রোগ:',
            confidence: 'আস্থার মাত্রা:',
            about: 'এই রোগ সম্পর্কে:',
            precautions: 'সুপারিশকৃত সতর্কতা:',
            top: 'সম্ভাব্য রোগ:',
            symptoms: 'বিশ্লেষিত লক্ষণ:',
            disclaimer: '⚠️ দাবিত্যাগ: এটি একটি এআই পূর্বাভাস, চিকিৎসা নির্ণয় নয়। দয়া করে একজন যোগ্য ডাক্তারের সাথে পরামর্শ করুন।',
            high: 'উচ্চ',
            moderate: 'মাঝারি',
            low: 'নিম্ন'
        },
        chatbot: {
            welcome: '👋 হ্যালো! আমি আপনার এআই স্বাস্থ্য সহায়ক।\n\nআমি আপনার লক্ষণ থেকে রোগের পূর্বাভাস দিতে একটি প্রশিক্ষিত এমএল মডেল (97.6% নির্ভুলতা, 41 রোগ) ব্যবহার করি।\n\n**কিভাবে ব্যবহার করবেন:**\n• লক্ষণ বর্ণনা করুন: "আমার জ্বর, মাথাব্যথা এবং শরীর ব্যথা আছে"\n• রোগ সম্পর্কে জিজ্ঞাসা করুন: "ম্যালেরিয়া কি?"\n• প্রাথমিক চিকিৎসা পান: "পোড়ার জন্য প্রাথমিক চিকিৎসা"\n\nআপনি কোন লক্ষণগুলি অনুভব করছেন?',
            thinking: 'এমএল মডেলের সাথে লক্ষণ বিশ্লেষণ করা হচ্ছে...',
            offline: 'লক্ষণ বিশ্লেষণ (অফলাইন মোড)',
            possible: 'সম্ভাব্য:',
            advice: 'পরামর্শ:',
            note: '💡 নোট: 97.6% নির্ভুল পূর্বাভাসের জন্য পাইথন এমএল এপিআই শুরু করুন।',
            advice_fever_1: 'বিশ্রাম নিন এবং প্রচুর পানি পান করুন',
            advice_fever_2: '38.5°C এর বেশি জ্বরে প্যারাসিটামল নিন',
            advice_fever_3: 'জ্বর ৩ দিনের বেশি থাকলে ডাক্তার দেখান',
            advice_fever_4: 'ডেঙ্গু/টাইফয়েড বাদ দিতে রক্ত পরীক্ষা করুন',
            advice_resp_1: 'দ্রুত ডাক্তার দেখান',
            advice_resp_2: 'ঠান্ডা বাতাস ও ধোঁয়া এড়িয়ে চলুন',
            advice_resp_3: 'শ্বাসকষ্ট পর্যবেক্ষণ করুন',
            advice_gi_1: 'হাইড্রেটেড থাকতে ORS পান করুন',
            advice_gi_2: 'হালকা খাবার খান - ভাত, কলা, টোস্ট',
            advice_gi_3: '২ দিনের বেশি থাকলে ডাক্তার দেখান',
            advice_joint_1: 'আক্রান্ত স্থানে বিশ্রাম দিন',
            advice_joint_2: 'আরামদায়কভাবে বরফ বা তাপ লাগান',
            advice_joint_3: 'দীর্ঘস্থায়ী জয়েন্ট ব্যথায় ডাক্তার দেখান',
            advice_head_1: 'অন্ধকার শান্ত ঘরে বিশ্রাম নিন',
            advice_head_2: 'হাইড্রেটেড থাকুন',
            advice_head_3: 'গুরুতর বা বারবার হলে ডাক্তার দেখান',
            advice_skin_1: 'ত্বক পরিষ্কার ও শুকনো রাখুন',
            advice_skin_2: 'চুলকানো এড়িয়ে চলুন',
            advice_skin_3: 'দীর্ঘস্থায়ী সমস্যায় চর্মরোগ বিশেষজ্ঞ দেখান',
            advice_default_0: 'আপনার লক্ষণের ভিত্তিতে সঠিক রোগ নির্ণয়ের জন্য ডাক্তারের পরামর্শ নিন।',
            advice_default_label: 'সাধারণ পরামর্শ:',
            advice_default_1: 'বিশ্রাম নিন এবং হাইড্রেটেড থাকুন',
            advice_default_2: 'আপনার লক্ষণগুলো পর্যবেক্ষণ করুন',
            advice_default_3: 'লক্ষণ খারাপ হলে ডাক্তার দেখান',
            advice_cardiac_1: 'বসুন এবং শান্ত থাকুন',
            advice_cardiac_2: 'আঁটসাঁট কাপড় ঢিলে করুন',
            advice_cardiac_3: 'অজ্ঞান হলে - CPR শুরু করুন',
            advice_cardiac_sitting: 'ব্যক্তিকে বসান বা শোয়ান',
            advice_cardiac_cpr: 'অজ্ঞান ও শ্বাস না থাকলে - CPR শুরু করুন',
            advice_seizure_1: 'ব্যক্তির চারপাশের জায়গা পরিষ্কার করুন',
            advice_seizure_2: 'তাদের ধরবেন না',
            advice_seizure_3: 'মুখে কিছু দেবেন না',
            advice_seizure_4: '৫ মিনিটের বেশি হলে ১০২ কল করুন',
            default: '🤖 **আমি আপনাকে সাহায্য করতে পারি:**\n\n1️⃣ **লক্ষণ বিশ্লেষণ** (এমএল পূর্বাভাস)\n   উদাহরণ: "আমার জ্বর, মাথাব্যথা এবং শরীর ব্যথা আছে"\n\n2️⃣ **রোগ তথ্য**\n   উদাহরণ: "ম্যালেরিয়া কি?"\n\n3️⃣ **প্রাথমিক চিকিৎসা**\n   উদাহরণ: "পোড়ার জন্য প্রাথমিক চিকিৎসা"\n\n4️⃣ **জরুরি সাহায্য**\n   সবসময় উপলব্ধ\n\nআপনার লক্ষণ বর্ণনা করুন, আমি সম্ভাব্য রোগের পূর্বাভাস দেব!'
        },
        emergency: {
            title: '🚨 জরুরি অবস্থা',
            heart: '🫀 সম্ভাব্য হার্ট অ্যাটাক:',
            stroke: '🧠 সম্ভাব্য স্ট্রোক - FAST মনে রাখবেন:',
            seizure: '⚡ খিঁচুনির প্রতিক্রিয়া:',
            call: '📞 অ্যাম্বুলেন্স কল করুন: 102 এখনই',
            while_waiting: 'অপেক্ষা করার সময়:',
            fast_face: '• **F** মুখ বেঁকে গেছে?',
            fast_arm: '• **A** হাত দুর্বল?',
            fast_speech: '• **S** কথা জড়িয়ে যাচ্ছে?',
            fast_time: '• **T** সময় 102 কল করার',
            crisis: '🆘 সংকট সহায়তা:',
            numbers: '📞 জরুরি নম্বর:',
            ambulance: 'অ্যাম্বুলেন্স: 102',
            police: 'পুলিশ: 100',
            fire: 'ফায়ার: 101',
            poison: 'পয়জন কন্ট্রোল: 1066',
            icall: 'আইকল: 9152987821',
            vandrevala: 'ভান্দ্রেভালা ফাউন্ডেশন: 1860-2662-345 (24/7)',
            stay: 'ব্যক্তির সাথে থাকুন',
            do_not_delay: '⚠️ দেরি করবেন না - এখনই সাহায্য ডাকুন.'
        },
        firstaid: {
            burns: '🔥 **পোড়ার জন্য প্রাথমিক চিকিৎসা:**\n\n1. 10-15 মিনিট প্রবাহিত জলের নীচে ঠান্ডা করুন\n2. পরিষ্কার ব্যান্ডেজ দিয়ে ঢেকে দিন\n3. বরফ, মাখন বা টুথপেস্ট ব্যবহার করবেন না\n4. ফোস্কা ফাটাবেন না\n5. গুরুতর পোড়ার জন্য ডাক্তার দেখান',
            bleeding: '🩸 **রক্তপাতের জন্য প্রাথমিক চিকিৎসা:**\n\n1. পরিষ্কার কাপড় দিয়ে সরাসরি চাপ দিন\n2. ক্ষত হৃদয় স্তরের উপরে রাখুন\n3. চাপ ধরে রাখুন - কাপড় সরাবেন না\n4. গভীর ক্ষতের জন্য চিকিৎসা সহায়তা নিন',
            choking: '🆘 **শ্বাসরোধের জন্য প্রাথমিক চিকিৎসা:**\n\n1. জিজ্ঞাসা করুন "আপনার কি শ্বাসরোধ হচ্ছে?"\n2. কাঁধের ব্লেডের মাঝে 5 জোরে পিঠে চাপড় দিন\n3. তারপর 5 পেটে চাপ (হেইমলিচ পদ্ধতি)\n4. উপশম না হলে **102** কল করুন',
            fracture: '🦴 **ফ্র্যাকচারের জন্য প্রাথমিক চিকিৎসা:**\n\n1. হাড় সোজা করার চেষ্টা করবেন না\n2. স্প্লিন্ট বা প্যাডিং দিয়ে স্থির করুন\n3. কাপড়ে মোড়ানো বরফ লাগান\n4. অবিলম্বে চিকিৎসা সহায়তা নিন',
            snake: '🐍 **সাপে কাটার জন্য প্রাথমিক চিকিৎসা:**\n\n1. ব্যক্তিকে শান্ত ও স্থির রাখুন\n2. কাটা অঙ্গটি হৃদয় স্তরের নীচে স্থির রাখুন\n3. ক্ষত কাটবেন না বা বিষ চুষবেন না\n4. টর্নিকেট লাগাবেন না\n5. হাসপাতালে নিন - **102** কল করুন',
            help: 'আমি প্রাথমিক চিকিৎসার জন্য সাহায্য করতে পারি:\n• পোড়া\n• রক্তপাত/কাটা\n• শ্বাসরোধ\n• ফ্র্যাকচার\n• সাপে কাটা\n• বিষক্রিয়া\n\nজিজ্ঞাসা করুন: "পোড়ার জন্য প্রাথমিক চিকিৎসা" বা "শ্বাসরোধ হলে কি করবেন"'
        },
        diseases: {
            diabetes: '🩸 **ডায়াবেটিস**\n\nডায়াবেটিস একটি দীর্ঘস্থায়ী অবস্থা যেখানে রক্তে শর্করা খুব বেশি থাকে। লক্ষণ: ঘন ঘন প্রস্রাব, অত্যধিক তৃষ্ণা, ক্লান্তি, ঝাপসা দৃষ্টি। খাদ্য, ব্যায়াম এবং ওষুধের মাধ্যমে নিয়ন্ত্রণ করা হয়।',
            malaria: '🦟 **ম্যালেরিয়া**\n\nম্যালেরিয়া প্লাজমোডিয়াম পরজীবী দ্বারা সৃষ্ট মশাবাহিত রোগ। লক্ষণ: ঠান্ডা লাগার সাথে উচ্চ জ্বর, ঘাম, মাথাব্যথা, পেশী ব্যথা। ম্যালেরিয়া প্রতিরোধী ওষুধ দিয়ে চিকিৎসা।',
            dengue: '🦟 **ডেঙ্গু**\n\nডেঙ্গু মশাবাহিত ভাইরাল সংক্রমণ। লক্ষণ: হঠাৎ উচ্চ জ্বর, তীব্র মাথাব্যথা, চোখের পিছনে ব্যথা, জয়েন্টে ব্যথা, ত্বকে ফুসকুড়ি। সহায়ক যত্ন - বিশ্রাম, তরল, প্যারাসিটামল।',
            typhoid: '🦠 **টাইফয়েড**\n\nটাইফয়েড জ্বর দূষিত খাবার বা পানি থেকে হওয়া ব্যাকটেরিয়াল সংক্রমণ। লক্ষণ: ক্রমাগত জ্বর, মাথাব্যথা, পেটে ব্যথা, দুর্বলতা। অ্যান্টিবায়োটিক দিয়ে চিকিৎসা।',
            tuberculosis: '🫁 **যক্ষ্মা (টিবি)**\n\nযক্ষ্মা একটি ব্যাকটেরিয়াল ফুসফুসের সংক্রমণ। লক্ষণ: ৩+ সপ্তাহ ধরে ক্রমাগত কাশি, রক্তাক্ত কাশি, বুকে ব্যথা, ওজন হ্রাস, রাতে ঘাম। দীর্ঘমেয়াদী অ্যান্টিবায়োটিক চিকিৎসা।',
            pneumonia: '🫁 **নিউমোনিয়া**\n\nনিউমোনিয়া একটি ফুসফুসের সংক্রমণ যেখানে বায়ু থলি তরল দিয়ে পূর্ণ হয়। লক্ষণ: কফ সহ কাশি, জ্বর, ঠান্ডা লাগা, শ্বাসকষ্ট, বুকে ব্যথা। অ্যান্টিবায়োটিক দিয়ে চিকিৎসা।',
            asthma: '🫁 **হাঁপানি (অ্যাজমা)**\n\nহাঁপানি একটি দীর্ঘস্থায়ী ফুসফুসের রোগ যাতে শ্বাসনালীতে প্রদাহ হয়। লক্ষণ: ঘড়ঘড় শব্দ, শ্বাসকষ্ট, বুকে চাপ, বিশেষ করে রাতে কাশি। ইনহেলার দিয়ে নিয়ন্ত্রণ।',
            hypertension: '❤️ **উচ্চ রক্তচাপ**\n\nউচ্চ রক্তচাপ - প্রায়শই কোন লক্ষণ নেই কিন্তু হার্ট অ্যাটাক এবং স্ট্রোকের ঝুঁকি বাড়ায়। নিয়মিত পর্যবেক্ষণ এবং জীবনযাত্রার পরিবর্তন ও ওষুধ দিয়ে নিয়ন্ত্রণ।',
            jaundice: '💛 **জন্ডিস**\n\nজন্ডিসে অতিরিক্ত বিলিরুবিনের কারণে ত্বক ও চোখ হলুদ হয়ে যায়। লিভার রোগ, হেপাটাইটিস বা পিত্তনালীর সমস্যা নির্দেশ করতে পারে। চিকিৎসা মূল্যায়ন প্রয়োজন।',
            aids: '🩺 **এইডস**\n\nএইডস এইচআইভি দ্বারা ইমিউন সিস্টেম আক্রান্ত হওয়ার কারণে হয়। রক্ত, যৌন যোগাযোগ, বুকের দুধের মাধ্যমে ছড়ায়। অ্যান্টিরেট্রোভাইরাল থেরাপি (এআরটি) দিয়ে নিয়ন্ত্রণ - নিরাময় নেই কিন্তু চিকিৎসাযোগ্য।',
            covid: '🦠 **কোভিড-১৯**\n\nকোভিড-১৯ একটি ভাইরাল শ্বাসযন্ত্রের রোগ। লক্ষণ: জ্বর, কাশি, শ্বাসকষ্ট, স্বাদ/গন্ধ হ্রাস। প্রতিরোধ: টিকা, মাস্ক, সামাজিক দূরত্ব।',
            flu: '🤒 **ইনফ্লুয়েঞ্জা (ফ্লু)**\n\nফ্লু একটি ভাইরাল শ্বাসযন্ত্রের সংক্রমণ। লক্ষণ: হঠাৎ জ্বর, শরীর ব্যথা, ক্লান্তি, কাশি। বার্ষিক টিকা দেওয়ার পরামর্শ দেওয়া হয়। পুনরুদ্ধারের জন্য বিশ্রাম ও তরল।',
            consult: '\n\n⚠️ সঠিক নির্ণয় এবং চিকিৎসার জন্য সর্বদা ডাক্তারের সাথে পরামর্শ করুন।',
            help: 'আমার কাছে তথ্য আছে:\n• ডায়াবেটিস\n• ম্যালেরিয়া\n• ডেঙ্গু\n• টাইফয়েড\n• যক্ষ্মা\n• নিউমোনিয়া\n• হাঁপানি\n• উচ্চ রক্তচাপ\n• জন্ডিস\n• এইডস\n• কোভিড-১৯\n• ফ্লু\n\nজিজ্ঞাসা করুন: "ডেঙ্গু কি?" বা "ডায়াবেটিস সম্পর্কে বলুন"'
        }
    }
};

// Main Chatbot Object
const Chatbot = {
    isTyping: false,
    mlReady: false,
    mlApiUrl: '/api/ml', // ML API URL (same-origin Express backend)
    currentLanguage: 'en', // Default language
    initialized: false,   // Guard against double-init

  


    init: function() {
    if (this.initialized) return; // Prevent double-init
    this.initialized = true;
    const self = this;
    
    console.log('Chatbot initializing...');
    
    // Function to actually initialize the chatbot
    const initialize = function() {
        // Detect language from localStorage or browser
        self.currentLanguage = localStorage.getItem('preferredLanguage') || 
                               (navigator.language.split('-')[0] || 'en');
        
        // Ensure language is supported
        if (!window.i18n || !window.i18n.supportedLanguages[self.currentLanguage]) {
            self.currentLanguage = 'en';
        }
        
        // Bind send button
        const btn = document.querySelector('.chat-send-btn');
        if (btn) {
            btn.onclick = function() { self.handleSend(); };
        }
        
        // Bind Enter key
        const inp = document.getElementById('chatInput');
        if (inp) {
            inp.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') { 
                    e.preventDefault(); 
                    self.handleSend(); 
                }
            });
        }
        
        // Sync language selector value (HTML onchange already handles user changes)
        const langSelector = document.getElementById('languageSelector');
        if (langSelector && langSelector.value !== self.currentLanguage) {
            langSelector.value = self.currentLanguage;
        }
        
        // Test ML API connection
        self.pingML();
        
        // Show welcome message if chat is empty
        self.showWelcome();
        
        console.log('HealthAware+ Chatbot initialized with language:', self.currentLanguage);
    };

    // Check if i18n is ready
    if (window.i18n && window.i18n.translations && window.i18n.translations.common) {
        // i18n is fully ready
        initialize();
    } else if (window.i18n) {
        // i18n object exists but translations not loaded yet
        console.log('Waiting for i18n translations to load...');
        const checkI18n = setInterval(() => {
            if (window.i18n.translations && window.i18n.translations.common) {
                clearInterval(checkI18n);
                initialize();
            }
        }, 100);
    } else {
        // i18n not loaded yet - listen for event AND poll as fallback
        // (event may have already fired before this listener was added)
        console.log('Waiting for i18n to load...');
        let i18nReadyFired = false;
        const onI18nReady = function() {
            if (!i18nReadyFired) {
                i18nReadyFired = true;
                initialize();
            }
        };
        window.addEventListener('i18n-ready', onI18nReady);
        // Polling fallback in case the event already fired before listener was added
        const pollI18n = setInterval(() => {
            if (window.i18n && window.i18n.translations && window.i18n.translations.common) {
                clearInterval(pollI18n);
                onI18nReady();
            }
        }, 100);
    }
},
    
    

    setLanguage: function(lang) {
    if (window.i18n && window.i18n.supportedLanguages[lang]) {
        this.currentLanguage = lang;
        localStorage.setItem('preferredLanguage', lang);
        
        // Update welcome message if chat is empty
        const container = document.getElementById('chatMessages');
        if (container && container.children.length === 0) {
            this.showWelcome();
        }
        
        console.log('Language changed to:', lang);
    }
},
    // Get translation from i18n system or local TRANSLATIONS
t: function(key, category = 'chatbot') {
    // 1. Try local TRANSLATIONS for the current language first (fastest, most complete)
    const localTrans = TRANSLATIONS[this.currentLanguage]?.[category]?.[key];
    if (localTrans) return localTrans;

    // 2. Try i18n common.json translations
    if (window.i18n && window.i18n.translations && window.i18n.translations.common) {
        const translation = window.i18n.getNestedTranslation(window.i18n.translations.common, key);
        if (translation && translation !== key) return translation;
    }

    // 3. Fallback to English
    return TRANSLATIONS['en']?.[category]?.[key] || key;
},
    

    pingML: function() {
        const self = this;
        
        // First try the test endpoint
        fetch(`${this.mlApiUrl}/test`)
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error('Test endpoint failed');
            })
            .then(data => {
                self.mlReady = true;
                console.log('✅ ML API connected -', data.message);
            })
            .catch(() => {
                // Fallback to root endpoint
                fetch(`${self.mlApiUrl}/`)
                    .then(response => {
                        if (response.ok) {
                            self.mlReady = true;
                            console.log('✅ ML API connected');
                        } else {
                            self.mlReady = false;
                            console.warn('⚠️ ML API not responding');
                        }
                    })
                    .catch(error => {
                        self.mlReady = false;
                        console.warn('⚠️ ML API offline - start python predict_api.py for full predictions');
                    });
            });
    },

    showWelcome: function() {
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        // Only show welcome if no messages
        if (container.querySelectorAll('.bot-message, .user-message').length > 0) return;
        
        this.addBot(this.t('welcome'));
    },

    handleSend: function() {
        const inp = document.getElementById('chatInput');
        if (!inp) return;
        
        const msg = inp.value.trim();
        if (!msg || this.isTyping) return;
        
        inp.value = '';
        inp.focus();
        this.processInput(msg);
    },

    processInput: function(msg) {
        const self = this;
        
        self.addUser(msg);
        self.setTyping(true);
        
        self.getResponse(msg)
            .then(reply => {
                self.setTyping(false);
                self.addBot(reply || 'Sorry, something went wrong. Please try again.');
            })
            .catch(error => {
                console.error('Chat error:', error);
                self.setTyping(false);
                self.addBot('Sorry, something went wrong. Please try again.');
            });
    },

    getResponse: function(msg) {
        const self = this;
        const lower = msg.toLowerCase().trim();

        // Emergency check (in all languages)
        for (const emergency of EMERGENCIES) {
            if (lower.includes(emergency.toLowerCase())) {
                return Promise.resolve(self.emergencyResponse(lower));
            }
        }

        // Greetings (in multiple languages)
        if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|नमस्ते|హలో|నమస్కారం|नमस्कार|ନମସ୍କାର|হ্যালো|নমস্কার)\b/i.test(lower)) {
            return Promise.resolve('👋 ' + this.t('welcome').split('\n')[0]);
        }

        // Thanks
        if (/thank|thanks|धन्यवाद|ధన్యవాదాలు|आभार|ଧନ୍ୟବାଦ|ধন্যবাদ/i.test(lower)) {
            return Promise.resolve('You are welcome! Stay healthy. Always consult a real doctor for proper diagnosis and treatment.');
        }

        // First aid
        if (/first aid|what to do for|how to treat|firstaid|प्राथमिक चिकित्सा|ప్రథమ చికిత్స|प्रथमोपचार|ପ୍ରାଥମିକ ଚିକିତ୍ସା|প্রাথমিক চিকিৎসা/i.test(lower)) {
            return Promise.resolve(self.firstAidResponse(lower));
        }

        // Disease info
        if (/what is|tell me about|explain|information about|define|क्या है|అంటే ఏమిటి|म्हणजे काय|କଣ|কি/i.test(lower)) {
            return Promise.resolve(self.diseaseInfoResponse(lower));
        }

        // Symptom analysis
        const symptoms = self.extractSymptoms(lower);
        if (symptoms.length > 0) {
            return self.predictResponse(symptoms);
        }

        return Promise.resolve(this.t('default'));
    },

    extractSymptoms: function(text) {
        const found = {};
        const words = text.toLowerCase();
        
        for (const [phrase, symptom] of PHRASE_INDEX) {
            if (!found[symptom] && words.includes(phrase.toLowerCase())) {
                found[symptom] = true;
            }
        }
        
        return Object.keys(found);
    },

    predictResponse: function(symptoms) {
        const self = this;

        if (!self.mlReady) {
            return Promise.resolve(self.ruleBasedResponse(symptoms));
        }

        console.log('Sending symptoms to ML API:', symptoms);

        return fetch(`${this.mlApiUrl}/predict-disease`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            mode: 'cors',
            body: JSON.stringify({ symptoms: symptoms })
        })
        .then(response => {
            console.log('ML API response status:', response.status);
            if (!response.ok) {
                if (response.status === 404) {
                    // Try the regular predict endpoint as fallback
                    return fetch(`${self.mlApiUrl}/predict`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        mode: 'cors',
                        body: JSON.stringify({ symptoms: symptoms })
                    });
                }
                throw new Error(`API error: ${response.status}`);
            }
            return response;
        })
        .then(response => response.json())
        .then(data => {
            console.log('ML API response data:', data);
            if (data.error) {
                throw new Error(data.error);
            }
            return self.formatMLResult(data, symptoms);
        })
        .catch(error => {
            console.warn('ML predict failed:', error.message);
            self.mlReady = false;
            return self.ruleBasedResponse(symptoms);
        });
    },

    formatMLResult: function(data, symptoms) {
        const conf = data.confidence || 0;
        let confLabel = this.t('low', 'ml');
        let confIcon = '🟢';
        
        if (conf >= 80) {
            confLabel = this.t('high', 'ml');
            confIcon = '🔴';
        } else if (conf >= 60) {
            confLabel = this.t('moderate', 'ml');
            confIcon = '🟡';
        }

        // Translate symptoms if available
        const translatedSymptoms = symptoms.map(s => {
            return TRANSLATIONS[this.currentLanguage]?.symptoms?.[s] || 
                   TRANSLATIONS['en'].symptoms?.[s] || 
                   s.replace(/_/g, ' ');
        }).join(', ');

        let lines = [];
        lines.push(`🤖 **${this.t('title', 'ml')}**`);
        lines.push('');
        lines.push(`📋 **${this.t('predicted', 'ml')}** ${data.disease}`);
        lines.push(`${confIcon} **${this.t('confidence', 'ml')}** ${conf}% (${confLabel})`);
        lines.push('');

        if (data.description) {
            lines.push(`📝 **${this.t('about', 'ml')}**`);
            lines.push(data.description);
            lines.push('');
        }

        if (data.precautions && data.precautions.length > 0) {
            lines.push(`✅ **${this.t('precautions', 'ml')}**`);
            data.precautions.forEach((precaution, index) => {
                lines.push(`  ${index + 1}. ${precaution}`);
            });
            lines.push('');
        }

        if (data.top3 && data.top3.length > 1) {
            lines.push(`📊 **${this.t('top', 'ml')}**`);
            data.top3.forEach((item, index) => {
                const rank = index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉';
                lines.push(`  ${rank} ${item.disease} (${item.confidence}%)`);
            });
            lines.push('');
        }

        lines.push(`🔍 **${this.t('symptoms', 'ml')}** ${translatedSymptoms}`);
        lines.push('');
        lines.push(this.t('disclaimer', 'ml'));

        return lines.join('\n');
    },

    ruleBasedResponse: function(symptoms) {
        const has = (s) => symptoms.includes(s);
        
        // Translate symptoms
        const translatedSymptoms = symptoms.map(s => {
            return TRANSLATIONS[this.currentLanguage]?.symptoms?.[s] || 
                   TRANSLATIONS['en'].symptoms?.[s] || 
                   s.replace(/_/g, ' ');
        }).join(', ');

        let lines = [];
        lines.push(`🤖 **${this.t('offline')}**`);
        lines.push('');
        lines.push(`📋 **${this.t('symptoms', 'ml')}** ${translatedSymptoms}`);
        lines.push('');

        // Emergency cardiac
        if (has('chest_pain') || has('fast_heart_rate')) {
            return `🚨 **${this.t('title', 'emergency')}**\n\n` +
                `🫀 **${this.t('heart', 'emergency')}**\n\n` +
                `📞 **${this.t('call', 'emergency')}**\n\n` +
                `🚑 **${this.t('while_waiting', 'emergency')}**\n` +
                `• ${this.t('advice_cardiac_1')}\n` +
                `• ${this.t('advice_cardiac_2')}\n` +
                `• ${this.t('advice_cardiac_3')}`;
        }

        // Fever combinations
        if (has('high_fever') || has('mild_fever') || has('fever')) {
            if (has('joint_pain') || has('muscle_pain')) {
                lines.push(`🦟 **${this.t('possible')}** Dengue Fever, Chikungunya, or Viral Fever`);
            } else if (has('cough') || has('breathlessness')) {
                lines.push(`🫁 **${this.t('possible')}** Pneumonia, Influenza, Bronchitis, COVID-19`);
            } else if (has('vomiting') || has('diarrhoea')) {
                lines.push(`🦠 **${this.t('possible')}** Typhoid, Gastroenteritis, Food Poisoning`);
            } else {
                lines.push(`🌡️ **${this.t('possible')}** Viral Fever, Malaria, Typhoid`);
            }
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_fever_1')}`);
            lines.push(`  • ${this.t('advice_fever_2')}`);
            lines.push(`  • ${this.t('advice_fever_3')}`);
            lines.push(`  • ${this.t('advice_fever_4')}`);
        } 
        // Respiratory
        else if (has('cough') && has('breathlessness')) {
            lines.push(`🫁 **${this.t('possible')}** Pneumonia, Asthma, Bronchitis, Tuberculosis`);
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_resp_1')}`);
            lines.push(`  • ${this.t('advice_resp_2')}`);
            lines.push(`  • ${this.t('advice_resp_3')}`);
        } 
        // GI issues
        else if (has('nausea') || has('vomiting') || has('diarrhoea')) {
            lines.push(`🦠 **${this.t('possible')}** Gastroenteritis, Food Poisoning, Typhoid`);
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_gi_1')}`);
            lines.push(`  • ${this.t('advice_gi_2')}`);
            lines.push(`  • ${this.t('advice_gi_3')}`);
        } 
        // Pain issues
        else if (has('joint_pain') || has('muscle_pain')) {
            lines.push(`🦴 **${this.t('possible')}** Arthritis, Dengue, Chikungunya, Viral infection`);
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_joint_1')}`);
            lines.push(`  • ${this.t('advice_joint_2')}`);
            lines.push(`  • ${this.t('advice_joint_3')}`);
        } 
        // Headache
        else if (has('headache') && (has('nausea') || has('vomiting'))) {
            lines.push(`🤕 **${this.t('possible')}** Migraine, Dengue, Hypertension, Viral fever`);
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_head_1')}`);
            lines.push(`  • ${this.t('advice_head_2')}`);
            lines.push(`  • ${this.t('advice_head_3')}`);
        } 
        // Skin issues
        else if (has('itching') || has('skin_rash')) {
            lines.push(`🩺 **${this.t('possible')}** Fungal infection, Allergy, Psoriasis, Impetigo`);
            lines.push('');
            lines.push(`💊 **${this.t('advice')}**`);
            lines.push(`  • ${this.t('advice_skin_1')}`);
            lines.push(`  • ${this.t('advice_skin_2')}`);
            lines.push(`  • ${this.t('advice_skin_3')}`);
        } 
        // Default
        else {
            lines.push(`📋 ${this.t('advice_default_0')}`);
            lines.push('');
            lines.push(`💡 **${this.t('advice_default_label')}**`);
            lines.push(`  • ${this.t('advice_default_1')}`);
            lines.push(`  • ${this.t('advice_default_2')}`);
            lines.push(`  • ${this.t('advice_default_3')}`);
        }

        lines.push('');
        lines.push(this.t('note'));
        
        return lines.join('\n');
    },

    emergencyResponse: function(text) {
        let lines = [];
        lines.push(`🚨 **${this.t('title', 'emergency')}**`);
        lines.push('');

        if (text.includes('heart attack') || text.includes('chest pain') || 
            text.includes('हार्ट अटैक') || text.includes('सीने में दर्द') ||
            text.includes('గుండెపోటు') || text.includes('ఛాతీ నొప్పి') ||
            text.includes('हृदयविकाराचा झटका') || text.includes('छातीत दुखणे') ||
            text.includes('ହୃଦ୍ଘାତ') || text.includes('ଛାତି ଯନ୍ତ୍ରଣା') ||
            text.includes('হার্ট অ্যাটাক') || text.includes('বুকে ব্যথা')) {
            
            lines.push(`🫀 **${this.t('heart', 'emergency')}**`);
            lines.push(`  • ${this.t('call', 'emergency')}`);
            lines.push(`  • ${this.t('while_waiting', 'emergency')}`);
            lines.push(`  • ${this.t('advice_cardiac_sitting')}`);
            lines.push(`  • ${this.t('advice_cardiac_2')}`);
            lines.push(`  • ${this.t('advice_cardiac_cpr')}`);
            
        } else if (text.includes('stroke') || text.includes('स्ट्रोक') || 
                   text.includes('స్ట్రోక్') || text.includes('স্ট্রোক') ||
                   text.includes('ସ୍ଟ୍ରୋକ୍')) {
            
            lines.push(`🧠 **${this.t('stroke', 'emergency')}**`);
            lines.push(`  • ${this.t('fast_face', 'emergency')}`);
            lines.push(`  • ${this.t('fast_arm', 'emergency')}`);
            lines.push(`  • ${this.t('fast_speech', 'emergency')}`);
            lines.push(`  • ${this.t('fast_time', 'emergency')}`);
            
        } else if (text.includes('seizure') || text.includes('दौरा') || 
                   text.includes('మూర్ఛ') || text.includes('अपस्मार') ||
                   text.includes('ବାତ') || text.includes('খিঁচুনি')) {
            
            lines.push(`⚡ **${this.t('seizure', 'emergency')}**`);
            lines.push(`  • ${this.t('advice_seizure_1')}`);
            lines.push(`  • ${this.t('advice_seizure_2')}`);
            lines.push(`  • ${this.t('advice_seizure_3')}`);
            lines.push(`  • ${this.t('advice_seizure_4')}`);
            
        } else if (text.includes('suicide') || text.includes('आत्महत्या') || 
                   text.includes('ఆత్మహత్య') || text.includes('ଆତ୍ମହତ୍ୟା') ||
                   text.includes('আত্মহত্যা')) {
            
            lines.push(`🆘 **${this.t('crisis', 'emergency')}**`);
            lines.push(`  • ${this.t('icall', 'emergency')}`);
            lines.push(`  • ${this.t('vandrevala', 'emergency')}`);
            lines.push(`  • ${this.t('stay', 'emergency')}`);
            
        } else {
            lines.push(`📞 **${this.t('numbers', 'emergency')}**`);
            lines.push(`  • ${this.t('ambulance', 'emergency')}`);
            lines.push(`  • ${this.t('police', 'emergency')}`);
            lines.push(`  • ${this.t('fire', 'emergency')}`);
            lines.push(`  • ${this.t('poison', 'emergency')}`);
        }

        lines.push('');
        lines.push(this.t('do_not_delay', 'emergency'));
        
        return lines.join('\n');
    },

    firstAidResponse: function(text) {
        const lower = text.toLowerCase();
        
        // Burns
        if (lower.includes('burn') || lower.includes('जल') || lower.includes('కాలిన') || 
            lower.includes('भाज') || lower.includes('ପୋଡ଼') || lower.includes('পোড়া')) {
            return this.t('burns', 'firstaid');
        }
        
        // Bleeding
        if (lower.includes('bleed') || lower.includes('खून') || lower.includes('రక్త') || 
            lower.includes('रक्त') || lower.includes('ରକ୍ତ') || lower.includes('রক্ত')) {
            return this.t('bleeding', 'firstaid');
        }
        
        // Choking
        if (lower.includes('chok') || lower.includes('गला') || lower.includes('ఉక్కిరి') || 
            lower.includes('गुदमर') || lower.includes('ଶ୍ୱାସ') || lower.includes('শ্বাস')) {
            return this.t('choking', 'firstaid');
        }
        
        // Fracture
        if (lower.includes('fracture') || lower.includes('broken bone') || 
            lower.includes('फ्रैक्चर') || lower.includes('పగులు') || 
            lower.includes('फ्रॅक्चर') || lower.includes('ହାଡ଼ ଭାଙ୍ଗିବା') || 
            lower.includes('ফ্র্যাকচার')) {
            return this.t('fracture', 'firstaid');
        }
        
        // Snake bite
        if (lower.includes('snake') || lower.includes('सांप') || lower.includes('పాము') || 
            lower.includes('साप') || lower.includes('ସାପ') || lower.includes('সাপ')) {
            return this.t('snake', 'firstaid');
        }
        
        return this.t('help', 'firstaid');
    },

    diseaseInfoResponse: function(text) {
        const lower = text.toLowerCase();
        
        // Check for each disease using multilingual keywords
        const diseaseKeywords = {
            'diabetes': ['diabetes', 'डायबिटीज', 'మధుమేహం', 'मधुमेह', 'ମଧୁମେହ', 'ডায়াবেটিস'],
            'malaria': ['malaria', 'मलेरिया', 'మలేరియా', 'मलेरिया', 'ମ୍ୟାଲେରିଆ', 'ম্যালেরিয়া'],
            'dengue': ['dengue', 'डेंगू', 'డెంగ్యూ', 'डेंग्यू', 'ଡେଙ୍ଗୁ', 'ডেঙ্গু'],
            'typhoid': ['typhoid', 'टाइफाइड', 'టైఫాయిడ్', 'टायफॉइड', 'ଟାଇଫଏଡ', 'টাইফয়েড'],
            'tuberculosis': ['tuberculosis', 'tb', 'टीबी', 'క్షయ', 'क्षय', 'ଯକ୍ଷ୍ମା', 'যক্ষ্মা'],
            'pneumonia': ['pneumonia', 'निमोनिया', 'న్యుమోనియా', 'न्यूमोनिया', 'ନିମୋନିଆ', 'নিউমোনিয়া'],
            'asthma': ['asthma', 'अस्थमा', 'ఆస్తమా', 'दमा', 'ଆଜମା', 'হাঁপানি'],
            'hypertension': ['hypertension', 'हाइपरटेंशन', 'హైపర్టెన్షన్', 'उच्च रक्तदाब', 'ଉଚ୍ଚ ରକ୍ତଚାପ', 'উচ্চ রক্তচাপ'],
            'jaundice': ['jaundice', 'पीलिया', 'కామెర్లు', 'कावीळ', 'ଜଣ୍ଡିସ', 'জন্ডিস'],
            'aids': ['aids', 'एड्स', 'ఎయిడ్స్', 'एड्स', 'ଏଡସ', 'এইডস'],
            'covid': ['covid', 'कोविड', 'కోవిడ్', 'कोविड', 'କୋଭିଡ', 'কোভিড'],
            'flu': ['flu', 'फ्लू', 'ఫ్లూ', 'फ्लू', 'ଫ୍ଲୁ', 'ফ্লু']
        };

        for (const [disease, keywords] of Object.entries(diseaseKeywords)) {
            if (keywords.some(keyword => lower.includes(keyword.toLowerCase()))) {
                return this.t(disease, 'diseases') + '\n\n' + this.t('consult', 'diseases');
            }
        }
        
        return this.t('help', 'diseases');
    },

    defaultResponse: function() {
        return this.t('default');
    },

    // UI Methods
    addUser: function(text) {
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        const div = document.createElement('div');
        div.className = 'user-message';
        div.innerHTML = '<i class="fas fa-user"></i><div class="message-content">' + this.escapeHtml(text) + '</div>';
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    },

    addBot: function(text) {
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        const div = document.createElement('div');
        div.className = 'bot-message';
        div.innerHTML = '<i class="fas fa-robot"></i><div class="message-content">' + this.formatMessage(text) + '</div>';
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    },

    setTyping: function(isTyping) {
        this.isTyping = isTyping;
        
        const oldIndicator = document.getElementById('typingIndicator');
        if (oldIndicator) oldIndicator.remove();
        
        if (!isTyping) return;
        
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        const div = document.createElement('div');
        div.className = 'bot-message';
        div.id = 'typingIndicator';
        div.innerHTML = '<i class="fas fa-robot"></i><div class="message-content"><i class="fas fa-circle-notch fa-spin"></i> ' + 
                       this.t('thinking') + '</div>';
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    },

    formatMessage: function(text) {
        // Convert markdown-style bold to HTML
        let formatted = this.escapeHtml(text)
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        // Convert URLs to links
        formatted = formatted.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
        
        // Convert newlines to <br>
        formatted = formatted.replace(/\n/g, '<br>');
        
        return formatted;
    },

    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    clearHistory: function() {
        if (!confirm('Clear all chat history?')) return;
        
        const container = document.getElementById('chatMessages');
        if (container) {
            container.innerHTML = '';
            this.showWelcome();
        }
    },

    exportHistory: function() {
        const messages = document.querySelectorAll('#chatMessages .bot-message, #chatMessages .user-message');
        if (!messages.length) {
            alert('No chat history to export.');
            return;
        }

        let text = 'HealthAware+ Chat Export\n';
        text += '='.repeat(40) + '\n';
        text += new Date().toLocaleString() + '\n';
        text += '='.repeat(40) + '\n\n';

        messages.forEach(msg => {
            const role = msg.classList.contains('user-message') ? 'You' : 'Assistant';
            const content = msg.querySelector('.message-content')?.innerText || '';
            text += `[${role}]\n${content}\n\n`;
        });

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `healthaware_chat_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

// Global functions for HTML onclick
window.sendMessage = function() {
    const inp = document.getElementById('chatInput');
    if (!inp) return;
    const msg = inp.value.trim();
    if (!msg || Chatbot.isTyping) return;
    inp.value = '';
    inp.focus();
    Chatbot.processInput(msg);
};

window.handleChatKeyPress = function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        window.sendMessage();
    }
};

window.clearChatHistory = function() {
    Chatbot.clearHistory();
};

window.exportChatHistory = function() {
    Chatbot.exportHistory();
};

// Sync chatbot language when i18n fires languageChanged event
window.addEventListener('languageChanged', function(e) {
    if (Chatbot && e.detail && e.detail.language) {
        Chatbot.currentLanguage = e.detail.language;
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    window.HealthChatbot = Chatbot;
    Chatbot.init();
});

// Backup initialization in case i18n-ready event fires before listener is added
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(() => {
        if (!Chatbot.initialized && window.i18n && window.i18n.translations?.common) {
            console.log('Backup initialization triggered');
            Chatbot.init();
        }
    }, 500);
}