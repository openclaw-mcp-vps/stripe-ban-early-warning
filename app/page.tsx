export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Fintech Risk Protection
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Stripe Bans Before They Happen
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          ML-powered monitoring of your Stripe account patterns — dispute rates, transaction anomalies, and account health — with instant email &amp; SMS alerts when risk spikes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $29/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20 text-center">
        {[
          { icon: "📊", label: "Dispute Rate Tracking" },
          { icon: "🤖", label: "ML Risk Scoring" },
          { icon: "🔔", label: "Email & SMS Alerts" },
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-sm text-[#c9d1d9] font-medium">{f.label}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$29</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              "Real-time Stripe account monitoring",
              "ML dispute & chargeback risk scoring",
              "Email + SMS alerts on risk spikes",
              "Transaction pattern anomaly detection",
              "Account health dashboard",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the early warning system work?",
              a: "We connect to your Stripe account via API, continuously analyze transaction patterns, dispute rates, and refund ratios using ML models trained on known ban signals, and alert you before thresholds become critical.",
            },
            {
              q: "Will this guarantee my account won't be banned?",
              a: "No tool can guarantee that, but early warnings give you time to act — reduce disputes, pause risky products, or contact Stripe proactively — dramatically improving your odds.",
            },
            {
              q: "Is my Stripe data secure?",
              a: "We use read-only Stripe API keys, never store raw card data, and all data is encrypted in transit and at rest. We only access the metrics needed for risk analysis.",
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Stripe Ban Early Warning. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  );
}
