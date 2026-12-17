import { Eyebrow } from "./Eyebrow";

const regions = [
  {
    name: "India",
    body: "Cloud bioinformatics for universities, IITs and IISERs, hospital labs, agri-biotech and pharma teams across India. Run molecular docking, plant R-gene analysis, AMR profiling and genomics without buying servers or hiring a dedicated bioinformatics team.",
    tags: ["Research institutes", "Agri-biotech", "Pharma & CROs", "Hospital labs"],
  },
  {
    name: "Europe",
    body: "AI-powered computational biology for research groups, biotech start-ups and clinical labs across the EU, UK and Nordics. Browser-based, English-language, and built to run reproducible pipelines from raw data to ranked candidates.",
    tags: ["Universities", "Biotech start-ups", "Plant breeding", "Clinical genomics"],
  },
];

export const faqs = [
  {
    q: "What is BioBrigade?",
    a: "BioBrigade is a cloud bioinformatics platform that brings AI-powered molecular docking, genomics, plant resistance-gene analysis, antimicrobial resistance profiling and other computational biology tools into one browser-based workspace, with no infrastructure to manage.",
  },
  {
    q: "Which BioBrigade tools can I use today?",
    a: "BioPipeline (AI-ranked molecular docking for early drug discovery, at biopipeline.online) and RGNav (plant R-gene detection with AlphaFold structures, at rgnav.online) are live. The other platforms, such as AMR Scout and RareDxAI, are in development.",
  },
  {
    q: "Do you work with labs in India and Europe?",
    a: "Yes. BioBrigade is a remote, cloud-based service and we are currently onboarding pilot partners in India and across Europe. Email contact@biobrigade.in to discuss a pilot.",
  },
  {
    q: "Do I need my own servers or a bioinformatics team?",
    a: "No. Analyses run in the cloud from your browser. You upload data such as FASTA, SDF or VCF files, or simply enter a species name, and receive ranked results and a structured report.",
  },
  {
    q: "How much does BioBrigade cost?",
    a: "You can start exploring for free. Paid options are per-analysis, team subscriptions and enterprise licences; contact us for a quote that fits your lab.",
  },
];

export function RegionsSection() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section
      id="regions"
      className="section-px"
      style={{ background: "var(--bg)", paddingTop: "100px", paddingBottom: "100px" }}
    >
      <Eyebrow>India &amp; Europe</Eyebrow>
      <h2
        className="font-display section-h2"
        style={{ color: "var(--green)", marginBottom: "20px" }}
      >
        AI bioinformatics for labs
        <br />
        in India and Europe
      </h2>
      <p
        style={{
          fontSize: "clamp(15px, 1.5vw, 18px)",
          color: "var(--sub)",
          lineHeight: 1.7,
          maxWidth: "640px",
          marginBottom: "48px",
        }}
      >
        BioBrigade is a fully cloud-based computational biology platform, so
        any lab can use it from day one. We are now inviting pilot partners in
        both regions.
      </p>

      <div className="grid gap-6 md:grid-cols-2" style={{ marginBottom: "80px" }}>
        {regions.map((r) => (
          <div
            key={r.name}
            style={{
              background: "#ffffff",
              border: "1px solid rgba(15,61,46,0.12)",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <h3
              className="font-display"
              style={{ fontSize: "26px", fontWeight: 700, color: "var(--green)", marginBottom: "12px" }}
            >
              {r.name}
            </h3>
            <p style={{ fontSize: "15px", color: "var(--sub)", lineHeight: 1.7, marginBottom: "18px" }}>
              {r.body}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {r.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--green)",
                    padding: "5px 11px",
                    borderRadius: "100px",
                    background: "rgba(15,61,46,0.06)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div id="faq">
        <Eyebrow>FAQ</Eyebrow>
        <h2
          className="font-display section-h2"
          style={{ color: "var(--green)", marginBottom: "32px" }}
        >
          Frequently asked questions
        </h2>
        <div style={{ maxWidth: "820px" }}>
          {faqs.map((f) => (
            <details
              key={f.q}
              style={{
                borderBottom: "1px solid rgba(15,61,46,0.14)",
                padding: "20px 0",
              }}
            >
              <summary
                className="font-display"
                style={{ fontSize: "18px", fontWeight: 600, color: "var(--green)", cursor: "pointer" }}
              >
                {f.q}
              </summary>
              <p style={{ fontSize: "15px", color: "var(--sub)", lineHeight: 1.7, marginTop: "12px" }}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </section>
  );
}
