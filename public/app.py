"""
VitalCare — Campus Health Companion
Complete Single-File Python Flask Application (app.py) for College Submission
Tagline: Your Health, Our Priority
Phone: College Clinic - 0121-XXXXXX | Email: vitalcare.campus@gmail.com
Address: VitalCare, College Campus, Muzaffarnagar, Uttar Pradesh

How to Run:
  1. pip install flask
  2. python app.py
  3. Open http://127.0.0.1:5000 in your browser
"""

from datetime import datetime
from flask import Flask, jsonify, render_template_string, request

app = Flask(__name__)

# In-memory storage for enrolled patients, appointments, health records, and messages
PATIENTS = []
APPOINTMENTS = []
HEALTH_RECORDS = []
CONTACT_MESSAGES = []

DOCTORS = [
    {"name": "Dr. Anjali Sharma", "specialty": "General Physician", "timing": "Mon-Sat 9:00 AM - 4:00 PM"},
    {"name": "Dr. Rohan Verma", "specialty": "Mental Health", "timing": "Mon-Fri 10:00 AM - 6:00 PM"},
    {"name": "Dr. Neha Singh", "specialty": "Skin", "timing": "Tue, Thu, Sat 10:00 AM - 3:00 PM"},
    {"name": "Dr. Amit Kumar", "specialty": "Orthopedic", "timing": "Mon, Wed, Fri 11:00 AM - 5:00 PM"},
    {"name": "Dr. Priya Gupta", "specialty": "Gynecologist", "timing": "Mon-Sat 9:30 AM - 2:30 PM"},
]

# Instant 0ms All-Disease Knowledge Base (English + Hindi/Hinglish)
DISEASE_KB = [
    {
        "keys": ["viral", "viral fever"],
        "title": "Viral Fever",
        "en": [
            "Fever caused by seasonal viruses spreading via air or weather changes.",
            "Fever, throat irritation, runny nose, fatigue, and body ache.",
            "Steam inhalation twice daily, warm tulsi-ginger water, lukewarm sponging.",
            "Paracetamol 500mg after food; Cetirizine 10mg at night if runny nose.",
            "Eat: Khichdi, vegetable soup, ORS. Avoid: Ice cream, cold drinks, oily food.",
            "Wear a mask around roommates and take complete bed rest.",
            "Fever > 103 F, lasting > 4 days, or difficulty breathing.",
        ],
        "hi": [
            "Mausam badalne ya virus ke phailne se aane wala bukhar.",
            "Bukhar, gale mein kharash, naak behna, thakan aur badan dard.",
            "Din mein 2 baar bhaap lein, tulsi-adrak kadha piyein, gungune pani se sponge karein.",
            "Khane ke baad Paracetamol 500mg aur naak behne par raat ko Cetirizine 10mg.",
            "Khayein: Khichdi, soup, ORS. Na khayein: Cold drink, ice cream, tala khana.",
            "Hostel mein mask pehnein aur poora aaram karein.",
            "Bukhar 4 din se zyada rahe ya saans lene mein takleef ho.",
        ],
    },
    {
        "keys": ["dengue", "dengi", "platelet"],
        "title": "Dengue Fever",
        "en": [
            "Aedes mosquito viral infection that can lower blood platelets.",
            "High fever, pain behind eyes, severe joint/muscle ache, skin rash.",
            "Drink plenty of ORS, coconut water, and fresh papaya leaf juice or kiwi.",
            "ONLY Paracetamol for fever. NEVER take Ibuprofen or Aspirin.",
            "Eat: Kiwi, pomegranate, papaya, ORS. Avoid: Spicy, oily, dark junk foods.",
            "Get CBC & NS1 blood test within 48 hours and sleep under mosquito net.",
            "Bleeding gums/nose, severe stomach pain, or falling platelets.",
        ],
        "hi": [
            "Aedes machhar ke katne se hone wala viral infection jisme platelets kam hote hain.",
            "Tez bukhar, aankhon ke peeche dard, jodon mein dard aur skin par daane.",
            "Khoob ORS, nariyal pani, papite ke patte ka ras aur kiwi lein.",
            "Sirf Paracetamol lein. Ibuprofen ya Aspirin BILKUL NA lein.",
            "Khayein: Anar, kiwi, papita, ORS. Na khayein: Mirch-masala aur tala khana.",
            "CBC aur NS1 blood test karwayein aur machhardani use karein.",
            "Masoodon/naak se khoon aaye, tez pet dard ya platelets girein.",
        ],
    },
    {
        "keys": ["malaria"],
        "title": "Malaria",
        "en": [
            "Mosquito-borne parasitic infection causing cyclic chills and high fever.",
            "Intense shivering chills followed by high fever and heavy sweating.",
            "Keep warm during chills, lukewarm sponge during fever, hydrate well.",
            "Confirmed blood test + doctor-prescribed antimalarial course.",
            "Eat: Light soup, boiled apple, ORS. Avoid: Heavy fried meats and caffeine.",
            "Use mosquito repellent and complete full prescribed course.",
            "Yellow eyes, dark urine, confusion, or breathlessness.",
        ],
        "hi": [
            "Anopheles machhar ke katne se thand lagkar aane wala bukhar.",
            "Tez kampkampi ke sath bukhar chadhna aur paseena aakar utarna.",
            "Thand mein kambal odhein, bukhar mein ORS aur fluids badhayein.",
            "Malaria blood test ke baad doctor ki antimalarial dawai poori karein.",
            "Khayein: Halka soup, seb, ORS. Na khayein: Heavy non-veg aur tala khana.",
            "Sham ko full sleeves pehnein aur mosquito repellent lagayein.",
            "Aankhein peeli dikhein, behoshi ya saans phoolne lage.",
        ],
    },
    {
        "keys": ["typhoid", "tyfoid"],
        "title": "Typhoid Fever",
        "en": [
            "Bacterial infection (Salmonella Typhi) from contaminated food or water.",
            "Rising daily fever, stomach discomfort, headache, weakness.",
            "Drink only boiled/RO water, sip ORS, take complete bed rest.",
            "Doctor-prescribed antibiotic course after Widal/Typhidot blood test.",
            "Eat: Soft khichdi, banana, curd, boiled potato. Avoid: Street food and raw salad.",
            "Wash hands before meals and avoid outside food for 3-4 weeks.",
            "Severe belly swelling/pain or blood in stool.",
        ],
        "hi": [
            "Gande pani ya bahar ke khane se hone wala bacterial infection.",
            "Roz badhne wala bukhar, pet dard, bhookh kam hona aur kamzori.",
            "Sirf ubla ya RO pani piyein, ORS lein aur poora aaram karein.",
            "Typhoid blood test ke baad doctor ki di hui antibiotic dawai lein.",
            "Khayein: Naram khichdi, kela, dahi, ubla aloo. Na khayein: Street food aur mirch-masala.",
            "3-4 hafte bahar ka khana bilkul band rakhein.",
            "Pet mein tez dard ya potty mein khoon aaye.",
        ],
    },
    {
        "keys": ["fever", "bukhar", "bukhaar", "temperature"],
        "title": "Fever (Bukhar)",
        "en": [
            "Temporary rise in body temperature as your immune system fights infection.",
            "Warm forehead, chills, body ache, headache, sweating, weakness.",
            "Cool damp cloth on forehead, lukewarm water sponge, tulsi-ginger tea.",
            "Paracetamol 500mg after food every 6-8 hours if fever exceeds 100 F.",
            "Eat: Moong dal khichdi, clear soup, ORS, coconut water. Avoid: Oily and ice-cold foods.",
            "Rest well, wear light cotton clothes, and monitor temperature.",
            "Fever > 103 F, lasting > 3 days, confusion, stiff neck, or rash.",
        ],
        "hi": [
            "Infection se ladte waqt sharir ka temperature badhna.",
            "Matha garam rehna, thand lagna, badan dard, sar dard aur kamzori.",
            "Mathe par thande pani ki patti rakhein, gungune pani se sponge karein, tulsi-adrak kadha piyein.",
            "Khane ke baad Paracetamol 500mg le sakte hain.",
            "Khayein: Moong dal khichdi, dalia, ORS, nariyal pani. Na khayein: Cold drink, tala-bhuna.",
            "Poora aaram karein aur har 4 ghante mein thermometer se check karein.",
            "Bukhar 103 F se upar jaye, 3 din se zyada rahe ya behoshi aaye.",
        ],
    },
    {
        "keys": ["migraine", "headache", "sar dard", "sir dard"],
        "title": "Headache & Migraine",
        "en": [
            "Head or temple pain triggered by dehydration, screen fatigue, stress, or migraine.",
            "Throbbing forehead or one-sided pain, eye strain, light sensitivity.",
            "Drink 2 glasses of water, rest in a dark quiet room, apply cool pack/balm.",
            "Paracetamol 500mg after a light snack; see physician if weekly migraines.",
            "Eat: Fresh fruits, soaked almonds, ginger tea. Avoid: Skipping meals and excess coffee.",
            "Follow the 20-20-20 screen rule and sleep 7-8 hours daily.",
            "Sudden worst headache with fever, stiff neck, or blurred vision.",
        ],
        "hi": [
            "Pani ki kami, screen fatigue, stress ya migraine se sir mein dard.",
            "Mathe ya aadhe sir mein tez dard, aankhon mein thakan, roshni se chidh.",
            "2 glass pani piyein, andhere shant kamre mein aaram karein aur balm/barf lagayein.",
            "Halka khakar Paracetamol 500mg le sakte hain.",
            "Khayein: Phal, bheege badam, adrak chai. Na khayein: Khali pet na rahein, zyada coffee.",
            "Har 20 minute mein screen se break lein aur 7-8 ghante soyein.",
            "Achanak asahniya dard, gardan akadna ya dhundhla dikhna.",
        ],
    },
    {
        "keys": ["cold", "cough", "flu", "sore throat", "throat", "sinus", "tonsils", "asthma", "breathing", "zukam", "khansi", "gala", "saans"],
        "title": "Cold, Cough, Throat & Breathing Care",
        "en": [
            "Upper airway viral infection, throat inflammation, sinus congestion, or asthma flare.",
            "Runny nose, sneezing, dry/wet cough, painful swallowing, or wheezing.",
            "Warm salt-water gargle 3-4 times daily, steam inhalation, honey-ginger tea.",
            "Cetirizine 10mg at night for cold; prescribed inhaler immediately for asthma.",
            "Eat: Warm soup, turmeric milk, warm water. Avoid: Ice cream, cold drinks, fried snacks.",
            "Wear a mask in dust/crowds and keep chest covered.",
            "Shortness of breath, bluish lips, chest pain, or cough > 2 weeks.",
        ],
        "hi": [
            "Sardi-zukam, khansi, gale mein sujan, sinus ya saans ki nali mein takleef.",
            "Naak behna, chheenk, khansi, nigalte waqt dard ya saans phoolna.",
            "Namak ke gungune pani se garare, din mein 2 baar bhaap, adrak-shehad chai.",
            "Zukam mein Cetirizine 10mg; asthma ho toh apna prescribed inhaler turant use karein.",
            "Khayein: Garam soup, haldi doodh, gunguna pani. Na khayein: Cold drink, ice cream, tala khana.",
            "Dhool-dhuein mein mask pehnein.",
            "Saans lene mein rukawat, seene mein dard ya 2 hafte se zyada khansi.",
        ],
    },
    {
        "keys": ["stomach", "gas", "acidity", "constipation", "diarrhea", "vomiting", "nausea", "food poisoning", "pet", "kabz", "dast", "ulti", "jalan"],
        "title": "Stomach, Gas, Acidity & Digestion Care",
        "en": [
            "Digestive upset from excess stomach acid, trapped gas, constipation, or food infection.",
            "Abdominal cramps, chest burning, bloating, watery stools, or nausea.",
            "Ajwain warm water (gas), chilled milk (acidity), isabgol (constipation), ORS sips (diarrhea/vomiting).",
            "Pantoprazole 40mg / Antacid for acidity; ORS + Zinc + Probiotic for diarrhea.",
            "Eat: Banana, curd rice, khichdi, papaya. Avoid: Spicy curry, street food, soda.",
            "Walk 10 minutes after meals and drink clean boiled/RO water.",
            "Sharp lower-right belly pain, blood in stool/vomit, or no urine for 6+ hours.",
        ],
        "hi": [
            "Gas, acidity, kabz, food poisoning ya pet ke infection ki wajah se takleef.",
            "Pet marod, seene mein jalan, pet phoolna, dast ya ulti.",
            "Gas mein ajwain pani, acidity mein thanda doodh, kabz mein isabgol, dast-ulti mein ORS.",
            "Acidity mein Pantoprazole/Digene; dast mein ORS + Zinc + Probiotic lein.",
            "Khayein: Kela, dahi-chawal, khichdi, papita. Na khayein: Mirch-masala, bahar ka khana.",
            "Khane ke baad 10 minute tahlein aur saaf pani piyein.",
            "Pet ke dayein taraf tez dard, khoon aana ya 24 ghante pani na rukna.",
        ],
    },
    {
        "keys": ["stress", "tension", "anxiety", "depression", "overthinking", "panic", "sleep", "insomnia", "neend", "nind", "tanav", "ghabrahat", "udaasi"],
        "title": "Mental Health, Stress & Sleep Care",
        "en": [
            "Nervous system strain or disrupted sleep cycle from academic stress, screens, or worry.",
            "Racing thoughts, fast heartbeat, low mood, restlessness, or difficulty sleeping.",
            "Practice 4-4-4 box breathing, 20-minute sunlight walk, stop screens 45 min before bed.",
            "Talk confidentially to Dr. Rohan Verma (Mental Health); never self-medicate sleeping pills.",
            "Eat: Walnuts, banana, oats, warm milk. Avoid: Coffee/energy drinks after 4 PM.",
            "Keep fixed wake-up hours and share feelings with trusted friends/counsellors.",
            "Panic attacks or self-harm thoughts — call 14416 or College Clinic - 0121-XXXXXX immediately.",
        ],
        "hi": [
            "Exam stress, overthinking, der raat phone chalane se dimagi dabav aur neend ki kami.",
            "Ghabrahat, dil tez dhadakna, udaasi, bechaini aur neend na aana.",
            "4-4-4 breathing karein, dhoop mein tahlein, sone se 45 min pehle phone door rakhein.",
            "Dr. Rohan Verma se confidential counselling lein; neend ki goli khud se na khayein.",
            "Khayein: Akhrot, kela, oats, gunguna doodh. Na khayein: Sham 4 baje ke baad chai-coffee.",
            "Roz ek hi samay par soyein-jagein aur akele kamre mein band na rahein.",
            "Panic attack ya self-harm ke khayal par turant 14416 ya College Clinic - 0121-XXXXXX par sampark karein.",
        ],
    },
    {
        "keys": ["diet", "weight", "obesity", "diabetes", "sugar", "bp", "heart", "chest", "thyroid", "vitamin", "immunity", "weakness", "tiredness", "anemia", "wazan", "motapa", "kamzori"],
        "title": "Diet, Sugar, BP, Heart & Weakness Care",
        "en": [
            "Metabolic, cardiovascular, or nutritional imbalance affecting energy, weight, or vitals.",
            "Fatigue, dizziness, pale nails (anemia), high thirst (sugar), or chest discomfort.",
            "Balanced plate (50% veggies, 25% protein, 25% grains), 8,000 steps, soaked dates/raisins.",
            "Continue prescribed Sugar/BP/Thyroid meds; get CBC/ECG immediately for chest pain.",
            "Eat: Spinach, pomegranate, millets, sprouts, curd. Avoid: Excess salt, sugar, fried snacks.",
            "Track BP, Sugar, and Weight regularly in Health Records.",
            "Crushing chest pain, fainting, BP >= 180/120, or sugar < 70 — call 108 immediately.",
        ],
        "hi": [
            "Poshan ki kami, khoon ki kami, sugar, BP, thyroid ya heart se judi samasya.",
            "Thakan, chakkar aana, nakhun peela padna, zyada pyas ya seene mein bhaaripan.",
            "Santulit thali, roz 8,000 kadam walk, bheege khajoor-kishmish aur palak-anar.",
            "Sugar/BP/Thyroid ki dawai samay par lein; seene ke dard mein turant ECG karwayein.",
            "Khayein: Palak, anar, dal, sprouts, dahi. Na khayein: Zyada namak, cheeni, tala khana.",
            "Health Records mein BP, Sugar aur Weight note karte rahein.",
            "Seene mein tez dard, behoshi ya BP 180+ par turant 108 call karein.",
        ],
    },
    {
        "keys": ["back", "neck", "joint", "knee", "body pain", "allergy", "pimple", "acne", "eczema", "itching", "hair", "dandruff", "period", "pcos", "pregnancy", "uti", "urine", "eye", "ear", "tooth", "ulcer", "jaundice", "liver", "kidney", "dehydration", "sun stroke", "injury", "sprain", "fracture", "burn", "cut", "wound", "kamar", "ghutne", "muhase", "baal", "khujli", "peshab", "chot", "moch", "jal", "piliya", "pathri"],
        "title": "Specialist Care (Ortho, Skin, Women, ENT & First Aid)",
        "en": [
            "Localized joint/posture strain, skin/scalp issue, women health, UTI, organ care, or trauma.",
            "Pain, swelling, pimples/rashes, hair fall, cramps, burning urine, or injury/burn.",
            "R.I.C.E. for sprains, 15-min cool running water for burns, ORS for dehydration/sunstroke, clove oil for toothache.",
            "Consult Campus Specialists: Dr. Amit Kumar (Ortho), Dr. Neha Singh (Skin), Dr. Priya Gupta (Gynecology).",
            "Eat: Clean home food, protein, coconut water, Vitamin C fruits. Avoid: Oil/butter in jaundice.",
            "Never pop pimples, never put toothpaste on burns, and never use random steroid creams.",
            "Uncontrolled bleeding, bone deformity, lip/throat swelling, or major burns — call 108 NOW.",
        ],
        "hi": [
            "Kamar-jodon ka dard, skin-baal ki samasya, periods/UTI, piliya/pathri ya chot-moch.",
            "Dard, sujan, muhase, khujli, baal jhadna, peshab mein jalan ya chot/jalna.",
            "Moch mein R.I.C.E., jalne par 15 min thanda nal ka pani, loo mein ORS, daant mein laung tel.",
            "Specialist se milein: Dr. Amit Kumar (Ortho), Dr. Neha Singh (Skin), Dr. Priya Gupta (Gynecology).",
            "Khayein: Ghar ka sada khana, nariyal pani, phal. Piliya mein tel-ghee bilkul band.",
            "Pimple na fodein, jale par toothpaste/barf na lagayein, steroid cream bina puche na lagayein.",
            "Tez khoon behna, haddi tootna, gale mein sujan ya bada jalav — turant 108 call karein.",
        ],
    },
]


def detect_hinglish(text: str) -> bool:
    if any("\u0900" <= ch <= "\u097F" for ch in text):
        return True
    markers = ("mujhe", "hai", "dard", "bukhar", "neend", "pet", "sar", "gala", "kya", "batao", "nhi", "nahi", "chot", "peshab")
    lower = text.lower()
    return any(word in lower for word in markers)


def generate_instant_ai_reply(message: str) -> str:
    lower = message.lower().strip()
    is_hi = detect_hinglish(message)

    matched = None
    for item in DISEASE_KB:
        if any(k in lower for k in item["keys"]):
            matched = item
            break

    if not matched:
        if is_hi:
            return (
                "Namaste! Main VitalCare AI hoon. Kripya apni takleef likhein — jaise bukhar, sar dard, pet dard, "
                "acidity, stress, neend na aana, pimples, periods, kamzori, ya chot.\n\n"
                "Disclaimer: Yeh sirf sujhav hai, gambhir samasya ke liye doctor se zaroor milein."
            )
        return (
            "Hello! I am VitalCare AI. Please mention your symptom — such as fever, headache, stomach pain, "
            "acidity, stress, insomnia, acne, periods, UTI, or injury — for an instant full care plan.\n\n"
            "Note: This is only suggestion, please consult doctor for serious problem."
        )

    d = matched["hi"] if is_hi else matched["en"]
    disclaimer = (
        "Disclaimer: Yeh sirf sujhav hai, gambhir samasya ke liye doctor se zaroor milein."
        if is_hi
        else "Note: This is only suggestion, please consult doctor for serious problem."
    )
    return (
        f"{matched['title']}\n"
        f"- What is this problem?: {d[0]}\n"
        f"- Symptoms: {d[1]}\n"
        f"- Home Remedy (Gharelu Upay): {d[2]}\n"
        f"- Medicine Suggestion: {d[3]}\n"
        f"- What to Eat / What Not to Eat: {d[4]}\n"
        f"- Precaution: {d[5]}\n"
        f"- When to See Doctor Urgently: {d[6]}\n\n"
        f"{disclaimer}"
    )


HTML_TEMPLATE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VitalCare — Your Health, Our Priority</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .page-section { display: none; }
    .page-section.active { display: block; }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  <header class="sticky top-0 z-40 bg-gradient-to-r from-teal-700 via-cyan-800 to-slate-900 text-white shadow">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <button onclick="showPage('home')" class="text-xl font-bold cursor-pointer">VitalCare</button>
      <nav class="hidden lg:flex items-center gap-5 text-sm font-medium">
        <button onclick="showPage('home')" class="hover:text-teal-200 cursor-pointer">Home</button>
        <button onclick="showPage('dashboard')" class="hover:text-teal-200 cursor-pointer">Dashboard</button>
        <button onclick="showPage('symptoms')" class="hover:text-teal-200 cursor-pointer">Symptom Checker</button>
        <button onclick="showPage('appointment')" class="hover:text-teal-200 cursor-pointer">Appointment</button>
        <button onclick="showPage('mental')" class="hover:text-teal-200 cursor-pointer">Mental Health</button>
        <button onclick="showPage('records')" class="hover:text-teal-200 cursor-pointer">Health Records</button>
        <button onclick="showPage('emergency')" class="text-red-200 font-semibold cursor-pointer">Emergency</button>
        <button onclick="showPage('contact')" class="hover:text-teal-200 cursor-pointer">Contact Us</button>
      </nav>
      <button id="headerBtn" onclick="showPage('enroll')" class="px-4 py-2 rounded-lg bg-white text-slate-900 text-xs font-semibold cursor-pointer">
        Patient Enroll
      </button>
    </div>
    <div class="lg:hidden flex overflow-x-auto gap-3 px-4 py-2 bg-slate-900/60 text-xs border-t border-white/10">
      <button onclick="showPage('home')">Home</button>
      <button onclick="showPage('dashboard')">Dashboard</button>
      <button onclick="showPage('symptoms')">Symptoms</button>
      <button onclick="showPage('appointment')">Appointment</button>
      <button onclick="showPage('mental')">Mental Health</button>
      <button onclick="showPage('records')">Health Records</button>
      <button onclick="showPage('emergency')" class="text-red-300">Emergency</button>
      <button onclick="showPage('contact')">Contact</button>
      <button onclick="showPage('enroll')" class="text-teal-300">Enroll</button>
    </div>
  </header>

  <main class="flex-1">
    <!-- 1. HOME -->
    <section id="page-home" class="page-section active">
      <div class="bg-gradient-to-br from-teal-700 via-cyan-800 to-slate-900 text-white py-12 px-4">
        <div class="max-w-7xl mx-auto space-y-4">
          <div class="text-sm text-teal-200">VitalCare · Campus Health Companion</div>
          <h1 class="text-4xl font-extrabold">Your Health, Our Priority</h1>
          <p class="text-slate-200 max-w-2xl text-sm">Complete campus healthcare: symptom checker, 5 specialist doctors, mental wellness tools, health records, emergency SOS, and 0-second VitalCare AI.</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button onclick="showPage('enroll')" class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-sm cursor-pointer">Patient Enroll</button>
            <button onclick="toggleChat(true)" class="px-5 py-2.5 rounded-xl bg-teal-600/50 border border-white/25 text-white font-semibold text-sm cursor-pointer">Ask VitalCare AI</button>
          </div>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 py-10 space-y-10">
        <div>
          <h2 class="text-2xl font-bold mb-4">Our Campus Doctors</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {% for doc in doctors %}
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div class="font-bold">{{ doc.name }}</div>
              <div class="text-xs font-semibold text-teal-700 mt-1">{{ doc.specialty }}</div>
              <div class="text-xs text-slate-500 mt-2">{{ doc.timing }}</div>
              <button onclick="bookDoc('{{ doc.name }}')" class="mt-4 w-full py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold cursor-pointer">Book Token</button>
            </div>
            {% endfor %}
          </div>
        </div>
        <div class="grid md:grid-cols-3 gap-5 text-sm">
          <div class="bg-white p-5 rounded-2xl border"><strong>How It Works:</strong> Enroll -> Check Symptoms or Ask AI -> Book Token -> Track Vitals.</div>
          <div class="bg-white p-5 rounded-2xl border"><strong>Student Review:</strong> “Booking Dr. Anjali Sharma took seconds and saved my morning classes.” — Aarav Chaudhary</div>
          <div class="bg-white p-5 rounded-2xl border"><strong>Campus Desk:</strong> Phone: College Clinic - 0121-XXXXXX · Email: vitalcare.campus@gmail.com</div>
        </div>
      </div>
    </section>

    <!-- 2. DASHBOARD -->
    <section id="page-dashboard" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Personal Health Dashboard</h1>
      <div class="grid md:grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500">Water Intake</div><div id="wVal" class="text-2xl font-bold mt-1">1750 ml</div><button onclick="addWater()" class="mt-3 px-3 py-1.5 bg-teal-700 text-white rounded-lg text-xs cursor-pointer">+250ml</button></div>
        <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500">Sleep</div><div class="text-2xl font-bold mt-1">7.5 hrs</div></div>
        <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500">Steps</div><div class="text-2xl font-bold mt-1">6,200</div></div>
      </div>
      <div class="bg-white p-6 rounded-2xl border space-y-3">
        <h2 class="font-bold">BMI Calculator</h2>
        <div class="flex flex-wrap gap-3">
          <input id="bh" type="number" value="170" placeholder="Height (cm)" class="px-3 py-2 border rounded-xl text-sm" />
          <input id="bw" type="number" value="64" placeholder="Weight (kg)" class="px-3 py-2 border rounded-xl text-sm" />
          <button onclick="calcBmi()" class="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold cursor-pointer">Calculate</button>
        </div>
        <div id="bOut" class="text-sm font-semibold text-teal-800">BMI: 22.1 (Healthy Range)</div>
      </div>
    </section>

    <!-- 3. SYMPTOM CHECKER -->
    <section id="page-symptoms" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-5">
      <h1 class="text-2xl font-bold">Symptom Checker</h1>
      <div class="bg-white p-6 rounded-2xl border grid md:grid-cols-2 gap-6">
        <div class="space-y-3">
          <select id="sPart" onchange="updateSym()" class="w-full px-3 py-2.5 border rounded-xl text-sm">
            <option value="fever">General &amp; Fever</option>
            <option value="head">Head &amp; Mind</option>
            <option value="stomach">Stomach &amp; Digestion</option>
          </select>
          <select id="sName" onchange="showSymRes()" class="w-full px-3 py-2.5 border rounded-xl text-sm"></select>
        </div>
        <div id="sRes" class="p-4 bg-slate-50 border rounded-xl text-sm space-y-1"></div>
      </div>
    </section>

    <!-- 4. APPOINTMENT -->
    <section id="page-appointment" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Book Doctor Appointment</h1>
      <div class="grid md:grid-cols-2 gap-6">
        <form onsubmit="submitAppt(event)" class="bg-white p-6 rounded-2xl border space-y-3">
          <input id="apName" required placeholder="Patient Name" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="apId" required placeholder="College ID" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="apPhone" required placeholder="Phone" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="apDate" type="date" required class="w-full px-3 py-2 border rounded-xl text-sm" />
          <select id="apDoc" class="w-full px-3 py-2 border rounded-xl text-sm">
            {% for doc in doctors %}
            <option value="{{ doc.name }}">{{ doc.name }} — {{ doc.specialty }}</option>
            {% endfor %}
          </select>
          <textarea id="apProb" required placeholder="Problem" class="w-full px-3 py-2 border rounded-xl text-sm"></textarea>
          <button class="w-full py-2.5 bg-teal-700 text-white rounded-xl font-semibold text-sm cursor-pointer">Book Token</button>
        </form>
        <div id="apOut" class="bg-white p-6 rounded-2xl border text-sm text-slate-600">No appointments booked yet.</div>
      </div>
    </section>

    <!-- 5. MENTAL HEALTH -->
    <section id="page-mental" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Mental Health &amp; 4-4-4 Breathing</h1>
      <div class="bg-white p-6 rounded-2xl border text-center space-y-4">
        <div id="brCircle" class="w-36 h-36 mx-auto rounded-full bg-teal-700 text-white flex items-center justify-center font-bold">4-4-4</div>
        <button onclick="toggleBreath()" class="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold cursor-pointer">Start / Stop 4-4-4 Breathing</button>
        <p class="text-xs text-slate-600">Talk to Counsellor: Dr. Rohan Verma (Mental Health) · Wellness Suite Room 204</p>
      </div>
    </section>

    <!-- 6. HEALTH RECORDS (Form Only) -->
    <section id="page-records" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Health Records</h1>
      <div class="grid md:grid-cols-2 gap-6">
        <form onsubmit="submitRec(event)" class="bg-white p-6 rounded-2xl border space-y-3">
          <input id="rBp" placeholder="BP (e.g. 120/80 mmHg)" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="rSugar" placeholder="Sugar (e.g. 95 mg/dL)" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="rWeight" placeholder="Weight (e.g. 64 kg)" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="rAllergy" placeholder="Allergy" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input id="rMed" placeholder="Medicine" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <button class="w-full py-2.5 bg-teal-700 text-white rounded-xl font-semibold text-sm cursor-pointer">Save Record</button>
        </form>
        <div id="rOut" class="bg-white p-6 rounded-2xl border text-sm text-slate-600">No health records saved yet.</div>
      </div>
    </section>

    <!-- 7. EMERGENCY -->
    <section id="page-emergency" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6 text-center">
      <h1 class="text-2xl font-bold text-red-700">Emergency SOS</h1>
      <button onclick="document.getElementById('sosOut').innerText='SOS Alert Triggered! Contact College Clinic - 0121-XXXXXX or call 108'" class="w-40 h-40 rounded-full bg-red-600 text-white text-3xl font-extrabold shadow-xl cursor-pointer">SOS</button>
      <div id="sosOut" class="text-sm font-bold text-red-700"></div>
      <div class="grid sm:grid-cols-4 gap-4 text-sm text-left">
        <a href="tel:108" class="p-4 bg-white border rounded-xl font-bold">Ambulance: 108</a>
        <div class="p-4 bg-white border rounded-xl font-bold">Phone: College Clinic - 0121-XXXXXX</div>
        <a href="tel:1091" class="p-4 bg-white border rounded-xl font-bold">Women Helpline: 1091</a>
        <div class="p-4 bg-white border rounded-xl font-bold">Nearest Hospital: District Hospital, Muzaffarnagar</div>
      </div>
    </section>

    <!-- 8. CONTACT US -->
    <section id="page-contact" class="page-section max-w-6xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Contact Us</h1>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-2xl border space-y-2 text-sm">
          <div><strong>Phone:</strong> College Clinic - 0121-XXXXXX</div>
          <div><strong>Email:</strong> vitalcare.campus@gmail.com</div>
          <div><strong>Address:</strong> VitalCare, College Campus, Muzaffarnagar, Uttar Pradesh</div>
        </div>
        <form onsubmit="event.preventDefault();document.getElementById('cOut').innerText='Message sent!';this.reset();" class="bg-white p-6 rounded-2xl border space-y-3">
          <div class="font-bold text-sm">Contact Form (Messages Only)</div>
          <input required placeholder="Your Name" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <input required placeholder="Email or Phone" class="w-full px-3 py-2 border rounded-xl text-sm" />
          <textarea required rows="3" placeholder="Your Message" class="w-full px-3 py-2 border rounded-xl text-sm"></textarea>
          <button class="px-4 py-2 bg-teal-700 text-white rounded-xl text-sm font-semibold cursor-pointer">Send Message</button>
          <div id="cOut" class="text-xs font-semibold text-emerald-700"></div>
        </form>
      </div>
    </section>

    <!-- 9. PATIENT ENROLL -->
    <section id="page-enroll" class="page-section max-w-4xl mx-auto px-4 py-10 space-y-6">
      <h1 class="text-2xl font-bold">Patient Enroll / Login</h1>
      <form onsubmit="submitEnroll(event)" class="bg-white p-6 rounded-2xl border space-y-3">
        <input id="eName" required placeholder="Full Name" class="w-full px-3 py-2 border rounded-xl text-sm" />
        <input id="eAge" required type="number" placeholder="Age" class="w-full px-3 py-2 border rounded-xl text-sm" />
        <input id="ePhone" required placeholder="Phone" class="w-full px-3 py-2 border rounded-xl text-sm" />
        <input id="eId" required placeholder="College ID" class="w-full px-3 py-2 border rounded-xl text-sm" />
        <select id="eGender" class="w-full px-3 py-2 border rounded-xl text-sm"><option>Female</option><option>Male</option><option>Other</option></select>
        <textarea id="eProb" required placeholder="Problem" class="w-full px-3 py-2 border rounded-xl text-sm"></textarea>
        <button class="w-full py-2.5 bg-teal-700 text-white rounded-xl font-semibold text-sm cursor-pointer">Enroll</button>
      </form>
      <div id="eOut" class="text-lg font-bold text-teal-800"></div>
    </section>
  </main>

  <footer class="bg-slate-900 text-slate-400 text-xs py-5 text-center">
    VitalCare · Your Health, Our Priority · Phone: College Clinic - 0121-XXXXXX · vitalcare.campus@gmail.com
  </footer>

  <!-- FLOATING VITALCARE AI -->
  <div class="fixed bottom-5 right-5 z-50 flex flex-col items-end">
    <div id="aiWin" class="hidden mb-3 w-[360px] max-w-[92vw] h-[480px] bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden">
      <div class="bg-gradient-to-r from-teal-700 to-slate-900 text-white p-3.5 flex justify-between items-center">
        <div><div class="font-bold text-sm">VitalCare AI</div><div class="text-[11px] text-teal-200">Online · Instant Reply</div></div>
        <button onclick="toggleChat(false)" class="font-bold text-lg px-2 cursor-pointer">×</button>
      </div>
      <div id="aiFeed" class="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-100 text-xs whitespace-pre-line"></div>
      <div class="px-2 py-1.5 bg-white border-t flex gap-1.5 overflow-x-auto">
        <button onclick="askAi('I have fever')" class="px-2.5 py-1 rounded-full bg-teal-50 border text-xs font-semibold cursor-pointer">Fever</button>
        <button onclick="askAi('mujhe bukhar hai')" class="px-2.5 py-1 rounded-full bg-teal-50 border text-xs font-semibold cursor-pointer">Bukhar</button>
        <button onclick="askAi('I have stress')" class="px-2.5 py-1 rounded-full bg-teal-50 border text-xs font-semibold cursor-pointer">Stress</button>
        <button onclick="askAi('mujhe neend nahi aati')" class="px-2.5 py-1 rounded-full bg-teal-50 border text-xs font-semibold cursor-pointer">Neend</button>
        <button onclick="askAi('healthy diet')" class="px-2.5 py-1 rounded-full bg-teal-50 border text-xs font-semibold cursor-pointer">Diet</button>
      </div>
      <form onsubmit="sendAiForm(event)" class="p-2.5 bg-white border-t flex gap-2">
        <input id="aiTxt" placeholder="Ask in English, Hindi, or Hinglish..." class="flex-1 px-3 py-2 rounded-xl bg-slate-100 text-sm" />
        <button class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer">Send</button>
      </form>
    </div>
    <button onclick="toggleChat()" class="px-5 py-3 rounded-full bg-gradient-to-r from-teal-700 to-slate-900 text-white font-bold text-sm shadow-xl cursor-pointer">
      VitalCare AI · Online
    </button>
  </div>

  <script>
    function showPage(id){document.querySelectorAll('.page-section').forEach(x=>x.classList.remove('active'));document.getElementById('page-'+id).classList.add('active');}
    function bookDoc(n){showPage('appointment');document.getElementById('apDoc').value=n;}
    let w=1750;function addWater(){w+=250;document.getElementById('wVal').innerText=w+' ml';}
    function calcBmi(){const h=document.getElementById('bh').value/100,wt=document.getElementById('bw').value;const b=(wt/(h*h)).toFixed(1);document.getElementById('bOut').innerText='BMI: '+b;}
    const SYM={fever:[{n:'High fever + body ache',r:'Viral Fever',c:'Seasonal viral infection',a:'Rest, ORS, Paracetamol 500mg',u:'See Campus Doctor Today'}],head:[{n:'Forehead headache',r:'Tension Headache',c:'Dehydration or screen fatigue',a:'Drink 2 glasses water & rest eyes',u:'Routine Care'}],stomach:[{n:'Upper stomach burn',r:'Acidity',c:'Spicy meal or skipped breakfast',a:'Cold milk / coconut water',u:'Routine Care'}]};
    function updateSym(){const p=document.getElementById('sPart').value,el=document.getElementById('sName');el.innerHTML='';SYM[p].forEach((o,i)=>el.add(new Option(o.n,i)));showSymRes();}
    function showSymRes(){const p=document.getElementById('sPart').value,i=document.getElementById('sName').value||0,d=SYM[p][i];document.getElementById('sRes').innerHTML='<b>Result:</b> '+d.r+'<br><b>Cause:</b> '+d.c+'<br><b>Advice:</b> '+d.a+'<br><b>Urgency:</b> '+d.u;}
    updateSym();
    async function submitAppt(e){e.preventDefault();const res=await fetch('/api/appointments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:apName.value,college_id:apId.value,phone:apPhone.value,date:apDate.value,doctor:apDoc.value,problem:apProb.value})});const d=await res.json();document.getElementById('apOut').innerHTML='<b>Booked Token:</b> '+d.appointment.token+' with '+d.appointment.doctor+' on '+d.appointment.date;}
    let br=null,sec=0;function toggleBreath(){if(br){clearInterval(br);br=null;brCircle.innerText='4-4-4';return;}br=setInterval(()=>{brCircle.innerText=['Inhale','Hold','Exhale'][Math.floor(sec/4)]+' '+(4-(sec%4))+'s';sec=(sec+1)%12;},1000);}
    async function submitRec(e){e.preventDefault();const res=await fetch('/api/records',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bp:rBp.value,sugar:rSugar.value,weight:rWeight.value,allergy:rAllergy.value,medicine:rMed.value})});const d=await res.json();document.getElementById('rOut').innerHTML='Saved: BP '+d.record.bp+' | Sugar '+d.record.sugar+' | Weight '+d.record.weight;}
    async function submitEnroll(e){e.preventDefault();const res=await fetch('/api/enroll',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:eName.value,age:eAge.value,phone:ePhone.value,college_id:eId.value,gender:eGender.value,problem:eProb.value})});const d=await res.json();document.getElementById('headerBtn').innerText=d.message;document.getElementById('eOut').innerText=d.message+' — You can now chat with VitalCare AI!';}
    function toggleChat(f){const w=document.getElementById('aiWin');if(typeof f==='boolean')w.classList.toggle('hidden',!f);else w.classList.toggle('hidden');}
    async function askAi(q){const f=document.getElementById('aiFeed');f.innerHTML+='<div class="text-right font-semibold text-teal-800">'+q+'</div>';const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q})});const d=await res.json();f.innerHTML+='<div class="p-2.5 rounded-xl bg-white border">'+d.reply+'</div>';f.scrollTop=f.scrollHeight;}
    function sendAiForm(e){e.preventDefault();const v=aiTxt.value.trim();if(!v)return;aiTxt.value='';askAi(v);}
  </script>
</body>
</html>
"""


@app.route("/")
def home():
    return render_template_string(HTML_TEMPLATE, doctors=DOCTORS)


@app.route("/api/enroll", methods=["POST"])
def enroll_patient():
    payload = request.get_json(force=True) or {}
    patient = {
        "name": payload.get("name", "Student"),
        "age": payload.get("age", ""),
        "phone": payload.get("phone", ""),
        "college_id": payload.get("college_id", ""),
        "gender": payload.get("gender", ""),
        "problem": payload.get("problem", ""),
        "enrolled_at": datetime.now().isoformat(),
    }
    PATIENTS.append(patient)
    return jsonify({"status": "ok", "message": f"Welcome, {patient['name']}", "patient": patient})


@app.route("/api/appointments", methods=["GET", "POST"])
def handle_appointments():
    if request.method == "POST":
        payload = request.get_json(force=True) or {}
        token = f"VC-{101 + len(APPOINTMENTS)}"
        appt = {
            "token": token,
            "name": payload.get("name", ""),
            "college_id": payload.get("college_id", ""),
            "phone": payload.get("phone", ""),
            "date": payload.get("date", ""),
            "doctor": payload.get("doctor", DOCTORS[0]["name"]),
            "problem": payload.get("problem", ""),
        }
        APPOINTMENTS.append(appt)
        return jsonify({"status": "ok", "appointment": appt})
    return jsonify({"appointments": APPOINTMENTS})


@app.route("/api/records", methods=["GET", "POST"])
def handle_records():
    if request.method == "POST":
        payload = request.get_json(force=True) or {}
        record = {
            "bp": payload.get("bp", ""),
            "sugar": payload.get("sugar", ""),
            "weight": payload.get("weight", ""),
            "allergy": payload.get("allergy", ""),
            "medicine": payload.get("medicine", ""),
            "saved_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        }
        HEALTH_RECORDS.append(record)
        return jsonify({"status": "ok", "record": record})
    return jsonify({"records": HEALTH_RECORDS})


@app.route("/api/contact", methods=["POST"])
def handle_contact():
    payload = request.get_json(force=True) or {}
    CONTACT_MESSAGES.append(payload)
    return jsonify({"status": "ok", "message": "Message received by VitalCare campus clinic."})


@app.route("/api/chat", methods=["POST"])
def chat_ai():
    payload = request.get_json(force=True) or {}
    user_msg = payload.get("message", "")
    return jsonify({"reply": generate_instant_ai_reply(user_msg)})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
