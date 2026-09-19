"use client";

import { useState, type FormEvent } from "react";

const topics = ["Web", "Veri", "İçerik & Sosyal", "Birden fazlası", "Emin değilim"];

const fieldClass =
  "w-full border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-anthracite/40 focus:border-bronze focus:outline-none";

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const company = data.get("company");
    const email = data.get("email");
    const project = data.get("project");
    const timeline = data.get("timeline");
    const budget = data.get("budget");
    const brief = data.get("brief");

    const subject = `Proje görüşmesi — ${name ?? ""}`;
    const body = [
      `Ad / Soyad: ${name ?? ""}`,
      `Şirket / marka: ${company ?? ""}`,
      `Konu: ${topic}`,
      `Tahmini zamanlama: ${timeline ?? ""}`,
      `Bütçe aralığı: ${budget ?? ""}`,
      `Dosya / brief linki: ${brief ?? ""}`,
      "",
      "Proje:",
      String(project ?? ""),
    ].join("\n");

    window.location.href = `mailto:merhaba@esik.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}${email ? `&cc=${encodeURIComponent(String(email))}` : ""}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-2xl gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="ui-label mb-2 block text-anthracite/60">Ad / Soyad</span>
          <input name="name" type="text" required className={fieldClass} />
        </label>
        <label className="block">
          <span className="ui-label mb-2 block text-anthracite/60">Şirket / marka</span>
          <input name="company" type="text" className={fieldClass} />
        </label>
      </div>

      <label className="block">
        <span className="ui-label mb-2 block text-anthracite/60">E-posta</span>
        <input name="email" type="email" required className={fieldClass} />
      </label>

      <fieldset>
        <legend className="ui-label mb-3 text-anthracite/60">Hangi konuda konuşuyoruz?</legend>
        <div className="flex flex-wrap gap-3">
          {topics.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setTopic(item)}
              className={`ui-label border px-4 py-2 transition-colors ${
                topic === item
                  ? "border-ink bg-ink text-ivory"
                  : "border-ink/20 text-anthracite/70 hover:border-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="ui-label mb-2 block text-anthracite/60">Projeyi 3–5 cümleyle anlatın</span>
        <textarea name="project" required rows={4} className={fieldClass} />
      </label>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="ui-label mb-2 block text-anthracite/60">Tahmini zamanlama</span>
          <input name="timeline" type="text" placeholder="örn. 2–3 ay" className={fieldClass} />
        </label>
        <label className="block">
          <span className="ui-label mb-2 block text-anthracite/60">Bütçe aralığı (varsa)</span>
          <input name="budget" type="text" className={fieldClass} />
        </label>
      </div>

      <label className="block">
        <span className="ui-label mb-2 block text-anthracite/60">
          Dosya / brief linki (varsa)
        </span>
        <input
          name="brief"
          type="url"
          placeholder="Drive, Notion, PDF linki..."
          className={fieldClass}
        />
      </label>

      <button
        type="submit"
        className="ui-label mt-2 inline-flex w-fit items-center border border-ink px-8 py-4 text-ink transition-colors hover:bg-ink hover:text-ivory"
      >
        Gönder
      </button>

      <p className="ui-label text-anthracite/50">
        İhtiyacı anlamadan paket veya çözüm önermiyoruz. Önce problemi konuşuyoruz.
      </p>
    </form>
  );
}
