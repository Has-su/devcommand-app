import AgencyLayout from '@/Layouts/AgencyLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';

export default function Lists({ supplierLists, allDmcs }) {
    const { auth } = usePage().props;
    const orgSlug = auth.currentOrganization?.slug;

    const { data, setData, post, processing, reset } = useForm({
        name: '',
    });

    const handleCreateList = (e) => {
        e.preventDefault();
        post(`/o/${orgSlug}/agency/supplier-lists`, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const handleAddDmc = (listId, dmcId) => {
        router.post(`/o/${orgSlug}/agency/supplier-lists/${listId}/dmcs/${dmcId}`, {}, { preserveScroll: true });
    };

    const handleRemoveDmc = (listId, dmcId) => {
        router.delete(`/o/${orgSlug}/agency/supplier-lists/${listId}/dmcs/${dmcId}`, { preserveScroll: true });
    };

    const handleDeleteList = (listId) => {
        if (confirm('Delete this custom list?')) {
            router.delete(`/o/${orgSlug}/agency/supplier-lists/${listId}`, { preserveScroll: true });
        }
    };

    return (
        <AgencyLayout>
            <Head title="Custom Supplier Lists" />

            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Custom Supplier Lists</h1>
                    <p className="text-sm text-slate-600 mt-1">Organize verified DMCs into custom regional or thematic groups.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Lists Grid */}
                <div className="lg:col-span-2 space-y-6">
                    {supplierLists.length === 0 ? (
                        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                            No custom supplier lists created yet. Create one on the right.
                        </div>
                    ) : (
                        supplierLists.map((list) => (
                            <div key={list.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
                                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                    <h2 className="text-base font-bold text-slate-900">{list.name}</h2>
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteList(list.id)}
                                        className="text-xs font-semibold text-rose-600 hover:underline"
                                    >
                                        Delete List
                                    </button>
                                </div>

                                <div>
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">DMCs in this list ({list.dmcs.length})</div>
                                    {list.dmcs.length === 0 ? (
                                        <p className="text-xs text-slate-500 italic">No DMCs added to this list yet.</p>
                                    ) : (
                                        <div className="space-y-2">
                                            {list.dmcs.map((dmc) => (
                                                <div key={dmc.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg text-xs">
                                                    <span className="font-semibold text-slate-800">{dmc.name}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveDmc(list.id, dmc.id)}
                                                        className="text-rose-600 hover:underline"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Add DMC dropdown */}
                                <div className="pt-3 border-t border-slate-100">
                                    <select
                                        onChange={(e) => {
                                            if (e.target.value) {
                                                handleAddDmc(list.id, e.target.value);
                                                e.target.value = '';
                                            }
                                        }}
                                        className="w-full border-slate-300 rounded-lg text-xs"
                                    >
                                        <option value="">+ Add DMC to list...</option>
                                        {allDmcs.map((d) => (
                                            <option key={d.id} value={d.id}>{d.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Create List Form */}
                <div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                        <h2 className="text-base font-bold text-slate-900 mb-2">Create New List</h2>
                        <form onSubmit={handleCreateList} className="space-y-4 mt-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">List Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g. Luxury Morocco Partners"
                                    className="w-full border-slate-300 rounded-lg text-sm"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-2 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg transition"
                            >
                                Create List
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AgencyLayout>
    );
}
