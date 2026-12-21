
import { createSlice } from "@reduxjs/toolkit";
import { fetchEmployees } from "./employeeThunks";

const initialState = {
    employees: [],
    newlyAddedEmployees: [],

    getLoading: false,
    getError: null,

    postLoading: false,
    postError: null,

    lastRefreshed: null
};

const employeeSlice = createSlice({
    name: "employees",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchEmployees.pending, (state) => {
                state.getLoading = true;
                state.getError = null;
            })

            .addCase(fetchEmployees.fulfilled, (state, action) => {
                state.getLoading = false;
                state.employees = action.payload;
                state.lastRefreshed = new Date().toISOString();
            })

            .addCase(fetchEmployees.rejected, (state, action) => {
                state.getLoading = false;
                state.getError = action.payload || action.error.message;
            });
    }
});

export default employeeSlice.reducer;
