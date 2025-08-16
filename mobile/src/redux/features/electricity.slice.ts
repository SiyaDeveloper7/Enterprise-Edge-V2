// import { PayloadAction, createSlice } from "@reduxjs/toolkit";
// import {RootState} from "../store";

// export interface ElectricityState {
//     currentCellInfo: {
//         label: string | null,
//         cellPhoneNumber: string | null,
//         network: string | null,
//     } | null
// };

// const initialState: ElectricityState = {
//     currentCellInfo: {
//         label: null,
//         meterNumber: null,
//         network: null,
//     }
// };

// export const electricitySlice = createSlice({
//     name: 'Electricity',
//     initialState,
//     reducers: {
//         setCurrentCellInfo: (state, action: PayloadAction<{label: string | null, meterNumber: string | null}>) => {
//             state.currentCellInfo = action.payload
//         },
//         clearCurrentLocation: (state) => {
//             state.currentCellInfo = null;
//         },
//     },
// });

// export const { setCurrentCellInfo, clearCurrentLocation } = electricitySlice.actions;
// export const selectCurrentAirtimeInfo = (state: RootState) => state.electricityReducer.currentCellInfo;
// export default electricitySlice.reducer;