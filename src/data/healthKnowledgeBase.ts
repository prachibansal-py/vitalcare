export interface DiseaseEntry {
  id: string;
  titleEn: string;
  titleHi: string;
  keywords: string[];
  en: {
    what: string;
    symptoms: string;
    homeRemedy: string;
    medicine: string;
    diet: string;
    precaution: string;
    emergency: string;
  };
  hi: {
    what: string;
    symptoms: string;
    homeRemedy: string;
    medicine: string;
    diet: string;
    precaution: string;
    emergency: string;
  };
}

export const HEALTH_KNOWLEDGE_BASE: DiseaseEntry[] = [
  {
    id: 'fever',
    titleEn: 'Fever',
    titleHi: 'Fever (Bukhar)',
    keywords: ['fever', 'bukhar', 'bukhaar', 'high temperature', 'tap', 'taap', 'garam sharir', 'बुखार', 'तेज बुखार'],
    en: {
      what: 'A temporary rise in body temperature as your immune system fights off an infection.',
      symptoms: 'Warm forehead, chills or shivering, body ache, headache, sweating, and weakness.',
      homeRemedy: 'Place a cool damp cloth on your forehead, sponge body with lukewarm water, and drink tulsi-ginger tea.',
      medicine: 'Paracetamol 500mg after food (every 6–8 hours if fever exceeds 100°F; avoid empty stomach).',
      diet: 'Eat warm moong dal khichdi, clear soup, ORS, and coconut water. Avoid oily, fried, and ice-cold foods.',
      precaution: 'Rest completely, wear light cotton clothes, and monitor temperature every 4 hours.',
      emergency: 'Fever above 103°F, fever lasting over 3 days, confusion, stiff neck, or skin rash.',
    },
    hi: {
      what: 'Sharir ka temperature badhna jab immune system kisi infection se lad raha hota hai.',
      symptoms: 'Matha garam rehna, thand lagna ya kampkampi, badan dard, sar dard, aur kamzori.',
      homeRemedy: 'Mathe par thande pani ki patti rakhein, gungune pani se sponge karein, aur tulsi-adrak ka kadha piyein.',
      medicine: 'Khane ke baad Paracetamol 500mg le sakte hain (100°F se upar hone par har 6–8 ghante mein).',
      diet: 'Khayein: Moong dal khichdi, dalia, ORS, nariyal pani. Na khayein: Tala-bhuna, fast food, aur thanda pani.',
      precaution: 'Poora aaram karein, halke cotton kapde pehnein, aur har 4 ghante mein thermometer se check karein.',
      emergency: 'Bukhar 103°F se upar jaye, 3 din se zyada rahe, behoshi, gardan akadna, ya body par lal daane aayein.',
    },
  },
  {
    id: 'viral-fever',
    titleEn: 'Viral Fever',
    titleHi: 'Viral Fever (Viral Bukhar)',
    keywords: ['viral', 'viral fever', 'viral bukhar', 'seasonal fever', 'वायरल बुखार'],
    en: {
      what: 'Fever caused by seasonal viruses spreading through air, droplets, or weather changes.',
      symptoms: 'Moderate-to-high fever, throat irritation, runny nose, fatigue, and joint/muscle soreness.',
      homeRemedy: 'Take warm steam inhalation twice daily, drink warm turmeric-milk or giloy-tulsi water, and rest.',
      medicine: 'Paracetamol 500mg for fever/ache and Cetirizine 10mg at night if runny nose is present.',
      diet: 'Eat soft khichdi, vegetable soup, citrus fruits, and warm water. Avoid ice cream, cold drinks, and spicy food.',
      precaution: 'Wear a mask around roommates, wash hands often, and do not take antibiotics without prescription.',
      emergency: 'Difficulty breathing, persistent vomiting, severe headache, or fever persisting past 4 days.',
    },
    hi: {
      what: 'Mausam badalne ya hawa ke zariye phailne wale virus ki wajah se aane wala bukhar.',
      symptoms: 'Bukhar ke sath gale mein kharash, naak behna, thakan, aur jodon/badan mein dard.',
      homeRemedy: 'Din mein 2 baar bhaap (steam) lein, gunguna haldi doodh ya tulsi-giloy pani piyein.',
      medicine: 'Bukhar ke liye Paracetamol 500mg aur naak behne par raat ko Cetirizine 10mg le sakte hain.',
      diet: 'Khayein: Garma-garam soup, khichdi, santra, gunguna pani. Na khayein: Cold drink, ice cream, masaledar khana.',
      precaution: 'Hostel ya class mein mask pehnein, hath dhote rahein, aur bina doctor ke antibiotic na lein.',
      emergency: 'Saans lene mein takleef, lagatar ulti, ya 4 din baad bhi bukhar kam na ho.',
    },
  },
  {
    id: 'dengue',
    titleEn: 'Dengue Fever',
    titleHi: 'Dengue (Dengi Bukhar)',
    keywords: ['dengue', 'dengi', 'platelet', 'platelets', 'breakbone fever', 'डेंगू'],
    en: {
      what: 'A mosquito-borne viral infection (Aedes mosquito) that can lower blood platelet counts.',
      symptoms: 'Sudden high fever, severe pain behind the eyes, intense joint/muscle pain, nausea, and skin rash.',
      homeRemedy: 'Hydrate aggressively with ORS, coconut water, and fresh papaya leaf juice or kiwi for supportive recovery.',
      medicine: 'Use ONLY Paracetamol for fever. STRICTLY AVOID Ibuprofen, Aspirin, or Diclofenac (bleeding risk).',
      diet: 'Eat pomegranate, kiwi, papaya, dal water, and ORS. Avoid oily, spicy, and dark-colored junk food.',
      precaution: 'Get CBC & NS1 antigen blood test done within 24–48 hours, sleep under mosquito net, and rest.',
      emergency: 'Bleeding gums/nose, severe stomach pain, persistent vomiting, extreme drowsiness, or falling platelets.',
    },
    hi: {
      what: 'Machhar (Aedes) ke katne se hone wala viral infection jisme blood platelets kam ho sakte hain.',
      symptoms: 'Tez bukhar, aankhon ke peeche dard, haddiyon/jodon mein tez dard, ulti, aur skin par lal daane.',
      homeRemedy: 'Khoob sara ORS, nariyal pani, aur papite ke patte ka ras ya kiwi lein.',
      medicine: 'Sirf Paracetamol lein. Ibuprofen, Aspirin ya Combiflam BILKUL NA lein (bleeding ka khatra rehta hai).',
      diet: 'Khayein: Anar, kiwi, papita, moong dal ka pani, ORS. Na khayein: Tala hua, spicy aur heavy khana.',
      precaution: 'CBC aur Dengue NS1 blood test zaroor karwayein aur machhardani ka use karein.',
      emergency: 'Masoodon ya naak se khoon aana, pet mein tez dard, lagatar ulti, ya platelets tezi se girna.',
    },
  },
  {
    id: 'malaria',
    titleEn: 'Malaria',
    titleHi: 'Malaria (Thand Lagkar Bukhar)',
    keywords: ['malaria', 'chills fever', 'shivering fever', 'kampkampi bukhar', 'मलेरिया'],
    en: {
      what: 'A parasitic infection transmitted by Anopheles mosquitoes causing cyclic chills and fever.',
      symptoms: 'High fever coming in waves with intense shivering, sweating as fever drops, headache, and nausea.',
      homeRemedy: 'Keep body warm during chills, sponge with lukewarm water during high fever, and drink plenty of fluids.',
      medicine: 'Requires confirmed blood smear/rapid test and prescribed antimalarial course (Paracetamol only for temporary fever).',
      diet: 'Eat light soups, boiled vegetables, apple, and ORS. Avoid heavy meats, fried snacks, and caffeine.',
      precaution: 'Use mosquito repellent, wear full sleeves in the evening, and complete the full prescribed medical course.',
      emergency: 'Yellow eyes, dark urine, confusion, severe breathlessness, or uncontrollable shivering.',
    },
    hi: {
      what: 'Anopheles machhar ke katne se hone wala parasite infection jisme thand lagkar bukhar aata hai.',
      symptoms: 'Tez kampkampi ke sath bukhar chadhna, paseena aakar utarna, sar dard aur kamzori.',
      homeRemedy: 'Thand lagte waqt kambal odhein, tez bukhar mein gungune pani ki patti karein, aur fluids badhayein.',
      medicine: 'Sahi ilaj ke liye Malaria blood test aur doctor ki antimalarial dawai zaroori hai (abhi sirf Paracetamol lein).',
      diet: 'Khayein: Halka soup, ubli sabzi, seb, ORS. Na khayein: Heavy non-veg, tala khana aur chai-coffee zyada.',
      precaution: 'Sham ko full sleeves pehnein, mosquito repellent lagayein aur dawai ka poora course khatam karein.',
      emergency: 'Aankhein peeli dikhna, behoshi, tez saans chalna ya lagatar ulti hona.',
    },
  },
  {
    id: 'typhoid',
    titleEn: 'Typhoid Fever',
    titleHi: 'Typhoid (Miyadi Bukhar)',
    keywords: ['typhoid', 'tyfoid', 'step ladder fever', 'enteric fever', 'टाइफाइड'],
    en: {
      what: 'A bacterial infection (Salmonella Typhi) spread through contaminated food or drinking water.',
      symptoms: 'Gradually rising daily fever, stomach discomfort, weakness, headache, and constipation or loose stools.',
      homeRemedy: 'Drink only boiled/filtered water, sip ORS and clove-infused warm water, and take strict bed rest.',
      medicine: 'Requires doctor-prescribed antibiotics after Widal/Typhidot blood test; Paracetamol helps control fever.',
      diet: 'Eat soft khichdi, mashed banana, boiled potato, curd, and dal soup. Strictly avoid raw salads, street food, and milk.',
      precaution: 'Wash hands thoroughly before eating and avoid outside food or unboiled water for 3–4 weeks.',
      emergency: 'Severe abdominal swelling/pain, blood in stool, or persistent high fever after 3 days of treatment.',
    },
    hi: {
      what: 'Gande pani ya bahar ke khane se hone wala bacterial infection (Salmonella Typhi).',
      symptoms: 'Dheere-dheere roz badhne wala bukhar, pet mein dard, bhookh na lagna, aur bahut kamzori.',
      homeRemedy: 'Sirf ubla ya RO ka pani piyein, ORS lein aur poora bed rest karein.',
      medicine: 'Typhoid blood test ke baad doctor ki di hui antibiotic zaroori hai; bukhar ke liye Paracetamol lein.',
      diet: 'Khayein: Naram khichdi, kela, ubla aloo, dahi, dal ka pani. Na khayein: Street food, kachha salad, mirch-masala.',
      precaution: 'Khane se pehle hath dhoein aur 3–4 hafte tak bahar ka khana bilkul band rakhein.',
      emergency: 'Pet mein tez dard ya sujan, potty mein khoon aana, ya lagatar tej bukhar rehna.',
    },
  },
  {
    id: 'headache',
    titleEn: 'Headache',
    titleHi: 'Headache (Sar Dard)',
    keywords: ['headache', 'head ache', 'head pain', 'sar dard', 'sir dard', 'sar me dard', 'sir me dard', 'सिर दर्द', 'सर दर्द'],
    en: {
      what: 'Pain or tension around the forehead, temples, or neck often triggered by dehydration, stress, or screen strain.',
      symptoms: 'Dull aching pressure across forehead or temples, tight neck muscles, and eye tiredness.',
      homeRemedy: 'Drink 2 glasses of water, massage temples with peppermint/balm, rest eyes in a dim room for 20 minutes.',
      medicine: 'Paracetamol 500mg after a light snack if pain persists.',
      diet: 'Eat fresh fruits, soaked almonds, buttermilk, and water. Avoid skipping meals, excess caffeine, and salty chips.',
      precaution: 'Follow the 20-20-20 screen rule, maintain straight posture, and sleep 7–8 hours daily.',
      emergency: 'Sudden worst headache of your life, fever with stiff neck, blurred vision, or post-injury headache.',
    },
    hi: {
      what: 'Pani ki kami, screen zyada dekhne, ya stress ki wajah se mathe aur kanpati mein hone wala dard.',
      symptoms: 'Mathe par bhaaripan, gardan mein akadna, aur aankhon mein thakan.',
      homeRemedy: '2 glass pani piyein, kanpati par balm lagakar halka massage karein, aur 20 min aankh band karke aaram karein.',
      medicine: 'Kuch halka khane ke baad Paracetamol 500mg le sakte hain.',
      diet: 'Khayein: Taze phal, bheege badam, chhaas, khoob pani. Na khayein: Khali pet na rahein, zyada chai-coffee se bachein.',
      precaution: 'Har 20 minute mein screen se nazrein hatayein aur 7–8 ghante ki neend poori karein.',
      emergency: 'Achanak bahut tez asahniya dard, bukhar ke sath gardan akde, ya dhundhla dikhe.',
    },
  },
  {
    id: 'migraine',
    titleEn: 'Migraine',
    titleHi: 'Migraine (Aadhe Sir Ka Dard)',
    keywords: ['migraine', 'one side headache', 'aadhe sar', 'light sensitivity', 'माइग्रेन'],
    en: {
      what: 'A recurring neurological headache causing intense pulsing pain usually on one side of the head.',
      symptoms: 'Throbbing one-sided headache, nausea, sensitivity to bright light/sound, and visual aura flashes.',
      homeRemedy: 'Lie down in a completely dark, silent room, apply an ice pack on temples, and sip ginger tea.',
      medicine: 'Paracetamol or Naproxen early at onset; consult a doctor for specific migraine abortive tablets.',
      diet: 'Eat regular balanced meals, ginger, magnesium-rich bananas/spinach. Avoid aged cheese, chocolate, and skipping breakfast.',
      precaution: 'Maintain fixed sleep and meal times and wear UV sunglasses outdoors.',
      emergency: 'Slurred speech, facial numbness, weakness on one side, or migraine lasting more than 48 hours.',
    },
    hi: {
      what: 'Sir ke ek hisse mein tez dhadkan jaisa dard jo roshni ya shor se badh jata hai.',
      symptoms: 'Aadhe sir mein tez dard, ji machlana, tez roshni aur awaaz se chidchidapan.',
      homeRemedy: 'Andhere aur shant kamre mein let jayein, mathe par barf ki sikai karein, aur adrak ki chai piyein.',
      medicine: 'Shuruat mein Paracetamol lein; baar-baar hone par doctor se migraine ki khas dawai lein.',
      diet: 'Khayein: Samay par khana, kela, palak, adrak. Na khayein: Bhookha rehna, chocolate, teekha aur excess coffee.',
      precaution: 'Roz ek hi time par soyein-jagein aur dhoop mein sunglasses pehnein.',
      emergency: 'Bolne mein ladkhadahat, chehre ya hath mein sunnpan, ya 48 ghante se zyada dard rehna.',
    },
  },
  {
    id: 'cold',
    titleEn: 'Common Cold',
    titleHi: 'Cold (Zukam / Sardi)',
    keywords: ['cold', 'zukam', 'jukam', 'sardi', 'runny nose', 'sneezing', 'blocked nose', 'जुकाम', 'सर्दी'],
    en: {
      what: 'A mild viral infection of the nose and upper airway passages.',
      symptoms: 'Runny or blocked nose, frequent sneezing, watery eyes, mild throat scratchiness, and low energy.',
      homeRemedy: 'Inhale steam with a drop of eucalyptus oil, drink warm ginger-tulsi-honey tea, and do saline nasal rinse.',
      medicine: 'Cetirizine 10mg at bedtime for sneezing/runny nose; Paracetamol if mild body ache is present.',
      diet: 'Eat hot vegetable soup, warm water, citrus fruits, and turmeric milk. Avoid ice cream, curd at night, and cold juices.',
      precaution: 'Wash hands often, use tissues when sneezing, and keep chest and ears covered in cold wind.',
      emergency: 'High fever over 102°F, severe ear pain, green thick sinus pain, or wheezing.',
    },
    hi: {
      what: 'Naak aur upari saans ki nali ka halka viral infection.',
      symptoms: 'Naak behna ya band hona, baar-baar chheenk aana, aankh se pani aur halka thakan.',
      homeRemedy: 'Din mein 2 baar bhaap lein, adrak-tulsi-shehad ki chai piyein aur gungune namak pani se gargle karein.',
      medicine: 'Chheenk aur naak behne ke liye raat ko Cetirizine 10mg le sakte hain.',
      diet: 'Khayein: Garam soup, santra, haldi doodh, gunguna pani. Na khayein: Thanda pani, ice cream, raat ko dahi.',
      precaution: 'Chheenkhte waqt rumal rakhein aur thandi hawa mein kaan-gala dhak kar rakhein.',
      emergency: 'Tez bukhar, kaan mein tez dard, ya saans lene mein seeti jaisi awaaz aana.',
    },
  },
  {
    id: 'cough',
    titleEn: 'Cough',
    titleHi: 'Cough (Khansi)',
    keywords: ['cough', 'khansi', 'khasi', 'dry cough', 'wet cough', 'balgam', 'खांसी'],
    en: {
      what: 'A protective throat and airway reflex clearing mucus, dust, or viral irritation.',
      symptoms: 'Dry tickle in throat or productive phlegm cough, chest tightness, and disturbed sleep.',
      homeRemedy: 'Take 1 tsp raw honey with ginger juice or black pepper, gargle with warm salt water, and inhale steam.',
      medicine: 'Dextromethorphan syrup for dry cough OR Ambroxol/Guaifenesin syrup for mucus cough (consult pharmacist/doctor).',
      diet: 'Eat warm soups, ginger, basil tea, and warm water. Avoid fried snacks, cold beverages, and dairy excess if mucus is heavy.',
      precaution: 'Elevate your head with an extra pillow at night and avoid dust, smoke, and cold air.',
      emergency: 'Coughing up blood, cough lasting more than 2 weeks, chest pain, or shortness of breath.',
    },
    hi: {
      what: 'Gale ya saans ki nali mein dhool, balgam ya infection saaf karne ka sharir ka reflex.',
      symptoms: 'Sookhi khansi ya balgam wali khansi, gale mein kharash aur raat ko neend kharab hona.',
      homeRemedy: '1 chammach shehad mein adrak ka ras milakar lein, namak ke gungune pani se garare karein, aur bhaap lein.',
      medicine: 'Sookhi khansi mein Dextromethorphan aur balgam wali khansi mein Ambroxol syrup doctor ki salah se lein.',
      diet: 'Khayein: Garam dal soup, tulsi chai, gunguna pani. Na khayein: Tala-bhuna, cold drinks, kela/dahi raat ko.',
      precaution: 'Sote waqt sir ke neeche ek extra takiya rakhein aur dhool-dhuein se bachein.',
      emergency: 'Khansi mein khoon aana, 2 hafte se zyada khansi rehna, ya saans phoolna.',
    },
  },
  {
    id: 'flu',
    titleEn: 'Influenza (Flu)',
    titleHi: 'Flu (Tez Sardi-Bukhar)',
    keywords: ['flu', 'influenza', 'फ्लू'],
    en: {
      what: 'A contagious respiratory viral illness stronger than a common cold.',
      symptoms: 'Sudden fever, severe muscle aches, extreme fatigue, dry cough, headache, and sore throat.',
      homeRemedy: 'Stay in bed, inhale steam, drink warm electrolyte fluids, and sip honey-lemon warm water.',
      medicine: 'Paracetamol 500mg for fever and muscle aches; doctor may prescribe antivirals within first 48 hours.',
      diet: 'Eat light soups, steamed rice/khichdi, vitamin C fruits, and warm fluids. Avoid processed oily food and alcohol.',
      precaution: 'Isolate from crowded classrooms for 3–4 days until fever-free for 24 hours without medication.',
      emergency: 'Rapid breathing, bluish lips, chest pain, confusion, or severe dehydration.',
    },
    hi: {
      what: 'Saans ki nali ka ek tezi se phailne wala viral infection jo aam zukam se zyada tez hota hai.',
      symptoms: 'Achanak tez bukhar, poore badan mein dard, bahut thakan, sookhi khansi aur sar dard.',
      homeRemedy: 'Poora bed rest karein, bhaap lein, aur gungune pani mein nimbu-shehad aur fluids lein.',
      medicine: 'Bukhar aur dard ke liye Paracetamol 500mg lein; shuruati 48 ghante mein doctor antiviral de sakte hain.',
      diet: 'Khayein: Halka soup, khichdi, santra, gunguna pani. Na khayein: Bahar ka tala khana aur thandi cheezein.',
      precaution: 'Bukhar theek hone ke 24 ghante baad tak bheed wali jagah se door rahein aur mask lagayein.',
      emergency: 'Saans tez chalna, seene mein dard, chakkar ya behoshi aana.',
    },
  },
  {
    id: 'sore-throat',
    titleEn: 'Sore Throat',
    titleHi: 'Sore Throat (Gala Kharab)',
    keywords: ['sore throat', 'scratchy throat', 'gala kharab', 'gale me kharash', 'गला खराब'],
    en: {
      what: 'Irritation or inflammation of the throat lining caused by viral cold, dry air, or vocal strain.',
      symptoms: 'Scratchy burning sensation, pain while swallowing, and mild hoarseness.',
      homeRemedy: 'Gargle with warm salt + pinch of turmeric water 4 times daily and sip warm mulethi or ginger tea.',
      medicine: 'Soothing throat lozenges; Paracetamol 500mg if painful.',
      diet: 'Eat soft warm khichdi, warm soups, and lukewarm water. Avoid spicy snacks, sour pickles, and cold water.',
      precaution: 'Rest your voice, avoid shouting, and stay hydrated.',
      emergency: 'Drooling, inability to swallow saliva, high fever, or swollen neck glands.',
    },
    hi: {
      what: 'Virus, thandi hawa ya zyada bolne se gale ki andaroni parat mein sujan aur kharash.',
      symptoms: 'Gale mein chubhan, nigalte waqt dard aur awaaz bhari hona.',
      homeRemedy: 'Din mein 4 baar gungune namak-haldi pani se garare karein aur mulethi ya adrak ki chai piyein.',
      medicine: 'Throat lozenges choos sakte hain aur dard zyada ho toh Paracetamol 500mg lein.',
      diet: 'Khayein: Naram khichdi, garam soup, gunguna pani. Na khayein: Khatta achar, mirch, cold drink.',
      precaution: 'Kam bolein, gale ko aaram dein aur thandi hawa se bachein.',
      emergency: 'Thook bhi na nigal pana, tez bukhar, ya gale ke bahar sujan aana.',
    },
  },
  {
    id: 'throat-pain',
    titleEn: 'Throat Pain',
    titleHi: 'Throat Pain (Gale Mein Dard)',
    keywords: ['throat pain', 'gale me dard', 'gala dard', 'swallowing pain', 'गले में दर्द'],
    en: {
      what: 'Painful throat inflammation often linked to tonsillitis, viral pharyngitis, or acid reflux.',
      symptoms: 'Sharp pain when swallowing food or water, red throat, and occasional ear discomfort.',
      homeRemedy: 'Warm saline gargles every 4 hours, warm honey-turmeric sip, and neck warmth.',
      medicine: 'Paracetamol 500mg for pain relief; antibiotic ONLY if doctor confirms bacterial strep throat.',
      diet: 'Eat lukewarm mashed food, oats, herbal tea. Avoid crunchy chips, fried pakoras, and ice.',
      precaution: 'Do not share water bottles or spoons in hostel.',
      emergency: 'Breathing difficulty, muffled voice, white pus spots with high fever.',
    },
    hi: {
      what: 'Tonsil infection, virus ya acidity ki wajah se gale mein hone wala dard.',
      symptoms: 'Khana ya pani nigalte waqt tez dard, gala lal hona aur kabhi kaan mein chubhan.',
      homeRemedy: 'Har 4 ghante mein namak pani ke garare karein aur haldi-shehad gungune pani mein lein.',
      medicine: 'Dard ke liye Paracetamol 500mg; bacterial infection ho toh doctor ki salah se hi antibiotic lein.',
      diet: 'Khayein: Dalia, khichdi, herbal tea. Na khayein: Kurkure chips, tali cheezein aur barf ka pani.',
      precaution: 'Apni pani ki botal aur bartan kisi se share na karein.',
      emergency: 'Saans lene mein rukawat, gale mein safed daane ke sath tez bukhar.',
    },
  },
  {
    id: 'stomach-pain',
    titleEn: 'Stomach Pain',
    titleHi: 'Stomach Pain (Pet Dard)',
    keywords: ['stomach pain', 'stomach ache', 'abdominal pain', 'pet dard', 'pet me dard', 'पेट दर्द'],
    en: {
      what: 'Abdominal cramping or soreness triggered by indigestion, gas, mild infection, or menstrual cramps.',
      symptoms: 'Gripping cramps, dull ache around navel, bloating, or mild nausea.',
      homeRemedy: 'Apply a warm water bag on the tummy, sip ajwain (carom seeds) + black salt warm water, and rest.',
      medicine: 'Antispasmodic (e.g., Dicyclomine/Mefenamic only if advised) or antacid gel if burning is present.',
      diet: 'Eat plain curd rice, banana, and clear water. Avoid spicy curry, oily food, beans, and carbonated soda.',
      precaution: 'Eat slowly, chew food well, and avoid painkillers like Ibuprofen which irritate the stomach.',
      emergency: 'Sharp pain on lower right side, hard rigid belly, vomiting blood, or black stools.',
    },
    hi: {
      what: 'Hazma kharab hone, gas, infection ya cramps ki wajah se pet mein hone wala dard.',
      symptoms: 'Pet mein marod, naabhi ke aas-paas dard, bhaaripan ya halka ji machlana.',
      homeRemedy: 'Pet par garam pani ki thaili se sikai karein aur gungune pani mein ajwain aur kala namak piyein.',
      medicine: 'Agar jalan ho toh antacid syrup lein; tez marod mein doctor ki salah se antispasmodic dawai lein.',
      diet: 'Khayein: Dahi-chawal, kela, sada pani. Na khayein: Teekha, tala khana, rajma-chhole aur cold drink.',
      precaution: 'Khana chabakar khayein aur khali pet painkiller bilkul na khayein.',
      emergency: 'Pet ke niche dayein taraf tez dard, pet pathar jaisa sakht hona, ya ulti mein khoon.',
    },
  },
  {
    id: 'gas',
    titleEn: 'Gas & Bloating',
    titleHi: 'Gas (Pet Mein Gas / Aafra)',
    keywords: ['gas', 'bloating', 'fart', 'flatulence', 'pet phoolna', 'aafra', 'गैस'],
    en: {
      what: 'Excess air or fermentation gas trapped in the digestive tract.',
      symptoms: 'Swollen tight belly, burping, passing wind, and sharp shifting abdominal twinges.',
      homeRemedy: 'Drink warm water with roasted jeera/ajwain, take a 10-minute gentle walk, and do Pawanmuktasana pose.',
      medicine: 'Simethicone chewable tablet or mild digestive enzyme syrup after meals.',
      diet: 'Eat ginger, papaya, buttermilk with roasted cumin, and warm water. Avoid carbonated drinks, cabbage, and late-night meals.',
      precaution: 'Do not sit immediately after eating; walk gently for 10 minutes.',
      emergency: 'Severe persistent bloating with inability to pass gas/stool and repeated vomiting.',
    },
    hi: {
      what: 'Pet aur aant mein hawa ya khane ke fermentation se banne wali extra gas.',
      symptoms: 'Pet phoolna, dakaar aana, pet mein chubhan aur bhaaripan.',
      homeRemedy: 'Bhuna jeera ya ajwain gungune pani se lein, 10 minute tahlein aur Pawanmuktasana karein.',
      medicine: 'Khane ke baad Simethicone tablet ya halka digestive syrup le sakte hain.',
      diet: 'Khayein: Papita, chhaas, adrak, gunguna pani. Na khayein: Soda, patta gobhi, late night junk food.',
      precaution: 'Khane ke turant baad letein nahi, thoda walk zaroor karein.',
      emergency: 'Pet bahut phool jaye, gas-potty bilkul band ho jaye aur lagatar ulti ho.',
    },
  },
  {
    id: 'acidity',
    titleEn: 'Acidity & Heartburn',
    titleHi: 'Acidity (Seene Mein Jalan)',
    keywords: ['acidity', 'heartburn', 'acid reflux', 'gerd', 'khatti dakar', 'jalan', 'एसिडिटी'],
    en: {
      what: 'Stomach acid flowing backward into the food pipe due to spicy meals, stress, or empty stomach gaps.',
      symptoms: 'Burning sensation behind chest bone, sour burps, bitter taste in mouth, and upper stomach discomfort.',
      homeRemedy: 'Drink a glass of chilled plain milk or coconut water, chew 1 clove or fennel seeds (saunf) after meals.',
      medicine: 'Pantoprazole 40mg before breakfast OR liquid antacid (Digene/Gelusil) 2 tsp after meals.',
      diet: 'Eat oats, banana, cucumber, buttermilk, and small frequent meals. Avoid coffee on empty stomach, chili, pickles, and fried food.',
      precaution: 'Wait at least 2 hours after dinner before lying down and raise your pillow slightly.',
      emergency: 'Chest burning radiating to left arm/jaw with sweating, or black tarry stools.',
    },
    hi: {
      what: 'Teekhe khane, stress ya lambe samay khali pet rehne se stomach acid ka upar aana.',
      symptoms: 'Seene mein jalan, khatti dakaar, muh mein kadwahat aur upari pet mein dard.',
      homeRemedy: 'Thanda sada doodh ya nariyal pani piyein, khane ke baad saunf ya ek laung chabayein.',
      medicine: 'Nashte se pehle Pantoprazole 40mg ya khane ke baad Antacid syrup (Digene/Gelusil) 2 chammach lein.',
      diet: 'Khayein: Kela, kheera, oats, thandi chhaas. Na khayein: Khali pet chai-coffee, mirch, achar, samosa.',
      precaution: 'Raat ke khane ke kam se kam 2 ghante baad soyein.',
      emergency: 'Seene ki jalan baayein hath ya jabde tak jaye aur paseena aaye, ya kala mal aaye.',
    },
  },
  {
    id: 'constipation',
    titleEn: 'Constipation',
    titleHi: 'Constipation (Kabz)',
    keywords: ['constipation', 'kabz', 'kabj', 'hard stool', 'potty nahi', 'कब्ज'],
    en: {
      what: 'Infrequent or difficult bowel movements caused by low fiber, low water intake, or inactivity.',
      symptoms: 'Hard dry stools, straining, fewer than 3 bowel movements a week, and heavy abdomen.',
      homeRemedy: 'Drink 2 glasses of warm water upon waking, soak 2 tsp isabgol (psyllium husk) in warm water/milk at bedtime.',
      medicine: 'Isabgol husk or Lactulose syrup at bedtime if lifestyle steps do not relieve in 2 days.',
      diet: 'Eat papaya, guava, soaked figs/raisins, oats, and green leafy vegetables. Avoid refined maida, bakery biscuits, and cheese.',
      precaution: 'Walk 30 minutes daily and never suppress the natural urge to go.',
      emergency: 'Severe abdominal pain, vomiting, blood in stool, or no bowel movement for over 5–7 days.',
    },
    hi: {
      what: 'Pani aur fiber ki kami ki wajah se potty sakht hona aur pet saaf na hona.',
      symptoms: 'Sakht mal, zor lagana padna, aur pet bhari mehsoos hona.',
      homeRemedy: 'Subah uthkar 2 glass gunguna pani piyein aur raat ko sone se pehle gungune pani/doodh mein 2 chammach Isabgol lein.',
      medicine: 'Isabgol husk ya zaroorat par doctor ki salah se Lactulose syrup raat ko lein.',
      diet: 'Khayein: Papita, amrood, bheege anjeer/kishmish, hari sabzi. Na khayein: Maida, pizza, biscuits, zyada chai.',
      precaution: 'Roz 30 minute walk karein aur din mein 3 liter pani piyein.',
      emergency: 'Tez pet dard, ulti, potty mein khoon aana ya 5–7 din tak pet bilkul saaf na hona.',
    },
  },
  {
    id: 'diarrhea',
    titleEn: 'Diarrhea / Loose Motion',
    titleHi: 'Diarrhea (Dast / Loose Motion)',
    keywords: ['diarrhea', 'diarrhoea', 'loose motion', 'dast', 'watery stool', 'दस्त'],
    en: {
      what: 'Frequent watery stools usually caused by gut viral/bacterial infection or spoiled food.',
      symptoms: 'Frequent loose stools, abdominal cramps, thirst, and weakness from fluid loss.',
      homeRemedy: 'Sip ORS after every loose stool, drink rice starch water (maand) with a pinch of salt, and eat curd-rice.',
      medicine: 'ORS packets + Zinc 20mg daily + probiotic capsule (Sporlac/Darolac). Avoid stopping mild infectious diarrhea abruptly with Loperamide.',
      diet: 'Eat ripe banana, curd rice, boiled apple, and khichdi. Avoid milk, coffee, spicy curry, and raw street salads.',
      precaution: 'Wash hands with soap every time and drink only boiled or sealed water.',
      emergency: 'Blood or mucus in stool, high fever, zero urine for 6+ hours, or sunken eyes/dizziness.',
    },
    hi: {
      what: 'Kharab khana ya infection ki wajah se bar-baar patli potty aana.',
      symptoms: 'Pani jaisi potty, pet mein marod, bahut pyas aur kamzori.',
      homeRemedy: 'Har potty ke baad ORS ka ghol piyein, chawal ka maand aur dahi-chawal khayein.',
      medicine: 'ORS + Zinc tablet + Probiotic capsule (jaise Sporlac) lein. Bina doctor ke dast rokne wali tez goli na khayein.',
      diet: 'Khayein: Kela, dahi-chawal, khichdi, ubla seb. Na khayein: Doodh, coffee, mirch-masala, bahar ka khana.',
      precaution: 'Hath saabun se dhoein aur sirf ubla ya saaf pani piyein.',
      emergency: 'Potty mein khoon aana, tez bukhar, 6 ghante se peshab na hona ya behoshi.',
    },
  },
  {
    id: 'vomiting',
    titleEn: 'Vomiting',
    titleHi: 'Vomiting (Ulti)',
    keywords: ['vomiting', 'vomit', 'ulti', 'throwing up', 'उल्टी'],
    en: {
      what: 'Forceful emptying of stomach contents triggered by food poisoning, gastritis, motion sickness, or migraine.',
      symptoms: 'Nausea, stomach contractions, sweating, and weakness.',
      homeRemedy: 'Rest the stomach for 30 minutes, then take small sips of ORS, chilled lemon-mint water, or suck a piece of ginger.',
      medicine: 'Ondansetron 4mg mouth-dissolving tablet if repeated vomiting prevents keeping water down (ask campus clinic).',
      diet: 'Eat dry toast, plain crackers, banana, and clear ORS sips once settled. Avoid milk, oily food, and large gulps of water.',
      precaution: 'Do not force heavy meals immediately after vomiting; rehydrate drop by drop.',
      emergency: 'Vomiting blood or coffee-ground material, severe belly pain, green bile vomiting, or inability to keep fluids for 24 hours.',
    },
    hi: {
      what: 'Food poisoning, acidity ya safar ki wajah se pet ka khana bahar nikalna.',
      symptoms: 'Ji machlana, muh mein pani aana, paseena aur kamzori.',
      homeRemedy: '30 minute pet ko aaram dein, phir chammach se thoda-thoda ORS ya nimbu-pudina pani piyein.',
      medicine: 'Agar pani bhi na ruke toh doctor ki salah se Ondansetron 4mg tablet le sakte hain.',
      diet: 'Khayein: Sukha toast, kela, chammach se ORS. Na khayein: Doodh, tala khana aur ek sath zyada pani.',
      precaution: 'Ulti ke turant baad heavy khana bilkul na khayein.',
      emergency: 'Ulti mein khoon aana, tez pet dard, ya 24 ghante tak pani bhi na tikna.',
    },
  },
  {
    id: 'nausea',
    titleEn: 'Nausea',
    titleHi: 'Nausea (Ji Machlana)',
    keywords: ['nausea', 'ji machlana', 'jee machlana', 'matli', 'queasy', 'जी मचलाना'],
    en: {
      what: 'An uneasy sensation in the stomach signaling irritation, motion sickness, acidity, or early infection.',
      symptoms: 'Queasy stomach, loss of appetite, mild dizziness, and excess saliva.',
      homeRemedy: 'Sniff fresh lemon peel, chew fennel seeds or cardamom, and sit near fresh air.',
      medicine: 'Mild antacid if acidity-linked or Ondansetron/Domperidone only on doctor advice.',
      diet: 'Eat plain khichdi, apple slices, and ginger tea. Avoid strong food smells, greasy fries, and caffeine.',
      precaution: 'Sit upright after meals and avoid reading in moving buses.',
      emergency: 'Nausea accompanied by chest pain, severe headache, yellowing eyes, or fainting.',
    },
    hi: {
      what: 'Acidity, safar, garmi ya infection ki wajah se ulti jaisa mehsoos hona.',
      symptoms: 'Pet mein ghabrahat, bhookh na lagna aur muh mein pani bharna.',
      homeRemedy: 'Taza nimbu sunghne se aaram milta hai, elaichi ya adrak ka tukda chusein aur khuli hawa mein baithein.',
      medicine: 'Acidity ki wajah se ho toh antacid lein; zyada hone par doctor se puchein.',
      diet: 'Khayein: Halka khichdi, seb, adrak chai. Na khayein: Tez khushboo wala tala khana aur coffee.',
      precaution: 'Khane ke baad seedhe baithein aur chalti bus mein mobile na dekhein.',
      emergency: 'Seene mein dard, tez sar dard, aankh peeli padna ya behoshi aaye.',
    },
  },
  {
    id: 'food-poisoning',
    titleEn: 'Food Poisoning',
    titleHi: 'Food Poisoning (Kharab Khane Se Infection)',
    keywords: ['food poisoning', 'stale food', 'contaminated food', 'basi khana', 'फूड पॉइजनिंग'],
    en: {
      what: 'Sudden stomach illness caused by bacteria or toxins in spoiled, undercooked, or unhygienic food.',
      symptoms: 'Sudden vomiting, watery diarrhea, stomach cramps, and mild fever within hours of eating.',
      homeRemedy: 'Prioritize ORS hydration every 15 minutes, take coconut water, and rest in bed.',
      medicine: 'ORS + Zinc + Probiotic; visit clinic if fever or bloody diarrhea requires antibiotics.',
      diet: 'Eat plain banana, rice water, toast, and curd once vomiting settles. Avoid dairy milk, street food, and spicy curry.',
      precaution: 'Discard stale hostel snacks and avoid roadside cut fruits/juices.',
      emergency: 'High fever, bloody stool, extreme weakness, or inability to keep sips down.',
    },
    hi: {
      what: 'Basi ya gande khane mein bacteria/toxins hone se hone wala achanak pet ka infection.',
      symptoms: 'Khane ke kuch ghanto mein ulti, dast, pet mein marod aur halka bukhar.',
      homeRemedy: 'Har 15 minute mein thoda-thoda ORS aur nariyal pani piyein aur poora aaram karein.',
      medicine: 'ORS + Zinc + Probiotic lein; bukhar ya khoon aane par turant clinic se antibiotic lein.',
      diet: 'Khayein: Kela, chawal ka pani, sada toast. Na khayein: Doodh, bahar ka khana, mirch-masala.',
      precaution: 'Basi khana aur road-side kate phal/juice bilkul na khayein.',
      emergency: 'Tez bukhar, mal mein khoon, ya pani bhi pet mein na rukna.',
    },
  },
  {
    id: 'stress',
    titleEn: 'Stress',
    titleHi: 'Stress (Tanav)',
    keywords: ['stress', 'tanav', 'tanaav', 'burnout', 'exam stress', 'workload', 'तनाव'],
    en: {
      what: 'Mental and physical strain triggered by exams, deadlines, expectations, or lifestyle overload.',
      symptoms: 'Irritability, tight shoulders, fatigue, poor focus, and disturbed sleep.',
      homeRemedy: 'Do 5 minutes of 4-4-4 box breathing, take a brisk 20-minute outdoor walk, and talk to a trusted friend.',
      medicine: 'No pills needed for routine stress; talk to Campus Counsellor Dr. Rohan Verma if persistent.',
      diet: 'Eat walnuts, banana, dark chocolate (small piece), oats, and warm chamomile/tulsi tea. Avoid excess energy drinks and late-night coffee.',
      precaution: 'Break big tasks into 25-minute Pomodoro blocks and protect 7 hours of sleep.',
      emergency: 'Thoughts of self-harm, panic attacks, or complete inability to eat/sleep for days.',
    },
    hi: {
      what: 'Padhai, exam ya zimmedariyon ke pressure ki wajah se dimagi aur sharirik dabav.',
      symptoms: 'Chidchidapan, kandhon mein akadna, thakan, padhai mein man na lagna aur neend kam hona.',
      homeRemedy: '5 minute 4-4-4 breathing exercise karein, 20 minute khuli hawa mein tahlein aur kisi dost se baat karein.',
      medicine: 'Aam stress ke liye goli ki zaroorat nahi; zyada ho toh Dr. Rohan Verma (Mental Health) se baat karein.',
      diet: 'Khayein: Akhrot, kela, oats, tulsi chai. Na khayein: Energy drinks aur raat ko zyada coffee.',
      precaution: 'Padhai ko chhote 25-minute hisson mein baantein aur 7 ghante neend zaroor lein.',
      emergency: 'Khud ko nuksan pahunchane ke khayal aana ya lagatar panic attack hona.',
    },
  },
  {
    id: 'tension',
    titleEn: 'Mental Tension',
    titleHi: 'Tension (Chinta / Dimagi Dabav)',
    keywords: ['tension', 'tenshan', 'chinta', 'worried', 'worry', 'टेंशन'],
    en: {
      what: 'Ongoing worry and muscular restlessness caused by unresolved academic, financial, or personal concerns.',
      symptoms: 'Forehead tightness, racing thoughts, jaw clenching, and restlessness.',
      homeRemedy: 'Write down worries on paper with 1 next actionable step, stretch your neck, and practice deep belly breathing.',
      medicine: 'Lifestyle and counselling support first; avoid self-medicating with sleeping pills.',
      diet: 'Eat magnesium-rich greens, almonds, curd, and water. Avoid excessive tea/coffee and sugary snacks.',
      precaution: 'Limit doomscrolling social media before sleep.',
      emergency: 'Chest tightness, fainting, or hopelessness lasting over two weeks.',
    },
    hi: {
      what: 'Padhai, future ya personal baaton ki lagatar chinta se hone wala mansik aur sharirik khichav.',
      symptoms: 'Mathe par sikudhan, lagatar soch chalna, bechaini aur neend na aana.',
      homeRemedy: 'Apni chinta paper par likhkar ek chhota solution likhein, gardan stretch karein aur gehri saans lein.',
      medicine: 'Bina doctor ki salah ke neend ya tension ki goli bilkul na khayein; counsellor se baat karein.',
      diet: 'Khayein: Bheege badam, hari sabzi, dahi, pani. Na khayein: Zyada chai-coffee aur late-night fast food.',
      precaution: 'Sone se 1 ghanta pehle phone aur social media band kar dein.',
      emergency: 'Seene mein bhaaripan, behoshi ya 2 hafte se zyada gehri udaasi.',
    },
  },
  {
    id: 'anxiety',
    titleEn: 'Anxiety',
    titleHi: 'Anxiety (Ghabrahat)',
    keywords: ['anxiety', 'anxious', 'ghabrahat', 'nervous', 'bechaini', 'घबराहट'],
    en: {
      what: 'An amplified fight-or-flight fear response causing physical restlessness even without immediate danger.',
      symptoms: 'Fast heartbeat, sweaty palms, shallow breathing, stomach butterflies, and racing thoughts.',
      homeRemedy: 'Use the 5-4-3-2-1 grounding technique and slow 4-4-4 breathing; splash cool water on your face.',
      medicine: 'Consult Mental Health specialist Dr. Rohan Verma for CBT therapy or safe prescribed support if frequent.',
      diet: 'Eat whole grains, curd, almonds, and herbal tea. Strictly cut down caffeine, energy drinks, and nicotine.',
      precaution: 'Keep a steady daily routine and practice 15 minutes of morning sunlight walk.',
      emergency: 'Feelings of losing control, chest pain, or thoughts of self-harm.',
    },
    hi: {
      what: 'Bina kisi turant khatre ke bhi dimag ka dar aur bechaini mehsoos karna.',
      symptoms: 'Dil tez dhadakna, hatheli mein paseena, tez saans chalna aur pet mein ghabrahat.',
      homeRemedy: 'Chehre par thande pani ke chhinte marein, 4-4-4 breathing karein aur aas-paas ki 5 cheezon par dhyan lagayein.',
      medicine: 'Baar-baar ghabrahat ho toh Dr. Rohan Verma se counselling ya safe treatment lein.',
      diet: 'Khayein: Dalia, dahi, badam, herbal tea. Na khayein: Coffee, energy drink aur cigarette/caffeine bilkul band karein.',
      precaution: 'Subah 15 minute dhoop mein tahlein aur roz ka schedule fix rakhein.',
      emergency: 'Khud par control khone ka dar, seene mein dard ya self-harm ke khayal.',
    },
  },
  {
    id: 'depression',
    titleEn: 'Depression',
    titleHi: 'Depression (Gehri Udaasi)',
    keywords: ['depression', 'depressed', 'udaasi', 'hopeless', 'sad all the time', 'डिप्रेशन'],
    en: {
      what: 'A medical mood condition causing persistent sadness, low energy, and loss of interest for 2+ weeks.',
      symptoms: 'Feeling empty or hopeless, crying easily, sleeping too little or too much, appetite loss, and social withdrawal.',
      homeRemedy: 'Spend 20 minutes in morning sunlight, stay connected with family/friends, and keep small daily self-care goals.',
      medicine: 'Professional counselling and clinical evaluation with Dr. Rohan Verma is highly effective and confidential.',
      diet: 'Eat protein-rich dal/paneer/eggs, omega-3 walnuts/flaxseeds, and vitamin B12/D foods. Avoid alcohol and skipping meals.',
      precaution: 'Never isolate yourself in your hostel room when feeling low; reach out immediately.',
      emergency: 'Any thoughts of ending your life or harming yourself — call Tele-MANAS 14416 or College Clinic - 0121-XXXXXX immediately.',
    },
    hi: {
      what: '2 hafte se zyada samay tak lagatar udaasi, thakan aur kisi kaam mein man na lagna.',
      symptoms: 'Khali-pan mehsoos hona, rona aana, neend/bhookh mein badlav aur logon se katna.',
      homeRemedy: 'Subah 20 minute dhoop mein baithein, parivar ya dost se baat karein aur roz thoda walk karein.',
      medicine: 'Dr. Rohan Verma se confidential counselling aur sahi clinical salah lein — yeh poori tarah theek ho sakta hai.',
      diet: 'Khayein: Dal, paneer, akhrot, phal. Na khayein: Nashe ki cheezein aur khana chhodna.',
      precaution: 'Kamre mein akele band na rahein; kisi bharosemand insaan se dil ki baat kahein.',
      emergency: 'Zindagi khatam karne ya khud ko chot pahunchane ka khayal aaye toh turant 14416 ya College Clinic - 0121-XXXXXX par sampark karein.',
    },
  },
  {
    id: 'overthinking',
    titleEn: 'Overthinking',
    titleHi: 'Overthinking (Zyada Sochna)',
    keywords: ['overthinking', 'over think', 'zyada sochna', 'racing mind', 'ओवरथिंकिंग'],
    en: {
      what: 'Repetitive looping of negative what-if thoughts that drains mental clarity and peace.',
      symptoms: 'Replaying past conversations, worrying about uncontrollable futures, and mental exhaustion at night.',
      homeRemedy: 'Do a 5-minute "brain dump" journal before bed, switch attention to physical movement, and practice 4-4-4 breathing.',
      medicine: 'Mindfulness habits and counselling; no medication needed unless anxiety disorder is diagnosed.',
      diet: 'Eat warm light dinners, bananas, and herbal tea. Avoid late-night tea/coffee and sugary snacks.',
      precaution: 'Set a 15-minute worry window in the evening, then shift to a physical hobby or music.',
      emergency: 'If looping thoughts trigger panic attacks or severe insomnia for weeks.',
    },
    hi: {
      what: 'Ek hi baat ya future ke dar ko baar-baar dimag mein ghumate rehna.',
      symptoms: 'Purani baatein sochkar pareshan hona, raat ko dimag shant na hona aur thakan.',
      homeRemedy: 'Sone se pehle apni saari baatein diary mein likh dein, 4-4-4 breathing karein aur thoda tahlein.',
      medicine: 'Dawai ki jagah counselling aur mindfulness practice sabse behtar hai.',
      diet: 'Khayein: Halka raat ka khana, kela, tulsi chai. Na khayein: Raat ko coffee aur zyada meetha.',
      precaution: 'Phone door rakhkar book padhne ya halka music sunne ki aadat dalein.',
      emergency: 'Agar iski wajah se panic attack ya hafton tak neend bilkul band ho jaye.',
    },
  },
  {
    id: 'panic-attack',
    titleEn: 'Panic Attack',
    titleHi: 'Panic Attack (Achanak Tez Ghabrahat)',
    keywords: ['panic attack', 'panic', 'sudden fear', 'पैनिक अटैक'],
    en: {
      what: 'A sudden surge of intense fear peaking within minutes with strong physical adrenaline symptoms.',
      symptoms: 'Pounding heart, shortness of breath, trembling, dizziness, numbness, and fear of fainting.',
      homeRemedy: 'Remind yourself it peaks and passes in 10 minutes; breathe slowly (4s in, 4s hold, 4s out) and touch a cool object.',
      medicine: 'See Dr. Rohan Verma for structured therapy and medical evaluation.',
      diet: 'Eat steady balanced meals to prevent low blood sugar. Avoid all caffeine, energy drinks, and stimulants.',
      precaution: 'Identify triggers and practice daily relaxation exercises.',
      emergency: 'If first-ever episode includes crushing chest pain or fainting (to rule out heart causes).',
    },
    hi: {
      what: 'Achanak kuch minutes ke liye aane wala tez dar aur adrenaline rush.',
      symptoms: 'Dil bahut tez dhadakna, saans phoolna, haath-pair kaampna aur chakkar aana.',
      homeRemedy: 'Khud ko yaad dilayein ki yeh 10 minute mein shant ho jayega; 4-4-4 breathing karein aur thanda pani chhuein.',
      medicine: 'Baar-baar ho toh Dr. Rohan Verma (Mental Health) se checkup aur counselling karwayein.',
      diet: 'Khayein: Samay par santulit khana. Na khayein: Coffee, energy drink aur teekhe stimulants bilkul band.',
      precaution: 'Roz breathing aur light exercise ki aadat dalein.',
      emergency: 'Pehli baar seene mein tez dard ya behoshi ke sath ho toh turant clinic dikhayein.',
    },
  },
  {
    id: 'insomnia',
    titleEn: 'Cannot Sleep / Insomnia',
    titleHi: 'Sleep Problem / Insomnia (Neend Nahi Aana)',
    keywords: ['cannot sleep', 'cant sleep', 'insomnia', 'sleep problem', 'neend', 'nind', 'neend nahi', 'sleep', 'नींद'],
    en: {
      what: 'Difficulty falling asleep or staying asleep caused by screen blue light, stress, or irregular sleep hours.',
      symptoms: 'Lying awake for hours, waking up frequently, morning grogginess, and daytime tiredness.',
      homeRemedy: 'Drink a cup of warm milk with a pinch of nutmeg/turmeric, dim lights 45 min before bed, and do 4-4-4 breathing.',
      medicine: 'Avoid taking OTC sleeping pills; discuss safe melatonin or sleep hygiene therapy with a campus doctor.',
      diet: 'Eat warm milk, cherries, banana, and light dinner by 8 PM. Avoid tea, coffee, chocolate, and heavy spicy food after 4 PM.',
      precaution: 'Keep bed strictly for sleeping (not studying), and wake up at the same time every morning.',
      emergency: 'Total sleeplessness for 3+ nights with hallucinations, severe depression, or loud gasping snores.',
    },
    hi: {
      what: 'Raat ko phone/laptop ki roshni, stress ya galat routine ki wajah se neend na aana.',
      symptoms: 'Ghanto karwatein badalna, baar-baar aankh khulna aur subah thakan mehsoos hona.',
      homeRemedy: 'Sone se 45 minute pehle phone door rakhein, ek cup gunguna haldi/jaiphal doodh piyein aur 4-4-4 breathing karein.',
      medicine: 'Khud se neend ki goli bilkul na khayein; zaroorat par doctor se safe salah lein.',
      diet: 'Khayein: Halka dinner 8 baje tak, kela, gunguna doodh. Na khayein: Sham 4 baje ke baad chai-coffee aur heavy food.',
      precaution: 'Roz subah ek hi time par uthein aur bistar par baithkar padhai/scroll na karein.',
      emergency: '3 din se zyada bilkul neend na aaye ya gehri udaasi ke khayal aayein.',
    },
  },
  {
    id: 'diet',
    titleEn: 'Healthy Diet & Nutrition',
    titleHi: 'Diet (Santulit Khan-Pan)',
    keywords: ['diet', 'nutrition', 'healthy food', 'khan pan', 'meal plan', 'kya khaye', 'डाइट'],
    en: {
      what: 'A balanced daily intake of proteins, complex carbs, healthy fats, fiber, and micronutrients for sustained energy.',
      symptoms: 'Poor diet shows up as afternoon drowsiness, hair fall, weak immunity, and digestive discomfort.',
      homeRemedy: 'Fill half your plate with seasonal vegetables/salad, quarter with dal/paneer/eggs, quarter with roti/rice.',
      medicine: 'No supplements needed if eating whole foods; add Vitamin D3 or B12 only if blood tests show deficiency.',
      diet: 'Eat sprouts, curd, seasonal fruits, dal, nuts, and 3L water. Avoid sugary sodas, deep-fried snacks, and instant noodles daily.',
      precaution: 'Never skip breakfast before morning classes and keep roasted chana/peanuts for evening hunger.',
      emergency: 'Unexplained sudden weight loss, persistent fainting, or severe food allergies.',
    },
    hi: {
      what: 'Sharir ko poori taqat aur immunity dene ke liye protein, fiber, vitamins aur pani ka sahi santulan.',
      symptoms: 'Galat diet se dopahar mein susti, baal jhadna, acidity aur jaldi thakan aati hai.',
      homeRemedy: 'Thali ka aadha hissa hari sabzi/salad, chauthai hissa dal-paneer-dahi aur chauthai roti-chawal rakhein.',
      medicine: 'Normal khane se vitamin milte hain; kami ho toh doctor ki salah se multivitamin lein.',
      diet: 'Khayein: Ankurit moong, dahi, phal, badam, 3L pani. Na khayein: Roz maggi, cold drink, samosa aur maida.',
      precaution: 'Subah ka nashta kabhi na chhodein aur sham ko bhuna chana ya makhana khayein.',
      emergency: 'Achanak bina wajah wazan tezi se girna ya lagatar chakkar aana.',
    },
  },
  {
    id: 'weight-loss',
    titleEn: 'Weight Loss',
    titleHi: 'Weight Loss (Wazan Kam Karna)',
    keywords: ['weight loss', 'lose weight', 'fat loss', 'slim', 'wazan kam', 'pet kam', 'वजन कम'],
    en: {
      what: 'Healthy fat reduction achieved through a mild calorie deficit, high protein, and daily movement.',
      symptoms: 'Excess weight often causes breathlessness on stairs, knee strain, and daytime sluggishness.',
      homeRemedy: 'Drink warm lemon water in morning, walk 8,000–10,000 steps daily, and eat dinner 2 hours before bed.',
      medicine: 'Avoid unregulated fat-burner pills; check Thyroid/PCOS if weight fails to budge despite diet.',
      diet: 'Eat oats, moong chilla, sprouts, grilled paneer/eggs, salads, and green tea. Avoid sugar tea, fried snacks, and white bread.',
      precaution: 'Aim for steady 0.5 kg loss per week; crash dieting causes hair fall and muscle loss.',
      emergency: 'Dizziness, hair fall clumps, or missed periods from extreme starvation.',
    },
    hi: {
      what: 'Sahi calorie control, zyada protein aur roz ki walk se sehatmand tarike se charbi kam karna.',
      symptoms: 'Badhe wazan se seedhi chadhne par saans phoolna, ghutne mein dard aur aalas aata hai.',
      homeRemedy: 'Subah gunguna nimbu pani piyein, roz 8,000–10,000 kadam chalein aur dinner 8 baje se pehle karein.',
      medicine: 'Bazar ki fat-burner goliyan BILKUL na khayein; zaroorat ho toh Thyroid test karwayein.',
      diet: 'Khayein: Oats, moong chilla, sprouts, salad, dal, green tea. Na khayein: Cheeni wali chai, samose, maida, cold drink.',
      precaution: 'Hafte mein 0.5 kg kam karna safe hai; bhookhe rehne se kamzori aur baal jhadne lagte hain.',
      emergency: 'Extreme dieting ki wajah se chakkar, behoshi ya periods ruk jana.',
    },
  },
  {
    id: 'weight-gain',
    titleEn: 'Weight Gain',
    titleHi: 'Weight Gain (Wazan Badhana)',
    keywords: ['weight gain', 'gain weight', 'thin', 'underweight', 'wazan badhana', 'dublapan', 'वजन बढ़ाना'],
    en: {
      what: 'Healthy muscle and weight buildup through calorie-dense nutritious meals and strength training.',
      symptoms: 'Low BMI, low stamina, brittle nails, and frequent fatigue.',
      homeRemedy: 'Blend banana + milk + soaked almonds + peanut butter shake daily and do bodyweight strength exercises.',
      medicine: 'Check for anemia, worms, or hyperthyroidism if eating well still gives no weight gain.',
      diet: 'Eat paneer, eggs, ghee-roti, dal-chawal, bananas, dates, and nuts. Avoid filling up on plain water right before meals.',
      precaution: 'Eat 5 smaller nutrient-rich meals daily rather than forcing junk food.',
      emergency: 'Sudden rapid weight loss despite normal appetite (screen for diabetes or thyroid).',
    },
    hi: {
      what: 'Poshtik calorie aur protein wale khane aur exercise se sehatmand wazan aur muscle badhana.',
      symptoms: 'Kam BMI, jaldi thakna aur kamzori mehsoos hona.',
      homeRemedy: 'Roz kela + doodh + bheege badam + peanut butter ka shake piyein aur halka pushups/squats karein.',
      medicine: 'Achha khane par bhi wazan na badhe toh Thyroid aur khoon ki jaanch karwayein.',
      diet: 'Khayein: Paneer, ande, ghee-roti, dal-chawal, khajoor, kaju-badam. Na khayein: Khane se turant pehle zyada pani ya junk food.',
      precaution: 'Din mein 5 chhote nutritious meals lein; junk food se sirf pet nikalta hai.',
      emergency: 'Achhi bhookh ke bawajood wazan lagatar kam hote jana.',
    },
  },
  {
    id: 'obesity',
    titleEn: 'Obesity',
    titleHi: 'Obesity (Motapa)',
    keywords: ['obesity', 'obese', 'motapa', 'overweight', 'मोटापा'],
    en: {
      what: 'Excess body fat accumulation (BMI ≥ 30) that raises risk for diabetes, BP, and joint pain.',
      symptoms: 'High waist circumference, snoring, joint stiffness, and quick fatigue.',
      homeRemedy: 'Start with 30-minute brisk walks, swap sugary drinks for plain water, and practice portion control.',
      medicine: 'Consult Dr. Anjali Sharma for metabolic screening (fasting sugar, lipid profile, thyroid).',
      diet: 'Eat high-fiber vegetables, legumes, lean protein, and millets. Avoid bakery pastries, sweetened beverages, and late-night eating.',
      precaution: 'Prioritize consistency over intense workouts that hurt knees.',
      emergency: 'Severe daytime sleepiness with loud choking snores, chest pain, or swelling in legs.',
    },
    hi: {
      what: 'Sharir mein zaroorat se zyada charbi jama hona (BMI 30+) jo sugar aur BP ka khatra badhata hai.',
      symptoms: 'Kamar par charbi, kharrate, jodon mein dard aur jaldi saans phoolna.',
      homeRemedy: 'Roz 30 minute tez walk shuru karein, meethi drinks band karein aur thali ka portion kam karein.',
      medicine: 'Doctor se fasting sugar, thyroid aur cholesterol test zaroor karwayein.',
      diet: 'Khayein: Hari sabzi, dal, salad, jowar-bajra roti. Na khayein: Cake, cold drink, tala khana aur late dinner.',
      precaution: 'Ghutno ko bachane ke liye shuruat tez walk aur cycling se karein.',
      emergency: 'Sote waqt saans rukna, seene mein dard ya pairon mein sujan.',
    },
  },
  {
    id: 'diabetes',
    titleEn: 'Diabetes / High Blood Sugar',
    titleHi: 'Diabetes / Sugar (Madhumeh)',
    keywords: ['diabetes', 'sugar', 'blood sugar', 'madhumeh', 'diabetic', 'डायबिटीज', 'शुगर'],
    en: {
      what: 'A chronic condition where blood glucose stays high due to insulin deficiency or resistance.',
      symptoms: 'Frequent urination, excessive thirst, unexplained tiredness, slow-healing cuts, and blurred vision.',
      homeRemedy: 'Walk 15 minutes after every meal, include soaked fenugreek (methi) seeds in the morning, and stay hydrated.',
      medicine: 'Never skip prescribed medicines (e.g., Metformin/Insulin); monitor fasting and post-meal glucose regularly.',
      diet: 'Eat whole millets, bitter gourd (karela), dal, green veggies, and nuts. Avoid white sugar, sweets, fruit juices, and white rice excess.',
      precaution: 'Inspect feet daily for blisters/cuts and avoid walking barefoot.',
      emergency: 'Fruity breath, confusion, sudden sweating/shaking (low sugar <70 mg/dL), or vomiting.',
    },
    hi: {
      what: 'Insulin ki kami ya sahi kaam na karne se khoon mein sugar ka level badh jana.',
      symptoms: 'Baar-baar peshab aana, bahut pyas lagna, thakan, dhundhla dikhna aur chot der se bharna.',
      homeRemedy: 'Har khane ke baad 15 minute tahlein aur subah bheegi methi dana pani ke sath lein.',
      medicine: 'Doctor ki prescribed dawai (jaise Metformin) kabhi beech mein na chhodein aur sugar check karte rahein.',
      diet: 'Khayein: Dal, hari sabzi, karela, bajra/multigrain roti, badam. Na khayein: Mithai, cheeni, packaged juice, zyada safed chawal.',
      precaution: 'Pairon ki dekhbhal karein aur nange pair na chalein.',
      emergency: 'Sugar bahut gir jaye (paseena, kaampna, chakkar) ya behoshi aur ulti ho.',
    },
  },
  {
    id: 'bp-high',
    titleEn: 'High Blood Pressure (Hypertension)',
    titleHi: 'High BP (Uchch Raktchap)',
    keywords: ['high bp', 'bp high', 'hypertension', 'blood pressure high', 'बीपी हाई'],
    en: {
      what: 'Elevated force of blood pushing against artery walls (consistently ≥ 140/90 mmHg).',
      symptoms: 'Often silent; sometimes morning back-of-head ache, dizziness, or pounding ears.',
      homeRemedy: 'Reduce salt intake, practice 10 minutes of slow deep breathing, and walk 30 minutes daily.',
      medicine: 'Take prescribed antihypertensive tablets (e.g., Amlodipine/Telmisartan) at the same time every day.',
      diet: 'Eat potassium-rich banana, spinach, oats, garlic, and low-salt meals. Avoid pickles, papad, salted chips, and packaged noodles.',
      precaution: 'Check BP regularly in the Health Records tab and manage stress/sleep.',
      emergency: 'BP ≥ 180/120 with chest pain, severe headache, blurred vision, or nosebleed.',
    },
    hi: {
      what: 'Khoon ki naliyon par rakt ka dabav lagatar 140/90 mmHg se upar rehna.',
      symptoms: 'Aksar koi lakshan nahi hota; kabhi subah sar ke peeche dard ya chakkar aa sakte hain.',
      homeRemedy: 'Namak kam karein, roz 10 minute gehri saans lein aur 30 minute walk karein.',
      medicine: 'Agar BP ki dawai chal rahi hai toh roz sahi samay par lein, bina puche band na karein.',
      diet: 'Khayein: Kela, palak, oats, lahsun, kam namak wala khana. Na khayein: Achar, papad, namkeen chips, instant noodles.',
      precaution: 'Health Records mein apna BP note karein aur gussa/stress se bachein.',
      emergency: 'BP 180/120 ke paar ho aur seene mein dard, tez sar dard ya naak se khoon aaye.',
    },
  },
  {
    id: 'bp-low',
    titleEn: 'Low Blood Pressure (Hypotension)',
    titleHi: 'Low BP (Kam Raktchap)',
    keywords: ['low bp', 'bp low', 'hypotension', 'blood pressure low', 'chakkar bp', 'लो बीपी'],
    en: {
      what: 'Blood pressure dropping below 90/60 mmHg, reducing temporary blood flow to the brain.',
      symptoms: 'Dizziness on standing up, blurred vision, cold clammy skin, weakness, and fainting feeling.',
      homeRemedy: 'Lie down flat and raise your legs on a pillow; drink a glass of ORS or salted lemon water immediately.',
      medicine: 'Usually managed with hydration and treating the underlying cause (dehydration/anemia); consult doctor if recurrent.',
      diet: 'Eat small frequent meals, salted buttermilk, raisins, and plenty of water. Avoid standing long in hot sun or skipping meals.',
      precaution: 'Rise slowly from bed — sit for 30 seconds before standing up.',
      emergency: 'Fainting unconsciousness, chest pain, confusion, or severe bleeding.',
    },
    hi: {
      what: 'Blood pressure 90/60 mmHg se neeche girna jisse dimag tak khoon pahunchne mein kami aati hai.',
      symptoms: 'Uthne par chakkar aana, aankhon ke aage andhera, thanda paseena aur kamzori.',
      homeRemedy: 'Seedhe letkar pair takiye par upar rakhein aur turant ORS ya namak-nimbu pani piyein.',
      medicine: 'Aksar pani aur khane se theek hota hai; baar-baar ho toh doctor se anemia ya heart check karwayein.',
      diet: 'Khayein: Thode-thode time par khana, namkeen chhaas, kishmish, khoob pani. Na khayein: Khali pet dhoop mein khade na rahein.',
      precaution: 'Bistar se achanak na uthein — pehle 30 second baithein phir khade hon.',
      emergency: 'Behoshi aa jaye, seene mein dard ho ya saans lene mein takleef ho.',
    },
  },
  {
    id: 'heart-problem',
    titleEn: 'Heart Health Concern',
    titleHi: 'Heart Problem (Dil Ki Takleef)',
    keywords: ['heart problem', 'heart pain', 'palpitations', 'dil ki bimari', 'dhadkan', 'हार्ट'],
    en: {
      what: 'Any rhythm, valve, or blood-flow issue affecting how effectively the heart pumps blood.',
      symptoms: 'Irregular fast heartbeat, breathlessness on mild exertion, ankle swelling, and chest discomfort.',
      homeRemedy: 'Sit calmly, stop strenuous exercise, and stay hydrated; NEVER ignore cardiac symptoms.',
      medicine: 'Requires ECG, Echocardiogram, and cardiologist/physician evaluation — do not self-treat.',
      diet: 'Eat oats, walnuts, green vegetables, fruits, and low-oil meals. Avoid trans fats, smoking, excess salt, and energy drinks.',
      precaution: 'Monitor BP, cholesterol, and blood sugar annually.',
      emergency: 'Crushing chest pain, radiating arm/jaw pain, sweating, or fainting — call 108 immediately.',
    },
    hi: {
      what: 'Dil ki dhadkan, blood flow ya pumping mein aane wali kisi bhi tarah ki samasya.',
      symptoms: 'Ajeeb tez dhadkan, thoda chalne par saans phoolna, pairon mein sujan aur seene mein dabav.',
      homeRemedy: 'Turant kaam rok kar aaram se baith jayein; dil ke lakshano ko kabhi andekha na karein.',
      medicine: 'Iske liye ECG aur doctor ki jaanch zaroori hai; khud se koi dawai na lein.',
      diet: 'Khayein: Oats, akhrot, hari sabzi, kam tel ka khana. Na khayein: Tala khana, cigarette, energy drink aur zyada namak.',
      precaution: 'BP aur sugar ko hamesha control mein rakhein.',
      emergency: 'Seene mein tez dabav, baayein hath/jabde mein dard, thanda paseena — turant 108 call karein.',
    },
  },
  {
    id: 'chest-pain',
    titleEn: 'Chest Pain',
    titleHi: 'Chest Pain (Seene Mein Dard)',
    keywords: ['chest pain', 'seene me dard', 'chhati me dard', 'सीने में दर्द'],
    en: {
      what: 'Pain in the chest area that may stem from acidity, muscle strain, lung infection, or heart emergency.',
      symptoms: 'Sharp localized poke (muscle), burning after meals (acidity), or heavy squeezing pressure (cardiac).',
      homeRemedy: 'Stop physical activity, sit upright comfortably, and sip warm water if clearly mild acidity.',
      medicine: 'Antacid only if clearly known reflux; if uncertain or heavy pressure, DO NOT wait — get immediate ECG.',
      diet: 'Eat light easily digestible food. Avoid heavy greasy meals and carbonated drinks.',
      precaution: 'Never ignore chest pain during exercise or paired with breathlessness.',
      emergency: 'Heavy pressure spreading to arm/back/jaw, cold sweat, nausea, or dizziness — trigger SOS / 108 NOW.',
    },
    hi: {
      what: 'Seene mein hone wala dard jo acidity, muscle strain, phephde ya dil ki wajah se ho sakta hai.',
      symptoms: 'Khane ke baad jalan (acidity) ya seene par bhari dabav aur jakdan (heart warning).',
      homeRemedy: 'Turant aaram se seedhe baith jayein; sirf halka acidity lage toh gunguna pani piyein.',
      medicine: 'Agar dabav ya bhaaripan lage toh intezar NA karein — turant clinic mein ECG karwayein.',
      diet: 'Khayein: Halka khana. Na khayein: Teekha, tala khana aur soda.',
      precaution: 'Exercise karte waqt seene mein dard ho toh turant ruk jayein.',
      emergency: 'Seene mein bhari dabav jo hath ya peeth tak jaye, paseena aur saans phoolna — turant 108 call karein.',
    },
  },
  {
    id: 'back-pain',
    titleEn: 'Back Pain',
    titleHi: 'Back Pain (Kamar Dard)',
    keywords: ['back pain', 'lower back', 'kamar dard', 'peeth dard', 'कमर दर्द'],
    en: {
      what: 'Strain in lower back muscles or spine ligaments from long sitting posture or heavy lifting.',
      symptoms: 'Dull stiffness or sharp ache in lower back, worse when bending or sitting long.',
      homeRemedy: 'Apply warm heating pad for 15 minutes twice daily, do gentle cat-cow stretches, and avoid soft saggy mattresses.',
      medicine: 'Topical pain-relief gel (Diclofenac) and Paracetamol 500mg if needed; consult Dr. Amit Kumar if persistent.',
      diet: 'Eat calcium and vitamin D foods (milk, curd, paneer, sunlight) and turmeric milk. Avoid sitting hunched for hours.',
      precaution: 'Keep laptop at eye level, sit with lumbar support, and bend knees (not waist) when lifting bags.',
      emergency: 'Pain shooting down legs, leg numbness/weakness, or trouble controlling urine/bowel.',
    },
    hi: {
      what: 'Der tak jhuk kar baithne ya bhari bag uthane se kamar ki manspeshiyon mein khichav.',
      symptoms: 'Kamar mein akadna ya jhukne par tez dard hona.',
      homeRemedy: 'Din mein 2 baar 15 minute garam sikai karein, halka stretching karein aur sakht gadde par soyein.',
      medicine: 'Dard wali gel (Diclofenac) lagayein aur zaroorat par Paracetamol lein; zyada ho toh Dr. Amit Kumar ko dikhayein.',
      diet: 'Khayein: Doodh, dahi, paneer, haldi doodh, subah ki dhoop. Na khayein: Der tak ek hi posture mein na baithein.',
      precaution: 'Kursi par seedhe baithein aur bhari cheez ghutne modkar uthayein.',
      emergency: 'Dard pairon tak jaye, pair sunn padein ya peshab control mein dikkat ho.',
    },
  },
  {
    id: 'neck-pain',
    titleEn: 'Neck Pain',
    titleHi: 'Neck Pain (Gardan Dard)',
    keywords: ['neck pain', 'stiff neck', 'gardan dard', 'gardan akadna', 'गर्दन दर्द'],
    en: {
      what: 'Muscle tightness in the neck from looking down at phones/laptops ("tech neck") or awkward pillow height.',
      symptoms: 'Stiffness turning head side to side and aching upper shoulders.',
      homeRemedy: 'Apply warm compress for 15 minutes, gently roll shoulders back, and use a single medium-height pillow.',
      medicine: 'Topical analgesic gel + mild muscle rest; Paracetamol if painful.',
      diet: 'Eat hydration fluids, calcium-rich foods, and anti-inflammatory ginger/turmeric.',
      precaution: 'Hold phone up closer to eye level instead of bending neck downward.',
      emergency: 'Neck stiffness with high fever, severe headache, or tingling/numbness down arms.',
    },
    hi: {
      what: 'Mobile/laptop par jhukne ya galat takiye ki wajah se gardan ki naso aur muscles mein khichav.',
      symptoms: 'Gardan ghumane mein dard aur kandhon mein bhaaripan.',
      homeRemedy: '15 minute garam sikai karein, kandhe peeche ghumayein aur patla takiya use karein.',
      medicine: 'Pain relief gel halka lagayein aur dard zyada ho toh Paracetamol lein.',
      diet: 'Khayein: Pani, haldi doodh, calcium wala khana.',
      precaution: 'Phone dekhne ke liye gardan neeche jhukane ke bajay phone aankhon ke level par rakhein.',
      emergency: 'Gardan akadna + tez bukhar + sar dard, ya hathon mein jhanjhanahat.',
    },
  },
  {
    id: 'joint-pain',
    titleEn: 'Joint Pain',
    titleHi: 'Joint Pain (Jodon Ka Dard)',
    keywords: ['joint pain', 'jodon ka dard', 'arthritis', 'stiff joints', 'जोड़ों का दर्द'],
    en: {
      what: 'Inflammation or wear in joints due to overuse, viral fever recovery, or Vitamin D/calcium deficiency.',
      symptoms: 'Swelling, warmth, stiffness, or pain when moving fingers, wrists, ankles, or knees.',
      homeRemedy: 'Warm sesame/mustard oil gentle massage, warm compress for stiffness (ice if freshly swollen), and light mobility.',
      medicine: 'Paracetamol or topical anti-inflammatory gel; get Vitamin D3 and uric acid checked if chronic.',
      diet: 'Eat walnuts, flaxseeds, turmeric, milk, and leafy greens. Avoid excess red meat, sugary sodas, and sedentary habits.',
      precaution: 'Do gentle stretching and maintain healthy body weight.',
      emergency: 'Hot red swollen joint with high fever or inability to move the joint at all.',
    },
    hi: {
      what: 'Thakan, viral fever ke baad, ya Vitamin D/calcium ki kami se jodon mein dard aur sujan.',
      symptoms: 'Jodon mein akadna, dard aur kabhi halka sujan.',
      homeRemedy: 'Halke hath se gungune sarson/til tel ki malish aur garam sikai karein (taza sujan ho toh barf lagayein).',
      medicine: 'Pain gel ya Paracetamol lein; baar-baar ho toh Dr. Amit Kumar se Vitamin D aur uric acid check karwayein.',
      diet: 'Khayein: Akhrot, alsi, haldi, doodh, hari sabzi. Na khayein: Cold drinks aur zyada tala khana.',
      precaution: 'Halki stretching karein aur wazan control rakhein.',
      emergency: 'Jod bilkul lal, garam aur suja hua ho aur bukhar aaye.',
    },
  },
  {
    id: 'knee-pain',
    titleEn: 'Knee Pain',
    titleHi: 'Knee Pain (Ghutne Ka Dard)',
    keywords: ['knee pain', 'ghutne me dard', 'ghutna dard', 'घुटने में दर्द'],
    en: {
      what: 'Strain on knee cartilage or ligaments caused by stairs, sports impact, or weak thigh muscles.',
      symptoms: 'Ache climbing stairs, clicking sound, or mild swelling around the kneecap.',
      homeRemedy: 'Rest from running/jumping, apply ice pack for 15 min if swollen, and do straight-leg raises to strengthen quads.',
      medicine: 'Topical pain gel and knee support sleeve; consult Dr. Amit Kumar if locking occurs.',
      diet: 'Eat paneer, sesame seeds, turmeric, and omega-3 nuts. Avoid excess weight gain.',
      precaution: 'Wear cushioned sports shoes instead of flat hard slippers when walking long distances.',
      emergency: 'Knee locks completely, gives way when standing, or swells rapidly after an injury.',
    },
    hi: {
      what: 'Sports, seedhiyon ya thigh muscle kamzor hone se ghutne par dabav aur dard.',
      symptoms: 'Seedhi chadhne par dard, ghutne mein kat-kat ki awaaz ya sujan.',
      homeRemedy: 'Daudna rokein, sujan ho toh 15 minute barf lagayein aur seedhe pair uthane ki exercise karein.',
      medicine: 'Pain gel lagayein aur knee cap pehnein; dikkat badhe toh Dr. Amit Kumar se milein.',
      diet: 'Khayein: Paneer, til, haldi doodh, badam-akhrot.',
      precaution: 'Lamba chalte waqt achhe cushioned sports shoes pehnein.',
      emergency: 'Ghutna bilkul jaam ho jaye ya chot ke baad turant bahut suj jaye.',
    },
  },
  {
    id: 'body-pain',
    titleEn: 'Body Pain',
    titleHi: 'Body Pain (Badan Dard)',
    keywords: ['body pain', 'body ache', 'badan dard', 'hareef dard', 'पूरे शरीर में दर्द'],
    en: {
      what: 'Widespread muscle soreness from viral infection, dehydration, physical exertion, or poor sleep.',
      symptoms: 'Heavy tired limbs, generalized ache, and low energy.',
      homeRemedy: 'Take a warm shower, drink ORS/electrolyte water, and get 8 hours of restful sleep.',
      medicine: 'Paracetamol 500mg after food if accompanied by fever or intense ache.',
      diet: 'Eat warm turmeric milk, protein-rich dal, bananas, and hydration fluids. Avoid skipping meals.',
      precaution: 'Do light stretching after sports and replenish electrolytes in hot weather.',
      emergency: 'Severe pain with high fever, dark tea-colored urine, or inability to lift limbs.',
    },
    hi: {
      what: 'Viral infection, thakan, pani ki kami ya neend poori na hone se poore sharir mein dard.',
      symptoms: 'Hath-pair tootna, bhaaripan aur susti.',
      homeRemedy: 'Gungune pani se nahayein, ORS piyein aur 8 ghante ki achi neend lein.',
      medicine: 'Khane ke baad Paracetamol 500mg le sakte hain.',
      diet: 'Khayein: Haldi doodh, dal, kela, khoob pani. Na khayein: Khana skip na karein.',
      precaution: 'Sports ke baad stretching aur pani zaroor lein.',
      emergency: 'Tez bukhar, gehre rang ka peshab, ya hath-pair uthane mein asamarth hona.',
    },
  },
  {
    id: 'weakness',
    titleEn: 'Weakness / Fatigue / Anemia',
    titleHi: 'Weakness / Tiredness / Anemia (Kamzori / Khoon Ki Kami)',
    keywords: ['weakness', 'tiredness', 'fatigue', 'anemia', 'anaemia', 'kamzori', 'thakan', 'khoon ki kami', 'hemoglobin', 'कमजोरी', 'थकान'],
    en: {
      what: 'Persistent low energy caused by poor nutrition, dehydration, low hemoglobin (anemia), or lack of sleep.',
      symptoms: 'Quick exhaustion, pale lower eyelids/nails, dizziness, poor concentration, and sleepy feeling all day.',
      homeRemedy: 'Eat 2 soaked dates + 5 raisins every morning, add lemon juice to meals, and ensure 7–8 hours sleep.',
      medicine: 'Get CBC (Hemoglobin), Vitamin B12, and Vitamin D3 blood test; take prescribed iron/vitamin supplements if low.',
      diet: 'Eat spinach, beetroot, pomegranate, jaggery-chana, eggs, and citrus fruits. Avoid drinking tea immediately with meals (blocks iron).',
      precaution: 'Space tea/coffee at least 1 hour away from iron-rich meals.',
      emergency: 'Fainting, fast pounding heartbeat at rest, or chest pain on climbing one flight of stairs.',
    },
    hi: {
      what: 'Poshan ki kami, kam neend ya khoon (hemoglobin) kam hone se sharir mein taqat ki kami.',
      symptoms: 'Jaldi thakna, chehra/nakhun peela padna, chakkar aana aur padhai mein dhyan na lagna.',
      homeRemedy: 'Subah 2 bheege khajoor + 5 kishmish khayein, khane par nimbu nichodein aur 7–8 ghante soyein.',
      medicine: 'CBC (Hemoglobin) aur Vitamin B12/D3 test karwayein; kami hone par doctor se iron ki goli lein.',
      diet: 'Khayein: Palak, chukandar, anar, gud-chana, amla, ande. Na khayein: Khane ke turant baad chai-coffee na piyein.',
      precaution: 'Chai aur khane ke beech kam se kam 1 ghante ka gap rakhein.',
      emergency: 'Behoshi, baithe-baithe tez dhadkan, ya thoda chalne par saans phoolna.',
    },
  },
  {
    id: 'allergy',
    titleEn: 'Allergy & Skin Allergy',
    titleHi: 'Allergy (Elergy / Khujli-Chheenk)',
    keywords: ['allergy', 'skin allergy', 'hives', 'rash', 'elergy', 'daane', 'एलर्जी'],
    en: {
      what: 'An immune overreaction to dust, pollen, certain foods, soaps, or fabrics causing sneezing or itchy rashes.',
      symptoms: 'Red itchy bumps (hives), watery eyes, sneezing fits, or localized skin redness.',
      homeRemedy: 'Wash off allergen with cool water, apply calamine lotion or pure aloe vera gel on skin rash, and wear loose cotton.',
      medicine: 'Cetirizine 10mg or Fexofenadine 120mg (non-drowsy daytime) antihistamine.',
      diet: 'Eat fresh simple food, turmeric, and plenty of water. Avoid known trigger foods (shellfish, peanuts, excess sour/preserved items).',
      precaution: 'Avoid scratching hives and switch to fragrance-free mild soap.',
      emergency: 'Swelling of lips, tongue, or throat, or difficulty breathing (anaphylaxis) — emergency 108.',
    },
    hi: {
      what: 'Dhool, kisi khane, saabun ya kapde se sharir ka immune reaction jisse khujli ya chheenk aati hai.',
      symptoms: 'Skin par lal daane/chakte, tez khujli, aankh se pani ya baar-baar chheenk.',
      homeRemedy: 'Thande pani se dhoein, calamine lotion ya aloe vera lagayein aur dheele cotton kapde pehnein.',
      medicine: 'Cetirizine 10mg (raat ko) ya Fexofenadine 120mg (din ke liye) antihistamine le sakte hain.',
      diet: 'Khayein: Taza sada khana, haldi, khoob pani. Na khayein: Jis cheez se allergy ho (jaise moongfali, baigan, packed food).',
      precaution: 'Khujli wali jagah par nakhun na lagayein aur bina khushboo wala mild soap use karein.',
      emergency: 'Honth, jeebh ya gale mein sujan aaye ya saans rukne lage — turant 108 call karein.',
    },
  },
  {
    id: 'pimple',
    titleEn: 'Pimples & Acne',
    titleHi: 'Pimples / Acne (Muhase)',
    keywords: ['pimple', 'pimples', 'acne', 'muhase', 'keel', 'breakouts', 'पिंपल', 'मुंहासे'],
    en: {
      what: 'Clogged skin pores caused by excess oil (sebum), dead skin cells, bacteria, and stress.',
      symptoms: 'Whiteheads, blackheads, red tender bumps, or pus-filled pimples on face/back.',
      homeRemedy: 'Wash face twice daily with gentle cleanser, apply thin layer of aloe vera or diluted tea-tree spot care, change pillowcase weekly.',
      medicine: 'Salicylic acid 2% face wash + Benzoyl Peroxide 2.5% spot gel at night (visit Dr. Neha Singh if severe).',
      diet: 'Eat zinc-rich pumpkin seeds, green veggies, berries, and 3L water. Avoid excess sugar, dairy milkshakes, and oily chips.',
      precaution: 'NEVER pop or squeeze pimples (causes dark marks and deeper scars) and wear oil-free sunscreen.',
      emergency: 'Large painful deep cysts leaving scars — seek dermatologist prescription treatment.',
    },
    hi: {
      what: 'Skin ke pores mein extra tel, dhool aur bacteria phansne se hone wale muhase.',
      symptoms: 'Chehre ya peeth par lal daane, whiteheads ya pus wale pimples.',
      homeRemedy: 'Din mein 2 baar gentle face wash se chehra dhoein, aloe vera gel lagayein aur har hafte pillow cover badlein.',
      medicine: 'Salicylic acid face wash aur raat ko sirf daane par Benzoyl Peroxide 2.5% gel; zyada ho toh Dr. Neha Singh ko dikhayein.',
      diet: 'Khayein: Hari sabzi, phal, 3L pani, kaddu ke beej. Na khayein: Zyada meetha, tala khana aur heavy dairy shakes.',
      precaution: 'Pimples ko kabhi fodein nahi warna daag aur gaddhe pad jate hain.',
      emergency: 'Bahut bade dardnak cysts ho jo daag chhod rahe hon toh dermatologist se milein.',
    },
  },
  {
    id: 'eczema',
    titleEn: 'Eczema & Itching',
    titleHi: 'Eczema / Itching (Daad / Khujli)',
    keywords: ['eczema', 'itching', 'itch', 'khujli', 'daad', 'ringworm', 'dry itchy skin', 'खुजली', 'एक्जिमा'],
    en: {
      what: 'Dry, inflamed, or barrier-damaged skin (or fungal ringworm if ring-shaped) causing intense itching.',
      symptoms: 'Dry scaly patches, redness, itching worse at night, or circular raised rash borders.',
      homeRemedy: 'Apply plain coconut oil or thick fragrance-free moisturizer immediately after bathing; keep nails trimmed.',
      medicine: 'Plain moisturizer/calamine for dry eczema; for ring-shaped fungal rash see Dr. Neha Singh (avoid OTC steroid mixes!).',
      diet: 'Eat omega-3 walnuts, flaxseeds, cucumber, and plenty of water. Avoid hot water baths and harsh perfumed soaps.',
      precaution: 'Never apply random OTC steroid creams (like Betnovate/Fourderm) on fungal itching — it worsens infection.',
      emergency: 'Yellow crusting, pus oozing, warmth, or spreading fever (sign of secondary skin infection).',
    },
    hi: {
      what: 'Skin ki nami kam hone (Eczema) ya fungal infection (Daad) ki wajah se hone wali tez khujli.',
      symptoms: 'Rookhi papdi dar skin, lali, raat mein badhti khujli ya gol daire wale daane.',
      homeRemedy: 'Nahane ke turant baad nariyal tel ya bina khushboo wala moisturizer lagayein; nakhun chhote rakhein.',
      medicine: 'Dr. Neha Singh se check karwayein — bina puche steroid wali tube (jaise Betnovate) bilkul na lagayein.',
      diet: 'Khayein: Akhrot, alsi, kheera, pani. Na khayein: Garam tez pani se nahana aur khushboo wale saabun.',
      precaution: 'Geela towel ya kapde kisi se share na karein aur dhoop mein sukhe kapde pehnein.',
      emergency: 'Daano se peela pani/pus nikle ya sath mein bukhar aaye.',
    },
  },
  {
    id: 'hair-fall',
    titleEn: 'Hair Fall & Dandruff',
    titleHi: 'Hair Fall & Dandruff (Baal Jhadna / Rusi)',
    keywords: ['hair fall', 'hairfall', 'hair loss', 'dandruff', 'baal jhadna', 'rusi', 'बाल झड़ना', 'डैंड्रफ'],
    en: {
      what: 'Increased hair shedding or scalp flaking due to hard hostel water, stress, dandruff fungus, or low protein/iron.',
      symptoms: 'More than 100 strands shedding daily, white scalp flakes, and itchy scalp.',
      homeRemedy: 'Use filtered water for final hair rinse, oil scalp lightly 1 hour before wash, and avoid tight hairstyles.',
      medicine: 'Ketoconazole 2% shampoo twice weekly for dandruff; check Iron/Vit D/Thyroid if thinning continues.',
      diet: 'Eat protein (dal, paneer, eggs, soy), biotin-rich nuts, amla, and curry leaves. Avoid crash diets and hot hair straighteners.',
      precaution: 'Do not comb wet hair aggressively and use a wide-tooth wooden comb.',
      emergency: 'Sudden bald round patches (alopecia areata) or painful pus boils on the scalp.',
    },
    hi: {
      what: 'Hostel ka khara pani, stress, rusi (fungus) ya protein/iron ki kami se baal tootna.',
      symptoms: 'Roz 100 se zyada baal jhadna, sir mein safed papdi aur khujli.',
      homeRemedy: 'Aakhri dhon ke liye RO/filtered pani use karein, nahane se 1 ghanta pehle halka tel lagayein.',
      medicine: 'Dandruff ke liye hafte mein 2 baar Ketoconazole 2% shampoo lagayein; zaroorat par iron/Vitamin D test karwayein.',
      diet: 'Khayein: Dal, paneer, ande, badam, amla, kadi patta. Na khayein: Crash dieting aur roz hair dryer/straightener.',
      precaution: 'Geele baalon mein kanghi na karein aur chawde daant wali kanghi use karein.',
      emergency: 'Sir par achanak gol ganja patch dikhe ya dardnak phode hon.',
    },
  },
  {
    id: 'periods',
    titleEn: 'Periods Problem & PCOS',
    titleHi: 'Periods Problem / PCOS (Mahavari)',
    keywords: ['period', 'periods', 'menstrual', 'cramps', 'pcos', 'pcod', 'mahavari', 'irregular periods', 'पीरियड्स'],
    en: {
      what: 'Menstrual cramps or irregular cycles caused by uterine contractions, hormonal imbalance (PCOS), or stress.',
      symptoms: 'Lower belly cramps, backache, delayed/missed periods, weight changes, or facial acne.',
      homeRemedy: 'Place a hot water bottle on lower belly, sip warm ajwain/ginger tea, and do gentle butterfly yoga stretches.',
      medicine: 'Mefenamic acid (Meftal-Spas) for severe cramps on doctor advice; consult Dr. Priya Gupta for PCOS evaluation.',
      diet: 'Eat iron-rich greens, seeds (flax, pumpkin), cinnamon water, and whole grains. Avoid sugary snacks and excess junk food.',
      precaution: 'Track cycle dates monthly and maintain 30 min daily movement for hormone balance.',
      emergency: 'Soaking a pad every hour for 2+ hours, severe fainting pain, or missed periods with pregnancy possibility.',
    },
    hi: {
      what: 'Hormonal badlav (PCOS), stress ya uterine cramps ki wajah se periods mein dard ya aniyamit hona.',
      symptoms: 'Pet ke nichle hisse mein dard, kamar dard, dates aage-peeche hona ya chehre par pimples.',
      homeRemedy: 'Nichle pet par garam pani ki thaili rakhein, adrak/ajwain ki garam chai piyein aur aaram karein.',
      medicine: 'Tez dard mein doctor ki salah se Meftal-Spas le sakte hain; PCOS jaanch ke liye Dr. Priya Gupta se milein.',
      diet: 'Khayein: Hari sabzi, alsi-kaddu ke beej, dalchini pani, dal-roti. Na khayein: Meetha, cold drinks aur junk food.',
      precaution: 'Har mahine apni period date note karein aur roz 30 minute walk/yoga karein.',
      emergency: 'Har ghante pad poora bharna, behoshi jaisa dard, ya chakkar aana.',
    },
  },
  {
    id: 'pregnancy',
    titleEn: 'Pregnancy Care',
    titleHi: 'Pregnancy Care (Garbhavastha Dekhbhal)',
    keywords: ['pregnancy', 'pregnant', 'morning sickness', 'garbhavastha', 'प्रेगनेंसी'],
    en: {
      what: 'Essential prenatal health support for mother and baby nutrition, hydration, and regular monitoring.',
      symptoms: 'Missed period, morning nausea, breast tenderness, and increased tiredness.',
      homeRemedy: 'Eat dry toast before getting out of bed for morning nausea, stay well hydrated, and rest on left side.',
      medicine: 'Take ONLY doctor-prescribed Folic Acid, Iron, and Calcium. Never take unprescribed painkillers or herbal concoctions.',
      diet: 'Eat pasteurized milk, dal, fruits, eggs/paneer, and clean cooked meals. Avoid raw papaya, undercooked meat, and alcohol/caffeine excess.',
      precaution: 'Attend all regular antenatal checkups with Dr. Priya Gupta.',
      emergency: 'Vaginal bleeding, severe belly pain, severe headache with blurred vision, or sudden swelling of face/hands.',
    },
    hi: {
      what: 'Maa aur shishu ki sehat ke liye sahi poshan, aaram aur niyamit doctor checkup.',
      symptoms: 'Period miss hona, subah ji machlana, aur thakan.',
      homeRemedy: 'Subah uthne se pehle 1–2 sukha toast/biscuit khayein, pani khoob piyein aur baayi karwat aaram karein.',
      medicine: 'Sirf doctor ki di hui Folic Acid, Iron aur Calcium lein — bina puche koi bhi dawai na khayein.',
      diet: 'Khayein: Ubla doodh, dal, phal, paneer, ghar ka paka khana. Na khayein: Kachha papita, bahar ka khana, caffeine zyada.',
      precaution: 'Dr. Priya Gupta se samay par checkup karwate rahein.',
      emergency: 'Khoon aana, pet mein tez dard, tez sar dard ke sath dhundhla dikhna, ya chehre/hath par achanak sujan.',
    },
  },
  {
    id: 'uti',
    titleEn: 'Urine Infection (UTI)',
    titleHi: 'Urine Infection / UTI (Peshab Mein Jalan)',
    keywords: ['uti', 'urine infection', 'burning urine', 'peshab', 'peshab me jalan', 'पेशाब में जलन'],
    en: {
      what: 'A bacterial infection of the bladder or urinary tract often worsened by dehydration and holding urine.',
      symptoms: 'Burning pain while urinating, frequent urgent trips to the washroom, cloudy urine, and lower belly ache.',
      homeRemedy: 'Drink 3–4 liters of water immediately, sip coconut water or unsweetened cranberry juice, and never hold urine.',
      medicine: 'Needs urine test and doctor-prescribed antibiotic course; alkalizer syrup (Citralka) eases burning temporarily.',
      diet: 'Eat coconut water, barley water, cucumber, and plain curd. Avoid coffee, spicy chilies, and carbonated sodas.',
      precaution: 'Maintain clean hygiene, wear breathable cotton underwear, and empty bladder regularly.',
      emergency: 'High fever with chills, lower back/flank pain, or vomiting (signs of kidney involvement).',
    },
    hi: {
      what: 'Kam pani peene ya peshab rokne ki wajah se peshab ki nali mein hone wala bacterial infection.',
      symptoms: 'Peshab karte waqt tez jalan, baar-baar jana padna, aur nichle pet mein dard.',
      homeRemedy: 'Turant 3–4 liter pani peena shuru karein, nariyal pani piyein aur peshab bilkul na rokein.',
      medicine: 'Jalan kam karne ke liye Citralka syrup aur sahi ilaj ke liye urine test ke baad doctor ki antibiotic zaroori hai.',
      diet: 'Khayein: Nariyal pani, jau ka pani, kheera, dahi. Na khayein: Coffee, mirch-masala aur cold drinks.',
      precaution: 'Saaf-safai rakhein aur cotton undergarments pehnein.',
      emergency: 'Tez bukhar-kampkampi, kamar ke peeche dard, ya ulti aana.',
    },
  },
  {
    id: 'eye-pain',
    titleEn: 'Eye Pain & Red Eye',
    titleHi: 'Eye Pain / Red Eye (Aankh Dard / Lal Aankh)',
    keywords: ['eye pain', 'red eye', 'conjunctivitis', 'eye', 'aankh', 'aankh dard', 'lal aankh', 'आंख'],
    en: {
      what: 'Eye strain from screens or conjunctival irritation/infection causing redness and soreness.',
      symptoms: 'Redness, gritty feeling, watering, sticky morning eyelids, or dull ache behind eyes.',
      homeRemedy: 'Rest away from screens, gently wash closed eyes with clean cool water, and use cold compress for itching.',
      medicine: 'Lubricating eye drops (Carboxymethylcellulose) for dryness; see doctor for antibiotic drops if sticky pus appears. Avoid steroid eye drops!',
      diet: 'Eat carrots, spinach, amla, and almonds (Vitamin A). Avoid rubbing eyes with unwashed hands.',
      precaution: 'Remove contact lenses immediately and never share towels or eye drops.',
      emergency: 'Sudden vision loss, severe throbbing eye pain, chemical splash, or seeing halos around lights.',
    },
    hi: {
      what: 'Screen strain ya infection/allergy ki wajah se aankhon mein lali, chubhan aur dard.',
      symptoms: 'Aankh lal hona, pani aana, subah palke chipakna aur roshni mein chubhan.',
      homeRemedy: 'Screen se break lein, saaf thande pani se aankh dhoein aur band aankh par thandi patti rakhein.',
      medicine: 'Dryness ke liye lubricating eye drops; chipchipa pus ho toh doctor se check karwayein (steroid drop khud na dalein).',
      diet: 'Khayein: Gajar, palak, amla, badam.',
      precaution: 'Aankh ko haath se na maslein aur apna towel alag rakhein.',
      emergency: 'Achanak dikhna band hona, asahniya dard, ya aankh mein koi chemical girna.',
    },
  },
  {
    id: 'ear-pain',
    titleEn: 'Ear Pain',
    titleHi: 'Ear Pain (Kaan Dard)',
    keywords: ['ear pain', 'earache', 'kaan dard', 'kaan me dard', 'कान दर्द'],
    en: {
      what: 'Pain from middle ear fluid/infection after a cold, trapped swim water, or hardened earwax.',
      symptoms: 'Sharp throbbing ache inside ear, muffled hearing, or fullness.',
      homeRemedy: 'Apply a warm dry towel outside the ear and keep the ear completely dry.',
      medicine: 'Paracetamol 500mg for pain; DO NOT pour hot oil, garlic juice, or insert cotton buds inside the ear.',
      diet: 'Eat warm soothing soups and liquids (chewing hard food may hurt ear). Avoid cold water and swimming.',
      precaution: 'See a doctor for proper otoscope inspection before using any ear drops.',
      emergency: 'Blood/pus draining from ear, high fever, dizziness/vertigo, or swelling behind the ear.',
    },
    hi: {
      what: 'Zukam ke baad fluid jamne, pani jaane ya mail sakht hone se kaan mein hone wala dard.',
      symptoms: 'Kaan ke andar tez dard, kam sunayi dena ya bhaaripan.',
      homeRemedy: 'Kaan ke bahar garam sukhe kapde se sikai karein aur kaan mein pani na jaane dein.',
      medicine: 'Dard ke liye Paracetamol lein. Kaan mein garam tel, lahsun ya earbuds BILKUL na dalein.',
      diet: 'Khayein: Naram khana aur garam soup. Na khayein: Zyada sakht chabane wali cheezein aur swimming se bachein.',
      precaution: 'Bina doctor ko dikhaye koi ear drop na dalein.',
      emergency: 'Kaan se khoon ya pus aana, tez bukhar, ya chakkar aana.',
    },
  },
  {
    id: 'tooth-pain',
    titleEn: 'Tooth Pain',
    titleHi: 'Tooth Pain (Daant Dard)',
    keywords: ['tooth pain', 'toothache', 'dental', 'daant dard', 'daant me dard', 'दांत दर्द'],
    en: {
      what: 'Nerve irritation caused by tooth decay (cavity), cracked enamel, gum infection, or wisdom tooth eruption.',
      symptoms: 'Sharp sensitivity to hot/cold sweets, throbbing ache, or swollen gums.',
      homeRemedy: 'Rinse with warm salt water and dab a tiny drop of clove oil (laung tel) on a cotton swab onto the painful tooth.',
      medicine: 'Paracetamol 500mg or Ibuprofen (after food) for temporary relief until dental visit.',
      diet: 'Eat soft lukewarm food chewed on the opposite side. Avoid ice cream, hot tea, hard nuts, and sugary candy.',
      precaution: 'Brush gently twice daily and visit a dentist within 48 hours to fix the root cause.',
      emergency: 'Facial cheek swelling, fever, difficulty swallowing/opening mouth, or pus from gums.',
    },
    hi: {
      what: 'Keeda lagne (cavity), masoodon mein sujan ya akal daadh ki wajah se daant ki nas mein dard.',
      symptoms: 'Thanda-garam lagna, tees maarne wala dard aur masoodon mein sujan.',
      homeRemedy: 'Gungune namak pani se kulli karein aur rui par 1 boond laung ka tel (clove oil) dard wale daant par rakhein.',
      medicine: 'Khane ke baad Paracetamol ya Ibuprofen temporary aaram ke liye lein aur dentist ko dikhayein.',
      diet: 'Khayein: Naram gunguna khana doosri taraf se. Na khayein: Ice cream, meetha, bahut garam chai.',
      precaution: 'Din mein 2 baar naram brush karein aur cavity ka permanent ilaj karwayein.',
      emergency: 'Gaal suj jaye, bukhar aaye, muh kholne mein dikkat ho ya masoode se pus nikle.',
    },
  },
  {
    id: 'mouth-ulcer',
    titleEn: 'Mouth Ulcer',
    titleHi: 'Mouth Ulcer (Muh Ke Chhale)',
    keywords: ['mouth ulcer', 'ulcer', 'canker sore', 'muh ke chhale', 'chhale', 'मुंह के छाले'],
    en: {
      what: 'Small painful sores inside cheeks, lips, or tongue triggered by accidental biting, stress, heat, or B-vitamin deficiency.',
      symptoms: 'White/yellowish round spots with a red border that sting when eating spicy or sour food.',
      homeRemedy: 'Apply pure honey or coconut oil gently on ulcers and rinse with baking soda or warm salt water.',
      medicine: 'Choline Salicylate soothing mouth gel (e.g., Zytee/Orasore) + B-Complex capsule with Vitamin C for 7 days.',
      diet: 'Eat cool curd, buttermilk, banana, and soft khichdi. Avoid spicy chili, sour lemons, crunchy chips, and hot tea.',
      precaution: 'Use a soft-bristle toothbrush and keep your stomach cool/constipation-free.',
      emergency: 'Ulcer lasting longer than 2 weeks, spreading rapidly, or accompanied by high fever.',
    },
    hi: {
      what: 'Pet ki garmi, Vitamin B ki kami, stress ya daant se katne par muh ke andar hone wale chhale.',
      symptoms: 'Jeebh ya gaal ke andar safed-lal daane jo mirch-namak lagne par tez jalte hain.',
      homeRemedy: 'Chhalon par shehad ya nariyal tel lagayein aur gungune namak pani se kulli karein.',
      medicine: 'Chhale ki gel (Zytee/Orasore) khane se 15 min pehle lagayein aur 7 din B-Complex capsule lein.',
      diet: 'Khayein: Thandi dahi, chhaas, kela, naram khichdi. Na khayein: Mirch, nimbu-achar, chips aur garam chai.',
      precaution: 'Soft brush use karein aur kabz na hone dein.',
      emergency: 'Chhala 2 hafte se zyada rahe ya uske sath tez bukhar ho.',
    },
  },
  {
    id: 'asthma',
    titleEn: 'Asthma & Breathing Problem',
    titleHi: 'Asthma / Breathing Problem (Dama / Saans Phoolna)',
    keywords: ['asthma', 'breathing problem', 'shortness of breath', 'wheezing', 'dama', 'saans', 'saans phoolna', 'अस्थमा', 'सांस'],
    en: {
      what: 'Narrowing and swelling of airways making breathing tight, noisy, or labored.',
      symptoms: 'Wheezing whistle when exhaling, chest tightness, dry night cough, and shortness of breath.',
      homeRemedy: 'Sit upright leaning slightly forward, take slow pursed-lip breaths, and move away from dust/smoke immediately.',
      medicine: 'Use your prescribed rescue inhaler (e.g., Salbutamol) immediately as directed; never skip preventer inhalers.',
      diet: 'Eat warm soups, ginger, garlic, and antioxidant fruits. Avoid ice-cold beverages, known food triggers, and smoky rooms.',
      precaution: 'Always carry your rescue inhaler on campus and wear a mask during dusty winds.',
      emergency: 'Inhaler gives no relief, inability to speak full sentences, bluish lips, or severe gasping — call 108 NOW.',
    },
    hi: {
      what: 'Saans ki naliyon mein sujan aur sikudan jisse saans lene mein takleef aur seeti jaisi awaaz aati hai.',
      symptoms: 'Saans phoolna, seene mein jakdan, raat ko khansi aur saans mein seeti ki awaaz.',
      homeRemedy: 'Seedhe baith kar halka aage jhukein, dheere-dheere saans chhodein aur dhool-dhuein se turant door hat jayein.',
      medicine: 'Apna prescribed inhaler (jaise Salbutamol) turant use karein; bina inhaler ke na rahein.',
      diet: 'Khayein: Garam soup, adrak, lahsun, taze phal. Na khayein: Thanda pani, ice cream aur dhuein wali jagah.',
      precaution: 'Apna inhaler hamesha bag mein rakhein aur dhool mein mask pehnein.',
      emergency: 'Inhaler se aaram na mile, poora vaakya na bol payein ya honth neele padein — turant 108 call karein.',
    },
  },
  {
    id: 'sinus',
    titleEn: 'Sinusitis',
    titleHi: 'Sinus (Naak Aur Mathe Mein Dard)',
    keywords: ['sinus', 'sinusitis', 'facial pressure', 'साइनस'],
    en: {
      what: 'Swelling of the air-filled cavities around nose, cheeks, and forehead trapping mucus.',
      symptoms: 'Heavy pressure around eyes/forehead worse on bending forward, blocked nose, and thick discharge.',
      homeRemedy: 'Inhale steam twice a day, use saline nasal spray/jal neti, and apply a warm cloth across cheeks.',
      medicine: 'Saline nasal spray + Cetirizine/Loratadine + Paracetamol for facial ache (avoid decongestant drops over 3 days).',
      diet: 'Eat warm spiced soups (ginger, black pepper), hot herbal tea, and water. Avoid chilled yogurt/ice cream.',
      precaution: 'Stay away from direct AC drafts and campus dust.',
      emergency: 'Swelling around one eye, double vision, high fever, or severe forehead ache.',
    },
    hi: {
      what: 'Naak aur mathe ke aas-paas ki hawa wali thailiyon mein sujan aur balgam bharna.',
      symptoms: 'Aage jhukne par mathe aur aankhon ke beech bhari dard, naak band rehna.',
      homeRemedy: 'Din mein 2 baar bhaap lein, saline nasal spray karein aur gaal-mathe par garam sikai karein.',
      medicine: 'Saline spray + Cetirizine aur dard ke liye Paracetamol lein.',
      diet: 'Khayein: Garam adrak-kali mirch soup, herbal tea. Na khayein: Thanda dahi aur ice cream.',
      precaution: 'Direct AC hawa aur dhool se bachein.',
      emergency: 'Ek aankh ke charon taraf sujan, double dikhna ya tez bukhar aana.',
    },
  },
  {
    id: 'tonsils',
    titleEn: 'Tonsils (Tonsillitis)',
    titleHi: 'Tonsils (Gale Mein Sujan)',
    keywords: ['tonsils', 'tonsil', 'tonsillitis', 'टॉन्सिल'],
    en: {
      what: 'Inflammation of the two lymph glands at the back of the throat due to viral or bacterial infection.',
      symptoms: 'Painful swallowing, swollen red tonsils (sometimes with white spots), fever, and tender neck glands.',
      homeRemedy: 'Gargle with warm salt-turmeric water 4 times daily and drink warm honey-ginger liquids.',
      medicine: 'Paracetamol for fever/pain; see doctor to confirm if bacterial antibiotics are needed.',
      diet: 'Eat soft lukewarm porridge, dal soup, and mashed vegetables. Avoid sour cold items, spicy fries, and hard toast.',
      precaution: 'Complete full course if antibiotics are prescribed and avoid chilled water.',
      emergency: 'Inability to breathe or swallow saliva, or one-sided severe throat bulge.',
    },
    hi: {
      what: 'Gale ke andar peeche ki do gaanthon (tonsils) mein virus ya bacteria ki wajah se sujan.',
      symptoms: 'Nigalne mein tez dard, gale mein lal sujan ya safed daane, bukhar.',
      homeRemedy: 'Din mein 4 baar gungune namak-haldi pani ke garare karein aur garam soup piyein.',
      medicine: 'Dard/bukhar ke liye Paracetamol lein; bacterial infection hone par doctor se antibiotic lein.',
      diet: 'Khayein: Naram dalia, dal soup, ubli sabzi. Na khayein: Khatta, thanda pani, mirch aur kadak khana.',
      precaution: 'Thandi cheezon se door rahein aur doctor ki dawai poori karein.',
      emergency: 'Saans lene ya thook nigalne mein rukawat aaye.',
    },
  },
  {
    id: 'jaundice',
    titleEn: 'Jaundice & Liver Care',
    titleHi: 'Jaundice / Liver Problem (Piliya)',
    keywords: ['jaundice', 'liver', 'liver problem', 'fatty liver', 'piliya', 'peeliya', 'पीलिया', 'लिवर'],
    en: {
      what: 'Yellowing of eyes and skin due to excess bilirubin when the liver is inflamed (hepatitis) or overworked.',
      symptoms: 'Yellow eyes/skin, dark tea-colored urine, nausea, loss of appetite, and right-upper belly ache.',
      homeRemedy: 'Take strict bed rest, drink boiled water, fresh sugarcane/radish juice (clean hygienic source), and glucose water.',
      medicine: 'DO NOT take random herbal pills or Paracetamol without doctor permission; get LFT & Hepatitis A/E blood tests immediately.',
      diet: 'Eat boiled dal, khichdi, papaya, oats, and radish. STRICTLY AVOID oil, ghee, butter, fried food, and alcohol.',
      precaution: 'Use clean boiled drinking water only; avoid all outside street drinks.',
      emergency: 'Confusion, extreme drowsiness, persistent vomiting, or bleeding — immediate hospital care.',
    },
    hi: {
      what: 'Liver mein sujan (hepatitis) ya infection ki wajah se khoon mein bilirubin badhna.',
      symptoms: 'Aankh aur skin peeli padna, gehra peela peshab, bhookh khatam hona aur ulti.',
      homeRemedy: 'Poora aaram karein, ubla pani aur saaf ghar ka nikla ganna/mooli ras ya glucose pani piyein.',
      medicine: 'Bina doctor puche koi dawai ya Paracetamol NA khayein — turant LFT aur Hepatitis test karwayein.',
      diet: 'Khayein: Ubla khana, khichdi, papita, mooli. BILKUL NA khayein: Tel, ghee, makkhan, tala khana aur alcohol.',
      precaution: 'Sirf saaf ubla pani piyein aur bahar ka khana band rakhein.',
      emergency: 'Behoshi, zyada neend aana, lagatar ulti ya kahin se khoon aana.',
    },
  },
  {
    id: 'kidney-stone',
    titleEn: 'Kidney Stone',
    titleHi: 'Kidney Stone (Pathri)',
    keywords: ['kidney stone', 'stone pain', 'pathri', 'पथरी'],
    en: {
      what: 'Hard mineral crystals forming inside the kidneys from concentrated urine and low fluid intake.',
      symptoms: 'Severe cramping pain starting in back/side moving toward lower groin, pink/red urine, and nausea.',
      homeRemedy: 'Drink 3.5–4 liters of water daily and fresh lemon water (citrate helps prevent stone growth).',
      medicine: 'Consult doctor for Ultrasound KUB and prescribed pain relief/alpha-blocker (Tamsulosin) to help pass small stones.',
      diet: 'Eat plenty of water, lemon water, and barley water. Limit excess spinach, tomatoes with seeds, nuts, and salty processed snacks.',
      precaution: 'Never hold urine and stay extra hydrated in summer.',
      emergency: 'Pain with high fever/chills, inability to pass urine, or uncontrollable vomiting.',
    },
    hi: {
      what: 'Kam pani peene se kidney mein minerals ke sakht tukde (pathri) ban jana.',
      symptoms: 'Kamar ke side se niche pet/groin ki taraf jaane wala tez dard, peshab mein lal rang aur ulti.',
      homeRemedy: 'Roz 3.5–4 liter pani aur taza nimbu pani piyein (chhoti pathri nikalne mein madad milti hai).',
      medicine: 'Ultrasound karwayein aur doctor ki salah se dard ki dawai ya pathri nikalne ki medicine lein.',
      diet: 'Khayein: Pani, nimbu pani, jau ka pani. Kam karein: Palak, beej wale tamatar, zyada namak.',
      precaution: 'Garmi mein pani ki matra badhayein aur peshab na rokein.',
      emergency: 'Dard ke sath tez bukhar, peshab bilkul ruk jana ya lagatar ulti.',
    },
  },
  {
    id: 'thyroid',
    titleEn: 'Thyroid Disorder',
    titleHi: 'Thyroid (Thayroid)',
    keywords: ['thyroid', 'hypothyroid', 'hyperthyroid', 'tsh', 'थायराइड'],
    en: {
      what: 'Hormone imbalance from the neck thyroid gland regulating metabolism, weight, mood, and energy.',
      symptoms: 'Hypothyroid: weight gain, fatigue, hair fall, cold feeling; Hyperthyroid: weight loss, racing heart, tremors.',
      homeRemedy: 'Practice 20 minutes daily yoga/pranayama, ensure iodized salt, and maintain consistent sleep.',
      medicine: 'Requires TSH/T3/T4 blood test; take prescribed Levothyroxine strictly on empty morning stomach 30–45 min before breakfast.',
      diet: 'Eat iodized salt, Brazil nuts/almonds, eggs, and cooked vegetables. Avoid soy overload right around tablet time.',
      precaution: 'Repeat TSH blood test every 3–6 months as advised.',
      emergency: 'Visible fast-growing neck swelling, extreme confusion, or dangerously high heart rate.',
    },
    hi: {
      what: 'Gale ki thyroid gland se hormone kam ya zyada banne se metabolism par asar padna.',
      symptoms: 'Hypo mein wazan badhna, thakan, baal jhadna; Hyper mein wazan ghatna, tez dhadkan aur ghabrahat.',
      homeRemedy: 'Roz 20 minute yoga/walk karein, iodized namak khayein aur poori neend lein.',
      medicine: 'TSH blood test karwayein; agar Thyroxine goli chalti hai toh subah khali pet khayein aur 45 min baad nashta karein.',
      diet: 'Khayein: Santulit ghar ka khana, badam, ande. Goli ke sath turant soy ya iron/calcium goli na lein.',
      precaution: 'Har 3–6 mahine mein TSH test check karwate rahein.',
      emergency: 'Gale mein tez sujan, behoshi ya bahut tez dhadkan.',
    },
  },
  {
    id: 'vitamin-deficiency',
    titleEn: 'Vitamin Deficiency & Low Immunity',
    titleHi: 'Vitamin Deficiency / Low Immunity (Vitamin Ki Kami)',
    keywords: ['vitamin', 'vitamin d', 'vitamin b12', 'low immunity', 'immunity', 'विटामिन', 'इम्यूनिटी'],
    en: {
      what: 'Shortage of essential vitamins (D3, B12, C) weakening bones, nerves, energy, and infection resistance.',
      symptoms: 'Frequent colds, tingling hands/feet, bone aches, mouth ulcers, and chronic tiredness.',
      homeRemedy: 'Get 20 minutes of morning sunlight (10 AM), eat seasonal citrus fruits, and add curd/sprouts daily.',
      medicine: 'Doctor-guided Vitamin D3 (weekly sachet/capsule) or B12 supplement based on blood test.',
      diet: 'Eat amla, oranges, milk, curd, mushrooms, eggs/fortified cereals, and nuts. Avoid ultra-processed fast food.',
      precaution: 'Do not double-dose fat-soluble vitamins like D/A without lab levels.',
      emergency: 'Difficulty walking/balancing due to severe B12 nerve numbness.',
    },
    hi: {
      what: 'Vitamin D3, B12 ya C ki kami se haddiyon, naso aur immunity ka kamzor hona.',
      symptoms: 'Baar-baar zukam, hath-pair mein jhanjhanahat, haddi dard, chhale aur thakan.',
      homeRemedy: 'Subah 20 minute dhoop mein baithein, roz ek amla/santra aur dahi-sprouts khayein.',
      medicine: 'Blood test ke hisab se doctor ki salah par Vitamin D3 ya B12 supplement lein.',
      diet: 'Khayein: Amla, santra, doodh, dahi, badam, hari sabzi. Na khayein: Sirf junk/packaged khana.',
      precaution: 'Bina test ke high-dose vitamin capsules lagatar na lein.',
      emergency: 'Naso ke sunnpan ki wajah se chalne ya balance banane mein dikkat.',
    },
  },
  {
    id: 'dehydration',
    titleEn: 'Dehydration',
    titleHi: 'Dehydration (Sharir Mein Pani Ki Kami)',
    keywords: ['dehydration', 'thirsty', 'dry mouth', 'pani ki kami', 'डिहाइड्रेशन'],
    en: {
      what: 'Excess loss of body water and salts through sweat, fever, vomiting, or low drinking habits.',
      symptoms: 'Dry sticky mouth, dark yellow urine, dizziness, muscle cramps, and fatigue.',
      homeRemedy: 'Sip ORS solution, salted lemon water (shikanji), or coconut water steadily every 15 minutes.',
      medicine: 'Standard WHO ORS sachet dissolved in 1 liter clean water.',
      diet: 'Eat watermelon, cucumber, buttermilk, and ORS. Avoid coffee, soda, and salty snacks without water.',
      precaution: 'Carry a reusable 1L water bottle across campus and drink before feeling thirsty.',
      emergency: 'No urination for 8 hours, fainting, rapid weak pulse, or confusion.',
    },
    hi: {
      what: 'Kam pani peene, garmi, ulti ya dast se sharir mein pani aur namak (electrolytes) ki kami.',
      symptoms: 'Muh sookhna, gehra peela peshab, chakkar aur maspeshiyon mein ainthan.',
      homeRemedy: 'Har 15 minute mein thoda-thoda ORS, nimbu-namak shikanji ya nariyal pani piyein.',
      medicine: '1 liter saaf pani mein WHO ORS packet ghol kar din bhar mein piyein.',
      diet: 'Khayein: Tarbooz, kheera, chhaas, nariyal pani. Na khayein: Zyada chai-coffee aur cold drink.',
      precaution: 'Campus mein hamesha pani ki botal sath rakhein.',
      emergency: '8 ghante se peshab na aana, behoshi ya tez dhadkan.',
    },
  },
  {
    id: 'sun-stroke',
    titleEn: 'Sun Stroke / Heat Exhaustion',
    titleHi: 'Sun Stroke (Loo Lagna)',
    keywords: ['sun stroke', 'heat stroke', 'heat exhaustion', 'loo', 'loo lagna', 'लू लगना'],
    en: {
      what: 'Overheating of the body from prolonged exposure to hot sun and dehydration.',
      symptoms: 'Hot flushed skin, throbbing headache, dizziness, nausea, heavy sweating or sudden dry hot skin.',
      homeRemedy: 'Move immediately to shade/AC, loosen tight clothes, sponge neck/armpits with cool wet cloth, and sip ORS.',
      medicine: 'Cool down physically first; ORS for hydration. Avoid Paracetamol in true heatstroke without doctor.',
      diet: 'Eat raw mango panna (aam panna), buttermilk, onion-mint water, and watermelon. Avoid tea, alcohol, and spicy meals.',
      precaution: 'Cover head with cap/scarf and carry water when walking outdoors between 12 PM – 4 PM.',
      emergency: 'Body temp > 104°F, confusion, slurred speech, seizures, or unconsciousness — call 108.',
    },
    hi: {
      what: 'Tez dhoop aur garmi mein zyada der rehne se sharir ka temperature control bigadna.',
      symptoms: 'Tez sar dard, chakkar, ulti jaisa lagna, chehra lal aur garm hona.',
      homeRemedy: 'Turant chhaon/thandi jagah jayein, kapde dheele karein, gale aur bagal mein geela thanda kapda rakhein aur ORS piyein.',
      medicine: 'Sabse zaroori hai sharir ko thanda karna aur ORS dena.',
      diet: 'Khayein: Aam panna, thandi chhaas, tarbooz, nariyal pani. Na khayein: Dhoop mein khali pet nikalna aur chai/mirch.',
      precaution: 'Dopahar 12 se 4 baje ke beech sir dhak kar aur pani peekar hi bahar niklein.',
      emergency: 'Behoshi, behki-behki baatein, daure padna ya temperature 104°F paar jana — turant 108 call karein.',
    },
  },
  {
    id: 'injury',
    titleEn: 'Injury & Sprain',
    titleHi: 'Injury / Sprain (Chot / Moch)',
    keywords: ['injury', 'sprain', 'strain', 'twisted ankle', 'chot', 'moch', 'चोट', 'मोच'],
    en: {
      what: 'Stretching or bruising of muscles and ligaments from sports, slips, or sudden twists.',
      symptoms: 'Localized pain, swelling, bruising, and tenderness when putting weight on the joint.',
      homeRemedy: 'Follow R.I.C.E.: Rest the limb, apply Ice pack wrapped in cloth for 15 min, gentle Compression bandage, Elevate above heart.',
      medicine: 'Topical anti-inflammatory gel (do not massage hard on fresh sprain!) + Paracetamol for pain.',
      diet: 'Eat protein-rich dal/paneer/eggs and warm turmeric milk to support tissue healing.',
      precaution: 'Avoid hot fomentation or vigorous oil massage during the first 48 hours of swelling.',
      emergency: 'Visible bone deformity, loud snap sound, inability to bear any weight, or numb fingers/toes.',
    },
    hi: {
      what: 'Khelte ya phisalne se ligament ya muscle mein khichav aur sujan.',
      symptoms: 'Chot wali jagah par dard, sujan, neela padna aur pair/hath rakhne mein takleef.',
      homeRemedy: 'R.I.C.E. apnayein: Rest (aaram), Ice (kapde mein barf 15 min), Compression (crepe patti), Elevate (pair takiye par upar).',
      medicine: 'Halke hath se pain gel lagayein aur Paracetamol lein; shuruati 48 ghante garam sikai/tez malish NA karein.',
      diet: 'Khayein: Haldi doodh, dal, paneer, phal.',
      precaution: 'Jab tak dard aur sujan kam na ho, sports na khelein.',
      emergency: 'Haddi tedi dikhna, bilkul kadam na rakh pana ya ungliyan sunn hona.',
    },
  },
  {
    id: 'fracture',
    titleEn: 'Possible Fracture',
    titleHi: 'Fracture (Haddi Tootna)',
    keywords: ['fracture', 'broken bone', 'haddi tootna', 'crack bone', 'फ्रैक्चर'],
    en: {
      what: 'A partial or complete break in a bone caused by a fall, impact, or collision.',
      symptoms: 'Intense sharp pain, rapid swelling, visible deformity/bend, and complete inability to move the limb.',
      homeRemedy: 'Keep the injured limb completely still using a cardboard/rolled-newspaper splint and apply an ice pack gently.',
      medicine: 'Do NOT try to pull or set the bone yourself; seek immediate X-ray with Dr. Amit Kumar / Emergency.',
      diet: 'Eat calcium-rich milk, curd, ragi, paneer, and Vitamin D foods during bone recovery.',
      precaution: 'Do not eat or drink heavily before X-ray/orthopedic evaluation in case reduction is needed.',
      emergency: 'Bone poking through skin, heavy bleeding, pale/cold hand or foot below the break — call 108.',
    },
    hi: {
      what: 'Girne ya tez takkar se haddi mein darar aana ya toot jana.',
      symptoms: 'Asahniya dard, turant sujan, haddi teda dikhna aur bilkul hila na pana.',
      homeRemedy: 'Toote hisse ko bilkul na hilayein, gatte ya patti se support (splint) dein aur upar se barf rakhein.',
      medicine: 'Haddi ko khud kheenchne ya bithane ki koshish BILKUL na karein — turant X-ray aur Dr. Amit Kumar ke paas jayein.',
      diet: 'Recovery mein khayein: Doodh, dahi, paneer, ragi, dal.',
      precaution: 'Jab tak doctor check na karein, chot wale hisse par wazan na dalein.',
      emergency: 'Haddi skin se bahar dikh rahi ho, tez khoon beh raha ho ya neeche ka hissa thanda/sunn pad jaye.',
    },
  },
  {
    id: 'burn',
    titleEn: 'Burn Injury',
    titleHi: 'Burn (Jal Jana)',
    keywords: ['burn', 'burnt', 'scald', 'jalna', 'jal gaya', 'chhala', 'जलना'],
    en: {
      what: 'Skin tissue damage caused by hot water, steam, stove, iron, or chemicals.',
      symptoms: 'Redness, sharp stinging pain, peeling skin, or fluid-filled blisters.',
      homeRemedy: 'Hold under cool running tap water for 15–20 minutes immediately. Cover loosely with clean sterile gauze.',
      medicine: 'Silver Sulfadiazine cream (e.g., Silverex) for minor burns; Paracetamol for pain.',
      diet: 'Eat extra protein and Vitamin C fruits to rebuild skin faster.',
      precaution: 'NEVER apply toothpaste, butter, ink, turmeric paste, or ice directly onto a fresh burn, and do not pop blisters.',
      emergency: 'Burn larger than your palm, burn on face/hands/joints, charred white skin, or electrical/chemical burn.',
    },
    hi: {
      what: 'Garam pani, bhaap, press ya aag se skin ka jalna.',
      symptoms: 'Skin lal hona, tez jalan, ya pani wale chhale (blisters) padna.',
      homeRemedy: 'Turant 15–20 minute tak saaf thande nal ke pani ke neeche rakhein, phir saaf patti se halka dhak dein.',
      medicine: 'Halke jalne par Silver Sulfadiazine (Silverex) cream lagayein aur dard ke liye Paracetamol lein.',
      diet: 'Khayein: Protein aur Vitamin C wale phal taaki skin jaldi bhare.',
      precaution: 'Jale hue par toothpaste, barf, syahi, tel ya makkhan BILKUL na lagayein aur chhale na fodein.',
      emergency: 'Hatheli se bada jalav, chehre/hath par jalna, ya bijli/chemical se jalna — turant emergency jayein.',
    },
  },
  {
    id: 'cut-wound',
    titleEn: 'Cut & Wound Care',
    titleHi: 'Cut / Wound (Katna / Ghav)',
    keywords: ['cut', 'wound', 'bleeding', 'scrape', 'katna', 'kat gaya', 'ghav', 'khoon', 'चोट लगना', 'घाव'],
    en: {
      what: 'A break in the skin from a sharp edge, fall scrape, or friction.',
      symptoms: 'Bleeding, stinging pain, and open skin edges.',
      homeRemedy: 'Press firmly with clean gauze/cloth for 5–10 minutes to stop bleeding, then wash gently with clean running water.',
      medicine: 'Apply Povidone-Iodine (Betadine) ointment and sterile bandage; get a Tetanus (TT) shot if cut by rusty metal/dirty surface.',
      diet: 'Eat vitamin C fruits, zinc nuts, and protein for fast wound closure.',
      precaution: 'Change dressing daily and keep the wound dry and clean.',
      emergency: 'Deep gaping cut needing stitches, bleeding not stopping after 10 min pressure, or pus/red streaks later.',
    },
    hi: {
      what: 'Kisi tez cheez ya girne se skin katna aur khoon nikalna.',
      symptoms: 'Khoon behna, jalan aur khuli hui skin.',
      homeRemedy: 'Saaf kapde ya gauze se 5–10 minute dabakar khoon rokein, phir saaf behne wale pani se dhoein.',
      medicine: 'Betadine ointment lagakar saaf patti bandhein; agar gandi ya lohe ki cheez se kata ho toh 24 ghante mein Tetanus injection lagwayein.',
      diet: 'Khayein: Dal, paneer, santra-amla.',
      precaution: 'Roz patti badlein aur ghav ko sookha aur saaf rakhein.',
      emergency: 'Gehra kat jisme tanke (stitches) ki zaroorat ho, 10 min dabane par bhi khoon na ruke, ya baad mein pus pad jaye.',
    },
  },
];

export type DetectedLang = 'hi-script' | 'hinglish' | 'es' | 'fr' | 'en';

export function detectUserLanguage(text: string): DetectedLang {
  // 1. Check Devanagari Hindi script
  if (/[\u0900-\u097F]/.test(text)) {
    return 'hi-script';
  }

  const lower = ` ${text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')} `;

  // 2. Check Hinglish vocabulary
  const hinglishWords = [
    'mujhe', 'mujhko', 'mera', 'mere', 'meri', 'hai', 'hain', 'ho raha', 'ho rahi',
    'nahi', 'nhi', 'dard', 'bukhar', 'bukhaar', 'neend', 'nind', 'pet', 'sar', 'sir',
    'gala', 'gale', 'khansi', 'khasi', 'zukam', 'jukam', 'sardi', 'ulti', 'dast',
    'chakkar', 'kamzori', 'thakan', 'baal', 'muhase', 'ghabrahat', 'tanav', 'chinta',
    'kya', 'karu', 'karun', 'batao', 'dawai', 'ilaj', 'kamar', 'ghutne', 'aankh',
    'kaan', 'daant', 'jalan', 'piliya', 'pathri', 'chot', 'moch', 'ghav', 'kat',
    'jal', 'wazan', 'motapa', 'peshab', 'aati', 'lagta', 'lagti', 'bahut', 'bohot',
    'kaise', 'kahan', 'kab', 'theek', 'acha', 'accha', 'kripya', 'madad', 'pareshan',
    'bechaini', 'udaasi', 'bhookh', 'paseena', 'sujan', 'khujli', 'daad', 'chhale',
  ];

  let hinglishHits = 0;
  for (const w of hinglishWords) {
    if (lower.includes(` ${w} `)) {
      hinglishHits += 1;
    }
  }
  if (hinglishHits >= 1) {
    return 'hinglish';
  }

  // 3. Basic Spanish / French detection
  if (/\b(tengo|dolor|fiebre|cabeza|estomago|ayuda|salud|estres|dormir|hola)\b/.test(lower)) {
    return 'es';
  }
  if (/\b(jai|mal|fievre|tete|ventre|bonjour|sante|dormir|stress|aide)\b/.test(lower)) {
    return 'fr';
  }

  return 'en';
}

function findBestDisease(query: string): DiseaseEntry | null {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return null;

  let bestMatch: DiseaseEntry | null = null;
  let bestScore = 0;

  for (const entry of HEALTH_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      const kwLower = kw.toLowerCase();
      if (normalized === kwLower) {
        score += 100;
      } else if (normalized.includes(kwLower)) {
        score += 25 + kwLower.length;
      } else {
        // Check word-by-word overlap for multi-word keywords
        const parts = kwLower.split(/\s+/);
        for (const p of parts) {
          if (p.length >= 3 && normalized.includes(p)) {
            score += 6;
          }
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestScore >= 6 ? bestMatch : null;
}

export interface InstantAiReply {
  text: string;
  conditionTitle?: string;
  detectedLanguage: string;
}

export function getInstantVitalCareReply(userMessage: string, patientName?: string): InstantAiReply {
  const trimmed = userMessage.trim();
  const lang = detectUserLanguage(trimmed);
  const lower = trimmed.toLowerCase();
  const greetingName = patientName ? ` ${patientName}` : '';

  // Handle pure greetings / thanks instantly
  if (/^(hi|hello|hey|namaste|namaskar|good morning|good evening|hii+|helo+)\b/i.test(trimmed) && trimmed.split(/\s+/).length <= 4) {
    if (lang === 'hinglish' || /namaste|namaskar/.test(lower)) {
      return {
        detectedLanguage: 'Hinglish',
        text: `Namaste${greetingName}! Main VitalCare AI hoon, aapka campus health dost.\n\nAap apni koi bhi takleef likh sakte hain — jaise bukhar, sar dard, pet dard, neend na aana, tension, acne, ya diet. Main turant aapko karan, gharelu upay, dawai aur doctor ki salah bataunga!`,
      };
    }
    if (lang === 'hi-script') {
      return {
        detectedLanguage: 'Hindi',
        text: `नमस्ते${greetingName}! मैं VitalCare AI हूँ। अपनी कोई भी स्वास्थ्य समस्या बताएं — जैसे बुखार, सिर दर्द, पेट दर्द, तनाव, नींद न आना या डाइट। मैं तुरंत सही सलाह दूँगा।`,
      };
    }
    return {
      detectedLanguage: 'English',
      text: `Hello${greetingName}! I am VitalCare AI, your campus health companion.\n\nTell me any symptom or health question — fever, headache, stomach pain, stress, sleep trouble, skin, periods, or diet — and I will reply immediately with clear medical guidance.`,
    };
  }

  if (/^(thanks|thank you|thx|shukriya|dhanyawad|ok thanks)\b/i.test(trimmed)) {
    if (lang === 'hinglish' || /shukriya|dhanyawad/.test(lower)) {
      return {
        detectedLanguage: 'Hinglish',
        text: `Aapka swagat hai${greetingName}! Apna dhyan rakhein, khoob pani piyein aur zaroorat pade toh campus clinic mein doctor se zaroor milein. Take care!`,
      };
    }
    return {
      detectedLanguage: 'English',
      text: `You are very welcome${greetingName}! Stay hydrated, rest well, and remember our campus doctors are always available if you need an in-person checkup.`,
    };
  }

  const matched = findBestDisease(trimmed);

  if (matched) {
    if (lang === 'hi-script') {
      const h = matched.hi;
      return {
        conditionTitle: matched.titleHi,
        detectedLanguage: 'Hindi',
        text:
          `🩺 ${matched.titleHi} — तुरंत स्वास्थ्य सलाह\n\n` +
          `1. यह समस्या क्या है?\n${h.what}\n\n` +
          `2. लक्षण (Symptoms):\n${h.symptoms}\n\n` +
          `3. घरेलू उपाय (Home Remedy):\n${h.homeRemedy}\n\n` +
          `4. दवा सुझाव (Medicine Suggestion):\n${h.medicine}\n\n` +
          `5. क्या खाएं / क्या न खाएं:\n${h.diet}\n\n` +
          `6. सावधानी (Precaution):\n${h.precaution}\n\n` +
          `7. डॉक्टर को कब तुरंत दिखाएं:\n${h.emergency}\n\n` +
          `अस्वीकरण: यह केवल सामान्य सुझाव है, गंभीर समस्या होने पर कृपया डॉक्टर से सलाह लें।`,
      };
    }

    if (lang === 'hinglish') {
      const h = matched.hi;
      return {
        conditionTitle: matched.titleHi,
        detectedLanguage: 'Hinglish',
        text:
          `🩺 ${matched.titleHi} — Turant Health Guidance\n\n` +
          `• What is this problem? (Karan):\n${h.what}\n\n` +
          `• Symptoms (Lakshan):\n${h.symptoms}\n\n` +
          `• Home Remedy (Gharelu Upay):\n${h.homeRemedy}\n\n` +
          `• Medicine Suggestion (Dawai):\n${h.medicine}\n\n` +
          `• What to Eat / What Not to Eat:\n${h.diet}\n\n` +
          `• Precaution (Savdhani):\n${h.precaution}\n\n` +
          `• When to See Doctor Urgently:\n${h.emergency}\n\n` +
          `Disclaimer: Yeh sirf sujhav (suggestion) hai, gambhir samasya ke liye kripya doctor se zaroor milein.`,
      };
    }

    if (lang === 'es') {
      const e = matched.en;
      return {
        conditionTitle: matched.titleEn,
        detectedLanguage: 'Spanish',
        text:
          `🩺 Guía de Salud: ${matched.titleEn}\n\n` +
          `• ¿Qué es este problema? ${e.what}\n` +
          `• Síntomas: ${e.symptoms}\n` +
          `• Remedio casero: ${e.homeRemedy}\n` +
          `• Medicamento sugerido: ${e.medicine}\n` +
          `• Qué comer / Qué evitar: ${e.diet}\n` +
          `• Precaución: ${e.precaution}\n` +
          `• Cuándo ver al médico urgente: ${e.emergency}\n\n` +
          `Aviso: Esto es solo una sugerencia; consulte a un médico si el problema es grave.`,
      };
    }

    if (lang === 'fr') {
      const e = matched.en;
      return {
        conditionTitle: matched.titleEn,
        detectedLanguage: 'French',
        text:
          `🩺 Conseil Santé: ${matched.titleEn}\n\n` +
          `• Quel est ce problème ? ${e.what}\n` +
          `• Symptômes : ${e.symptoms}\n` +
          `• Remède maison : ${e.homeRemedy}\n` +
          `• Suggestion de médicament : ${e.medicine}\n` +
          `• À manger / À éviter : ${e.diet}\n` +
          `• Précaution : ${e.precaution}\n` +
          `• Quand consulter d'urgence : ${e.emergency}\n\n` +
          `Note : Ceci est uniquement une suggestion, veuillez consulter un médecin en cas de problème grave.`,
      };
    }

    const e = matched.en;
    return {
      conditionTitle: matched.titleEn,
      detectedLanguage: 'English',
      text:
        `🩺 ${matched.titleEn} — Instant Care Guide\n\n` +
        `• What is this problem?\n${e.what}\n\n` +
        `• Symptoms:\n${e.symptoms}\n\n` +
        `• Home Remedy (Gharelu Upay):\n${e.homeRemedy}\n\n` +
        `• Medicine Suggestion:\n${e.medicine}\n\n` +
        `• What to Eat / What Not to Eat:\n${e.diet}\n\n` +
        `• Precaution:\n${e.precaution}\n\n` +
        `• When to See Doctor Urgently:\n${e.emergency}\n\n` +
        `Note: This is only suggestion, please consult doctor for serious problem.`,
    };
  }

  // Fallback for general/unrecognized queries in matching language
  if (lang === 'hi-script') {
    return {
      detectedLanguage: 'Hindi',
      text:
        `मैं आपकी मदद के लिए तैयार हूँ${greetingName}। कृपया अपनी मुख्य समस्या या लक्षण का नाम लिखें (जैसे: बुखार, सिर दर्द, पेट दर्द, गैस, नींद न आना, तनाव, स्किन एलर्जी, पीरियड्स, कमजोरी या डाइट)।\n\n` +
        `अस्वीकरण: यह केवल सामान्य सुझाव है, गंभीर समस्या होने पर कृपया डॉक्टर से सलाह लें।`,
    };
  }
  if (lang === 'hinglish') {
    return {
      detectedLanguage: 'Hinglish',
      text:
        `Main aapki baat samajh raha hoon${greetingName}. Sahi aur turant madad ke liye kripya apni takleef ka naam likhein — jaise bukhar, sar dard, pet dard, acidity, neend na aana, stress, pimples, periods, kamzori, ya chot.\n\n` +
        `Disclaimer: Yeh sirf sujhav (suggestion) hai, gambhir samasya ke liye kripya doctor se zaroor milein.`,
    };
  }
  return {
    detectedLanguage: 'English',
    text:
      `I am here to help${greetingName}. Please mention your specific symptom or condition — for example: Fever, Headache, Cold, Cough, Acidity, Stomach Pain, Stress, Insomnia, Acne, UTI, Back Pain, Periods, or Diet — and I will give you an instant full care plan.\n\n` +
      `Note: This is only suggestion, please consult doctor for serious problem.`,
  };
}
