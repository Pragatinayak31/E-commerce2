import { createSlice } from "@reduxjs/toolkit";

const errorSlice = createSlice({
  name: "error",
  initialState: {
    message: null,
  },
  reducers: {
    setError: (state, actions) => {
      state.message = actions.payload;
    },
  },
});


export const {setError} = errorSlice.actions;

export default errorSlice.reducer;
