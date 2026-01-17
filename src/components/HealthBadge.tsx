import type {DomainHealth} from "../features/domains/domainTypes";

const COLORS: Record<DomainHealth, string> = {
    good: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    bad: "bg-red-100 text-red-800",
};

export function HealthBadge({ value }: { value: DomainHealth }) {
    return (
        <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${COLORS[value]}`}
        >
      {value}
    </span>
    );
}
