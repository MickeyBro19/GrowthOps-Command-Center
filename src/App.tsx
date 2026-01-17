import {DomainsTable} from "./features/domains/DomainsTable.tsx";
import {DomainsFilters} from "./features/domains/DomainFilters.tsx";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header className="border-b bg-white">
                <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
                    <h1 className="text-lg font-semibold">
                        GrowthOps Command Center
                    </h1>

                    <nav className="flex gap-6 text-sm text-gray-600">
                        <span className="font-medium text-gray-900">Overview</span>
                        <span>Domains</span>
                        <span>Incidents</span>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-6">
                <div className="rounded-lg border bg-white p-6">
                    <h2 className="mb-4 text-base font-semibold">
                        Domain Health Overview
                    </h2>

                    <DomainsFilters/>
                    <DomainsTable />
                </div>
            </main>
        </div>
    );
}
