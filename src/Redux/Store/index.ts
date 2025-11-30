import {combineReducers, configureStore} from '@reduxjs/toolkit';

import {persistReducer, persistStore} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from '../Slices/AuthSlice';
import { TeacherSlice } from '../Slices/TeacherSlice';


const RootReducers = combineReducers({
  auth: authReducer,
  [TeacherSlice.reducerPath]: TeacherSlice.reducer,
  
});

const persistConfig = {
  key: 'root',
  version: 1,
  storage:storage,
  whitelist: ['auth'],
};

const PersistedReducer = persistReducer(persistConfig, RootReducers);

const MyStore = configureStore({
  reducer: PersistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    })
      .concat(TeacherSlice.middleware)
      
});

const persistedStore = persistStore(MyStore);
export {MyStore, persistedStore};
