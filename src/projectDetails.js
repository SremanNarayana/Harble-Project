export const completedProjects = [
  {
    slug: 'arunachalam', name: 'Arunachalam Flats', location: 'Kolathur',
    description: 'Find your place to call home at ARUNACHALAM FLATS, a thoughtfully planned G+2 residential development in Kolathur. Designed to make quality homeownership more accessible, this project brings together functional living spaces, everyday convenience and the comfort of a well-established neighbourhood.',
    highlights: ['Affordable homeownership', 'Low-rise G+2 development', 'Established neighbourhood', 'Reputed schools nearby', 'Healthcare accessibility', 'Everyday connectivity'],
    facts: ['G+2 development', 'Residential flats', 'Kolathur'],
    photos: [0, 1, 2], plans: [3, 4, 5],
  },
  {
    slug: 'balavignesh', name: 'Balavignesh Flats', location: 'Kolathur',
    description: "Your first home is more than just a purchase; it's the beginning of a new chapter. BALAVIGNESH FLATS, located in Kolathur, is thoughtfully developed to make homeownership more accessible for aspiring homeowners and young families. It combines affordability, practical living spaces and a convenient neighbourhood.",
    highlights: ['Ideal first home', 'Affordable homeownership', 'Practical living spaces', 'Established Kolathur location', 'Everyday essentials nearby', 'Convenient neighbourhood'],
    facts: ['Residential flats', 'Practical layouts', 'Kolathur'],
    photos: [0, 1], plans: [2, 3],
  },
  {
    slug: 'elara', name: 'Elara', location: 'Virugambakkam',
    description: 'Introducing ELARA, a thoughtfully developed residential address in Virugambakkam, Chennai. Set within a pleasant neighbourhood and offering convenient access to Koyambedu Bus Terminus and Market, it brings together comfortable living and excellent connectivity.',
    highlights: ['G+2 low-rise development', 'Prime Virugambakkam location', 'Near Koyambedu Bus Terminus', 'Close to Koyambedu Market', 'Excellent city connectivity', 'Comfortable neighbourhood living'],
    facts: ['G+2 development', 'Residential flats', 'Virugambakkam'],
    photos: [0, 1], plans: [2, 3],
  },
];

export const projectImage = (project, index) => project.assets
  ? `/images/${project.assets[index]}`
  : `/images/completed/${project.slug}-${index}.jpg`;

export const ongoingProjects = [
  {
    slug: 'yaazh', name: 'Yaazh', location: 'Paruthipattu', kind: 'current',
    description: 'YAAZH by HARBLE is an exclusive boutique residential development in Paruthipattu, featuring just 3 thoughtfully designed homes, one residence per floor for enhanced privacy and exclusivity. Located near Velammal Vidhyalaya and reputed schools, it offers premium living in a well-connected neighbourhood.',
    highlights: ['Three exclusive residences', 'One residence per floor', 'Privacy and exclusivity', 'Near Velammal Vidhyalaya', 'Reputed schools nearby', 'Well-connected neighbourhood'],
    facts: ['3 exclusive residences', 'One home per floor', 'Paruthipattu'],
    assets: ['yaazh-6.jpg', 'yaazh-7.jpg', 'yaazh-1.jpg', 'yaazh-2.jpg'],
    photos: [0, 1], plans: [2, 3],
  },
  {
    slug: 'one-grande', name: 'One Grande', location: 'Ayanambakkam', kind: 'current',
    description: 'Discover a more exclusive way of living at ONE GRANDE, an intimate residential address in Ayanambakkam. With a single residence on each floor across three levels, it brings together personal space, a connected neighbourhood and convenient access to Aachi Global School and other prominent educational institutions.',
    highlights: ['Three exclusive homes', 'One home per floor', 'Desirable Ayanambakkam location', 'Close to Aachi Global School', 'Reputed schools nearby', 'Connected urban living'],
    facts: ['3 exclusive homes', 'One home per floor', 'Ayanambakkam'],
    assets: ['one-grande-1.jpg', 'one-grande-2.jpg', 'one-grande-3.jpg', 'one-grande-typical-floor-plan.jpg', 'one-grande-stilt-floor-plan.jpg'],
    photos: [0, 1, 2], plans: [3, 4],
  },
];
