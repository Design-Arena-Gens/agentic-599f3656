"use client";

import { useMemo, useState } from "react";

type UrgencyLevel = "Normal" | "Urgent";

type CapturedDetails = {
  callerName: string;
  purpose: string;
  urgency: UrgencyLevel;
  callbackNumber: string;
  additionalNotes: string;
};

const openingScript =
  "Hello Sir/Ma’am, Harsh abhi thode kaam me busy hain aur call receive nahi kar pa rahe. Main unki assistant bol rahi/raha hoon. Kya main aapka naam jaan sakta/sakti hoon?";

const followUpScript =
  "Thank you. Kya aap bata sakte hain call kis regarding thi? Main note kar leta/leti hoon taaki Harsh free hote hi aapko callback kar saken.";

const urgencyScript =
  "Kya ye baat urgent hai ya main ise normal priority par note kar loon?";

const inAHurryScript =
  "Samajh gaya/gayi. Main isse urgent mark kar deta/deti hoon aur Harsh ko priority par inform karunga/karungi.";

const closingScript =
  "Thank you for calling. Jaise hi Harsh free honge, wo aapko zaroor callback karenge. Aapka din shubh rahe!";

const refusalScript =
  "Koi baat nahi. Main Harsh ko inform kar dunga/dungi ki aapki call aayi thi.";

const spamScript =
  "Thank you for calling. Is samay Harsh available nahi hain. Aap details WhatsApp ya message kar dein. Dhanyavaad.";

const initialDetails: CapturedDetails = {
  callerName: "",
  purpose: "",
  urgency: "Normal",
  callbackNumber: "",
  additionalNotes: "",
};

const urgencyLabels: Record<UrgencyLevel, string> = {
  Normal: "Normal (samay milne par response)",
  Urgent: "Urgent (priority follow-up)",
};

function infoChip(label: string, value: string) {
  return (
    <div className="rounded-lg border border-slate-300 bg-white/80 px-3 py-2 shadow-sm backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-sm text-slate-800">{value || "—"}</p>
    </div>
  );
}

function ScriptCard({
  title,
  script,
  description,
}: {
  title: string;
  script: string;
  description?: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:border-slate-300 hover:shadow">
      <header className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description ? (
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {description}
          </span>
        ) : null}
      </header>
      <p className="text-sm leading-relaxed text-slate-700">{script}</p>
    </article>
  );
}

export default function Home() {
  const [details, setDetails] = useState<CapturedDetails>(initialDetails);
  const [englishFallback, setEnglishFallback] = useState(false);

  const summaryLines = useMemo(() => {
    const lines = [];
    if (details.callerName) {
      lines.push(`Caller Name: ${details.callerName}`);
    }
    if (details.purpose) {
      lines.push(`Purpose: ${details.purpose}`);
    }
    if (details.urgency) {
      lines.push(`Urgency: ${details.urgency}`);
    }
    if (details.callbackNumber) {
      lines.push(`Callback: ${details.callbackNumber}`);
    }
    if (details.additionalNotes) {
      lines.push(`Notes: ${details.additionalNotes}`);
    }
    return lines;
  }, [details]);

  const scriptLanguageNote = englishFallback
    ? "Caller English mein baat kar rahe hain. Polite English mein move karein lekin tone warm rakhein."
    : "Caller Hindi mein baat kar rahe hain. Hindi primary rakhein, simple shabdon ka upyog karein.";

  const resetDetails = () => setDetails(initialDetails);

  return (
    <div className="min-h-screen bg-slate-50 pb-24 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
              HARSH CALL DESK
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">
              AI Call Assistant Playbook
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600">
              Jab Harsh call pick nahi kar pate, ye assistant warm, professional
              tone mein caller ki details note karta hai. Hindi primary language
              rakhein; caller ke English bolne par politely switch karein.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDetails}
            className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-100"
          >
            Reset Notes
          </button>
        </div>
      </header>

      <main className="mx-auto mt-10 grid max-w-5xl gap-8 px-6 md:grid-cols-[1.4fr,1fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Live Call Controls
              </h2>
              <label className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-200">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-emerald-600"
                  checked={englishFallback}
                  onChange={(event) => setEnglishFallback(event.target.checked)}
                />
                Caller speaking English
              </label>
            </div>
            <p className="mt-4 rounded-xl bg-gradient-to-r from-emerald-50 to-white px-4 py-3 text-sm text-emerald-700">
              {scriptLanguageNote}
            </p>

            <form className="mt-6 grid gap-5 text-sm text-slate-700">
              <div className="grid gap-2">
                <label htmlFor="caller-name" className="font-semibold">
                  Caller Name
                </label>
                <input
                  id="caller-name"
                  type="text"
                  placeholder="Jaise: Mr. Sharma / Priya"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  value={details.callerName}
                  onChange={(event) =>
                    setDetails((prev) => ({
                      ...prev,
                      callerName: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="grid gap-2">
                <label htmlFor="purpose" className="font-semibold">
                  Purpose of Call
                </label>
                <textarea
                  id="purpose"
                  rows={3}
                  placeholder="Short summary in your words..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  value={details.purpose}
                  onChange={(event) =>
                    setDetails((prev) => ({
                      ...prev,
                      purpose: event.target.value,
                    }))
                  }
                />
              </div>

              <fieldset className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Urgency
                </legend>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(urgencyLabels) as UrgencyLevel[]).map(
                    (option) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                          details.urgency === option
                            ? "border-emerald-500 bg-white text-emerald-700 shadow-sm"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          className="accent-emerald-600"
                          name="urgency"
                          value={option}
                          checked={details.urgency === option}
                          onChange={() =>
                            setDetails((prev) => ({
                              ...prev,
                              urgency: option,
                            }))
                          }
                        />
                        {urgencyLabels[option]}
                      </label>
                    ),
                  )}
                </div>
              </fieldset>

              <div className="grid gap-2">
                <label htmlFor="callback" className="font-semibold">
                  Callback Number
                </label>
                <input
                  id="callback"
                  type="tel"
                  placeholder="Confirm caller number"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  value={details.callbackNumber}
                  onChange={(event) =>
                    setDetails((prev) => ({
                      ...prev,
                      callbackNumber: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="grid gap-2">
                <label htmlFor="notes" className="font-semibold">
                  Internal Notes (optional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  placeholder="Caller mood, call back window, context, etc."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                  value={details.additionalNotes}
                  onChange={(event) =>
                    setDetails((prev) => ({
                      ...prev,
                      additionalNotes: event.target.value,
                    }))
                  }
                />
              </div>
            </form>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Conversational Script
            </h2>
            <div className="grid gap-4">
              <ScriptCard title="Opening" script={openingScript} />
              <ScriptCard title="After Name" script={followUpScript} />
              <ScriptCard title="Urgency Probe" script={urgencyScript} />
              <ScriptCard
                title="If Caller in a Hurry"
                script={inAHurryScript}
                description="Mark as urgent"
              />
              <ScriptCard title="Closing" script={closingScript} />
              <ScriptCard
                title="If Caller Refuses Details"
                script={refusalScript}
              />
              <ScriptCard title="Spam / Sales Calls" script={spamScript} />
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Quick Reference
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                Polite Hindi tone first. Caller agar English prefer kare to
                switch, lekin sentences short rakhein.
              </li>
              <li>
                Hamesha calm aur professional sound karein; assistant word use
                karein, AI mention naa karein jab tak directly na pucha jaye.
              </li>
              <li>
                Details only collect karein: naam, reason, urgency, call-back
                number. Business queries ka jawab mat dein.
              </li>
              <li>
                Conversation ko concise rakhein, unnecessary promises avoid
                karein.
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-dashed border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <strong className="font-semibold">Urgent Caller Tip:</strong>{" "}
              Calmly repeat urgency line, confirm number twice, and ping Harsh
              immediately after disconnecting.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Captured Summary
            </h2>
            <div className="mt-4 grid gap-3">
              {infoChip("Caller Name", details.callerName)}
              {infoChip("Purpose", details.purpose)}
              {infoChip("Urgency", urgencyLabels[details.urgency])}
              {infoChip("Callback", details.callbackNumber)}
              {infoChip("Notes", details.additionalNotes)}
            </div>

            {summaryLines.length > 0 ? (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                <p className="mb-2 font-semibold uppercase tracking-wide text-slate-500">
                  Ready-to-send recap
                </p>
                <p className="whitespace-pre-wrap leading-relaxed">
                  {summaryLines.join("\n")}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">
                Call details yahan auto-fill honge jab aap form mein entries
                likhenge.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-slate-100 shadow-md">
            <h2 className="text-lg font-semibold">Fallback English Lines</h2>
            <p className="mt-3 text-sm text-slate-200">
              For English-first callers, keep the same structure:
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-100">
              <li>
                <span className="font-semibold">Opening:</span> “Hello, Harsh is
                tied up right now so I’m speaking on his behalf. May I have your
                name please?”
              </li>
              <li>
                <span className="font-semibold">Purpose:</span> “Thanks. Could
                you let me know what the call is regarding? I’ll note it so Harsh
                can call you back as soon as he’s free.”
              </li>
              <li>
                <span className="font-semibold">Urgency:</span> “Is this urgent
                or can I mark it as normal priority?”
              </li>
              <li>
                <span className="font-semibold">Closing:</span> “Thank you for
                calling. Harsh will get back to you once he’s available. Have a
                great day!”
              </li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
