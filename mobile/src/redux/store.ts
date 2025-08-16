import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, TypedUseSelectorHook, useSelector } from "react-redux";
import { persistReducer, persistStore } from "redux-persist";
import authReducer from "./features/auth.slice";
import airtimeReducer from './features/airtime.slice';
import indigentReducer from './features/indigent.slice';
import eserviceReducer from './features/application.slice';
import { baseApi } from "../api/base.api";


const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    authReducer,
    airtimeReducer,
    // electricityReducer,
    indigentReducer,
    eserviceReducer
  });

  const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whiteList: [authReducer],
  };

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(baseApi.middleware),
  });

  export const persistor = persistStore(store);
  export type RootState = ReturnType<typeof store.getState>;
  export type AppDispatch = typeof store.dispatch;
  export const useAppDispatch: () => AppDispatch = useDispatch;
  export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
