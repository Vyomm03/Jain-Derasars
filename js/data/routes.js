/**
 * Curated yatra routes in visiting order (`stops` reference temple IDs).
 */
export const ROUTES = [
  {
    id: "R1",
    number: 1,
    name: {
      en: "Chandavarkar – Punjabi Lane – Mandpeshwar – Dahisar",
      hi: "चंदावरकर – पंजाबी लेन – मंडपेश्वर – दहिसर",
      gu: "ચંદાવરકર – પંજાબી લેન – મંડપેશ્વર – દહિસર"
    },
    range: {
      en: "Chandavarkar → Dahisar",
      hi: "चंदावरकर → दहिसर",
      gu: "ચંદાવરકર → દહિસર"
    },
    stops: ["T01", "T02", "T03", "T04", "T05"]
  },
  {
    id: "R2",
    number: 2,
    name: {
      en: "Maa Elanza – Royal Complex – Yogi Nagar – Devki Nagar",
      hi: "माँ एलांज़ा – रॉयल कॉम्प्लेक्स – योगी नगर – देवकी नगर",
      gu: "મા એલાન્ઝા – રોયલ કોમ્પ્લેક્સ – યોગી નગર – દેવકી નગર"
    },
    range: {
      en: "Sodawala Ln → Devki Nagar",
      hi: "सोडावाला लेन → देवकी नगर",
      gu: "સોડાવાલા લેન → દેવકી નગર"
    },
    stops: ["T06", "T07", "T08", "T09", "T10", "T11"]
  },
  {
    id: "R3",
    number: 3,
    name: {
      en: "Jambli Gali – Soni Wadi – TPS Road – Satra Park – Kastur Park",
      hi: "जांबली गली – सोनी वाड़ी – टीपीएस रोड – सत्रा पार्क – कस्तूर पार्क",
      gu: "જાંબલી ગલી – સોની વાડી – ટીપીએસ રોડ – સત્રા પાર્ક – કસ્તૂર પાર્ક"
    },
    range: {
      en: "Jamli Gully → Kastur Park",
      hi: "जांबली गली → कस्तूर पार्क",
      gu: "જાંબલી ગલી → કસ્તૂર પાર્ક"
    },
    stops: ["T12", "T13", "T14", "T15", "T16"]
  },
  {
    id: "R4",
    number: 4,
    name: {
      en: "Sumer Nagar – Gitarth Ganga – Geetanjali – Saibaba Nagar – Dev Nagar",
      hi: "सुमेर नगर – गीतार्थ गंगा – गीतांजलि – साईबाबा नगर – देव नगर",
      gu: "સુમેર નગર – ગીતાર્થ ગંગા – ગીતાંજલિ – સાઈબાબા નગર – દેવ નગર"
    },
    range: {
      en: "Sumer Nagar → Dev Nagar",
      hi: "सुमेर नगर → देव नगर",
      gu: "સુમેર નગર → દેવ નગર"
    },
    stops: ["T17", "T18", "T19", "T20", "T21"]
  },
  {
    id: "R5",
    number: 5,
    name: {
      en: "Green Ridge Tower – Chikuwadi – Satya Nagar",
      hi: "ग्रीन रिज टावर – चिकूवाड़ी – सत्य नगर",
      gu: "ગ્રીન રિજ ટાવર – ચીકુવાડી – સત્ય નગર"
    },
    range: {
      en: "Chikuwadi → Satya Nagar",
      hi: "चिकूवाड़ी → सत्य नगर",
      gu: "ચીકુવાડી → સત્ય નગર"
    },
    stops: ["T22", "T23", "T24", "T25", "T26"]
  },
  {
    id: "R6",
    number: 6,
    name: {
      en: "Gorai – MHB Colony",
      hi: "गोराई – एमएचबी कॉलोनी",
      gu: "ગોરાઈ – એમએચબી કોલોની"
    },
    range: {
      en: "Gorai → MHB Colony",
      hi: "गोराई → एमएचबी कॉलोनी",
      gu: "ગોરાઈ → એમએચબી કોલોની"
    },
    stops: ["T27", "T28"]
  },
  {
    id: "R7",
    number: 7,
    name: {
      en: "Daulat Nagar – Carter Road",
      hi: "दौलत नगर – कार्टर रोड",
      gu: "દૌલત નગર – કાર્ટર રોડ"
    },
    range: {
      en: "Daulat Nagar → Dattapada Rd",
      hi: "दौलत नगर → दत्तापाड़ा रोड",
      gu: "દૌલત નગર → દત્તાપાડા રોડ"
    },
    stops: ["T29", "T30", "T31", "T32", "T33", "T34", "T35"]
  },
  {
    id: "R8",
    number: 8,
    name: {
      en: "Kulup Wadi – Nancy Cottage – Premji Nagar – Ratan Nagar",
      hi: "कुलुप वाड़ी – नैंसी कॉटेज – प्रेमजी नगर – रतन नगर",
      gu: "કુલુપ વાડી – નેન્સી કોટેજ – પ્રેમજી નગર – રતન નગર"
    },
    range: {
      en: "Kulup Wadi → Ratan Nagar",
      hi: "कुलुप वाड़ी → रतन नगर",
      gu: "કુલુપ વાડી → રતન નગર"
    },
    stops: ["T36", "T37", "T38", "T39"]
  }
];
