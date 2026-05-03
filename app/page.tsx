export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          CI/CD · API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Block API Deploys That<br />
          <span className="text-[#58a6ff]">Break Performance Budgets</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically test your API endpoints during deployment pipelines and block releases when response times exceed your configured budgets. No more slow APIs sneaking into production.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $15/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            { stat: '< 1ms', label: 'Webhook latency' },
            { stat: '99.9%', label: 'Uptime SLA' },
            { stat: 'Any CI', label: 'GitHub, GitLab, Bitbucket' },
          ].map((item) => (
            <div key={item.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{item.stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">How It Works</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { step: '1', title: 'Configure Budgets', desc: 'Set response time thresholds per endpoint via the dashboard.' },
            { step: '2', title: 'Add Webhook', desc: 'Drop a single webhook call into your CI/CD pipeline.' },
            { step: '3', title: 'Auto-Block', desc: 'Deployments that exceed budgets are blocked with a detailed report.' },
          ].map((item) => (
            <div key={item.step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff] text-[#0d1117] font-bold flex items-center justify-center text-sm mb-3">{item.step}</div>
              <div className="font-semibold text-white mb-1">{item.title}</div>
              <div className="text-sm text-[#8b949e]">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Everything included, no tiers</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API endpoints',
              'Unlimited CI/CD pipelines',
              'Custom response time budgets',
              'Webhook-based integration',
              'Performance history dashboard',
              'Slack & email alerts',
              'Priority support',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which CI/CD platforms are supported?',
              a: 'Any platform that supports webhooks — GitHub Actions, GitLab CI, Bitbucket Pipelines, CircleCI, Jenkins, and more. Just add a single curl command to your pipeline.',
            },
            {
              q: 'How are performance budgets enforced?',
              a: 'When your pipeline triggers the webhook, we run real HTTP requests against your API endpoints, measure response times, and return a pass/fail result. A non-200 response causes the pipeline step to fail, blocking the deploy.',
            },
            {
              q: 'Is there a free trial?',
              a: 'Yes — you get a 14-day free trial with full access. No credit card required to start.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} API Performance Budget Enforcer. All rights reserved.
      </footer>
    </main>
  )
}
