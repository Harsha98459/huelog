import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import * as api from "../api/client"

export const fetchEntries = createAsyncThunk("entries/fetch", () => api.fetchEntries())
export const addEntry = createAsyncThunk("entries/add", (p) => api.createEntry(p))
export const removeEntry = createAsyncThunk("entries/remove", async (id) => {
  await api.deleteEntry(id)
  return id
})

const entriesSlice = createSlice({
  name: "entries",
  initialState: { items: [], status: "idle", error: null },
  reducers: {
    clearEntries: (state) => {
      state.items = []; state.status = "idle"; state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEntries.pending, (s) => { s.status = "loading"; s.error = null })
      .addCase(fetchEntries.fulfilled, (s, a) => { s.status = "succeeded"; s.items = a.payload })
      .addCase(fetchEntries.rejected, (s, a) => { s.status = "failed"; s.error = a.error.message })
      .addCase(addEntry.fulfilled, (s, a) => { s.items.unshift(a.payload) })
      .addCase(removeEntry.fulfilled, (s, a) => {
        s.items = s.items.filter((e) => e.id !== a.payload)
      })
  },
})

export const { clearEntries } = entriesSlice.actions
export default entriesSlice.reducer
