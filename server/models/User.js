import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['seeker', 'landlord', 'both'], default: 'seeker' },
    phone: { type: String, default: '' },
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    occupation: { type: String, default: '' },
    age: { type: Number },
    languages: { type: [String], default: [] },
    city: { type: String, default: '' },
    lookingFor: { type: String, default: '' },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Listing' }],
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toPublic = function toPublic() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    phone: this.phone,
    bio: this.bio,
    avatar: this.avatar,
    occupation: this.occupation,
    age: this.age,
    languages: this.languages,
    city: this.city,
    lookingFor: this.lookingFor,
    favorites: this.favorites,
    createdAt: this.createdAt,
  };
};

export default mongoose.model('User', userSchema);
