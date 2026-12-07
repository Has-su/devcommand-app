<?php

namespace App\Http\Controllers\Agency;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Models\Organization;
use App\Models\Quotation;
use App\Services\InquiryDistributionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class InquiryController extends Controller
{
    /**
     * Display agency inquiries.
     */
    public function index(Request $request, string $organization): Response
    {
        $agency = $request->attributes->get('current_organization');

        return Inertia::render('Agency/Inquiries/Index', [
            'inquiries' => $agency->inquiries()->with('participations.dmc')->latest()->paginate(10),
        ]);
    }

    /**
     * Show RFQ composer.
     */
    public function create(Request $request, string $organization): Response
    {
        $dmcs = Organization::where('type', 'dmc')->where('status', 'active')->get(['id', 'name']);

        return Inertia::render('Agency/Inquiries/Create', [
            'dmcs' => $dmcs,
        ]);
    }

    /**
     * Store and distribute an inquiry.
     */
    public function store(Request $request, string $organization, InquiryDistributionService $distributionService): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'arrival_date' => ['required', 'date', 'after:today'],
            'departure_date' => ['required', 'date', 'after:arrival_date'],
            'adults' => ['required', 'integer', 'min:1'],
            'children' => ['required', 'integer', 'min:0'],
            'budget_amount_minor' => ['nullable', 'integer', 'min:0'],
            'budget_currency' => ['required', 'string', 'size:3'],
            'special_requirements' => ['nullable', 'string'],
            'dmc_ids' => ['required', 'array', 'min:1'],
            'dmc_ids.*' => ['exists:organizations,id'],
        ]);

        $agency = $request->attributes->get('current_organization');

        $inquiry = Inquiry::create([
            'reference' => 'DMCS-INQ-' . date('Y') . '-' . strtoupper(Str::random(6)),
            'organization_id' => $agency->id,
            'created_by' => $request->user()->id,
            'title' => $validated['title'],
            'arrival_date' => $validated['arrival_date'],
            'departure_date' => $validated['departure_date'],
            'adults' => $validated['adults'],
            'children' => $validated['children'],
            'budget_amount_minor' => $validated['budget_amount_minor'] ?? null,
            'budget_currency' => $validated['budget_currency'],
            'special_requirements' => $validated['special_requirements'] ?? null,
            'status' => 'sent',
            'expires_at' => now()->addDays(14),
        ]);

        $distributionService->distribute($inquiry, $validated['dmc_ids']);

        return redirect()->route('organization.agency.inquiries.index', $organization)
            ->with('success', 'RFQ successfully broadcasted to selected DMCs.');
    }

    /**
     * Show inquiry details and distribution status.
     */
    public function show(Request $request, string $organization, Inquiry $inquiry): Response
    {
        $agency = $request->attributes->get('current_organization');
        if ($inquiry->organization_id !== $agency->id) {
            abort(403);
        }

        $allDmcs = Organization::where('type', 'dmc')->where('status', 'active')->get(['id', 'name']);

        return Inertia::render('Agency/Inquiries/Show', [
            'inquiry' => $inquiry->load(['participations.dmc.dmcProfile', 'participations.quotation.items', 'participations.conversation']),
            'availableDmcs' => $allDmcs,
        ]);
    }

    /**
     * Add additional DMCs to an existing inquiry.
     */
    public function addDmc(Request $request, string $organization, Inquiry $inquiry, InquiryDistributionService $distributionService): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($inquiry->organization_id !== $agency->id) {
            abort(403);
        }

        $validated = $request->validate([
            'dmc_ids' => ['required', 'array', 'min:1'],
            'dmc_ids.*' => ['exists:organizations,id'],
        ]);

        $distributionService->distribute($inquiry, $validated['dmc_ids']);

        return redirect()->back()->with('success', 'Additional DMCs added to RFQ distribution.');
    }

    /**
     * Accept a DMC quotation.
     */
    public function acceptQuotation(Request $request, string $organization, Inquiry $inquiry, Quotation $quotation): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($inquiry->organization_id !== $agency->id) {
            abort(403);
        }

        $quotation->update(['status' => 'accepted']);
        $quotation->participation->update(['status' => 'accepted']);

        // Decline other competing quotations for this inquiry
        $inquiry->participations()
            ->where('id', '!=', $quotation->participation->id)
            ->each(function ($part) {
                $part->update(['status' => 'declined']);
                if ($part->quotation && $part->quotation->status === 'sent') {
                    $part->quotation->update(['status' => 'declined']);
                }
            });

        return redirect()->back()->with('success', 'Quotation accepted successfully. Other participations closed.');
    }

    /**
     * Decline a DMC quotation.
     */
    public function declineQuotation(Request $request, string $organization, Inquiry $inquiry, Quotation $quotation): RedirectResponse
    {
        $agency = $request->attributes->get('current_organization');
        if ($inquiry->organization_id !== $agency->id) {
            abort(403);
        }

        $quotation->update(['status' => 'declined']);
        $quotation->participation->update(['status' => 'declined']);

        return redirect()->back()->with('success', 'Quotation declined.');
    }
}
