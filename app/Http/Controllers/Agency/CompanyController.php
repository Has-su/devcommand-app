<?php

namespace App\Http\Controllers\Agency;

use App\Http\Controllers\Controller;
use App\Models\Country;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CompanyController extends Controller
{
    /**
     * Show agency company profile edit screen.
     */
    public function edit(Request $request, string $organization): Response
    {
        $org = $request->attributes->get('current_organization');
        $profile = $org->agencyProfile()->firstOrCreate([
            'organization_id' => $org->id,
        ], [
            'display_name' => $org->name,
        ]);

        return Inertia::render('Agency/Company/Edit', [
            'profile' => $profile,
            'countries' => Country::orderBy('name_en')->get(['id', 'name_en', 'iso2']),
        ]);
    }

    /**
     * Update agency company profile.
     */
    public function update(Request $request, string $organization): RedirectResponse
    {
        $org = $request->attributes->get('current_organization');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:255'],
            'country_id' => ['nullable', 'exists:countries,id'],
            'city' => ['nullable', 'string', 'max:128'],
            'website' => ['nullable', 'url', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $profile = $org->agencyProfile()->firstOrFail();

        $data = collect($validated)->except(['logo'])->toArray();

        if ($request->hasFile('logo')) {
            if ($profile->logo_path) {
                Storage::disk('public')->delete($profile->logo_path);
            }
            $data['logo_path'] = $request->file('logo')->store("agency-media/{$org->id}", 'public');
        }

        $profile->update($data);

        if ($org->name !== $validated['display_name']) {
            $org->update(['name' => $validated['display_name']]);
        }

        return redirect()->back()->with('success', 'Agency profile updated successfully.');
    }
}
