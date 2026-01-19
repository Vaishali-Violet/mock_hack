import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import uploadReducer from './uploadSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        upload: uploadReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types
                ignoredActions: ['upload/setFile'],
                // Ignore these field paths in all actions
                ignoredActionPaths: ['payload.file'],
                // Ignore these paths in the state
                ignoredPaths: ['upload.file'],
            },
        }),
});
