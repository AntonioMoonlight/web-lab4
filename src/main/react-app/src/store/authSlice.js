import {createSlice} from "@reduxjs/toolkit";
import {persistor} from "./store";

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        isLoggedIn: false,
        username: null,
        password: null
    },
    reducers: {
        setLogin: (state, action) => {
            state.isLoggedIn = true;
            state.username = action.payload;
        },

        setLogout: state => {
            state.isLoggedIn = false;
        }
    }
});

export const {setLogin, setLogout} = authSlice.actions;
export default authSlice.reducer;
