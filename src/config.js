// Business details in one place. Everything marked TODO is a placeholder to replace
// with the studio's real details from its Google Business listing.
export const SITE = {
  nameMr: 'ईश्वरी ग्राफिक्स',
  nameEn: 'Ishwari Graphics And Advertising',
  whatsapp: '919175863046', // same as the admin's Site settings, so orders work even when the backend is slow
  websiteWhatsapp: '917020060974', // wedding-website enquiries go to a separate number
  phoneDisplay: '9175863046',
  address: 'Jakhotiya Complex, Post Office Road, Mangrulpir',
  hours: 'सोमवार ते शनिवार · सकाळी ९ ते रात्री ९', // TODO
  rating: '4.9', // TODO: real Google rating
  reviewCount: '120+', // TODO: real review count
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ishwari+Graphics+And+Advertising',
  priceNote: '* नमुना दर. अंतिम दर आकार, संख्या आणि कागदानुसार ठरतो.',
  instagram: 'https://www.instagram.com/ishwari_graphics/',
}

export const waLink = (text, number = SITE.whatsapp) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
