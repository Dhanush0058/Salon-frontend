export const CONTACT_INFO = {
  brandName: 'Decorous by Poorna',
  tagline: 'Unisex Family Salon • Hair | Beauty | Makeup | Pedicure & Manicure',
  phone: '7207553303',
  phoneHref: 'tel:+917207553303',
  whatsappHref: 'https://wa.me/917207553303?text=Hello%20Decorous%20by%20Poorna%2C%20I%20would%20like%20to%20book%20an%20appointment.',
  email: 'decorousbypoorna@gmail.com',
  emailHref: 'mailto:decorousbypoorna@gmail.com',
  address: 'Vivekananda Nagar Colony, Kukatpally, Hyderabad, Telangana',
  hours: '10:00 AM – 9:00 PM, All Days',
  facebookUrl: 'https://www.facebook.com/share/1K1uw59oQk/',
  instagramUrl: 'https://www.instagram.com/decorous_by_poorna_familysalon?avpt=aDMwM2lkeXM0NHly',
  mapsUrl: 'https://www.google.com/maps/search/Ecorous%20Family%20Salooon/@17.49214904,78.40913899,17z?hl=en',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=17.49214904,78.40913899&z=17&output=embed',
};

export const BRANCH_LOCATIONS = [
  {
    id: 'kukatpally',
    label: 'Branch 1 • Kukatpally',
    shortName: 'Kukatpally',
    address: 'Vivekananda Nagar Colony, Kukatpally, Hyderabad, Telangana',
    mapsUrl:
      'https://www.google.com/maps/search/Ecorous%20Family%20Salooon/@17.49214904,78.40913899,17z?hl=en',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=17.49214904,78.40913899&z=17&output=embed',
  },
  {
    id: 'maturusri-nagar',
    label: 'Branch 2 • Maturusri Nagar',
    shortName: 'Maturusri Nagar',
    address:
      'Samrudhi Heights, Plot No. 413, Mathrusree Nagar, Hafeezpet, Miyapur, Hyderabad 500049',
    mapsUrl: 'https://maps.app.goo.gl/B6eUXkkmdiWwNPNZA?g_st=aw',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Decorous+by+Poorna+Family+Salon,+Samrudhi+Heights,+Plot+No.+413,+Mathrusree+Nagar,+Miyapur,+Hyderabad+500049&z=17&output=embed',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_STATS = [
  { value: '10+', label: 'Years Staff Experience' },
  { value: 'Expert', label: 'Team' },
  { value: 'Customer', label: 'First' },
  { value: 'Premium', label: 'Quality' },
];

export const SERVICES = [
  {
    id: 'mens-haircuts-styling',
    title: "Men's Haircuts & Styling",
    description:
      'Precision fades, classic executive cuts, and bespoke styling tailored to your face shape and lifestyle.',
    image: '/images/service-haircut.jpg',
    category: 'Hair',
  },
  {
    id: 'womens-haircut-styling',
    title: "Women's Haircut & Styling",
    description:
      'Signature layers, feathered cuts, blowouts, and personalized women’s hair styling tailored to your look.',
    image: '/images/service-womens-haircut.jpg',
    category: 'Hair',
  },
  {
    id: 'hair-coloring-treatments',
    title: 'Hair Coloring & Treatments',
    description:
      'Global color, balayage, highlights, keratin smoothing, and deep restorative hair spa rituals.',
    image: '/images/service-coloring.jpg',
    category: 'Hair',
  },
  {
    id: 'beard-grooming',
    title: "Beard Grooming & Men's Styling",
    description:
      'Sharp fades, executive cuts, hot-towel shaves, and sculpted beard detailing with soothing finishes.',
    image: '/images/service-beard.jpg',
    category: 'Grooming',
  },
  {
    id: 'waiting-lounge-reception',
    title: 'Waiting Lounge & Reception',
    description:
      'A calm, welcoming lounge and consultation reception designed for families to relax before their session.',
    image: '/images/og-salon-2.jpg',
    imagePosition: 'object-[50%_62%]',
    category: 'Lounge',
  },
  {
    id: 'pedicure-manicure-zone',
    title: 'Pedicure & Manicure Zone',
    description:
      'Dedicated spa pedicure and classic manicure station for clean, soothing, and polished hand and foot care.',
    image: '/images/og-salon-3.jpg',
    imagePosition: 'object-[50%_62%]',
    category: 'Spa & Care',
  },
  {
    id: 'hair-wash-spa-area',
    title: 'Hair Wash & Spa Area',
    description:
      'Ergonomic reclined hair wash stations paired with nourishing scalp massages and restorative hair spa rituals.',
    image: '/images/og-salon-4.jpg',
    imagePosition: 'object-[50%_62%]',
    category: 'Hair Spa',
  },
  {
    id: 'private-styling-makeup-room',
    title: 'Private Styling & Makeup Room',
    description:
      'An exclusive, serene suite for bridal makeovers, party styling, facials, and one-on-one beauty sessions.',
    image: '/images/og-salon-5.jpg',
    imagePosition: 'object-[50%_62%]',
    category: 'Bridal & Skin',
  },
  {
    id: 'kids-haircuts',
    title: 'Kids Haircuts',
    description:
      'Gentle, patient, and stylish haircuts designed to keep children comfortable and smiling.',
    image: '/images/service-kids.jpg',
    category: 'Family',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Expert Stylists',
    description: 'Certified hair, beauty, bridal makeup, and skincare specialists with years of mastery.',
    icon: 'Scissors',
  },
  {
    title: 'Premium Products',
    description: 'Authentic, dermatologist-tested international salon formulations for lasting results.',
    icon: 'Sparkles',
  },
  {
    title: 'Hygienic Environment',
    description: 'Hospital-grade sterilization of tools, single-use disposables, and spotless stations.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Personalized Consultation',
    description: 'One-on-one style and skin assessments tailored to your unique features and goals.',
    icon: 'MessageSquareHeart',
  },
  {
    title: 'Modern Equipment',
    description: 'Precision grooming tools, advanced skincare devices, and ergonomic luxury seating.',
    icon: 'SlidersHorizontal',
  },
  {
    title: 'Family Friendly',
    description: 'A welcoming, refined unisex space crafted for men, women, and children alike.',
    icon: 'Users',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Main Styling Floor',
    category: 'Kukatpally Studio',
    image: '/images/og-salon-1.jpg',
    span: '',
  },
  {
    id: 'g2',
    title: 'Hair Wash & Spa Area',
    category: 'Hair Care',
    image: '/images/og-salon-4.jpg',
    span: '',
  },
  {
    id: 'g3',
    title: 'Pedicure & Manicure Zone',
    category: 'Spa & Care',
    image: '/images/og-salon-3.jpg',
    span: '',
  },
  {
    id: 'g4',
    title: 'Waiting Lounge & Reception',
    category: 'Lounge',
    image: '/images/og-salon-2.jpg',
    span: '',
  },
  {
    id: 'g5',
    title: 'Private Styling & Makeup Room',
    category: 'Studio Suite',
    image: '/images/og-salon-5.jpg',
    span: '',
  },
  {
    id: 'g6',
    title: 'Maturusri Nagar Branch',
    category: 'Branch 02',
    image: '/images/branch-2.jpg',
    span: '',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya',
    service: 'Salon & Beauty Services',
    rating: 5,
    quote:
      "Decorous Salon by Poorna is simply outstanding – a perfect blend of professionalism and warmth. Poorna's skill and attention to detail make every service feel luxurious and personalized. The ambiance is relaxing, and the results always exceed expectations. Highly recommended for anyone who wants to look and feel their absolute best!",
  },
  {
    name: 'Aparna Krishna',
    service: 'Shampoo & Conditioning, Haircut, Hairstyling',
    rating: 5,
    quote:
      "Decorous Salon is my go-to spot, and Poorna is the star! Been visiting for 5 years, and he never fails to deliver top-notch cuts and styles. The ambience's chill, staff's super friendly, and services are spot on. Whether it's a haircut, colour, or just a vibe check, Poorna and team got you covered. Highly recommended!",
  },
  {
    name: 'Amala Cherukuri',
    service: 'Bridal Services, Shampoo & Conditioning, Waxing',
    rating: 5,
    quote:
      'I had a great experience at this beauty parlour. The staff were polite, skilled, and attentive. The hygiene standards were excellent, and the results exceeded my expectations. Highly recommended! Very relaxing environment and top-quality service. The beautician understood my requirements perfectly. Truly worth the visit.',
  },
  {
    name: 'Bhanu Varma',
    service: 'Haircut',
    rating: 5,
    quote:
      'The best stylists I have met till date. Their friendly approach and the list of services they offer, were making to plan schedule a full day with them. Keep beautifying the world, Poorna Bhai!!!',
  },
  {
    name: 'Navya Kalvala',
    service: 'Haircut & Styling',
    rating: 5,
    quote:
      'I recently got a haircut and the stylist Poorna listened to what I wanted and offered their professional advice to enhance the final look. I felt confident and refreshed with the haircut that perfectly suits my style. I highly recommend for anyone looking for fantastic haircut experience.',
  },
  {
    name: 'Verified Google Review',
    service: 'Salon & Hospitality',
    rating: 5,
    quote:
      'Absolute gem! The ambiance is elegant and relaxing, making every visit a treat. Poorna and team are highly skilled, ensuring flawless service with great attention to detail. Their professionalism and warm hospitality make you feel truly pampered.',
  },
  {
    name: 'Laxmi Sravya Allu',
    service: 'Bridal Services, Make-up Services',
    rating: 5,
    quote:
      'Hi Deepika. Thank you for your beautiful makeover for me and my daughter for her half saree ceremony. Your patience, perfection in the work gave us a wonderful result and very classy look in the event. Thank u so much for your work by you and your team.',
  },
  {
    name: 'Joel Prudhvi',
    service: 'Shampoo & Conditioning, Shaving, Haircut, Hairstyling',
    rating: 5,
    quote:
      "I've visited Decorous Salon by Poorna multiple times, and every experience has been absolutely fantastic! The service, professionalism, and customer care are consistently top-notch. A special appreciation to Poorna Garu, who always goes above and beyond—treating every customer like family and making sure they leave completely satisfied.",
  },
];

export const TESTIMONIAL_STATS = [
  { value: '5000+', label: 'Happy Clients' },
  { value: '10+', label: 'Years Experience' },
  { value: '4.9★', label: 'Rating' },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
];
