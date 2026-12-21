
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees } from "../../services/employeeService";

export const fetchEmployees = createAsyncThunk(
    "employees/fetchEmployees",

    async (_, { rejectWithValue }) => {
        try {
            const employees = await getEmployees();

            return employees;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong"
            );
        }
    }
);
