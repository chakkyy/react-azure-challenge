import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  text: '',
  sentiment: null,
  loading: false,
};

const sentimentReducer = createSlice({
  name: 'sentiment',
  initialState,
  reducers: {
    setText: (state, action) => {
      state.text = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setSentiment: (state, action) => {
      state.sentiment = action.payload;
      state.loading = false;
    },
  },
});

export const { setText, setLoading, setSentiment } =
  sentimentReducer.actions;

export default sentimentReducer.reducer;
