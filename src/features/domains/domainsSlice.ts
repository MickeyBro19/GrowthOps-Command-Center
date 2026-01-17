import {createSlice} from "@reduxjs/toolkit";
import type {Domain} from "./domainTypes.ts";
import {generateDomains} from "../../services/domainServics.ts";

interface DomainsState {
    items: Domain[];
    search: string;
    healthFilter: "all" | Domain["health"];
}

const initialState: DomainsState = {
    items: generateDomains(),
    search: "",
    healthFilter: "all",
}

const domainsSlice = createSlice({
    name: "domains",
    initialState,
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },
        setHealthFilter: (state, action) => {
            state.healthFilter = action.payload;
        }
    }
})

export const { setSearch, setHealthFilter } = domainsSlice.actions;
export default domainsSlice.reducer;