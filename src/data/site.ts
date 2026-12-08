export const siteConfig = {
  name: 'Eden Park Gardens',
  description:
    'Outdoor dining, family activities, events and cottage accommodation in Gikambura, Kikuyu.',
  location: 'Gikambura, Kikuyu · Kiambu County',
  address:
    'Thogoto–Gikambura Road, Gikambura/Rungiri, Kikuyu, Kiambu County, Kenya',
  landmarks: 'Near Shalom School and a short distance from Shell Petrol Station.',
  mapQuery: 'Eden Park Gardens, Gikambura, Kenya',
  demoEnabled: true,
  demoNotice: 'Concept preview · Eden Park photos used with permission',
  priceNotice: 'Indicative demonstration price · confirm with management',
  contactEmail: 'Email details to be confirmed',
  phone: '+254 708 827 079',
  phoneDial: '+254708827079',
  whatsappNumber: '254708827079',
  socialLinks: {
    facebook: 'https://www.facebook.com/Edenparkgrdn',
    instagram: 'https://www.instagram.com/edenpark_gikambura/',
  },
  hours: [
    { days: 'Monday–Friday', hours: '8:00 AM–10:00 PM' },
    { days: 'Saturday–Sunday', hours: 'Open 24 hours' },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Restaurant', to: '/restaurant' },
  { label: 'Kids fun', to: '/kids-fun-park' },
  { label: 'Events', to: '/events' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const gardenSetup = {
  src: '/images/eden-park/garden-setup.jpg',
  alt: 'Outdoor seating beneath a shade tent at Eden Park Gardens.',
}
const eventGarden = {
  src: '/images/eden-park/event-garden.jpg',
  alt: 'Guests at an outdoor celebration in Eden Park Gardens.',
}
const kidsPlay = {
  src: '/images/eden-park/kids-play.jpg',
  alt: 'Children and staff beside an inflatable play structure at Eden Park Gardens.',
}
const nyamaChoma = {
  src: '/images/eden-park/nyama-choma.jpg',
  alt: 'Nyama choma grilling over charcoal at Eden Park Gardens.',
}

export const images = {
  garden: gardenSetup,
  dining: nyamaChoma,
  grill: nyamaChoma,
  family: kidsPlay,
  play: kidsPlay,
  event: eventGarden,
  wedding: eventGarden,
  cottage: gardenSetup,
  room: gardenSetup,
  food: nyamaChoma,
  lawn: eventGarden,
  familyTable: gardenSetup,
}

export const experiences = [
  {
    id: 'restaurant',
    eyebrow: 'Restaurant & lounge',
    title: 'Good food. Great company.',
    body: 'Kenyan favourites, grilled specialities and sharing platters in a relaxed garden setting.',
    image: images.grill,
    link: '/restaurant',
    action: 'View restaurant',
  },
  {
    id: 'kids',
    eyebrow: 'Kids fun park',
    title: 'A day of outdoor play.',
    body: 'Bouncing castles, trampolines, slides and other activities for a family day out.',
    image: images.play,
    link: '/kids-fun-park',
    action: 'See kids activities',
  },
  {
    id: 'events',
    eyebrow: 'Events & celebrations',
    title: 'Room for your celebration.',
    body: 'Outdoor lawns and flexible spaces for family occasions, weddings and group events.',
    image: images.event,
    link: '/events',
    action: 'View event spaces',
  },
  {
    id: 'stay',
    eyebrow: 'Cottage accommodation',
    title: 'Stay a little longer.',
    body: 'Ask the team about on-site cottage stays; photos here show the gardens, not the accommodation interiors.',
    image: images.cottage,
    link: '/accommodation',
    action: 'Ask about a stay',
  },
]

export type MenuCategory =
  | 'Main dishes'
  | 'Grills'
  | 'Platters'
  | 'Kids menu'
  | 'Drinks'
  | 'Breakfast'

export const menuCategories: MenuCategory[] = [
  'Main dishes',
  'Grills',
  'Platters',
  'Kids menu',
  'Drinks',
  'Breakfast',
]

export const menuItems: {
  name: string
  description: string
  category: MenuCategory
  price?: string
}[] = [
  { name: 'Mbuzi tumbukiza', description: 'Slow-cooked goat stew, served in a relaxed garden setting.', category: 'Main dishes' },
  { name: 'Beef tumbukiza', description: 'A Kenyan favourite for a meal with family or friends.', category: 'Main dishes' },
  { name: 'Kienyeji chicken', description: 'Traditional-style chicken, prepared for a hearty meal.', category: 'Main dishes' },
  { name: 'Fresh fish', description: 'Fresh fish prepared for lunch or dinner.', category: 'Main dishes' },
  { name: 'Nyama choma', description: 'Grilled meat by weight, made for sharing.', category: 'Grills', price: 'KSh 1,200–1,300 per kg' },
  { name: 'Family and group platters', description: 'Sharing options for families and groups.', category: 'Platters', price: 'KSh 2,200–5,500' },
  { name: 'Burgers and pizza', description: 'Familiar favourites for a relaxed meal.', category: 'Main dishes' },
  { name: 'Selected kids’ meals', description: 'A selection for younger guests.', category: 'Kids menu', price: 'From about KSh 150' },
  { name: 'Breakfast', description: 'Breakfast is available; ask the team about today’s options.', category: 'Breakfast' },
  { name: 'Drinks', description: 'Ask the team for the current drinks selection.', category: 'Drinks' },
]

export const galleryItems = [
  { category: 'Gardens', image: images.garden },
  { category: 'Restaurant', image: images.dining },
  { category: 'Kids fun', image: images.play },
  { category: 'Events', image: images.event },
]

export const eventTypes = [
  'Wedding',
  'Ruracio',
  'Birthday',
  'Baby shower',
  'Graduation',
  'Corporate function',
  'Team building',
  'School outing',
  'Family gathering',
  'Other',
]

export const activities = [
  'Bouncing castles',
  'Trampolines',
  'Slides',
  'Swings',
  'Merry-go-round',
  'Spinning swing rides',
  'Electric toy jeeps',
  'Archery activities',
  'Inflatable water slides',
  'Face painting and mascots during selected family events',
]
