import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: { name: "", email: "", phone: "" },
  score: 0,
  summary: "",
  history: [], // chat history
};

const candidateSlice = createSlice({
  name: "candidate",
  initialState,
  reducers: {
    setProfile: (state, action) => { state.profile = action.payload; },
    setScore: (state, action) => { state.score = action.payload; },
    setSummary: (state, action) => { state.summary = action.payload; },
    addHistory: (state, action) => { state.history.push(action.payload); },
    resetCandidate: () => initialState,
  },
});

export const { setProfile, setScore, setSummary, addHistory, resetCandidate } =
  candidateSlice.actions;
export default candidateSlice.reducer;
