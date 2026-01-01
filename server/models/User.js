// models/User.js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ['guest', 'owner'], default: 'guest' },
    verified: { type: Boolean, default: true }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
export default User;