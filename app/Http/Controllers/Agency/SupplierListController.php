<?php

namespace App\Http\Controllers\Agency;

use App\Http\Controllers\Controller;
use App\Models\Organization;
use App\Models\SupplierList;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SupplierListController extends Controller
{
    /**
     * Display custom supplier lists.
     */
    public function index(Request $request, string $organization): Response
    {
        $agency = $request->attributes->get('current_organization');

        $lists = SupplierList::where('agency_organization_id', $agency->id)
            ->with('dmcs.dmcProfile')
            ->get();

        $allDmcs = Organization::where('type', 'dmc')
            ->where('status', 'active')
            ->get(['id', 'name']);

        return Inertia::render('Agency/Suppliers/Lists', [
            'supplierLists' => $lists,
            'allDmcs' => $allDmcs,
        ]);
    }

    /**
     * Store a new custom supplier list.
     */
    public function store(Request $request, string $organization): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
        ]);

        $agency = $request->attributes->get('current_organization');

        SupplierList::create([
            'agency_organization_id' => $agency->id,
            'name' => $validated['name'],
        ]);

        return redirect()->back()->with('success', 'Supplier list created.');
    }

    /**
     * Add a DMC to a custom list.
     */
    public function addDmc(Request $request, string $organization, SupplierList $supplierList, Organization $dmc): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($supplierList->agency_organization_id !== $agency->id || $dmc->type?->value !== 'dmc') {
            abort(403);
        }

        $supplierList->dmcs()->syncWithoutDetaching([$dmc->id]);

        return redirect()->back()->with('success', 'DMC added to list.');
    }

    /**
     * Remove a DMC from a custom list.
     */
    public function removeDmc(Request $request, string $organization, SupplierList $supplierList, Organization $dmc): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($supplierList->agency_organization_id !== $agency->id) {
            abort(403);
        }

        $supplierList->dmcs()->detach($dmc->id);

        return redirect()->back()->with('success', 'DMC removed from list.');
    }

    /**
     * Delete supplier list.
     */
    public function destroy(Request $request, string $organization, SupplierList $supplierList): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($supplierList->agency_organization_id !== $agency->id) {
            abort(403);
        }

        $supplierList->delete();

        return redirect()->back()->with('success', 'Supplier list deleted.');
    }
}
