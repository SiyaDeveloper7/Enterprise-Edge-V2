import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

export interface EServiceState {
    currentEServiceId: {
        eserviceId: string | null,
    } | null
};

const initialState: EServiceState = {
    currentEServiceId: {
        eserviceId: null,
    }
};

export const eserviceSlice = createSlice({
    name: 'eservice',
    initialState,
    reducers: {
        setCurrentEServiceId: (state, action) => {
            state.currentEServiceId = action.payload
        },
    },
});

export const { setCurrentEServiceId } = eserviceSlice.actions;
export const selectCurrentEServiceId = (state: RootState) => state.eserviceReducer.currentEServiceId;
export default eserviceSlice.reducer;
