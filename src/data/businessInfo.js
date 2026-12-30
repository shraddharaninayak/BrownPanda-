export const BUSINESS_INFO = {
  brandName: 'Brown Panda',
  registeredBusiness: 'Kanak Enterprises',
  contactPerson: 'Kanak Bhavsar',
  address: '7099 Roongta Shopping Hub, Indiranagar, Nashik, Maharashtra, India',
  email: 'Brownpanda7099@gmail.com',
  emailHref: 'mailto:Brownpanda7099@gmail.com',
  phoneDisplay: '+91 7070040051',
  phoneHref: 'tel:+917070040051',
  whatsappNumber: '917070040051',
  whatsappHref: 'https://wa.me/917070040051',
  instagramHref: 'https://www.instagram.com/brownpanda.in/',
  facebookHref: 'https://www.facebook.com/people/Brown-panda/61594567186327/',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
