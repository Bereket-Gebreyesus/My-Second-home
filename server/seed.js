import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';
import Listing from './models/Listing.js';
import Message from './models/Message.js';

dotenv.config();

const images = {
  room: [
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=900&q=80',
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=900&q=80',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=80',
  ],
  studio: [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80',
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=900&q=80',
  ],
  apartment: [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=80',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=80',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80',
  ],
  house: [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80',
  ],
};

const listings = [
  {
    title: 'Bright room near Vondelpark',
    description:
      'Sunny private room in a shared apartment close to Vondelpark. Shared kitchen and bathroom with two friendly roommates. Ideal for students or young professionals. Bike storage available.',
    propertyType: 'room',
    city: 'Amsterdam',
    neighborhood: 'Oud-West',
    postalCode: '1054',
    rent: 750,
    deposit: 750,
    utilities: 80,
    size: 16,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Washing machine', 'Bike storage', 'Shared kitchen'],
  },
  {
    title: 'Modern studio in De Pijp',
    description:
      'Fully renovated studio with private kitchenette and bathroom. Walking distance to Albert Cuyp market and metro. Perfect for a couple or single professional.',
    propertyType: 'studio',
    city: 'Amsterdam',
    neighborhood: 'De Pijp',
    postalCode: '1072',
    rent: 1350,
    deposit: 1350,
    utilities: 120,
    size: 32,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Private bathroom', 'Heating', 'Balcony'],
  },
  {
    title: '2-bedroom apartment Jordaan',
    description:
      'Charming canal-side apartment with two bedrooms and a living room overlooking the water. Fully equipped kitchen. Available for long-term rent.',
    propertyType: 'apartment',
    city: 'Amsterdam',
    neighborhood: 'Jordaan',
    postalCode: '1015',
    rent: 2100,
    deposit: 2100,
    utilities: 150,
    size: 68,
    rooms: 2,
    furnished: false,
    genderPreference: 'any',
    amenities: ['Canal view', 'Dishwasher', 'Heating'],
  },
  {
    title: 'Student room near Erasmus University',
    description:
      'Affordable furnished room in a student house. Shared facilities with five others. Quiet study atmosphere. 10 minutes by bike to campus.',
    propertyType: 'room',
    city: 'Rotterdam',
    neighborhood: 'Kralingen',
    postalCode: '3062',
    rent: 520,
    deposit: 520,
    utilities: 60,
    size: 14,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Shared kitchen', 'Laundry'],
  },
  {
    title: 'Spacious loft in city centre',
    description:
      'Industrial loft with high ceilings and lots of light. Open-plan living and sleeping area, modern bathroom. Close to Rotterdam Centraal.',
    propertyType: 'studio',
    city: 'Rotterdam',
    neighborhood: 'Centrum',
    postalCode: '3011',
    rent: 1190,
    deposit: 1190,
    utilities: 100,
    size: 45,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Elevator', 'Heating'],
  },
  {
    title: 'Room in shared house near station',
    description:
      'Comfortable room in a renovated townhouse. Shared living room and garden. Friendly international housemates. 5-minute walk to Utrecht Centraal.',
    propertyType: 'room',
    city: 'Utrecht',
    neighborhood: 'Lombok',
    postalCode: '3532',
    rent: 680,
    deposit: 680,
    utilities: 75,
    size: 18,
    rooms: 1,
    furnished: true,
    genderPreference: 'female',
    amenities: ['Garden', 'WiFi', 'Bike storage'],
  },
  {
    title: 'Sunny apartment near Dom Tower',
    description:
      'Light-filled one-bedroom apartment in the historic centre. Balcony, modern kitchen, and walkable shops and cafés.',
    propertyType: 'apartment',
    city: 'Utrecht',
    neighborhood: 'Binnenstad',
    postalCode: '3512',
    rent: 1450,
    deposit: 1450,
    utilities: 130,
    size: 52,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['Balcony', 'WiFi', 'Dishwasher'],
  },
  {
    title: 'Quiet room in Scheveningen',
    description:
      'Peaceful furnished room a short tram ride from the beach and city centre. Shared kitchen with one other tenant.',
    propertyType: 'room',
    city: 'The Hague',
    neighborhood: 'Scheveningen',
    postalCode: '2582',
    rent: 625,
    deposit: 625,
    utilities: 70,
    size: 15,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Near beach', 'Shared kitchen'],
  },
  {
    title: 'Studio near International Zone',
    description:
      'Compact studio ideal for expats. Fully furnished with desk space and fast internet. Close to embassies and tram lines.',
    propertyType: 'studio',
    city: 'The Hague',
    neighborhood: 'Statenkwartier',
    postalCode: '2585',
    rent: 980,
    deposit: 980,
    utilities: 90,
    size: 28,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Furnished', 'Heating'],
  },
  {
    title: 'Tech-campus room Eindhoven',
    description:
      'Modern room in a new-build complex near TU/e and High Tech Campus. Shared gym and lounge areas in the building.',
    propertyType: 'room',
    city: 'Eindhoven',
    neighborhood: 'Strijp',
    postalCode: '5617',
    rent: 595,
    deposit: 595,
    utilities: 65,
    size: 17,
    rooms: 1,
    furnished: true,
    genderPreference: 'male',
    amenities: ['Gym', 'WiFi', 'Laundry'],
  },
  {
    title: 'Cosy studio in city centre Eindhoven',
    description:
      'Well-designed studio with kitchenette and private bathroom. Walking distance to shops, restaurants, and the station.',
    propertyType: 'studio',
    city: 'Eindhoven',
    neighborhood: 'Centrum',
    postalCode: '5611',
    rent: 895,
    deposit: 895,
    utilities: 85,
    size: 30,
    rooms: 1,
    furnished: false,
    genderPreference: 'any',
    amenities: ['Private bathroom', 'Heating'],
  },
  {
    title: 'Student room near university',
    description:
      'Classic student room in a lively house near the university. Shared kitchen and living room. Great for international students.',
    propertyType: 'room',
    city: 'Groningen',
    neighborhood: 'Korrewegwijk',
    postalCode: '9717',
    rent: 480,
    deposit: 480,
    utilities: 55,
    size: 12,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Shared kitchen'],
  },
  {
    title: 'Apartment overlooking Noorderplantsoen',
    description:
      'Two-room apartment with park views. Bright living room, separate bedroom, and updated bathroom. Available immediately.',
    propertyType: 'apartment',
    city: 'Groningen',
    neighborhood: 'Oranjebuurt',
    postalCode: '9717',
    rent: 1100,
    deposit: 1100,
    utilities: 100,
    size: 55,
    rooms: 2,
    furnished: true,
    genderPreference: 'any',
    amenities: ['Park view', 'WiFi', 'Washing machine'],
  },
  {
    title: 'Room in shared house Maastricht',
    description:
      'Furnished room in a historic house near the river. International housemates, shared garden. Ideal for students.',
    propertyType: 'room',
    city: 'Maastricht',
    neighborhood: 'Wyck',
    postalCode: '6221',
    rent: 550,
    deposit: 550,
    utilities: 60,
    size: 14,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['Garden', 'WiFi'],
  },
  {
    title: 'Studio near TU Delft',
    description:
      'Modern student studio with private facilities. 8 minutes by bike to campus. Includes basic furniture and high-speed internet.',
    propertyType: 'studio',
    city: 'Delft',
    neighborhood: 'Wippolder',
    postalCode: '2628',
    rent: 850,
    deposit: 850,
    utilities: 80,
    size: 26,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['WiFi', 'Private bathroom', 'Desk'],
  },
  {
    title: 'Room near Radboud University',
    description:
      'Quiet furnished room in a residential neighbourhood. Shared kitchen and bathroom with two others. Bike-friendly area.',
    propertyType: 'room',
    city: 'Nijmegen',
    neighborhood: 'Bottendaal',
    postalCode: '6511',
    rent: 510,
    deposit: 510,
    utilities: 55,
    size: 13,
    rooms: 1,
    furnished: true,
    genderPreference: 'female',
    amenities: ['WiFi', 'Bike storage'],
  },
  {
    title: 'Family house with garden Leiden',
    description:
      'Three-bedroom house with private garden, suitable for a small family or sharers. Near Leiden Centraal and the historic centre.',
    propertyType: 'house',
    city: 'Leiden',
    neighborhood: 'Stationskwartier',
    postalCode: '2312',
    rent: 1850,
    deposit: 1850,
    utilities: 160,
    size: 95,
    rooms: 3,
    furnished: false,
    genderPreference: 'any',
    amenities: ['Garden', 'Parking', 'Washing machine'],
  },
  {
    title: 'Canal-view room in Leiden',
    description:
      'Charming room overlooking a canal. Shared apartment with one other person. Walking distance to university buildings.',
    propertyType: 'room',
    city: 'Leiden',
    neighborhood: 'Binnenstad',
    postalCode: '2311',
    rent: 690,
    deposit: 690,
    utilities: 70,
    size: 16,
    rooms: 1,
    furnished: true,
    genderPreference: 'any',
    amenities: ['Canal view', 'WiFi'],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Set MONGODB_URI in server/.env before seeding');
  }
  await mongoose.connect(uri);
  console.log('Connected. Seeding…');

  await Message.deleteMany({});
  await Listing.deleteMany({});
  await User.deleteMany({});

  const landlord = await User.create({
    name: 'Anna de Vries',
    email: 'landlord@example.com',
    password: 'password123',
    role: 'landlord',
    phone: '+31 6 1234 5678',
    bio: 'Friendly landlord with properties across the Netherlands.',
  });

  await User.create({
    name: 'Jordan Lee',
    email: 'seeker@example.com',
    password: 'password123',
    role: 'seeker',
    phone: '+31 6 8765 4321',
    bio: 'Looking for a room near campus.',
    occupation: 'Master student',
    age: 24,
    languages: ['English', 'Dutch'],
    city: 'Amsterdam',
    lookingFor: 'A furnished room close to campus, available this autumn.',
  });

  const audiences = [
    ['students', 'expats'],
    ['professionals'],
    ['students', 'couples'],
    ['expats', 'professionals'],
  ];

  const docs = listings.map((l, i) => ({
    ...l,
    landlord: landlord._id,
    images: images[l.propertyType] || images.room,
    availableFrom: new Date(Date.now() + i * 86400000 * 2),
    status: 'active',
    rentalTerm: ['long', 'flexible', 'short'][i % 3],
    suitableFor: audiences[i % audiences.length],
    petsAllowed: i % 4 === 0,
    smokingAllowed: false,
    registrationAllowed: i % 5 !== 0,
    internetIncluded: i % 2 === 0,
    occupants: (i % 4) + 1,
    energyLabel: ['A', 'B', 'C', 'B', 'A'][i % 5],
  }));

  await Listing.insertMany(docs);

  console.log(`Seeded ${docs.length} listings`);
  console.log('Demo accounts:');
  console.log('  landlord@example.com / password123');
  console.log('  seeker@example.com / password123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
