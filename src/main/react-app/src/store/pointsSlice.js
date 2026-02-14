import {createSlice} from "@reduxjs/toolkit";

const pointsSlice = createSlice({
    name: 'points',
    initialState: {
        results: [],
        currentR: 1,
    },
    reducers: {
        setR: (state, action) => {
            state.currentR = action.payload;
        },
        setResults: (state, action) => {
            state.results = action.payload;
        },
        addResult: (state, action) => {
            state.results.push(action.payload);
        }
    }
});

export const {setR, setResults, addResult} = pointsSlice.actions;
export default pointsSlice.reducer;