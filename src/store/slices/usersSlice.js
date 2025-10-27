import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) {
      state.list = action.payload ?? [];
    },
    addUsers(state, action) {
      state.list = [...state.list, ...(action.payload ?? [])];
    },
  },
});

export const { setUsers, addUsers } = usersSlice.actions;
export const selectUsersList = (state) => state.users?.list ?? [];
export default usersSlice.reducer;