// ─── Clinic Info ────────────────────────────────────────────────────────────
export const CLINIC = {
  name: 'Regain Wellness Physiotherapy Center',
  shortName: 'Regain Wellness',
  tagline: 'Restoring Movement. Rebuilding Lives.',
  phone: import.meta.env.VITE_CLINIC_PHONE || '+91 90039 66796',
  phone2: '+91 79041 46796',
  email: import.meta.env.VITE_CLINIC_EMAIL || 'regainwellnessphysio@gmail.com',
  address: 'Coimbatore, Tamil Nadu, India',
  mapUrl: 'https://maps.app.goo.gl/VkTeXGGWgELfhUWk6',
  hours: {
    weekdays: 'Mon – Sat: 8:00 AM – 7:00 PM',
    sunday: 'Sunday: 9:00 AM – 1:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/regainwellness',
    instagram: 'https://instagram.com/regainwellness',
    twitter: 'https://twitter.com/regainwellness',
    youtube: 'https://youtube.com/@regainwellness',
  },
}

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

// ─── Services ────────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: 'sports-rehab',
    title: 'Sports Rehabilitation',
    shortDesc: 'Get back in the game faster with targeted sports injury recovery programs.',
    icon: 'FaRunning',
    color: 'primary',
  },
  {
    id: 'ortho-physio',
    title: 'Orthopedic Physiotherapy',
    shortDesc: 'Expert care for bone, joint, and muscle conditions with proven protocols.',
    icon: 'FaBone',
    color: 'secondary',
  },
  {
    id: 'neuro-rehab',
    title: 'Neurological Rehabilitation',
    shortDesc: 'Specialized recovery programs for stroke, Parkinson\'s, and nerve disorders.',
    icon: 'FaBrain',
    color: 'primary',
  },
  {
    id: 'pediatric',
    title: 'Pediatric Physiotherapy',
    shortDesc: 'Gentle, effective therapy tailored for children\'s unique developmental needs.',
    icon: 'FaChild',
    color: 'secondary',
  },
  {
    id: 'post-surgery',
    title: 'Post-Surgery Recovery',
    shortDesc: 'Comprehensive rehabilitation after orthopedic or spinal surgeries.',
    icon: 'FaHeartbeat',
    color: 'primary',
  },
  {
    id: 'pain-management',
    title: 'Chronic Pain Management',
    shortDesc: 'Holistic approach to managing long-term pain and improving quality of life.',
    icon: 'FaShieldAlt',
    color: 'secondary',
  },
]

// ─── Testimonials ────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Point Ashok',
    location: 'Coimbatore',
    rating: 5,
    text: 'Had gone treatment for Low back pain, after three sessions had great improvement, he curated perfect rehab. Highly recommend.',
    treatment: 'Low Back Pain Rehab',
    avatar: null,
  },
  {
    id: 2,
    name: 'Nihal 96',
    location: 'Coimbatore',
    rating: 5,
    text: 'Dr.irshad helped to over come my neck stiffness. Excercises and his care towards the patient to gain better health is appreciated. I recommend this clinic for all the physiotherapy related treatments.',
    treatment: 'Neck Pain Treatment',
    avatar: null,
  },
  {
    id: 3,
    name: 'Moses Raj D',
    location: 'Coimbatore',
    rating: 5,
    text: 'After a long session of badminton..., I started experiencing body pain and decided to visit this physiotherapy clinic since my friend suggested.... The therapist was highly skilled and provided effective treatment that helped me recover.',
    treatment: 'Sports Injury Recovery',
    avatar: null,
  },
  {
    id: 4,
    name: 'Rebakal P',
    location: 'Coimbatore',
    rating: 5,
    text: 'Physiotherapist Mr. Irshath, is super efficient in dealing with my issues. He spent enough time explaining me the underlying cause of my issues, so I fully understand what needs to be corrected. I\'m very impressed.',
    treatment: 'Physiotherapy Consultation',
    avatar: null,
  },
  {
    id: 5,
    name: 'Mohammed Zubair',
    location: 'Coimbatore',
    rating: 5,
    text: 'My mom recently had the pleasure of receiving treatment from Physiotherapist Irshath, and I cannot recommend him highly enough. His professionalism is evident from the very first session. He is highly skilled.',
    treatment: 'Geriatric Physiotherapy',
    avatar: null,
  },
  {
    id: 6,
    name: 'Magesh .S',
    location: 'Coimbatore',
    rating: 5,
    text: 'I am really pleased with the helpful attention of Dr. Irshath. I went for my shoulder pain he checked me and explain about my pain. After regularly 3 to 5 sittings I feel better after the treatment.',
    treatment: 'Shoulder Pain Management',
    avatar: null,
  },
  {
    id: 7,
    name: 'Dr.KARTHIK',
    location: 'Coimbatore',
    rating: 5,
    text: 'This physiotherapy clinic exceeded my expectations with its professional, personalized treatment plans & non surgical approach, Highly recommend for anyone in need of effective rehabilitation. Thanks Dr.Irshath.',
    treatment: 'Rehabilitation',
    avatar: null,
  },
  {
    id: 8,
    name: 'Sikkendar Batcha',
    location: 'Coimbatore',
    rating: 5,
    text: 'I consulted Dr.Irshath for a house visit. He came for a couple month. He is very professional and highly knowledgeable. I would strongly recommend him for home care physiotherapy.',
    treatment: 'Home Care Physiotherapy',
    avatar: null,
  },
  {
    id: 9,
    name: 'ANTHONY AROCKISAMAY',
    location: 'Coimbatore',
    rating: 5,
    text: 'Had neck pain for past 2 month\'s and the pain started to spread in my right arm. Then I visited Dr.Irshath in his clinic, my pain relieved completely and he advised me some exercises now I feel good.',
    treatment: 'Neck & Arm Pain Relief',
    avatar: null,
  },
  {
    id: 10,
    name: 'Mohamed Jubair',
    location: 'Coimbatore',
    rating: 5,
    text: 'I\'m glad that I have met this physiotherapist as he was excellent in recovering my back pain with a proper diagnosis. Also he have instructed some exercises which have helped a lot. His service was so kind and caring.',
    treatment: 'Back Pain Recovery',
    avatar: null,
  },
]

// ─── Stats ───────────────────────────────────────────────────────────────────
export const STATS = [
  { value: '700+', label: 'Happy Patients', icon: 'FaUsers' },
  { value: '1', label: 'Expert Therapist', icon: 'FaUserMd' },
  { value: '6+', label: 'Years Experience', icon: 'FaAward' },
  { value: '92%', label: 'Success Rate', icon: 'FaStar' },
]

// ─── Booking Slots ───────────────────────────────────────────────────────────
export const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM',
]

export const APPOINTMENT_TYPES = [
  { value: 'initial', label: 'Initial Consultation (60 min)' },
  { value: 'followup', label: 'Follow-up Session (45 min)' },
  { value: 'therapy', label: 'Therapy Session (60 min)' },
  { value: 'assessment', label: 'Full Assessment (90 min)' },
]

// ─── Colors ──────────────────────────────────────────────────────────────────
export const BRAND_COLORS = {
  teal: '#0A6B6B',
  orange: '#FF6B35',
  cream: '#F5F5DC',
}
