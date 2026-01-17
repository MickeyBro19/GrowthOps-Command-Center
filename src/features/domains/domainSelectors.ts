import type {RootState} from "../../app/store";

export const selectFilteredDomains = (state: RootState) => {
    const { items, search, healthFilter } = state.domains;

    return items.filter((d) => {
        const matchesSearch = d.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesHealth =
            healthFilter === "all" || d.health === healthFilter;

        return matchesSearch && matchesHealth;
    });
};
