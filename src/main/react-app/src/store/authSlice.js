import {createSlice} from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        isLoggedIn: false,
        username: null,
    },
    reducers: {
        setLogin: (state, action) => {
            state.isLoggedIn = true;
            state.username = action.payload;
        },

        setLogout: state => {
            state.isLoggedIn = false;
            state.username = null;
        }
    }
});

export const {setLogin, setLogout} = authSlice.actions;
export default authSlice.reducer;
