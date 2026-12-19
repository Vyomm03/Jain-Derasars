/**
 * Temple catalog migrated from "Borivali Derasars List updated.xlsx".
 * Each temple includes canonical `tirthankar` tag (1..24 or "simandhar")
 * plus English, Hindi, and Gujarati transliterations.
 */
export const TEMPLES = [
  // ===== ROUTE 1 =====
  {
    id: "T01", lat: 19.231596007814737, lng: 72.85129596604831, shikharbandi: true, tirthankar: 24,
    derasar:  { en: "Shri Uday Kalyan Shwetambar Murtipujak Jain Sangh - Chandavarkar Lane", hi: "श्री उदय कल्याण श्वेतांबर मूर्तिपूजक जैन संघ - चंदावरकर लेन", gu: "શ્રી ઉદય કલ્યાણ શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ - ચંદાવરકર લેન" },
    mulnayak: { en: "Mahavirswami Bhagwan", hi: "महावीरस्वामी भगवान", gu: "મહાવીરસ્વામી ભગવાન" },
    area:     { en: "Chandavarkar Lane", hi: "चंदावरकर लेन", gu: "ચંદાવરકર લેન" }
  },
  {
    id: "T02", lat: 19.230162942465224, lng: 72.85268043641746, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Abhilasha Building (Building Compound)", hi: "अभिलाषा बिल्डिंग (बिल्डिंग कंपाउंड)", gu: "અભિલાષા બિલ્ડિંગ (બિલ્ડિંગ કમ્પાઉન્ડ)" },
    mulnayak: { en: "Adeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Punjabi Lane (Yes Bank)", hi: "पंजाबी लेन (यस बैंक)", gu: "પંજાબી લેન (યસ બેંક)" }
  },
  {
    id: "T03", lat: 19.235666466741197, lng: 72.85554475997668, shikharbandi: true, tirthankar: 1,
    derasar:  { en: "Shri Borivali Shwetambar Murtipujak Jain Sangh - Mandpeshwar", hi: "श्री बोरीवली श्वेतांबर मूर्तिपूजक जैन संघ - मंडपेश्वर", gu: "શ્રી બોરીવલી શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ - મંડપેશ્વર" },
    mulnayak: { en: "Aadeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Mandpeshwar Road", hi: "मंडपेश्वर रोड", gu: "મંડપેશ્વર રોડ" }
  },
  {
    id: "T04", lat: 19.238590777968597, lng: 72.85802431104455, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "Nav-Pallav Happy Home Shw.Mur.Tap. Jain Sangh", hi: "नव-पल्लव हैप्पी होम श्वे.मू.तप. जैन संघ", gu: "નવ-પલ્લવ હેપ્પી હોમ શ્વે.મૂ.તપ. જૈન સંઘ" },
    mulnayak: { en: "Munisuvrat Bhagwan", hi: "मुनिसुव्रत भगवान", gu: "મુનિસુવ્રત ભગવાન" },
    area:     { en: "Happy Home Society", hi: "हैप्पी होम सोसाइटी", gu: "હેપ્પી હોમ સોસાયટી" }
  },
  {
    id: "T05", lat: 19.247688962981186, lng: 72.85895141968739, shikharbandi: true, tirthankar: 16,
    derasar:  { en: "Shree Shantinath Jain Temple", hi: "श्री शांतिनाथ जैन मंदिर", gu: "શ્રી શાંતિનાથ જૈન મંદિર" },
    mulnayak: { en: "Shantinath Bhagwan", hi: "शांतिनाथ भगवान", gu: "શાંતિનાથ ભગવાન" },
    area:     { en: "Dahisar Station", hi: "दहिसर स्टेशन", gu: "દહિસર સ્ટેશન" }
  },

  // ===== ROUTE 2 =====
  {
    id: "T06", lat: 19.232700509588152, lng: 72.84931290978854, shikharbandi: false, tirthankar: 9,
    derasar:  { en: "Maa Elanza Building - 5th Floor", hi: "माँ एलांज़ा बिल्डिंग - 5वीं मंज़िल", gu: "મા એલાન્ઝા બિલ્ડિંગ - 5મો માળ" },
    mulnayak: { en: "Suvidhinath Bhagwan", hi: "सुविधिनाथ भगवान", gu: "સુવિધિનાથ ભગવાન" },
    area:     { en: "Sodawala Lane", hi: "सोडावाला लेन", gu: "સોડાવાલા લેન" }
  },
  {
    id: "T07", lat: 19.232721138396464, lng: 72.84792384181858, shikharbandi: false, tirthankar: 16,
    derasar:  { en: "Royal Complex Shree Shantinath Jain Temple", hi: "रॉयल कॉम्प्लेक्स श्री शांतिनाथ जैन मंदिर", gu: "રોયલ કોમ્પ્લેક્સ શ્રી શાંતિનાથ જૈન મંદિર" },
    mulnayak: { en: "Shantinath Bhagwan", hi: "शांतिनाथ भगवान", gu: "શાંતિનાથ ભગવાન" },
    area:     { en: "Royal Complex", hi: "रॉयल कॉम्प्लेक्स", gu: "રોયલ કોમ્પ્લેક્સ" }
  },
  {
    id: "T08", lat: 19.23080869218342, lng: 72.84783863005504, shikharbandi: false, tirthankar: 17,
    derasar:  { en: "Tristutik Derasar", hi: "त्रिस्तुतिक देरासर", gu: "ત્રિસ્તુતિક દેરાસર" },
    mulnayak: { en: "Kunthunath Bhagwan", hi: "कुंथुनाथ भगवान", gu: "કુંથુનાથ ભગવાન" },
    area:     { en: "Royal Complex", hi: "रॉयल कॉम्प्लेक्स", gu: "રોયલ કોમ્પ્લેક્સ" }
  },
  {
    id: "T09", lat: 19.234865645869185, lng: 72.8442546708468, shikharbandi: false, tirthankar: 7,
    derasar:  { en: "Shree Suparswanath Jain Sangh - C1, Ground Floor", hi: "श्री सुपार्श्वनाथ जैन संघ - C1, भू-तल", gu: "શ્રી સુપાર્શ્વનાથ જૈન સંઘ - C1, ગ્રાઉન્ડ ફ્લોર" },
    mulnayak: { en: "Suparswanath Bhagwan", hi: "सुपार्श्वनाथ भगवान", gu: "સુપાર્શ્વનાથ ભગવાન" },
    area:     { en: "Yogi Nagar", hi: "योगी नगर", gu: "યોગી નગર" }
  },
  {
    id: "T10", lat: 19.233819729305615, lng: 72.8442895395729, shikharbandi: false, tirthankar: 10,
    derasar:  { en: "Shree Sheetalnath Jain Derasar", hi: "श्री शीतलनाथ जैन देरासर", gu: "શ્રી શીતલનાથ જૈન દેરાસર" },
    mulnayak: { en: "Sheetalnath Bhawan", hi: "शीतलनाथ भगवान", gu: "શીતલનાથ ભગવાન" },
    area:     { en: "Yogi Nagar", hi: "योगी नगर", gu: "યોગી નગર" }
  },
  {
    id: "T11", lat: 19.240118439918888, lng: 72.84591126822177, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "Devki Nagar Derasar", hi: "देवकी नगर देरासर", gu: "દેવકી નગર દેરાસર" },
    mulnayak: { en: "Munisuvrat Bhagwan", hi: "मुनिसुव्रत भगवान", gu: "મુનિસુવ્રત ભગવાન" },
    area:     { en: "Devki Nagar", hi: "देवकी नगर", gu: "દેવકી નગર" }
  },

  // ===== ROUTE 3 =====
  {
    id: "T12", lat: 19.22677305247844, lng: 72.85417960834772, shikharbandi: true, tirthankar: 3,
    derasar:  { en: "Shree Sambhavnath Swami Jain Temple Jambli Gully", hi: "श्री संभवनाथ स्वामी जैन मंदिर जांबली गली", gu: "શ્રી સંભવનાથ સ્વામી જૈન મંદિર જાંબલી ગલી" },
    mulnayak: { en: "Shambhavnath Bhagwan", hi: "संभवनाथ भगवान", gu: "સંભવનાથ ભગવાન" },
    area:     { en: "Jamli Gully", hi: "जांबली गली", gu: "જાંબલી ગલી" }
  },
  {
    id: "T13", lat: 19.22306158877359, lng: 72.85300029048732, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Anjana Apartment No. 1", hi: "अंजना अपार्टमेंट नं. 1", gu: "અંજના એપાર્ટમેન્ટ નં. 1" },
    mulnayak: { en: "Aadeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Soni Wadi", hi: "सोनी वाड़ी", gu: "સોની વાડી" }
  },
  {
    id: "T14", lat: 19.226048469350776, lng: 72.85014826517757, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "TPS Road Jain Sangh", hi: "टीपीएस रोड जैन संघ", gu: "ટીપીએસ રોડ જૈન સંઘ" },
    mulnayak: { en: "Munisuvrat Bhagwan", hi: "मुनिसुव्रत भगवान", gu: "મુનિસુવ્રત ભગવાન" },
    area:     { en: "TPS Road", hi: "टीपीएस रोड", gu: "ટીપીએસ રોડ" }
  },
  {
    id: "T15", lat: 19.22441832527892, lng: 72.84929371227095, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "Shree Munisuvrat Swami Jain Temple Satra Park", hi: "श्री मुनिसुव्रत स्वामी जैन मंदिर सत्रा पार्क", gu: "શ્રી મુનિસુવ્રત સ્વામી જૈન મંદિર સત્રા પાર્ક" },
    mulnayak: { en: "Munisuvrat Bhagwan", hi: "मुनिसुव्रत भगवान", gu: "મુનિસુવ્રત ભગવાન" },
    area:     { en: "Satra Park", hi: "सत्रा पार्क", gu: "સત્રા પાર્ક" }
  },
  {
    id: "T16", lat: 19.224138003021466, lng: 72.84794097116905, shikharbandi: false, tirthankar: 3,
    derasar:  { en: "Shree Shimpoli Kasturpark Shwetambar Murti Pujak Jain Sangh", hi: "श्री शिंपोली कस्तूरपार्क श्वेतांबर मूर्तिपूजक जैन संघ", gu: "શ્રી શિંપોલી કસ્તૂરપાર્ક શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Shambhavnath Bhagwan", hi: "संभवनाथ भगवान", gu: "સંભવનાથ ભગવાન" },
    area:     { en: "Kastur Park (beside fitness factory)", hi: "कस्तूर पार्क (फ़िटनेस फ़ैक्टरी के पास)", gu: "કસ્તૂર પાર્ક (ફિટનેસ ફેક્ટરીની બાજુમાં)" }
  },

  // ===== ROUTE 4 =====
  {
    id: "T17", lat: 19.22036185233124, lng: 72.85390487987954, shikharbandi: false, tirthankar: 23,
    derasar:  { en: "Sumer Nagar Jain Sangh", hi: "सुमेर नगर जैन संघ", gu: "સુમેર નગર જૈન સંઘ" },
    mulnayak: { en: "Chintamani Parshwanath", hi: "चिंतामणि पार्श्वनाथ", gu: "ચિંતામણિ પાર્શ્વનાથ" },
    area:     { en: "Sumer Nagar", hi: "सुमेर नगर", gu: "સુમેર નગર" }
  },
  {
    id: "T18", lat: 19.219785640193003, lng: 72.84985686939652, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Gitarth Ganga", hi: "गीतार्थ गंगा", gu: "ગીતાર્થ ગંગા" },
    mulnayak: { en: "Adeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Haridas Nagar", hi: "हरिदास नगर", gu: "હરિદાસ નગર" }
  },
  {
    id: "T19", lat: 19.219508091903414, lng: 72.84881328357835, shikharbandi: true, tirthankar: 23,
    derasar:  { en: "Geetanjali Shwetambar Murtipujak Jain Sangh", hi: "गीतांजलि श्वेतांबर मूर्तिपूजक जैन संघ", gu: "ગીતાંજલિ શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Shankeshwar Parshwanath", hi: "शंखेश्वर पार्श्वनाथ", gu: "શંખેશ્વર પાર્શ્વનાથ" },
    area:     { en: "Haridas Nagar", hi: "हरिदास नगर", gu: "હરિદાસ નગર" }
  },
  {
    id: "T20", lat: 19.21741708591171, lng: 72.84821682384907, shikharbandi: false, tirthankar: 23,
    derasar:  { en: "Geetanjali Shwetambar Murtipujak Jain Sangh", hi: "गीतांजलि श्वेतांबर मूर्तिपूजक जैन संघ", gu: "ગીતાંજલિ શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Uhassagaram Parshvanath", hi: "उवसग्गहरं पार्श्वनाथ", gu: "ઉવસગ્ગહરં પાર્શ્વનાથ" },
    area:     { en: "Saibaba Nagar", hi: "साईबाबा नगर", gu: "સાઈબાબા નગર" }
  },
  {
    id: "T21", lat: 19.213692845783935, lng: 72.84603380197434, shikharbandi: true, tirthankar: 24,
    derasar:  { en: "Dev Nagar Shwetambar Murtipujak Jain Sangh", hi: "देव नगर श्वेतांबर मूर्तिपूजक जैन संघ", gu: "દેવ નગર શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Mahavir Swami", hi: "महावीर स्वामी", gu: "મહાવીર સ્વામી" },
    area:     { en: "Dev Nagar", hi: "देव नगर", gu: "દેવ નગર" }
  },

  // ===== ROUTE 5 =====
  {
    id: "T22", lat: 19.21996509654261, lng: 72.83607537846056, shikharbandi: false, tirthankar: 24,
    derasar:  { en: "Shri Mahavir Swami Jain Mandir", hi: "श्री महावीर स्वामी जैन मंदिर", gu: "શ્રી મહાવીર સ્વામી જૈન મંદિર" },
    mulnayak: { en: "Mahavir Swami", hi: "महावीर स्वामी", gu: "મહાવીર સ્વામી" },
    area:     { en: "Chikuwadi (Garden Groove Complex)", hi: "चिकूवाड़ी (गार्डन ग्रूव कॉम्प्लेक्स)", gu: "ચીકુવાડી (ગાર્ડન ગ્રૂવ કોમ્પ્લેક્સ)" }
  },
  {
    id: "T23", lat: 19.22169509542492, lng: 72.83885927438303, shikharbandi: false, tirthankar: 12,
    derasar:  { en: "Shree Sobhagyavardhak Chikuwadi Shwetambar Murtipujak Jain Sangh", hi: "श्री सौभाग्यवर्धक चिकूवाड़ी श्वेतांबर मूर्तिपूजक जैन संघ", gu: "શ્રી સૌભાગ્યવર્ધક ચીકુવાડી શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Vasupujya Swami", hi: "वासुपूज्य स्वामी", gu: "વાસુપૂજ્ય સ્વામી" },
    area:     { en: "Chikuwadi (Jupiter Building)", hi: "चिकूवाड़ी (जुपिटर बिल्डिंग)", gu: "ચીકુવાડી (જ્યુપિટર બિલ્ડિંગ)" }
  },
  {
    id: "T24", lat: 19.22068002864389, lng: 72.84032599522195, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Shree Sobhagyavardhak Chikuwadi Shwetambar Murtipujak Jain Sangh", hi: "श्री सौभाग्यवर्धक चिकूवाड़ी श्वेतांबर मूर्तिपूजक जैन संघ", gu: "શ્રી સૌભાગ્યવર્ધક ચીકુવાડી શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Adheshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Chikuwadi (Matru Priya Building)", hi: "चिकूवाड़ी (मातृ प्रिया बिल्डिंग)", gu: "ચીકુવાડી (માતૃ પ્રિયા બિલ્ડિંગ)" }
  },
  {
    id: "T25", lat: 19.222854967121798, lng: 72.84062419433141, shikharbandi: true, tirthankar: 18,
    derasar:  { en: "Shree Aranath Swami Shwetamber Jain Temple", hi: "श्री अरनाथ स्वामी श्वेतांबर जैन मंदिर", gu: "શ્રી અરનાથ સ્વામી શ્વેતાંબર જૈન મંદિર" },
    mulnayak: { en: "Aranath Bhagwan", hi: "अरनाथ भगवान", gu: "અરનાથ ભગવાન" },
    area:     { en: "Green Ridge Tower", hi: "ग्रीन रिज टावर", gu: "ગ્રીન રિજ ટાવર" }
  },
  {
    id: "T26", lat: 19.21709187565005, lng: 72.84155915558658, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "Kalyankari Satyanagar Shwetambar Murtipujak Jain Sangh", hi: "कल्याणकारी सत्यनगर श्वेतांबर मूर्तिपूजक जैन संघ", gu: "કલ્યાણકારી સત્યનગર શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Munisuvrat Swami", hi: "मुनिसुव्रत स्वामी", gu: "મુનિસુવ્રત સ્વામી" },
    area:     { en: "Satya Nagar (Shiva Darshan Building)", hi: "सत्य नगर (शिवा दर्शन बिल्डिंग)", gu: "સત્ય નગર (શિવા દર્શન બિલ્ડિંગ)" }
  },

  // ===== ROUTE 6 =====
  {
    id: "T27", lat: 19.22989293327486, lng: 72.82638840072437, shikharbandi: true, tirthankar: 23,
    derasar:  { en: "Shree Gorai Shwetamber Murtipujak Jain Sangh", hi: "श्री गोराई श्वेतांबर मूर्तिपूजक जैन संघ", gu: "શ્રી ગોરાઈ શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Chintamani Parshwanath", hi: "चिंतामणि पार्श्वनाथ", gu: "ચિંતામણિ પાર્શ્વનાથ" },
    area:     { en: "Gorai (Suvidhya school gali)", hi: "गोराई (सुविद्या स्कूल गली)", gu: "ગોરાઈ (સુવિદ્યા સ્કૂલ ગલી)" }
  },
  {
    id: "T28", lat: 19.23119755886501, lng: 72.83874979193844, shikharbandi: false, tirthankar: "simandhar",
    derasar:  { en: "Shree Premvardhak Shwetamber Murtipujak Jain Sangh", hi: "श्री प्रेमवर्धक श्वेतांबर मूर्तिपूजक जैन संघ", gu: "શ્રી પ્રેમવર્ધક શ્વેતાંબર મૂર્તિપૂજક જૈન સંઘ" },
    mulnayak: { en: "Simandar Swami", hi: "सीमंधर स्वामी", gu: "સીમંધર સ્વામી" },
    area:     { en: "Old MHB Colony (Shiv Darshan Society - 1st Floor)", hi: "ओल्ड एमएचबी कॉलोनी (शिव दर्शन सोसाइटी - 1ली मंज़िल)", gu: "ઓલ્ડ એમએચબી કોલોની (શિવ દર્શન સોસાયટી - 1લો માળ)" }
  },

  // ===== ROUTE 7 =====
  {
    id: "T29", lat: 19.235377839821062, lng: 72.86103165230122, shikharbandi: true, tirthankar: 20,
    derasar:  { en: "Munisuvrat Swami Jain Temple", hi: "मुनिसुव्रत स्वामी जैन मंदिर", gu: "મુનિસુવ્રત સ્વામી જૈન મંદિર" },
    mulnayak: { en: "Munisuvrat Swami", hi: "मुनिसुव्रत स्वामी", gu: "મુનિસુવ્રત સ્વામી" },
    area:     { en: "Daulat Nagar (Road No. 9)", hi: "दौलत नगर (रोड नं. 9)", gu: "દૌલત નગર (રોડ નં. 9)" }
  },
  {
    id: "T30", lat: 19.23421332122015, lng: 72.85930235104404, shikharbandi: true, tirthankar: 23,
    derasar:  { en: "Shree Shankheswar Parshvanath Jain Derasar", hi: "श्री शंखेश्वर पार्श्वनाथ जैन देरासर", gu: "શ્રી શંખેશ્વર પાર્શ્વનાથ જૈન દેરાસર" },
    mulnayak: { en: "Shankheswar Parshvanath", hi: "शंखेश्वर पार्श्वनाथ", gu: "શંખેશ્વર પાર્શ્વનાથ" },
    area:     { en: "Daulat Nagar (Jain Mandir Road)", hi: "दौलत नगर (जैन मंदिर रोड)", gu: "દૌલત નગર (જૈન મંદિર રોડ)" }
  },
  {
    id: "T31", lat: 19.230605319094682, lng: 72.85874270642391, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Aadeshwar Bhagwan Jain Temple", hi: "आदेश्वर भगवान जैन मंदिर", gu: "આદેશ્વર ભગવાન જૈન મંદિર" },
    mulnayak: { en: "Aadeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Carter Road No. 4 (Gala Chawl - Near Jinendra Dugdhalay)", hi: "कार्टर रोड नं. 4 (गाला चॉल - जिनेंद्र दुग्धालय के पास)", gu: "કાર્ટર રોડ નં. 4 (ગાલા ચાલ - જિનેન્દ્ર દુગ્ધાલય પાસે)" }
  },
  {
    id: "T32", lat: 19.225665095698346, lng: 72.85792791075701, shikharbandi: false, tirthankar: 15,
    derasar:  { en: "Dharmanath Bhagwan Jain Temple", hi: "धर्मनाथ भगवान जैन मंदिर", gu: "ધર્મનાથ ભગવાન જૈન મંદિર" },
    mulnayak: { en: "Dharmanath Bhagwan", hi: "धर्मनाथ भगवान", gu: "ધર્મનાથ ભગવાન" },
    area:     { en: "Carter Road No. 1 (Near Mukti Hospital)", hi: "कार्टर रोड नं. 1 (मुक्ति अस्पताल के पास)", gu: "કાર્ટર રોડ નં. 1 (મુક્તિ હોસ્પિટલ પાસે)" }
  },
  {
    id: "T33", lat: 19.22918001267596, lng: 72.8617261123445, shikharbandi: true, tirthankar: 3,
    derasar:  { en: "Shambhavnath Bhagwan Jain Temple", hi: "संभवनाथ भगवान जैन मंदिर", gu: "સંભવનાથ ભગવાન જૈન મંદિર" },
    mulnayak: { en: "Shambhavnath Bhagwan", hi: "संभवनाथ भगवान", gu: "સંભવનાથ ભગવાન" },
    area:     { en: "Carter Road No. 4", hi: "कार्टर रोड नं. 4", gu: "કાર્ટર રોડ નં. 4" }
  },
  {
    id: "T34", lat: 19.224438429694544, lng: 72.8591037958508, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Aadeshwar Bhagwan Jain Temple", hi: "आदेश्वर भगवान जैन मंदिर", gu: "આદેશ્વર ભગવાન જૈન મંદિર" },
    mulnayak: { en: "Aadeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Carter Road No. 2", hi: "कार्टर रोड नं. 2", gu: "કાર્ટર રોડ નં. 2" }
  },
  {
    id: "T35", lat: 19.221824481811705, lng: 72.85943774001402, shikharbandi: false, tirthankar: 1,
    derasar:  { en: "Aadeshwar Bhagwan Jain Temple", hi: "आदेश्वर भगवान जैन मंदिर", gu: "આદેશ્વર ભગવાન જૈન મંદિર" },
    mulnayak: { en: "Aadeshwar Bhagwan", hi: "आदेश्वर भगवान", gu: "આદેશ્વર ભગવાન" },
    area:     { en: "Dattapada Road (Beside Shree Sadguru Medical)", hi: "दत्तापाड़ा रोड (श्री सद्गुरु मेडिकल के पास)", gu: "દત્તાપાડા રોડ (શ્રી સદ્ગુરુ મેડિકલની બાજુમાં)" }
  },

  // ===== ROUTE 8 =====
  {
    id: "T36", lat: 19.22996615338737, lng: 72.86423248442723, shikharbandi: false, tirthankar: 20,
    derasar:  { en: "Munisuvrat Swami Jain Temple", hi: "मुनिसुव्रत स्वामी जैन मंदिर", gu: "મુનિસુવ્રત સ્વામી જૈન મંદિર" },
    mulnayak: { en: "Munisuvrat Swami", hi: "मुनिसुव्रत स्वामी", gu: "મુનિસુવ્રત સ્વામી" },
    area:     { en: "Kulup Wadi (New Shivam Building - 1st Floor)", hi: "कुलुप वाड़ी (न्यू शिवम बिल्डिंग - 1ली मंज़िल)", gu: "કુલુપ વાડી (ન્યુ શિવમ બિલ્ડિંગ - 1લો માળ)" }
  },
  {
    id: "T37", lat: 19.238545265754794, lng: 72.86466406134558, shikharbandi: false, tirthankar: 24,
    derasar:  { en: "Nancy Colony Vardhaman Jain Sangh", hi: "नैंसी कॉलोनी वर्धमान जैन संघ", gu: "નેન્સી કોલોની વર્ધમાન જૈન સંઘ" },
    mulnayak: { en: "Mahavir Swami", hi: "महावीर स्वामी", gu: "મહાવીર સ્વામી" },
    area:     { en: "Nancy Cottage", hi: "नैंसी कॉटेज", gu: "નેન્સી કોટેજ" }
  },
  {
    id: "T38", lat: 19.23800471367588, lng: 72.86262355706624, shikharbandi: false, tirthankar: 9,
    derasar:  { en: "Suvidhinath Jain Temple", hi: "सुविधिनाथ जैन मंदिर", gu: "સુવિધિનાથ જૈન મંદિર" },
    mulnayak: { en: "Suvidhinath Bhagwan", hi: "सुविधिनाथ भगवान", gu: "સુવિધિનાથ ભગવાન" },
    area:     { en: "Premji Nagar (Ground Floor)", hi: "प्रेमजी नगर (भू-तल)", gu: "પ્રેમજી નગર (ગ્રાઉન્ડ ફ્લોર)" }
  },
  {
    id: "T39", lat: 19.240007787990912, lng: 72.8617041866664, shikharbandi: false, tirthankar: 12,
    derasar:  { en: "Arihant Aradhak Trust", hi: "अरिहंत आराधक ट्रस्ट", gu: "અરિહંત આરાધક ટ્રસ્ટ" },
    mulnayak: { en: "Vasupujya Swami", hi: "वासुपूज्य स्वामी", gu: "વાસુપૂજ્ય સ્વામી" },
    area:     { en: "Ratan Nagar", hi: "रतन नगर", gu: "રતન નગર" }
  }
];
