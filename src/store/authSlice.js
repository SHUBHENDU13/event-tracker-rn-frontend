import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: null,
        userData: null
    },
    reducers: {
        authenticate: (state, action) => {
            state.token = action.payload.token
            state.userData = action.payload.userData
        },
        logout: (state) => {
            state.token = null
            state.userData = null
        }
    }
})

export const { authenticate, logout } = authSlice.actions;
export default authSlice.reducer;