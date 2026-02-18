import {createSlice} from "@reduxjs/toolkit";

const pointsSlice = createSlice({
    name: 'points',
    initialState: {
        results: [{ id: 1, x: 2, y: 3, r: 4, hit: true, queryTime: "2026-02-17 10:00:00" },
            { id: 2, x: -1, y: 0.5, r: 2, hit: false, queryTime: "2026-02-17 10:05:00" },
            { id: 3, x: 0, y: 0, r: 1, hit: true, queryTime: "2026-02-17 10:10:00" },],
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