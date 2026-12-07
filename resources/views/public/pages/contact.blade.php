@component('layouts.public', ['seo' => $seo])
    <section class="max-w-3xl mx-auto px-6 py-12">
        <header class="mb-8">
            <p class="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Support & Assistance</p>
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Contact Us</h1>
            <p class="text-sm text-slate-600 mt-2">
                Have questions about verification, platform memberships, or need technical support? Send our compliance team a message below.
            </p>
        </header>

        <form action="{{ route('public.contact.store', ['locale' => app()->getLocale()]) }}" method="POST" class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            @csrf

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                        type="text"
                        name="name"
                        value="{{ old('name', auth()->user()?->name) }}"
                        required
                        class="w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                    />
                    @error('name')<p class="text-xs text-rose-600 mt-1">{{ $message }}</p>@enderror
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Business Email *</label>
                    <input
                        type="email"
                        name="email"
                        value="{{ old('email', auth()->user()?->email) }}"
                        required
                        class="w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                    />
                    @error('email')<p class="text-xs text-rose-600 mt-1">{{ $message }}</p>@enderror
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
                    <select
                        name="category"
                        required
                        class="w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                    >
                        <option value="general" {{ old('category') === 'general' ? 'selected' : '' }}>General Inquiry</option>
                        <option value="verification" {{ old('category') === 'verification' ? 'selected' : '' }}>DMC Verification</option>
                        <option value="billing" {{ old('category') === 'billing' ? 'selected' : '' }}>Billing & Subscriptions</option>
                        <option value="technical" {{ old('category') === 'technical' ? 'selected' : '' }}>Technical Support</option>
                    </select>
                </div>

                <div class="sm:col-span-2">
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
                    <input
                        type="text"
                        name="subject"
                        value="{{ old('subject') }}"
                        required
                        class="w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                    />
                    @error('subject')<p class="text-xs text-rose-600 mt-1">{{ $message }}</p>@enderror
                </div>
            </div>

            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                <textarea
                    name="message"
                    rows="5"
                    required
                    placeholder="Please include relevant company names, country hubs, or inquiry references..."
                    class="w-full border-slate-300 rounded-lg text-sm focus:border-[#0B5384] focus:ring-[#0B5384]"
                >{{ old('message') }}</textarea>
                @error('message')<p class="text-xs text-rose-600 mt-1">{{ $message }}</p>@enderror
            </div>

            <div class="flex justify-end">
                <button
                    type="submit"
                    class="px-6 py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-sm font-semibold rounded-lg shadow-xs transition cursor-pointer"
                >
                    Submit Support Request
                </button>
            </div>
        </form>
    </section>
@endcomponent
