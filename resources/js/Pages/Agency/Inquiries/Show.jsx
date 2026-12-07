import AgencyLayout from '@/Layouts/AgencyLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

const STATUS_BADGES = {
    sent: { label: 'Sent', classes: 'bg-amber-100 text-amber-800' },
    viewed: { label: 'Viewed', classes: 'bg-amber-100 text-amber-800' },
    under_review: { label: 'Under Review', classes: 'bg-amber-100 text-amber-800' },
    quotation_submitted: { label: 'Quotation Submitted', classes: 'bg-blue-100 text-blue-800' },
    accepted: { label: 'Accepted', classes: 'bg-emerald-100 text-emerald-800' },
    declined: { label: 'Declined', classes: 'bg-slate-100 text-slate-600' },
};

export default function Show({ inquiry, availableDmcs }) {
    const { auth } = usePage().props;
    const orgSlug = auth.currentOrganization?.slug;
    const [selectedDmcId, setSelectedDmcId] = useState('');

    const addDmcForm = useForm({
        dmc_ids: [],
    });

    const handleAddDmc = (e) => {
        e.preventDefault();
        if (!selectedDmcId) return;
        router.post(
            `/o/${orgSlug}/agency/inquiries/${inquiry.id}/add-dmc`,
            { dmc_ids: [parseInt(selectedDmcId)] },
            {
                preserveScroll: true,
                onSuccess: () => setSelectedDmcId(''),
            }
        );
    };

    const handleAccept = (quotationId) => {
        if (confirm('Accept this quotation? All other competing quotations for this inquiry will be marked declined.')) {
            router.post(`/o/${orgSlug}/agency/inquiries/${inquiry.id}/quotations/${quotationId}/accept`, {}, { preserveScroll: true });
        }
    };

    const handleDecline = (quotationId) => {
        if (confirm('Decline this quotation?')) {
            router.post(`/o/${orgSlug}/agency/inquiries/${inquiry.id}/quotations/${quotationId}/decline`, {}, { preserveScroll: true });
        }
    };

    return (
        <AgencyLayout>
            <Head title={`RFQ ${inquiry.reference}`} />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs font-mono font-bold text-slate-500">{inquiry.reference}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 uppercase">
                            {inquiry.status}
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900">{inquiry.title}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <Link
                        href={`/o/${orgSlug}/agency/quotations/compare?inquiry_id=${inquiry.id}`}
                        className="px-4 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg transition"
                    >
                        Compare Quotations Matrix &rarr;
                    </Link>
                </div>
            </div>

            {/* Inquiry Details Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
                <div>
                    <span className="text-slate-400 font-medium">Travel Dates</span>
                    <div className="text-slate-900 font-semibold mt-0.5">{inquiry.arrival_date} to {inquiry.departure_date}</div>
                </div>
                <div>
                    <span className="text-slate-400 font-medium">Passengers</span>
                    <div className="text-slate-900 font-semibold mt-0.5">{inquiry.adults} Adults, {inquiry.children} Children</div>
                </div>
                <div>
                    <span className="text-slate-400 font-medium">Target Budget</span>
                    <div className="text-slate-900 font-semibold mt-0.5">
                        {inquiry.budget_amount_minor ? `${inquiry.budget_currency} ${(inquiry.budget_amount_minor / 100).toLocaleString()}` : 'Flexible'}
                    </div>
                </div>
                <div>
                    <span className="text-slate-400 font-medium">Expires At</span>
                    <div className="text-slate-900 font-semibold mt-0.5">{inquiry.expires_at ? inquiry.expires_at.substring(0, 10) : '—'}</div>
                </div>
            </div>

            {/* DMC Distribution Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-8 shadow-xs">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">DMC Distribution & Quotations</h2>
                    <div className="flex items-center gap-2">
                        <select
                            value={selectedDmcId}
                            onChange={(e) => setSelectedDmcId(e.target.value)}
                            className="border-slate-300 rounded-lg text-xs"
                        >
                            <option value="">+ Add DMC...</option>
                            {availableDmcs.map((d) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                        <button
                            type="button"
                            onClick={handleAddDmc}
                            disabled={!selectedDmcId}
                            className="px-3 py-1.5 bg-[#0B5384] text-white text-xs font-semibold rounded-lg disabled:opacity-50"
                        >
                            Dispatch RFQ
                        </button>
                    </div>
                </div>

                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">DMC Partner</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Participation Status</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Quotation Total</th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                        {inquiry.participations.map((part) => {
                            const badge = STATUS_BADGES[part.status] || { label: part.status, classes: 'bg-slate-100 text-slate-700' };
                            const q = part.quotation;

                            return (
                                <tr key={part.id}>
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                                        {part.dmc?.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${badge.classes}`}>
                                            {badge.label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-900 font-semibold">
                                        {q ? `${q.currency} ${(q.total_amount_minor / 100).toLocaleString()}` : <span className="text-slate-400 font-normal">No quote submitted yet</span>}
                                    </td>
                                    <td className="px-6 py-4 text-right text-xs font-semibold space-x-3">
                                        {q && q.status === 'sent' && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => handleAccept(q.id)}
                                                    className="text-emerald-600 hover:underline"
                                                >
                                                    Accept Quotation
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDecline(q.id)}
                                                    className="text-rose-600 hover:underline"
                                                >
                                                    Decline
                                                </button>
                                            </>
                                        )}
                                        {q && q.status === 'accepted' && (
                                            <span className="text-emerald-700 font-bold">Contract Awarded</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </AgencyLayout>
    );
}
