import {createSlice} from "@reduxjs/toolkit";

const pointsSlice = createSlice({
    name: 'points',
    initialState: {
        results: [],
        currentX: null,
        currentY: null,
        currentR: 1
    },
    reducers: {
        setX: (state, action) => {
            state.currentX = action.payload;
        },
        setR: (state, action) => {
            state.currentR = action.payload;
        },
        setY: (state, action) => {
            state.currentY = action.payload;
        },
        setResults: (state, action) => {
            state.results = action.payload;
        },
        addResult: (state, action) => {
            state.results.unshift(action.payload);
        },
        clearResults: (state) => {
            state.currentX = null;
            state.currentR = 1;
            state.results = [];
        }
    }
});

export const {setX, setY, setR, setResults, addResult, clearResults} = pointsSlice.actions;
export default pointsSlice.reducer;