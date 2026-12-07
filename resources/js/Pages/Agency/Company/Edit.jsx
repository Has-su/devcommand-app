import AgencyLayout from '@/Layouts/AgencyLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Edit({ profile, countries }) {
    const { auth } = usePage().props;
    const orgSlug = auth.currentOrganization?.slug;
    const [saving, setSaving] = useState(false);

    const { data, setData, errors } = useForm({
        display_name: profile.display_name || '',
        country_id: profile.country_id || '',
        city: profile.city || '',
        website: profile.website || '',
        description: profile.description || '',
        logo: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        router.post(
            `/o/${orgSlug}/agency/company`,
            { ...data, _method: 'put' },
            {
                forceFormData: true,
                preserveScroll: true,
                onFinish: () => setSaving(false),
            }
        );
    };

    return (
        <AgencyLayout>
            <Head title="Agency Company Profile" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Agency Company Profile</h1>
                <p className="text-sm text-slate-600 mt-1">Manage your agency brand, headquarters, and public bio.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Agency Name *</label>
                        <input
                            type="text"
                            value={data.display_name}
                            onChange={(e) => setData('display_name', e.target.value)}
                            className="mt-1 block w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                            required
                        />
                        {errors.display_name && <p className="text-xs text-rose-600 mt-1">{errors.display_name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Country</label>
                            <select
                                value={data.country_id}
                                onChange={(e) => setData('country_id', e.target.value)}
                                className="mt-1 block w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                            >
                                <option value="">Select country...</option>
                                {countries.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name_en} ({c.iso2})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">City</label>
                            <input
                                type="text"
                                value={data.city}
                                onChange={(e) => setData('city', e.target.value)}
                                className="mt-1 block w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">Website</label>
                        <input
                            type="url"
                            value={data.website}
                            onChange={(e) => setData('website', e.target.value)}
                            placeholder="https://"
                            className="mt-1 block w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700">Description</label>
                        <textarea
                            rows="4"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="mt-1 block w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Agency Logo</label>
                        {profile.logo_path && (
                            <img src={`/storage/${profile.logo_path}`} alt="Logo" className="h-16 w-16 object-contain rounded-lg border border-slate-200 mb-3 bg-slate-50 p-1" />
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('logo', e.target.files[0] || null)}
                            className="block w-full text-xs text-slate-600"
                        />
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-sm font-semibold rounded-lg shadow-xs transition"
                    >
                        {saving ? 'Saving...' : 'Save Agency Profile'}
                    </button>
                </div>
            </form>
        </AgencyLayout>
    );
}
