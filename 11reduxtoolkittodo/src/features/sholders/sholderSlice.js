import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    sholders: [{
        id: 1, 
        text : " Hello Shree Gym"
    }],
}

export const sholderSlice = createSlice({
    name: "Vivek Raut",
    initialState,
    reducers: {
        addSholder: ( state, action) => {
            const sholder = {
                 id: nanoid(), 
                 text : action.payload
            }
            state.sholders.push(sholder);
        },
        updateSholder: (state, action) => {
            const {id, text} = action.payload;
            const existingSholder = state.sholders.find( (sholder) => sholder.id === id);
            if (existingSholder) {
                existingSholder.text = text;
            }
        },
        removeSholder: (state, action) => {
            state.sholders = state.sholders.filter( (sholder) => sholder.id !== action.payload);
        },
        } 
})

export const {addSholder, updateSholder, removeSholder} = sholderSlice.actions;

export default sholderSlice.reducer;
