"use client";

export default function Home() {
  const features = [
    { icon: "📝", title: "100+ Templates", desc: "Content, business, dev, creative & more" },
    { icon: "🏭", title: "7 Industry Packs", desc: "SaaS, E-comm, Course, Health, Finance & more" },
    { icon: "🎓", title: "Mastery Course", desc: "7 modules, frameworks & advanced techniques" },
    { icon: "🔄", title: "Lifetime Updates", desc: "New prompts added monthly" },
    { icon: "💼", title: "Commercial License", desc: "Use for yourself & clients" },
    { icon: "⚡", title: "Works with All AI", desc: "ChatGPT, Claude, Gemini - any AI chatbot" },
  ];

  const testimonials = [
    { name: "Sarah M.", role: "Content Creator", text: "Saved 10+ hours/week. These templates are gold." },
    { name: "James K.", role: "Developer", text: "My code reviews are 5x faster now." },
    { name: "Mike R.", role: "Agency Owner", text: "Clients love the quality. Increased my rates." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="inline-block px-4 py-1.5 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium mb-6 border border-amber-500/30">
            ⚡ Launch Special - Save $244
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            AI Prompt <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">Mastery</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
            100+ premium prompt templates that get you 
            <span className="text-amber-400 font-semibold"> expert results</span> every time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://gumroad.com/l/promptpack" 
              className="px-10 py-5 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-2xl text-xl hover:from-amber-300 hover:to-orange-400 transition shadow-lg shadow-amber-500/25"
            >
              Get It Now — $29 💰
            </a>
            <a 
              href="https://github.com/goverdhan-ux/ai-prompt-pack" 
              className="px-8 py-4 text-slate-400 font-semibold rounded-xl text-lg hover:text-white transition"
            >
              View Preview →
            </a>
          </div>
          <p className="text-slate-500 mt-4 text-sm">30-day money-back guarantee</p>
        </div>
      </div>

      {/* Value */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-4">What You're Getting</h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">$273 value, yours for $29. One payment, lifetime access.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700 hover:border-amber-500/50 transition">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What's Inside */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What's Inside</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-800/50 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4">📝 Core Templates</h3>
            <ul className="space-y-2 text-slate-300">
              <li>✅ Content Creation (20+ templates)</li>
              <li>✅ Business & Marketing (15+)</li>
              <li>✅ Developer Tools (20+)</li>
              <li>✅ Creative Industries (15+)</li>
              <li>✅ Prompt Frameworks (5 methods)</li>
              <li>✅ Chain Prompts (multi-step)</li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-8 border border-amber-500/30">
            <h3 className="text-xl font-bold text-white mb-4">🏭 Industry Packs</h3>
            <ul className="space-y-2 text-slate-300">
              <li>✅ SaaS & Tech Startups</li>
              <li>✅ E-Commerce</li>
              <li>✅ Online Courses</li>
              <li>✅ Health & Wellness</li>
              <li>✅ Finance & Real Estate</li>
              <li>✅ Food & Restaurant</li>
              <li>✅ Career & Professional</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What People Are Saying</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              <p className="text-slate-300 mb-4">"{t.text}"</p>
              <div className="font-semibold text-white">{t.name}</div>
              <div className="text-sm text-slate-500">{t.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-3xl p-8 md:p-12 text-center border-2 border-amber-500/50 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
            LAUNCH SPECIAL
          </div>
          <p className="text-slate-300 mb-2">Regular price: <span className="line-through text-slate-500">$97</span></p>
          <div className="text-6xl font-bold text-white mb-2">$29</div>
          <p className="text-amber-300 mb-8">Save $244 today!</p>
          <ul className="text-left text-slate-300 mb-8 space-y-3 max-w-md mx-auto">
            <li>✅ 100+ Premium Templates</li>
            <li>✅ 7 Industry Packs</li>
            <li>✅ Mastery Course Included</li>
            <li>✅ Lifetime Updates</li>
            <li>✅ Commercial License</li>
            <li>✅ Works with ChatGPT, Claude, Gemini</li>
            <li>✅ 30-Day Guarantee</li>
          </ul>
          <a 
            href="https://gumroad.com/l/promptpack" 
            className="inline-block w-full md:w-auto px-12 py-5 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-xl text-xl hover:from-amber-300 hover:to-orange-400 transition shadow-lg shadow-amber-500/25"
          >
            Get Instant Access 📨
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 text-center text-slate-500">
        <p>© 2026 AI Prompt Mastery. All rights reserved.</p>
      </footer>
    </div>
  );
}
