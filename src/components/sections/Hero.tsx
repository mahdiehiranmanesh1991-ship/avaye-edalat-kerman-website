"use client";
import { Form } from "@/components/ui/form";
import { caseCategories } from "@/lib/content";

export default function Hero() {
  return (
    <section id="hero" className="opening">
      <div className="container opening__spread">
        <div>
          <p>موسسه حقوقی آوای عدالت کریمان</p>
          <h1>وکیل و مشاور حقوقی<br /><em>در کرمان</em></h1>
          <p>از بررسی سند و قرارداد تا دفاع در دادگاه، با وکلای ما دربارهٔ مسیر حقوقی پرونده‌تان گفت‌وگو کنید.</p>
        </div>
        <Form onSubmit={event => {
          event.preventDefault();
          const subject = new FormData(event.currentTarget).get("subject");
          window.dispatchEvent(new CustomEvent("consultation-subject", { detail: subject }));
          document.getElementById("c-name")?.focus({ preventScroll: true });
          history.replaceState(null, "", "#contact");
          document.getElementById("contact")?.scrollIntoView();
        }}>
          <label htmlFor="subject">موضوع پرونده</label>
          <select name="subject" id="subject" defaultValue="">
            <option value="">انتخاب حوزهٔ حقوقی</option>
            {caseCategories.map(category => <option key={category}>{category}</option>)}
            <option>سایر موارد</option>
          </select>
          <button className="btn btn--gold">درخواست مشاوره ←</button>
        </Form>
      </div>
    </section>
  );
}
