import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchData = createAsyncThunk(
  "data/fetchData",
  async () => {
    const response = await fetch("/data/data.json");
    return response.json();
  }
);

const initialState = {
  services: [],
  blogs: [],
  team: [],
  portfolio: [],
  testimonials: [],
  stats: [],
  companies: [],
  menu: [],
  loading: false,
  error: null
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;

        state.services = action.payload.services;
        state.blogs = action.payload.blogs;
        state.team = action.payload.team;
        state.portfolio = action.payload.portfolio;
        state.testimonials = action.payload.testimonials;
        state.stats = action.payload.stats;
        state.companies = action.payload.companies;
        state.menu = action.payload.menu;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = "Something went wrong";
      });
  }
});

export default dataSlice.reducer;
