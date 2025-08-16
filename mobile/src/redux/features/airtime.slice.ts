import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import {RootState} from "../store";

export interface AirtimeState {
    currentCellInfo: {
        label: string | null,
        cellPhoneNumber: string | null,
        network: string | null,
    } | null
};

const initialState: AirtimeState = {
    currentCellInfo: {
        label: null,
        cellPhoneNumber: null,
        network: null,
    }
};

export const airtimeSlice = createSlice({
    name: 'airtime',
    initialState,
    reducers: {
        setCurrentCellInfo: (state, action: PayloadAction<{label: string | null, cellPhoneNumber: string | null, network: string | null,}>) => {
            state.currentCellInfo = action.payload
        },
        clearCurrentLocation: (state) => {
            state.currentCellInfo = null;
        },
    },
});

export const { setCurrentCellInfo, clearCurrentLocation } = airtimeSlice.actions;
export const selectCurrentAirtimeInfo = (state: RootState) => state.airtimeReducer.currentCellInfo;
export default airtimeSlice.reducer;
