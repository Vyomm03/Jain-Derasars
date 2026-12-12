/**
 * Canonical Tirthankar catalog used for tagging and filtering temples.
 * Keys are 1..24 for the current Chauvisi plus "simandhar" for Simandhar Swami.
 */
export const TIRTHANKARS = [
  { id: 1,  order: 1,  name: { en: "1. Rishabhdev (Adinath)",   hi: "1. ऋषभदेव (आदिनाथ)",      gu: "1. ઋષભદેવ (આદિનાથ)" } },
  { id: 2,  order: 2,  name: { en: "2. Ajitnath",                hi: "2. अजितनाथ",              gu: "2. અજિતનાથ" } },
  { id: 3,  order: 3,  name: { en: "3. Sambhavnath",             hi: "3. संभवनाथ",              gu: "3. સંભવનાથ" } },
  { id: 4,  order: 4,  name: { en: "4. Abhinandannath",          hi: "4. अभिनंदननाथ",           gu: "4. અભિનંદનનાથ" } },
  { id: 5,  order: 5,  name: { en: "5. Sumatinath",              hi: "5. सुमतिनाथ",             gu: "5. સુમતિનાથ" } },
  { id: 6,  order: 6,  name: { en: "6. Padmaprabhu",             hi: "6. पद्मप्रभु",             gu: "6. પદ્મપ્રભુ" } },
  { id: 7,  order: 7,  name: { en: "7. Suparshvanath",           hi: "7. सुपार्श्वनाथ",          gu: "7. સુપાર્શ્વનાથ" } },
  { id: 8,  order: 8,  name: { en: "8. Chandraprabhu",           hi: "8. चंद्रप्रभु",            gu: "8. ચંદ્રપ્રભુ" } },
  { id: 9,  order: 9,  name: { en: "9. Suvidhinath",             hi: "9. सुविधिनाथ",             gu: "9. સુવિધિનાથ" } },
  { id: 10, order: 10, name: { en: "10. Shitalnath",             hi: "10. शीतलनाथ",             gu: "10. શીતલનાથ" } },
  { id: 11, order: 11, name: { en: "11. Shreyansnath",           hi: "11. श्रेयांसनाथ",          gu: "11. શ્રેયાંસનાથ" } },
  { id: 12, order: 12, name: { en: "12. Vasupujya",              hi: "12. वासुपूज्य",            gu: "12. વાસુપૂજ્ય" } },
  { id: 13, order: 13, name: { en: "13. Vimalnath",              hi: "13. विमलनाथ",             gu: "13. વિમલનાથ" } },
  { id: 14, order: 14, name: { en: "14. Anantnath",              hi: "14. अनंतनाथ",             gu: "14. અનંતનાથ" } },
  { id: 15, order: 15, name: { en: "15. Dharmanath",             hi: "15. धर्मनाथ",             gu: "15. ધર્મનાથ" } },
  { id: 16, order: 16, name: { en: "16. Shantinath",             hi: "16. शांतिनाथ",             gu: "16. શાંતિનાથ" } },
  { id: 17, order: 17, name: { en: "17. Kunthunath",             hi: "17. कुंथुनाथ",             gu: "17. કુંથુનાથ" } },
  { id: 18, order: 18, name: { en: "18. Aranath",                hi: "18. अरनाथ",               gu: "18. અરનાથ" } },
  { id: 19, order: 19, name: { en: "19. Mallinath",              hi: "19. मल्लिनाथ",            gu: "19. મલ્લિનાથ" } },
  { id: 20, order: 20, name: { en: "20. Munisuvrat Swami",       hi: "20. मुनिसुव्रत स्वामी",     gu: "20. મુનિસુવ્રત સ્વામી" } },
  { id: 21, order: 21, name: { en: "21. Naminath",               hi: "21. नमिनाथ",              gu: "21. નમિનાથ" } },
  { id: 22, order: 22, name: { en: "22. Neminath",               hi: "22. नेमिनाथ",             gu: "22. નેમિનાથ" } },
  { id: 23, order: 23, name: { en: "23. Parshwanath",            hi: "23. पार्श्वनाथ",           gu: "23. પાર્શ્વનાથ" } },
  { id: 24, order: 24, name: { en: "24. Mahavir Swami",          hi: "24. महावीर स्वामी",        gu: "24. મહાવીર સ્વામી" } },
  { id: "simandhar", order: 25, name: { en: "Simandhar Swami",   hi: "सीमंधर स्वामी",           gu: "સીમંધર સ્વામી" } }
];

export const TIRTHANKAR_BY_ID = new Map(
  TIRTHANKARS.map(item => [String(item.id), item])
);
