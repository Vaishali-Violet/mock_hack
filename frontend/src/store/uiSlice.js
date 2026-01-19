import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isMenuOpen: false,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleMenu: (state) => {
            state.isMenuOpen = !state.isMenuOpen;
        },
        setMenuOpen: (state, action) => {
            state.isMenuOpen = action.payload;
        },
        closeMenu: (state) => {
            state.isMenuOpen = false;
        },
    },
});

export const { toggleMenu, setMenuOpen, closeMenu } = uiSlice.actions;
export default uiSlice.reducer;
