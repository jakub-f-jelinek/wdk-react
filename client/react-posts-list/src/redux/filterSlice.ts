import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// TODO: to types file
export type Title =
  | "juniorChampion"
  | "champion"
  | "club_champion"
  | "international_champion"
  | "veteran_champion";

export type Titles = {
  type: Title;
  text?: string;
};

export type MainOptionsType =
  | "registrationNumber"
  | "owner"
  | "parent"
  | "name";

export type Search = {
  text: string;
  type: MainOptionsType;
};

export interface FiltersState {
  search: {
    text: string | null;
    type: MainOptionsType | null;
  };
  gender: string | null;
  breeding: string | boolean | null;
  isAlive: boolean | null;
  yearOfBirth: number | null;
  isWdkOwner: boolean | null;
  isVeteran: boolean | null;
  ownerMember: boolean | null;
  titles: Titles[];
  pagination: number;
}

const initialState: FiltersState = {
  search: {
    text: null,
    type: null,
  },
  gender: null,
  breeding: null,
  isAlive: null,
  yearOfBirth: null,
  isWdkOwner: null,
  isVeteran: null,
  ownerMember: null,
  titles: [],
  pagination: 0,
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter: (
      state,
      action: PayloadAction<{
        id: keyof FiltersState;
        value: string | boolean | number | Title[] | MainOptionsType | null;
      }>
    ) => {
      const { id, value } = action.payload;
      if (id === "search") {
        if (typeof value === "string") {
          state.search.type = value as MainOptionsType;
        } else if (value === null) {
          state.search.type = null;
        }
      } else {
        (state as any)[id] = value;
      }
    },
    setSearchText: (state, action: PayloadAction<string | null>) => {
      state.search.text = action.payload;
    },
    setPagination: (state, action) => {
      state.pagination = action.payload;
    },
    resetFilter: () => {
      return initialState;
    },
  },
});

export const { setFilter, setSearchText, setPagination, resetFilter } =
  filterSlice.actions;
export default filterSlice.reducer;
