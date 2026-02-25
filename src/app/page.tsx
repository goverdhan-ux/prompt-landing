"use client";

export default function Home() {
  const features = [
    { icon: "📝", title: "Content Creation", desc: "20+ prompts for blogs, social media, emails" },
    { icon: "💼", title: "Business", desc: "Plans, strategies, personas, SEO briefs" },
    { icon: "💻", title: "Developer", desc: "Code review, bug fixes, docs, schemas" },
    { icon: "🎨", title: "Creative", desc: "Stories, characters, video scripts" },
    { icon: "📱", title: "Social Media", desc: "Twitter threads, LinkedIn posts" },
    { icon: "📊", title: "Data & Analytics", desc: "Formulas, dashboards, analysis" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-slate-900">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920')] opacity-10 bg-cover" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="inline-block px-4 py-1 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium mb-6">
            ⚡ 100+ Premium Prompts
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Ultimate AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">Prompt Pack</span>
          </h1>
          <p className="text-xl text-violet-200 mb-8 max-w-2xl mx-auto">
            Stop wasting time crafting prompts. Copy, paste, customize. 
            Works with ChatGPT, Claude & Gemini.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://gumroad.com/l/promptpack" 
              className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-xl text-lg hover:from-amber-300 hover:to-orange-400 transition"
            >
              Get It Now — $19 💰
            </a>
            <a 
              href="https://github.com/goverdhan-ux/ai-prompt-pack" 
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl text-lg hover:bg-white/20 transition border border-white/20"
            >
              View Free Preview →
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What's Inside</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
              <p className="text-violet-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-3xl p-8 md:p-12 text-center border border-amber-500/30">
          <p className="text-violet-200 mb-2">One-time payment</p>
          <div className="text-6xl font-bold text-white mb-4">$19</div>
          <p className="text-violet-300 mb-8">Less than a coffee ☕</p>
          <ul className="text-left text-violet-200 mb-8 space-y-2 max-w-md mx-auto">
            <li>✅ 100+ Premium Prompts</li>
            <li>✅ Works with ChatGPT, Claude, Gemini</li>
            <li>✅ Commercial License</li>
            <li>✅ Lifetime Updates</li>
            <li>✅ Instant Download</li>
          </ul>
          <a 
            href="https://gumroad.com/l/promptpack" 
            className="inline-block px-12 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-xl text-xl hover:from-amber-300 hover:to-orange-400 transition"
          >
            Buy Now 📨
          </a>
          <p className="text-violet-400 text-sm mt-4">30-day money-back guarantee</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 text-center text-violet-400">
        <p>© 2026 AI Prompt Pack. All rights reserved.</p>
      </footer>
    </div>
  );
}
