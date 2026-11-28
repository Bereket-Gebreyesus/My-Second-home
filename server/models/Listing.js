import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    propertyType: {
      type: String,
      enum: ['room', 'studio', 'apartment', 'house'],
      required: true,
    },
    city: { type: String, required: true, trim: true, index: true },
    address: { type: String, default: '' },
    postalCode: { type: String, default: '' },
    neighborhood: { type: String, default: '' },
    rent: { type: Number, required: true, min: 0 },
    deposit: { type: Number, default: 0 },
    utilities: { type: Number, default: 0 },
    size: { type: Number, required: true, min: 1 },
    rooms: { type: Number, default: 1 },
    furnished: { type: Boolean, default: false },
    genderPreference: {
      type: String,
      enum: ['any', 'male', 'female'],
      default: 'any',
    },
    rentalTerm: {
      type: String,
      enum: ['short', 'long', 'flexible'],
      default: 'flexible',
    },
    suitableFor: {
      type: [String],
      default: [],
    },
    petsAllowed: { type: Boolean, default: false },
    smokingAllowed: { type: Boolean, default: false },
    registrationAllowed: { type: Boolean, default: true },
    internetIncluded: { type: Boolean, default: false },
    occupants: { type: Number, default: 1 },
    energyLabel: { type: String, default: '' },
    availableFrom: { type: Date, default: Date.now },
    images: {
      type: [String],
      default: [],
    },
    amenities: {
      type: [String],
      default: [],
    },
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'rented', 'draft'],
      default: 'active',
    },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

listingSchema.index({ city: 1, rent: 1, propertyType: 1 });
listingSchema.index({ title: 'text', description: 'text', city: 'text', neighborhood: 'text' });

export default mongoose.model('Listing', listingSchema);
