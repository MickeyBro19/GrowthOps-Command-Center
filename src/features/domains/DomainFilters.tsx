import { useDispatch, useSelector } from "react-redux";
import type {RootState} from "../../app/store";
import { setSearch, setHealthFilter } from "./domainsSlice";

export function DomainsFilters() {
    const dispatch = useDispatch();
    const { search, healthFilter } = useSelector(
        (s: RootState) => s.domains
    );

    return (
        <div className="mb-4 flex items-center gap-4">
            <input
                type="text"
                value={search}
                onChange={(e) =>
                    dispatch(setSearch(e.target.value))
                }
                placeholder="Search domain..."
                className="w-64 rounded border px-3 py-2 text-sm"
            />

            <select
                value={healthFilter}
                onChange={(e) =>
                    dispatch(setHealthFilter(e.target.value as any))
                }
                className="rounded border px-3 py-2 text-sm"
            >
                <option value="all">All health</option>
                <option value="good">Good</option>
                <option value="warning">Warning</option>
                <option value="bad">Bad</option>
            </select>
        </div>
    );
}
