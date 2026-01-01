// models/Room.js
import mongoose from 'mongoose';

const RoomSchema = new mongoose.Schema({
    owner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['1 Room', '2 Rooms', '1 Room with Kitchen', '2 Rooms with Kitchen', '1 BHK', '2 BHK', 'Other'], required: true },
    facilities: [String],
    images: { type: [String], required: true },
    location: { type: String, required: true }, // Text address
    
    // We store coordinates here.
    // Our Manual Quadtree will read: geo.coordinates[0] (x/lng) and geo.coordinates[1] (y/lat)
    geo: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true } // [Longitude, Latitude]
    },
    
    capacity: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'inactive', 'pending'], default: 'active' }
}, { timestamps: true });

const Room = mongoose.model('Room', RoomSchema);
export default Room;