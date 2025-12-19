const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Trip = require('./models/Trip');
const Itinerary = require('./models/Itinerary');
const Expense = require('./models/Expense');
const Booking = require('./models/Booking');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tripplanner');
        console.log('MongoDB connected for seeding');

        // Clear existing data
        await User.deleteMany({});
        await Trip.deleteMany({});
        await Itinerary.deleteMany({});
        await Expense.deleteMany({});
        await Booking.deleteMany({});
        console.log('Cleared database');

        // Create Demo User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const user = new User({
            username: 'Aditya Kumar',
            email: 'demo@example.com',
            password: hashedPassword,
            role: 'user',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya'
        });
        await user.save();
        console.log('Created Demo User: demo@example.com / password123');

        // --- TRIP 1: Goa Chill Vibes ---
        const goaTrip = new Trip({
            userId: user._id,
            destination: 'Goa, India',
            startDate: new Date('2024-12-20'),
            endDate: new Date('2024-12-25'),
            coverImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=60',
            notes: 'Winter vacation! Remember to book scooty rentals in advance.'
        });
        await goaTrip.save();

        // Itinerary for Goa
        const goaDays = [
            {
                date: new Date('2024-12-20'),
                activities: [
                    { time: '14:30', description: 'Land at Mopa Airport (GOX)', type: 'flight', location: 'North Goa', cost: 0 },
                    { time: '16:00', description: 'Check-in at Taj Fort Aguada', type: 'hotel', location: 'Sinquerim, Candolim', cost: 25000 },
                    { time: '19:30', description: 'Sunset & Dinner at Thalassa', type: 'food', location: 'Siolim', cost: 4500 }
                ]
            },
            {
                date: new Date('2024-12-21'),
                activities: [
                    { time: '10:00', description: 'Water Sports at Baga Beach', type: 'activity', location: 'Baga', cost: 3000 },
                    { time: '13:00', description: 'Lunch at Britto’s', type: 'food', location: 'Baga Beach', cost: 2000 },
                    { time: '21:00', description: 'Party at Tito’s Lane', type: 'activity', location: 'Baga', cost: 5000 }
                ]
            },
            {
                date: new Date('2024-12-22'),
                activities: [
                    { time: '11:00', description: 'Explore Chapora Fort (Dil Chahta Hai point)', type: 'activity', location: 'Vagator', cost: 0 },
                    { time: '14:00', description: 'Lunch at Burger Factory', type: 'food', location: 'Anjuna', cost: 1500 }
                ]
            }
        ];

        for (const day of goaDays) {
            await new Itinerary({
                tripId: goaTrip._id,
                date: day.date,
                activities: day.activities
            }).save();
        }

        // Bookings for Goa
        await Booking.create([
            {
                tripId: goaTrip._id,
                userId: user._id,
                type: 'Flight',
                details: { airline: 'IndiGo', flightNumber: '6E-554', from: 'Mumbai (BOM)', to: 'Goa (GOX)', departure: '13:00' },
                price: 8500,
                status: 'Confirmed'
            },
            {
                tripId: goaTrip._id,
                userId: user._id,
                type: 'Hotel',
                details: { name: 'Taj Fort Aguada Resort & Spa', roomType: 'Sea View Cottage', checkIn: '20-12-2024', nights: 5 },
                price: 125000,
                status: 'Confirmed'
            }
        ]);


        // --- TRIP 2: Royal Jaipur ---
        const jaipurTrip = new Trip({
            userId: user._id,
            destination: 'Jaipur, Rajasthan',
            startDate: new Date('2024-11-10'),
            endDate: new Date('2024-11-14'),
            coverImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop&q=60',
            notes: 'Photo shoot at Hawa Mahal and shopping at Johari Bazaar.'
        });
        await jaipurTrip.save();

        // Itinerary for Jaipur
        await new Itinerary({
            tripId: jaipurTrip._id,
            date: new Date('2024-11-10'),
            activities: [
                { time: '09:00', description: 'Morning Flight from Delhi', type: 'flight', location: 'JAI Airport', cost: 0 },
                { time: '15:00', description: 'Visit Amber Fort', type: 'activity', location: 'Amer', cost: 500 },
                { time: '19:00', description: 'Chokhi Dhani Cultural Dinner', type: 'food', location: 'Tonk Road', cost: 1800 }
            ]
        }).save();

        // Expenses for Jaipur
        await Expense.create([
            { tripId: jaipurTrip._id, description: 'Flight Tickets (Round Trip)', amount: 6000, category: 'Transport', paidBy: user._id, date: new Date('2024-10-01') },
            { tripId: jaipurTrip._id, description: 'Hotel Advance', amount: 15000, category: 'Lodging', paidBy: user._id, date: new Date('2024-10-05') },
        ]);


        // --- TRIP 3: Kerala Backwaters ---
        const keralaTrip = new Trip({
            userId: user._id,
            destination: 'Alleppey, Kerala',
            startDate: new Date('2025-01-15'),
            endDate: new Date('2025-01-20'),
            coverImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=60',
            notes: 'Relaxing houseboat stay.'
        });
        await keralaTrip.save();

        console.log('Seeding completed with Indian Data');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
