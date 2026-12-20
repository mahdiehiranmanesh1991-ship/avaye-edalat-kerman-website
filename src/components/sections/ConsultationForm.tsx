"use client";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { caseCategories } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

const steps = ["اطلاعات شخصی", "اطلاعات پرونده", "روش مشاوره"];
import { methods, personal } from "@/lib/consultation";

interface FormState {
  name: string;
  phone: string;
  email: string;
  category: string;
  description: string;
  method: string;

}

const initial: FormState = { name: "", phone: "", email: "", category: "", description: "", method: methods[0] };

export default function ConsultationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const [busy, setBusy] = useState(false);
  useEffect(() => {
    function choose(event: Event) {
      const category = (event as CustomEvent<string>).detail;
      setData(previous => ({ ...previous, category: category || previous.category }));
      setStep(0);
      setDone(false);
      setErrors({});
    }
    window.addEventListener("consultation-subject", choose);
    return () => window.removeEventListener("consultation-subject", choose);
  }, []);

  const set = (k: keyof FormState, v: string) => setData((d) => ({ ...d, [k]: v }));

  function validateStep(s: number): boolean {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!personal.shape.email.safeParse(data.email).success) e.email = "ایمیل معتبر نیست.";
      if (!data.name.trim()) e.name = "لطفاً نام خود را وارد کنید.";
      if (!data.phone.trim()) e.phone = "لطفاً شماره تماس را وارد کنید.";
      else if (!personal.shape.phone.safeParse(data.phone).success) e.phone = "شماره تماس معتبر نیست.";
    }
    if (s === 1) {
      if (!data.category) e.category = "لطفاً موضوع پرونده را انتخاب کنید.";
    }
    if (s === 2) {
      if (!data.method) e.method = "لطفاً روش مشاوره را انتخاب کنید.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, steps.length - 1));
  }
  function prev() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }
  async function submit() {
    if (busy || !validateStep(step)) return;
    setBusy(true);
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.status !== 201) throw new Error();
      setDone(true);
      setData(initial);
    } catch {
      setErrors({ submit: "ثبت درخواست تأیید نشد. دوباره تلاش کنید یا با دفتر تماس بگیرید." });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="contact__form intake intake--done">
        <div className="intake__success">
          <svg viewBox="0 0 24 24" width="46" height="46" aria-hidden="true"><path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.1l5 5 11-11-1.4-1.4z" /></svg>
          <h3>درخواست شما ثبت شد</h3>
          <p>برای پیگیری سریع‌تر و ارسال مدارک، می‌توانید در واتساپ با دفتر تماس بگیرید.</p>
          <a className="btn btn--gold btn--lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">تماس در واتساپ</a>
          <button className="intake__restart" onClick={() => { setData(initial); setStep(0); setDone(false); }}>ثبت درخواست جدید</button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact__form intake">
      <ol className="intake__nav" aria-label="مراحل">
        {steps.map((label, i) => (
          <li key={label} className={`intake__step${i === step ? " is-active" : ""}${i < step ? " is-done" : ""}`}>
            <span className="intake__dot">{i < step ? "✓" : i + 1}</span>
            <span className="intake__label">{label}</span>
          </li>
        ))}
      </ol>

      <div className="intake__panel">
        {step === 0 && (
          <>
            <div className={`field${errors.name ? " field--invalid" : ""}`}>
              <label htmlFor="c-name">نام و نام خانوادگی</label>
              <Input maxLength={100} id="c-name" type="text" value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="نام شما" />
              <span className="field__error">{errors.name}</span>
            </div>
            <div className={`field${errors.phone ? " field--invalid" : ""}`}>
              <label htmlFor="c-phone">شماره تماس</label>
              <Input id="c-phone" type="tel" inputMode="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
              <span className="field__error">{errors.phone}</span>
            </div>
            <div className="field">
              <label htmlFor="c-email">ایمیل (اختیاری)</label>
              <Input id="c-email" type="email" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="example@email.com" />
              <span className="field__error">{errors.email}</span>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className={`field${errors.category ? " field--invalid" : ""}`}>
              <label htmlFor="c-cat">موضوع / دسته‌ی پرونده</label>
              <select id="c-cat" value={data.category} onChange={(e) => set("category", e.target.value)}>
                <option value="">یک گزینه را انتخاب کنید</option>
                {caseCategories.map((c) => <option key={c}>{c}</option>)}
                <option>سایر موارد</option>
              </select>
              <span className="field__error">{errors.category}</span>
            </div>
            <div className="field">
              <label htmlFor="c-desc">شرح مختصر پرونده</label>
              <textarea maxLength={3000} id="c-desc" rows={5} value={data.description} onChange={(e) => set("description", e.target.value)} placeholder="موضوع و وضعیت پرونده خود را به‌اختصار بنویسید..."></textarea>
            </div>
          </>
        )}

        {step === 2 && (
          <div className={`field${errors.method ? " field--invalid" : ""}`}>
            <label>روش مشاوره‌ی ترجیحی</label>
            <div className="radio-cards">
              {methods.map((m) => (
                <label key={m} className={`radio-card${data.method === m ? " is-selected" : ""}`}>
                  <input type="radio" name="method" value={m} checked={data.method === m} onChange={(e) => set("method", e.target.value)} />
                  <span>{m}</span>
                </label>
              ))}
            </div>
            <span className="field__error">{errors.method}</span>
          </div>
        )}
      </div>

      {errors.submit && <p role="alert">{errors.submit}</p>}
      <div className="intake__actions">
        {step > 0 ? <button type="button" className="btn btn--ghost-dark" disabled={busy} onClick={prev}>مرحله قبل</button> : <span />}
        {step < steps.length - 1 ? (
          <button type="button" className="btn btn--primary" onClick={next}>مرحله بعد</button>
        ) : (
          <button type="button" className="btn btn--gold" disabled={busy} onClick={submit}>{busy ? "در حال ثبت…" : "ثبت درخواست مشاوره"}</button>
        )}
      </div>
    </div>
  );
}
