// Site content. WORK holds the studio's real projects; REVIEWS are still placeholders to replace with real Google reviews.
export const C = {
  ink: '#111012', paper: '#f4efe6', saf: '#ff6a00', mag: '#e6176f', lime: '#c6ff3d',
  cyan: '#22d3ee', maroon: '#4a0c22', gold: '#d9b46a', blue: '#1d2bff', green: '#2f7d32',
}

export const LABEL = {
  All: 'सर्व', Banners: 'बॅनर', Wedding: 'लग्नपत्रिका', Social: 'सोशल मीडिया', Logos: 'लोगो',
  Political: 'राजकीय', Calligraphy: 'सुलेखन', Printing: 'प्रिंटिंग',
}

// The studio's real work, from its Google Business profile photos (public/work/gbp-<n>.webp).
// Order matters: the hero stack shows items 0, 4, 1, 7, 2 (item 1 large in the middle); r = aspect ratio.
const work = (n, t, cat, tag, r) => ({ t, cat, tag, r, img: `/work/gbp-${n}.webp` })
export const WORK = [
  work(37, 'कालभैरव कावड मंडळ', 'Calligraphy', 'मंडळ नाव सुलेखन', '3/4'),
  work(59, 'गुढी पाडवा शुभेच्छा', 'Social', 'सण पोस्ट', '4/5'),
  work(111, 'ईश्वरी', 'Calligraphy', 'सुलेखन लोगो', '1/1'),
  work(45, 'डॉ. बाबासाहेब आंबेडकर जयंती', 'Banners', 'फ्लेक्स · 8×15 फूट', '5/4'),
  work(57, 'राजेशभाऊ मानकर', 'Political', 'प्रचार पोस्टर', '5/6'),
  work(7, 'शिव परिवार कटआउट', 'Banners', 'स्टँडी कटआउट', '3/4'),
  work(9, 'जय गजानन', 'Logos', 'लोगो आणि व्हिजिटिंग कार्ड', '3/2'),
  work(72, 'लग्न स्वागत स्टँडी', 'Wedding', 'फोटो स्टँडी', '3/4'),
  work(102, 'अमोल ❤ नियांती', 'Wedding', 'प्रिंटेड लग्नपत्रिका', '3/4'),
  work(53, 'विठ्ठल डायरी', 'Printing', 'डायरी प्रिंटिंग', '4/5'),
  work(114, 'आंबेडकर जयंती बॅनर', 'Political', 'मित्र मंडळ बॅनर', '15/8'),
  work(119, 'शुभ दिपावली', 'Social', 'सण पोस्ट', '4/5'),
  work(66, 'PM सोलर एनर्जी', 'Printing', 'फ्लायर डिझाइन', '4/5'),
  work(16, 'ठाकरे परिवार स्वागत फलक', 'Banners', 'स्वागत फलक', '3/4'),
  work(13, 'बॅजेस', 'Printing', 'बॅज प्रिंटिंग', '3/4'),
  work(109, 'आईचा आगमन सोहळा', 'Social', 'मंडळ पोस्टर', '1/1'),
  work(115, 'निखील नेमप्लेट', 'Logos', 'नेमप्लेट आणि साइन बोर्ड', '3/4'),
  work(86, 'लग्नपत्रिका प्रिंटिंग', 'Wedding', 'प्रिंटेड लग्नपत्रिका', '3/4'),
  work(36, 'श्रीराम नवमी', 'Social', 'सण पोस्ट', '5/3'),
  work(30, 'आयडी कार्ड व लॅनयार्ड', 'Printing', 'आयडी कार्ड प्रिंटिंग', '3/4'),
]

export const SERVICES = [
  { id: 'banner', c: 'var(--saffron)', title: ['फ्लेक्स', 'बॅनर'], en: 'Flex Banners', items: ['दुकान बोर्ड आणि होर्डिंग्ज', 'कार्यक्रम व सण बॅनर', 'त्याच दिवशी प्रिंटिंग'] },
  { id: 'card', c: 'var(--gold)', title: ['लग्न', 'पत्रिका'], en: 'Wedding Cards', items: ['पारंपरिक आणि आधुनिक डिझाइन', 'फॉइल, एम्बॉस, लेझर-कट', 'डिजिटल ई-निमंत्रण'] },
  { id: 'logo', c: 'var(--magenta)', title: ['लोगो आणि', 'ब्रँडिंग'], en: 'Logo & Branding', items: ['लोगो डिझाइन', 'व्हिजिटिंग कार्ड आणि लेटरहेड', 'संपूर्ण ब्रँड किट'] },
  { id: 'cmyk', c: 'var(--cyan)', title: ['प्रिंटिंग आणि', 'प्रचार'], en: 'Printing & Political', items: ['पत्रके आणि पोस्टर्स', 'निवडणूक प्रचार साहित्य', 'कॅलेंडर आणि डायरी'] },
  { id: 'phone', c: 'var(--green)', title: ['सोशल', 'मीडिया'], en: 'Social Creatives', items: ['सण शुभेच्छा पोस्ट', 'इंस्टाग्राम आणि WhatsApp पोस्ट', 'जाहिरात क्रिएटिव्ह'] },
]

// TODO: sample "from" prices; replace with the studio's real rates
export const PRICES = [
  { v: 'फ्लेक्स बॅनर', p: '₹12 / चौ.फूट पासून' },
  { v: 'लग्नपत्रिका', p: '₹8 / कार्ड पासून' },
  { v: 'लोगो आणि ब्रँडिंग', p: '₹1,499 पासून' },
  { v: 'पत्रके / प्रचार साहित्य', p: '₹1.5 / प्रत पासून' },
  { v: 'सोशल मीडिया पोस्ट', p: '₹199 / पोस्ट पासून' },
]

export const STEPS = [
  { b: 'ऑर्डर बुक करा', p: 'फॉर्म भरा किंवा थेट WhatsApp करा.' },
  { b: 'डिझाइन प्रीव्ह्यू', p: '२४ तासांत प्रीव्ह्यू. बदल हवे असल्यास सांगा.' },
  { b: 'मंजुरी आणि प्रिंटिंग', p: 'तुम्ही "OK" केल्यावरच प्रिंटिंग सुरू होते.' },
  { b: 'तयार / डिलिव्हरी', p: 'बहुतेक ऑर्डर १ ते ३ दिवसांत तयार.' },
]

// TODO: placeholder figures
export const STATS = [
  { b: '१०', em: '+', s: 'वर्षांचा अनुभव' },
  { b: '५०००', em: '+', s: 'पूर्ण प्रोजेक्ट्स' },
  { b: '४.९', em: '★', s: 'Google रेटिंग' },
  { b: '२४', em: 'तास', s: 'डिझाइन प्रीव्ह्यू' },
]

// TODO: sample reviews, never ship these as real ones
export const REVIEWS = [
  { n: 'राहुल पाटील', c: C.saf, w: '२ आठवड्यांपूर्वी', t: 'लग्नपत्रिकेचं डिझाइन अप्रतिम झालं. वेळेत डिलिव्हरी आणि प्रिंटिंग दर्जेदार.' },
  { n: 'स्नेहा देशमुख', c: C.mag, w: '१ महिन्यापूर्वी', t: 'दुकानाचा फ्लेक्स बॅनर एका दिवसात तयार करून दिला. रंग अगदी उठून दिसतात.' },
  { n: 'अमोल जाधव', c: C.blue, w: '३ आठवड्यांपूर्वी', t: 'आमच्या मंडळाचा लोगो खूप छान बनवला. सगळ्यांना आवडला!' },
  { n: 'प्रिया कुलकर्णी', c: C.green, w: '२ महिन्यांपूर्वी', t: 'सोशल मीडिया पोस्ट्स नियमित आणि आकर्षक. बिझनेससाठी खूप उपयोग झाला.' },
  { n: 'सचिन ठाकरे', c: C.maroon, w: '१ आठवड्यापूर्वी', t: 'निवडणूक प्रचाराचं सगळं साहित्य वेळेत आणि योग्य दरात मिळालं.' },
  { n: 'मयुरी शिंदे', c: '#0891b2', w: '३ महिन्यांपूर्वी', t: 'सुलेखनाचं काम अतिशय सुंदर. प्रत्येक अक्षर कलात्मक.' },
]

// Latest Instagram posts from the backend; empty means the section falls back to portfolio posters.
export const INSTAGRAM = []

export const MARQUEE = ['फ्लेक्स बॅनर', 'लग्नपत्रिका', 'लोगो डिझाइन', 'सुलेखन', 'राजकीय प्रचार', 'सोशल मीडिया', 'ऑफसेट प्रिंटिंग']
