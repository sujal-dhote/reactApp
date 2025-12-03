import {configureStore} from '@reduxjs/toolkit';
import sholderReducer from '../features/sholders/sholderSlice';

export const Store = configureStore({
  reducer: {
    sholder: sholderReducer,
  }
});