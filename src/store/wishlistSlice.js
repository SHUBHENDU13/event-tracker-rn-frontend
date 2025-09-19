import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        email: null,
        events: []
    },
    reducers: {
        setWishlist: (state, action) => {
            const { email, events } = action.payload;
            console.log('email in slice: ',email);
            console.log('events in slice: ', events);
            
            state.email = email
            state.events = events
        },
        // Add a single event to wishlist
        addToWishlist: (state, action) => {
            const {email, events} = action.payload;
            state.email = email;
            // Check if event already exists to avoid duplicates
            const eventExists = state.events.some(event => event._id === events._id);
            if (!eventExists) {
                state.events.push(events);
            }
        },
        
        // Remove an event from wishlist
        removeFromWishlist: (state, action) => {
            state.events = state.events.filter(event => event._id !== action.payload.eventId);
        },
        
        // Clear entire wishlist
        clearWishlist: (state) => {
            state.email = null;
            state.events = [];
        }
    }
})

export const { setWishlist, addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;