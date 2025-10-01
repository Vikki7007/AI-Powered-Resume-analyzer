import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentQuestion: 0,
  answers: [],
  status: "idle", // idle, running, finished
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    nextQuestion: (state) => { state.currentQuestion += 1; },
    addAnswer: (state, action) => { state.answers.push(action.payload); },
    setStatus: (state, action) => { state.status = action.payload; },
    resetInterview: () => initialState,
  },
});

export const { nextQuestion, addAnswer, setStatus, resetInterview } =
  interviewSlice.actions;
export default interviewSlice.reducer;
