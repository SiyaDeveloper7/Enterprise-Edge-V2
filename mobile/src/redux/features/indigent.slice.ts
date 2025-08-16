import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { CreateHouseHoldOccupantDto, CreateIndigentDto } from "../../app/core/openapi";
import { RootState } from "../store";

type IndigentState = {
    demographics: CreateIndigentDto | undefined,
    spouseInfo: CreateIndigentDto | undefined,
    houseHoldOccupants: CreateHouseHoldOccupantDto[]| undefined
}
const indigentSlice = createSlice({
    name: 'indigent',
    initialState: {
        demographics: undefined,
        spouseInfo: undefined,
        houseHoldOccupants:[]
    } as IndigentState,
    reducers:{
        setDemographics: (state, action: PayloadAction<CreateIndigentDto>) => {
            state.demographics = action.payload;
        }, 
        setSpouseInfo: (state, action: PayloadAction<CreateIndigentDto>) => {
            state.spouseInfo = action.payload;
        },
        setHouseHoldOccupants: (state, action: PayloadAction<CreateHouseHoldOccupantDto[]>) => {
            state.houseHoldOccupants = action.payload;
        },   
    }
})

export const {  setDemographics, setSpouseInfo,setHouseHoldOccupants } = indigentSlice.actions;
export const getDemographics= (state: RootState) => state.indigentReducer.demographics;
export const getSpouseInfo= (state: RootState) => state.indigentReducer.spouseInfo;
export const getHouseHoldOccupants= (state: RootState) => state.indigentReducer.houseHoldOccupants;
export default indigentSlice.reducer;


