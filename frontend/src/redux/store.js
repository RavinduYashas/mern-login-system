import { configureStore } from '@reduxjs/toolkit'
import userReducer from './user/userSlice' // Import user reducer
import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer , persistStore} from 'redux-persist'; // Import persistReducer for persisting state
import storage from 'redux-persist/lib/storage'; // Default storage engine (localStorage) 

const rootReducer = combineReducers({
   user: userReducer 

}); // Combine reducers, in this case only user reducer

const persistConfig = {
  key: 'root', // Key for the persisted state
  storage, // Use localStorage as the storage engine
  version: 1, // Version of the persisted state
};

const persistedReducer = persistReducer(persistConfig, rootReducer); // No additional persisting logic for now

export const store = configureStore({

  reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
        serializableCheck: false,
        }),// Disable serializable check for non-serializable data
});

export const persistor = persistStore(store); // Create a persistor for the store