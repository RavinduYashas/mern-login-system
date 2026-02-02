import { createSlice, current } from "@reduxjs/toolkit";
import { updateUser } from "../../../../backend/controllers/UserControllers";
import { act } from "react";
import { signout } from "../../../../backend/controllers/authntiController";

const initialState = {
    currentUser: null,
    console: null,
    loading: false,
};
    
const userSlice = createSlice({ // Create a slice for user authentication
    name: "user",// Name of the slice
    initialState,// Initial state for user authentication
    reducers: {// Reducers for user authentication
        signInStart: (state) => {
            state.loading = true;
        },
        signInSuccess: (state, action) => {
            state.currentUser = action.payload;
            state.loading = false;
            state.error = null;
        },// Sign in success action
        signInFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },// Sign in actions
        updateUserStart: (state) => {
            state.loading = true;
        },
        updateUserSuccess: (state, action) => {
            state.currentUser = action.payload; // Update the current user with the new data
            state.loading = false;
            state.error = null;
        },// Update user success action
        updateUserFailure: (state, action) => {
            state.error = action.payload; // Set the error message
            state.loading = false;
        },// Update user failure action
        deleteUserStart: (state) => {
            state.loading = true; // Set loading to true when starting to delete user
        },
        deleteUserSuccess: (state) => {
            state.currentUser = null; // Clear the current user after successful deletion
            state.loading = false; // Set loading to false after deletion
            state.error = null; // Clear any error messages
        },
        deleteUserFailure: (state, action) => {
            state.loading = false; // Set loading to false after deletion failure
            state.error = action.payload; // Set the error message
        },
        signOutUserStart: (state)=>{
            state.loading = true;
        },
        signOutUserSuccess: (state) => {
            state.currentUser = null; // Clear the current user after successful deletion
            state.loading = false; // Set loading to false after deletion
            state.error = null; // Clear any error messages
        },
        signOutUserFailure: (state, action) => {
            state.loading = false; // Set loading to false after deletion failure
            state.error = action.payload; // Set the error message
        },
    }
});

export const { signInStart, signInSuccess, signInFailure,updateUserStart, updateUserSuccess, updateUserFailure, deleteUserStart, deleteUserFailure,deleteUserSuccess, signOutUserFailure, signOutUserSuccess, signOutUserStart } = userSlice.actions; // Export actions for user authentication
export default userSlice.reducer; // Export the reducer for user authentication