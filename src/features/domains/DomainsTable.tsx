import { useSelector } from "react-redux";
import type {RootState} from "../../app/store";
import { HealthBadge } from "../../components/HealthBadge";
import { formatDistanceToNow } from "date-fns";

export function DomainsTable() {
    const domains = useSelector((s: RootState) => s.domains.items);

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="border-b bg-gray-50 text-left">
                <tr>
                    <th className="p-3">Domain</th>
                    <th className="p-3">Inboxes</th>
                    <th className="p-3">Emails Sent</th>
                    <th className="p-3">Reply %</th>
                    <th className="p-3">Bounce %</th>
                    <th className="p-3">Health</th>
                    <th className="p-3">Last Updated</th>
                </tr>
                </thead>

                <tbody>
                {domains.map((d) => (
                    <tr key={d.id} className="border-b">
                        <td className="p-3 font-medium">{d.name}</td>
                        <td className="p-3">{d.inboxCount}</td>
                        <td className="p-3">{d.emailsSent.toLocaleString()}</td>
                        <td className="p-3">{d.replyRate}%</td>
                        <td className="p-3">{d.bounceRate}%</td>
                        <td className="p-3">
                            <HealthBadge value={d.health} />
                        </td>
                        <td className="p-3 text-gray-500">
                            {formatDistanceToNow(new Date(d.lastUpdated), {
                                addSuffix: true,
                            })}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
