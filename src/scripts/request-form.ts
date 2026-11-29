export type FormState = {
  vehicleBrand: string;
  vehicleModel: string;
  category: string;
  item: string;
  notes: string;
  name: string;
  phone: string;
  email: string;
};

export const emptyState: FormState = {
  vehicleBrand: '',
  vehicleModel: '',
  category: '',
  item: '',
  notes: '',
  name: '',
  phone: '',
  email: '',
};

export function digits(s: string): string {
  return s.replace(/\D+/g, '');
}

export function buildWhatsAppUrl(state: FormState, targetPhone: string): string {
  const lines: string[] = [];
  lines.push("Hi Mudisi — I'd like to request a part.");
  lines.push('');
  lines.push(`Vehicle: ${state.vehicleBrand} ${state.vehicleModel}`.trim());
  const partLine = state.item
    ? `Part: ${state.category} / ${state.item}`
    : `Part: ${state.category}`;
  lines.push(partLine);
  if (state.notes.trim()) {
    lines.push(`Notes: ${state.notes.trim()}`);
  }
  lines.push('');
  lines.push('My details:');
  lines.push(state.name);
  lines.push(state.phone);
  if (state.email.trim()) {
    lines.push(state.email.trim());
  }

  const msg = lines.join('\n');
  return `https://wa.me/${digits(targetPhone)}?text=${encodeURIComponent(msg)}`;
}

export function validateStep(step: number, state: FormState): string | null {
  if (step === 1) {
    if (!state.vehicleBrand) return 'Choose a vehicle make.';
    if (!state.vehicleModel) return 'Choose or type a model.';
    return null;
  }
  if (step === 2) {
    if (!state.category) return 'Choose a part category.';
    if (!state.item) return 'Pick an item or type what you need.';
    return null;
  }
  if (step === 3) {
    if (!state.name.trim()) return 'Please tell us your name.';
    if (!state.phone.trim()) return 'We need a phone number to call you back.';
    if (digits(state.phone).length < 9) return 'That phone number looks too short.';
    return null;
  }
  return null;
}

type Options = {
  root: HTMLElement;
  targetPhone: string;
  modelsByBrand: Record<string, string[]>;
  itemsByCategory: Record<string, string[]>;
  prefillBrandSlug?: string;
  brandNameBySlug?: Record<string, string>;
};

export function initRequestForm(opts: Options): void {
  const { root, targetPhone, modelsByBrand, itemsByCategory } = opts;
  const state: FormState = { ...emptyState };

  if (opts.prefillBrandSlug && opts.brandNameBySlug) {
    const name = opts.brandNameBySlug[opts.prefillBrandSlug];
    if (name) state.vehicleBrand = name;
  }

  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  const progressBar = root.querySelector<HTMLElement>('[data-progress-bar]');
  const progressSteps = Array.from(root.querySelectorAll<HTMLElement>('[data-progress-step]'));
  const errorEl = root.querySelector<HTMLElement>('[data-form-error]');
  const totalSteps = steps.length;
  let current = 1;

  const brandSel = root.querySelector<HTMLSelectElement>('[data-field="vehicleBrand"]');
  const modelSel = root.querySelector<HTMLSelectElement>('[data-field="vehicleModel"]');
  const categorySel = root.querySelector<HTMLSelectElement>('[data-field="category"]');
  const itemSel = root.querySelector<HTMLSelectElement>('[data-field="item"]');
  const notesInp = root.querySelector<HTMLTextAreaElement>('[data-field="notes"]');
  const nameInp = root.querySelector<HTMLInputElement>('[data-field="name"]');
  const phoneInp = root.querySelector<HTMLInputElement>('[data-field="phone"]');
  const emailInp = root.querySelector<HTMLInputElement>('[data-field="email"]');

  const reviewVehicle = root.querySelector<HTMLElement>('[data-review="vehicle"]');
  const reviewPart = root.querySelector<HTMLElement>('[data-review="part"]');
  const reviewNotes = root.querySelector<HTMLElement>('[data-review="notes"]');
  const reviewNotesRow = root.querySelector<HTMLElement>('[data-review="notesRow"]');
  const reviewName = root.querySelector<HTMLElement>('[data-review="name"]');
  const reviewPhone = root.querySelector<HTMLElement>('[data-review="phone"]');
  const reviewEmail = root.querySelector<HTMLElement>('[data-review="email"]');
  const reviewEmailRow = root.querySelector<HTMLElement>('[data-review="emailRow"]');
  const submitLink = root.querySelector<HTMLAnchorElement>('[data-submit-link]');

  function populateSelect(sel: HTMLSelectElement | null, options: string[], placeholder: string, current: string): void {
    if (!sel) return;
    sel.innerHTML = '';
    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = placeholder;
    ph.disabled = true;
    ph.selected = !current;
    sel.appendChild(ph);
    for (const o of options) {
      const el = document.createElement('option');
      el.value = o;
      el.textContent = o;
      if (o === current) el.selected = true;
      sel.appendChild(el);
    }
  }

  if (brandSel) {
    populateSelect(brandSel, Object.keys(modelsByBrand), 'Choose a make', state.vehicleBrand);
  }
  if (categorySel) {
    populateSelect(categorySel, Object.keys(itemsByCategory), 'Choose a category', state.category);
  }
  if (modelSel) {
    const models = state.vehicleBrand ? modelsByBrand[state.vehicleBrand] ?? [] : [];
    populateSelect(modelSel, models, 'Choose a model', state.vehicleModel);
    modelSel.disabled = !state.vehicleBrand;
  }
  if (itemSel) {
    const items = state.category ? itemsByCategory[state.category] ?? [] : [];
    populateSelect(itemSel, items, 'Pick an item', state.item);
    itemSel.disabled = !state.category;
  }

  brandSel?.addEventListener('change', () => {
    state.vehicleBrand = brandSel.value;
    state.vehicleModel = '';
    const models = modelsByBrand[brandSel.value] ?? [];
    populateSelect(modelSel, models, 'Choose a model', '');
    if (modelSel) modelSel.disabled = models.length === 0;
    clearError();
  });
  modelSel?.addEventListener('change', () => {
    state.vehicleModel = modelSel.value;
    clearError();
  });
  categorySel?.addEventListener('change', () => {
    state.category = categorySel.value;
    state.item = '';
    const items = itemsByCategory[categorySel.value] ?? [];
    populateSelect(itemSel, items, 'Pick an item', '');
    if (itemSel) itemSel.disabled = items.length === 0;
    clearError();
  });
  itemSel?.addEventListener('change', () => {
    state.item = itemSel.value;
    clearError();
  });
  notesInp?.addEventListener('input', () => { state.notes = notesInp.value; });
  nameInp?.addEventListener('input', () => { state.name = nameInp.value; clearError(); });
  phoneInp?.addEventListener('input', () => { state.phone = phoneInp.value; clearError(); });
  emailInp?.addEventListener('input', () => { state.email = emailInp.value; });

  function clearError(): void {
    if (errorEl) { errorEl.textContent = ''; errorEl.hidden = true; }
  }
  function showError(msg: string): void {
    if (errorEl) { errorEl.textContent = msg; errorEl.hidden = false; }
  }

  function renderProgress(): void {
    const pct = ((current - 1) / (totalSteps - 1)) * 100;
    if (progressBar) progressBar.style.width = `${pct}%`;
    progressSteps.forEach((el, i) => {
      el.classList.toggle('is-active', i + 1 === current);
      el.classList.toggle('is-done', i + 1 < current);
    });
  }

  function syncReview(): void {
    if (reviewVehicle) reviewVehicle.textContent = `${state.vehicleBrand} ${state.vehicleModel}`.trim() || '—';
    if (reviewPart) reviewPart.textContent = state.item ? `${state.category} / ${state.item}` : (state.category || '—');
    if (reviewNotes) reviewNotes.textContent = state.notes.trim() || '';
    if (reviewNotesRow) reviewNotesRow.hidden = !state.notes.trim();
    if (reviewName) reviewName.textContent = state.name.trim() || '—';
    if (reviewPhone) reviewPhone.textContent = state.phone.trim() || '—';
    if (reviewEmail) reviewEmail.textContent = state.email.trim() || '';
    if (reviewEmailRow) reviewEmailRow.hidden = !state.email.trim();
    if (submitLink) submitLink.href = buildWhatsAppUrl(state, targetPhone);
  }

  function showStep(n: number): void {
    current = n;
    steps.forEach((el) => {
      const idx = Number(el.dataset.step);
      el.hidden = idx !== n;
    });
    root.dataset.current = String(n);
    const prevBtn = root.querySelector<HTMLElement>('[data-nav="prev"]');
    const nextBtn = root.querySelector<HTMLElement>('[data-nav="next"]');
    const submit = root.querySelector<HTMLElement>('[data-submit-link]');
    if (prevBtn) prevBtn.hidden = n === 1;
    if (nextBtn) nextBtn.hidden = n === totalSteps;
    if (submit) submit.hidden = n !== totalSteps;
    renderProgress();
    if (n === totalSteps) syncReview();
    const first = steps[n - 1]?.querySelector<HTMLElement>('select, input, textarea, a, button');
    first?.focus({ preventScroll: true });
  }

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const nextBtn = t.closest<HTMLElement>('[data-nav="next"]');
    const prevBtn = t.closest<HTMLElement>('[data-nav="prev"]');
    if (nextBtn) {
      const err = validateStep(current, state);
      if (err) { showError(err); return; }
      clearError();
      showStep(Math.min(current + 1, totalSteps));
    }
    if (prevBtn) {
      clearError();
      showStep(Math.max(current - 1, 1));
    }
  });

  showStep(1);

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const brandSlug = params.get('brand');
    const catSlug = params.get('category');
    if (brandSlug && opts.brandNameBySlug) {
      const name = opts.brandNameBySlug[brandSlug];
      if (name && brandSel) {
        brandSel.value = name;
        brandSel.dispatchEvent(new Event('change'));
      }
    }
    if (catSlug && categorySel) {
      const keys = Object.keys(itemsByCategory);
      const match = keys.find((k) => k.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-').toLowerCase() === catSlug);
      if (match) {
        categorySel.value = match;
        categorySel.dispatchEvent(new Event('change'));
      }
    }
  }
}

