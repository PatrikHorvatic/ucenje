import type { Editor } from 'grapesjs';

export function registerBlocks(editor: Editor) {
	const { Blocks } = editor;

	// ─────────────────────────────────────────────
	// HERO SECTIONS
	// ─────────────────────────────────────────────

	Blocks.add('hero-1', {
		label: 'Hero – Centered',
		category: 'Hero Sections',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#1e293b"/><rect x="10" y="8" width="40" height="6" rx="2" fill="#6366f1"/><rect x="15" y="18" width="30" height="3" rx="1" fill="#94a3b8"/><rect x="18" y="24" width="24" height="3" rx="1" fill="#94a3b8"/><rect x="20" y="31" width="20" height="5" rx="2" fill="#6366f1"/></svg>`,
		content: `
<section style="min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);padding:80px 24px;box-sizing:border-box;">
  <div style="max-width:720px;margin:0 auto;">
    <span style="display:inline-block;background:rgba(99,102,241,0.15);color:#818cf8;border:1px solid rgba(99,102,241,0.3);border-radius:999px;padding:6px 18px;font-size:13px;font-family:sans-serif;margin-bottom:24px;letter-spacing:.05em;">NEW — Version 2.0 is here</span>
    <h1 style="font-size:clamp(2.5rem,6vw,4.5rem);font-weight:800;color:#f8fafc;font-family:sans-serif;line-height:1.1;margin:0 0 24px;">Build something <span style="background:linear-gradient(90deg,#818cf8,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">extraordinary</span></h1>
    <p style="font-size:1.2rem;color:#94a3b8;font-family:sans-serif;line-height:1.7;margin:0 0 40px;">The all-in-one platform that turns your ideas into production-ready products — faster than ever before.</p>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
      <a href="#" style="background:#6366f1;color:#fff;padding:14px 32px;border-radius:8px;font-family:sans-serif;font-weight:600;font-size:1rem;text-decoration:none;transition:opacity .2s;">Get Started Free</a>
      <a href="#" style="background:transparent;color:#e2e8f0;padding:14px 32px;border-radius:8px;font-family:sans-serif;font-weight:600;font-size:1rem;text-decoration:none;border:1px solid rgba(255,255,255,0.15);">Watch Demo →</a>
    </div>
  </div>
</section>`,
	});

	Blocks.add('hero-2', {
		label: 'Hero – Split Image',
		category: 'Hero Sections',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#f8fafc"/><rect x="2" y="6" width="28" height="5" rx="1" fill="#1e293b"/><rect x="2" y="14" width="22" height="2.5" rx="1" fill="#94a3b8"/><rect x="2" y="19" width="22" height="2.5" rx="1" fill="#94a3b8"/><rect x="2" y="26" width="14" height="5" rx="2" fill="#6366f1"/><rect x="32" y="4" width="26" height="32" rx="3" fill="#e2e8f0"/></svg>`,
		content: `
<section style="min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#fff;font-family:sans-serif;">
  <div style="display:flex;align-items:center;padding:80px 60px;box-sizing:border-box;">
    <div>
      <p style="color:#6366f1;font-weight:600;font-size:.85rem;letter-spacing:.1em;text-transform:uppercase;margin:0 0 16px;">Design · Build · Launch</p>
      <h1 style="font-size:clamp(2rem,4vw,3.5rem);font-weight:800;color:#0f172a;line-height:1.15;margin:0 0 24px;">The smarter way to build products</h1>
      <p style="font-size:1.05rem;color:#64748b;line-height:1.75;margin:0 0 36px;">From idea to launch in record time. Our platform streamlines your workflow so your team can focus on what matters most.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="#" style="background:#6366f1;color:#fff;padding:13px 28px;border-radius:7px;font-weight:600;font-size:.95rem;text-decoration:none;">Start for free</a>
        <a href="#" style="color:#6366f1;padding:13px 28px;font-weight:600;font-size:.95rem;text-decoration:none;">See pricing →</a>
      </div>
    </div>
  </div>
  <div style="background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);display:flex;align-items:center;justify-content:center;">
    <div style="width:260px;height:260px;background:rgba(255,255,255,.15);border-radius:24px;border:2px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;">
      <span style="font-size:80px;">🚀</span>
    </div>
  </div>
</section>`,
	});

	Blocks.add('hero-3', {
		label: 'Hero – Video BG',
		category: 'Hero Sections',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#0f172a"/><circle cx="30" cy="18" r="8" fill="rgba(99,102,241,0.4)" stroke="#818cf8" stroke-width="1.5"/><polygon points="27,14 35,18 27,22" fill="#818cf8"/><rect x="10" y="30" width="40" height="3" rx="1" fill="#475569"/><rect x="18" y="35" width="24" height="2" rx="1" fill="#334155"/></svg>`,
		content: `
<section style="min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;background:#000;padding:80px 24px;box-sizing:border-box;">
  <div style="position:absolute;inset:0;background:url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80') center/cover no-repeat;opacity:0.3;"></div>
  <div style="position:relative;z-index:1;max-width:800px;">
    <h1 style="font-size:clamp(3rem,7vw,6rem);font-weight:900;color:#fff;font-family:sans-serif;line-height:1;margin:0 0 24px;letter-spacing:-.03em;">Experience the<br><span style="color:#facc15;">future</span> today</h1>
    <p style="font-size:1.25rem;color:rgba(255,255,255,.75);font-family:sans-serif;margin:0 0 48px;">Pushing boundaries in design and technology. Join 50,000+ teams worldwide.</p>
    <a href="#" style="display:inline-flex;align-items:center;gap:12px;background:#facc15;color:#0f172a;padding:16px 36px;border-radius:999px;font-family:sans-serif;font-weight:800;font-size:1rem;text-decoration:none;">
      <span style="width:32px;height:32px;background:#0f172a;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;">▶</span>
      Play the story
    </a>
  </div>
</section>`,
	});

	Blocks.add('hero-4', {
		label: 'Hero – Minimal Typographic',
		category: 'Hero Sections',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fafaf9"/><rect x="4" y="10" width="52" height="8" rx="1" fill="#1c1917"/><rect x="4" y="21" width="36" height="8" rx="1" fill="#1c1917"/><rect x="4" y="33" width="12" height="3" rx="1" fill="#dc2626"/></svg>`,
		content: `
<section style="min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;padding:80px 80px 100px;box-sizing:border-box;background:#fafaf9;font-family:sans-serif;">
  <div style="max-width:1100px;">
    <p style="font-size:.85rem;letter-spacing:.15em;text-transform:uppercase;color:#78716c;margin:0 0 40px;">Creative Agency — Est. 2024</p>
    <h1 style="font-size:clamp(3rem,8vw,7rem);font-weight:900;color:#1c1917;line-height:.95;margin:0 0 60px;letter-spacing:-.04em;">We craft<br>digital<br><em style="font-style:italic;color:#dc2626;">experiences.</em></h1>
    <div style="display:flex;align-items:center;gap:40px;flex-wrap:wrap;">
      <a href="#" style="display:inline-block;background:#1c1917;color:#fafaf9;padding:16px 36px;border-radius:4px;font-weight:700;font-size:.95rem;text-decoration:none;letter-spacing:.02em;">View our work</a>
      <span style="color:#78716c;font-size:.9rem;">↓ Scroll to explore</span>
    </div>
  </div>
</section>`,
	});

	Blocks.add('hero-5', {
		label: 'Hero – Glassmorphism',
		category: 'Hero Sections',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0" y1="0" x2="60" y2="40" gradientUnits="userSpaceOnUse"><stop stop-color="#7c3aed"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs><rect width="60" height="40" rx="3" fill="url(#g1)"/><rect x="10" y="8" width="40" height="24" rx="4" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/><rect x="16" y="13" width="28" height="4" rx="1" fill="rgba(255,255,255,0.7)"/><rect x="18" y="20" width="24" height="2.5" rx="1" fill="rgba(255,255,255,0.4)"/><rect x="20" y="26" width="20" height="3" rx="1.5" fill="rgba(255,255,255,0.6)"/></svg>`,
		content: `
<section style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:40px 24px;box-sizing:border-box;background:linear-gradient(135deg,#7c3aed 0%,#db2777 50%,#ea580c 100%);position:relative;overflow:hidden;">
  <div style="position:absolute;width:400px;height:400px;background:rgba(255,255,255,.1);border-radius:50%;top:-100px;right:-100px;"></div>
  <div style="position:absolute;width:300px;height:300px;background:rgba(255,255,255,.08);border-radius:50%;bottom:-80px;left:-80px;"></div>
  <div style="background:rgba(255,255,255,.1);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.25);border-radius:24px;padding:64px 56px;max-width:640px;text-align:center;position:relative;z-index:1;">
    <h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#fff;font-family:sans-serif;margin:0 0 20px;line-height:1.15;">Innovation meets <br>beautiful design</h1>
    <p style="font-size:1.1rem;color:rgba(255,255,255,.85);font-family:sans-serif;line-height:1.7;margin:0 0 36px;">Build, ship, and scale your products with confidence. Trusted by teams at leading companies.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
      <a href="#" style="background:#fff;color:#7c3aed;padding:13px 30px;border-radius:10px;font-family:sans-serif;font-weight:700;font-size:.95rem;text-decoration:none;">Get started</a>
      <a href="#" style="background:rgba(255,255,255,.15);color:#fff;padding:13px 30px;border-radius:10px;font-family:sans-serif;font-weight:700;font-size:.95rem;text-decoration:none;border:1px solid rgba(255,255,255,.3);">Learn more</a>
    </div>
  </div>
</section>`,
	});

	// ─────────────────────────────────────────────
	// TEAM MEMBERS
	// ─────────────────────────────────────────────

	Blocks.add('team-1', {
		label: 'Team – Cards Grid',
		category: 'Team Members',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#f8fafc"/><rect x="3" y="8" width="16" height="24" rx="3" fill="#e2e8f0"/><circle cx="11" cy="16" r="5" fill="#94a3b8"/><rect x="5" y="24" width="12" height="2" rx="1" fill="#cbd5e1"/><rect x="6" y="28" width="10" height="1.5" rx=".75" fill="#e2e8f0"/><rect x="22" y="8" width="16" height="24" rx="3" fill="#e2e8f0"/><circle cx="30" cy="16" r="5" fill="#94a3b8"/><rect x="24" y="24" width="12" height="2" rx="1" fill="#cbd5e1"/><rect x="25" y="28" width="10" height="1.5" rx=".75" fill="#e2e8f0"/><rect x="41" y="8" width="16" height="24" rx="3" fill="#e2e8f0"/><circle cx="49" cy="16" r="5" fill="#94a3b8"/><rect x="43" y="24" width="12" height="2" rx="1" fill="#cbd5e1"/><rect x="44" y="28" width="10" height="1.5" rx=".75" fill="#e2e8f0"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#f8fafc;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:64px;">
      <p style="color:#6366f1;font-weight:600;font-size:.85rem;letter-spacing:.1em;text-transform:uppercase;margin:0 0 12px;">Our People</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#0f172a;margin:0 0 16px;">Meet the team</h2>
      <p style="font-size:1.05rem;color:#64748b;max-width:520px;margin:0 auto;line-height:1.7;">Passionate experts united by a mission to build extraordinary products.</p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px;">
      ${['Alex Johnson', 'Maria Garcia', 'Sam Chen', 'Taylor Kim'].map((name, i) => `
      <div style="background:#fff;border-radius:16px;padding:32px 24px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.07),0 8px 24px rgba(0,0,0,.04);">
        <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#8b5cf6);margin:0 auto 20px;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;">
          ${['👩‍💻', '👨‍🎨', '👩‍🔬', '👨‍💼'][i]}
        </div>
        <h3 style="font-size:1.1rem;font-weight:700;color:#0f172a;margin:0 0 4px;">${name}</h3>
        <p style="font-size:.875rem;color:#6366f1;font-weight:500;margin:0 0 12px;">${['Lead Engineer', 'Design Director', 'Data Scientist', 'Product Manager'][i]}</p>
        <p style="font-size:.85rem;color:#64748b;line-height:1.6;margin:0 0 20px;">Passionate about building things that matter and solving hard problems.</p>
        <div style="display:flex;justify-content:center;gap:10px;">
          <a href="#" style="width:32px;height:32px;border-radius:8px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:14px;">🐦</a>
          <a href="#" style="width:32px;height:32px;border-radius:8px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:14px;">💼</a>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('team-2', {
		label: 'Team – Horizontal List',
		category: 'Team Members',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#0f172a"/><circle cx="10" cy="20" r="7" fill="#334155"/><rect x="21" y="16" width="20" height="3" rx="1" fill="#f8fafc"/><rect x="21" y="22" width="14" height="2" rx="1" fill="#6366f1"/><line x1="3" y1="30" x2="57" y2="30" stroke="#1e293b" stroke-width="1"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#0f172a;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:900px;margin:0 auto;">
    <h2 style="font-size:clamp(2rem,4vw,2.75rem);font-weight:800;color:#f8fafc;margin:0 0 64px;">The minds<br>behind the magic.</h2>
    ${[
				{ name: 'Elena Vasquez', role: 'CEO & Co-founder', emoji: '👩‍💼' },
				{ name: 'Marcus Lee', role: 'CTO & Co-founder', emoji: '👨‍💻' },
				{ name: 'Priya Sharma', role: 'Head of Design', emoji: '👩‍🎨' },
				{ name: 'James Wright', role: 'Head of Marketing', emoji: '👨‍📢' },
			].map((p, i) => `
    <div style="display:flex;align-items:center;gap:24px;padding:28px 0;border-bottom:1px solid #1e293b;">
      <span style="font-size:.8rem;color:#475569;min-width:24px;">0${i + 1}</span>
      <div style="width:56px;height:56px;border-radius:50%;background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">${p.emoji}</div>
      <div style="flex:1;">
        <h3 style="font-size:1.1rem;font-weight:700;color:#f8fafc;margin:0 0 4px;">${p.name}</h3>
        <p style="font-size:.875rem;color:#6366f1;margin:0;">${p.role}</p>
      </div>
      <a href="#" style="color:#475569;font-size:.85rem;text-decoration:none;letter-spacing:.05em;">View profile →</a>
    </div>`).join('')}
  </div>
</section>`,
	});

	Blocks.add('team-3', {
		label: 'Team – Featured + Grid',
		category: 'Team Members',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fff"/><rect x="3" y="4" width="26" height="32" rx="3" fill="#e0e7ff"/><circle cx="16" cy="16" r="7" fill="#6366f1"/><rect x="5" y="28" width="22" height="2.5" rx="1" fill="#6366f1"/><rect x="32" y="4" width="12" height="15" rx="2" fill="#f1f5f9"/><rect x="46" y="4" width="12" height="15" rx="2" fill="#f1f5f9"/><rect x="32" y="22" width="12" height="15" rx="2" fill="#f1f5f9"/><rect x="46" y="22" width="12" height="15" rx="2" fill="#f1f5f9"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fff;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:64px;">
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#0f172a;margin:0 0 16px;">Leadership team</h2>
      <p style="font-size:1.05rem;color:#64748b;max-width:480px;margin:0 auto;">The people who set the vision and culture that drives everything we do.</p>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
      <div style="background:linear-gradient(135deg,#eef2ff,#ede9fe);border-radius:20px;padding:48px 40px;display:flex;align-items:center;gap:32px;grid-row:span 2;">
        <div>
          <div style="width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#8b5cf6);display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:24px;">👩‍💼</div>
          <h3 style="font-size:1.5rem;font-weight:800;color:#0f172a;margin:0 0 4px;">Sarah Williams</h3>
          <p style="color:#6366f1;font-weight:600;margin:0 0 16px;">CEO & Founder</p>
          <p style="color:#475569;line-height:1.75;margin:0 0 24px;font-size:.95rem;">15 years of experience building products used by millions. Previously at Google and Stripe. Forbes 30 Under 30.</p>
          <div style="display:flex;gap:10px;">
            <a href="#" style="background:#fff;color:#6366f1;padding:8px 18px;border-radius:6px;font-weight:600;font-size:.85rem;text-decoration:none;">LinkedIn</a>
            <a href="#" style="background:#fff;color:#6366f1;padding:8px 18px;border-radius:6px;font-weight:600;font-size:.85rem;text-decoration:none;">Twitter</a>
          </div>
        </div>
      </div>
      ${[
				{ name: 'David Park', role: 'CTO', emoji: '👨‍💻' },
				{ name: 'Aisha Obi', role: 'CPO', emoji: '👩‍🔬' },
				{ name: 'Lucas Rossi', role: 'CFO', emoji: '👨‍💰' },
				{ name: 'Nina Patel', role: 'VP Design', emoji: '👩‍🎨' },
			].map(p => `
      <div style="background:#f8fafc;border-radius:16px;padding:28px;display:flex;align-items:center;gap:16px;">
        <div style="width:52px;height:52px;border-radius:50%;background:#e0e7ff;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">${p.emoji}</div>
        <div>
          <h3 style="font-size:1rem;font-weight:700;color:#0f172a;margin:0 0 2px;">${p.name}</h3>
          <p style="font-size:.85rem;color:#6366f1;margin:0;">${p.role}</p>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('team-4', {
		label: 'Team – Minimal Bio',
		category: 'Team Members',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fafaf9"/><rect x="3" y="3" width="54" height="10" rx="2" fill="#e7e5e4"/><rect x="3" y="15" width="54" height="10" rx="2" fill="#e7e5e4"/><rect x="3" y="27" width="54" height="10" rx="2" fill="#e7e5e4"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fafaf9;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:860px;margin:0 auto;">
    <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:64px;flex-wrap:wrap;gap:20px;">
      <h2 style="font-size:clamp(2.5rem,5vw,4rem);font-weight:900;color:#1c1917;line-height:.95;margin:0;letter-spacing:-.03em;">The<br>team.</h2>
      <p style="font-size:1rem;color:#78716c;max-width:300px;line-height:1.7;margin:0;">A small team with a big vision. We believe in quality over quantity.</p>
    </div>
    ${[
				{ name: 'Olivia Chen', role: 'Co-founder & CEO', quote: 'We build for humans first.', emoji: '👩' },
				{ name: 'Rafael Torres', role: 'Engineering Lead', quote: 'Great code is invisible.', emoji: '🧑' },
				{ name: 'Amara Diallo', role: 'Head of Growth', quote: 'Every user is a story.', emoji: '👩' },
			].map((p) => `
    <div style="display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:24px;padding:28px 0;border-top:1px solid #e7e5e4;">
      <span style="font-size:1.5rem;">${p.emoji}</span>
      <div>
        <h3 style="font-size:1.1rem;font-weight:700;color:#1c1917;margin:0 0 2px;">${p.name}</h3>
        <p style="font-size:.85rem;color:#78716c;margin:0;">${p.role}</p>
      </div>
      <em style="font-size:.9rem;color:#a8a29e;font-style:italic;text-align:right;max-width:200px;">"${p.quote}"</em>
    </div>`).join('')}
  </div>
</section>`,
	});

	Blocks.add('team-5', {
		label: 'Team – Dark Gradient Cards',
		category: 'Team Members',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#0f172a"/><rect x="2" y="6" width="17" height="28" rx="3" fill="rgba(99,102,241,0.3)" stroke="#818cf8" stroke-width=".75"/><rect x="22" y="6" width="17" height="28" rx="3" fill="rgba(139,92,246,0.3)" stroke="#a78bfa" stroke-width=".75"/><rect x="42" y="6" width="17" height="28" rx="3" fill="rgba(236,72,153,0.3)" stroke="#f472b6" stroke-width=".75"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#0f172a;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;text-align:center;">
    <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#f8fafc;margin:0 0 16px;">World-class talent</h2>
    <p style="font-size:1.05rem;color:#94a3b8;max-width:500px;margin:0 auto 64px;">Diverse backgrounds, unified purpose. Our team spans 12 countries.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;">
      ${[
				{ name: 'Yuki Tanaka', role: 'Frontend Lead', emoji: '👨', grad: 'linear-gradient(135deg,rgba(99,102,241,.2),rgba(139,92,246,.2))', border: '#6366f1' },
				{ name: 'Chioma Eze', role: 'Backend Lead', emoji: '👩', grad: 'linear-gradient(135deg,rgba(139,92,246,.2),rgba(236,72,153,.2))', border: '#8b5cf6' },
				{ name: 'Ivan Petrov', role: 'DevOps', emoji: '🧑', grad: 'linear-gradient(135deg,rgba(236,72,153,.2),rgba(239,68,68,.2))', border: '#ec4899' },
				{ name: 'Zara Ahmed', role: 'UX Research', emoji: '👩', grad: 'linear-gradient(135deg,rgba(6,182,212,.2),rgba(99,102,241,.2))', border: '#06b6d4' },
			].map(p => `
      <div style="background:${p.grad};border:1px solid ${p.border}33;border-radius:20px;padding:36px 24px;text-align:center;">
        <div style="width:72px;height:72px;border-radius:50%;background:${p.grad};border:2px solid ${p.border};display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 20px;">${p.emoji}</div>
        <h3 style="font-size:1.1rem;font-weight:700;color:#f8fafc;margin:0 0 4px;">${p.name}</h3>
        <p style="font-size:.875rem;color:${p.border};font-weight:500;margin:0 0 16px;">${p.role}</p>
        <p style="font-size:.8rem;color:#64748b;line-height:1.6;margin:0;">Passionate about creating innovative solutions that make a difference.</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	// ─────────────────────────────────────────────
	// BLOG SECTIONS
	// ─────────────────────────────────────────────

	Blocks.add('blog-1', {
		label: 'Blog – Card Grid',
		category: 'Blog',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#f8fafc"/><rect x="3" y="4" width="17" height="32" rx="2" fill="#e2e8f0"/><rect x="3" y="4" width="17" height="12" rx="2" fill="#cbd5e1"/><rect x="5" y="18" width="13" height="2" rx="1" fill="#94a3b8"/><rect x="5" y="22" width="11" height="1.5" rx=".75" fill="#cbd5e1"/><rect x="5" y="25" width="11" height="1.5" rx=".75" fill="#cbd5e1"/><rect x="22" y="4" width="17" height="32" rx="2" fill="#e2e8f0"/><rect x="22" y="4" width="17" height="12" rx="2" fill="#cbd5e1"/><rect x="24" y="18" width="13" height="2" rx="1" fill="#94a3b8"/><rect x="24" y="22" width="11" height="1.5" rx=".75" fill="#cbd5e1"/><rect x="24" y="25" width="11" height="1.5" rx=".75" fill="#cbd5e1"/><rect x="41" y="4" width="17" height="32" rx="2" fill="#e2e8f0"/><rect x="41" y="4" width="17" height="12" rx="2" fill="#cbd5e1"/><rect x="43" y="18" width="13" height="2" rx="1" fill="#94a3b8"/><rect x="43" y="22" width="11" height="1.5" rx=".75" fill="#cbd5e1"/><rect x="43" y="25" width="11" height="1.5" rx=".75" fill="#cbd5e1"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#f8fafc;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:48px;flex-wrap:wrap;gap:20px;">
      <div>
        <p style="color:#6366f1;font-weight:600;font-size:.85rem;letter-spacing:.1em;text-transform:uppercase;margin:0 0 8px;">From the blog</p>
        <h2 style="font-size:clamp(2rem,4vw,2.75rem);font-weight:800;color:#0f172a;margin:0;">Latest articles</h2>
      </div>
      <a href="#" style="color:#6366f1;font-weight:600;font-size:.9rem;text-decoration:none;">View all posts →</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:28px;">
      ${[
				{ tag: 'Engineering', title: 'How we scaled to 10M users without breaking a sweat', date: 'Mar 28, 2024', read: '6 min' },
				{ tag: 'Design', title: 'The design principles that guide every decision we make', date: 'Mar 21, 2024', read: '4 min' },
				{ tag: 'Product', title: 'Shipping fast without sacrificing quality: our playbook', date: 'Mar 14, 2024', read: '8 min' },
			].map(p => `
      <article style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.04);">
        <div style="height:180px;background:linear-gradient(135deg,#6366f1,#8b5cf6);display:flex;align-items:center;justify-content:center;font-size:48px;">📝</div>
        <div style="padding:28px;">
          <span style="display:inline-block;background:#eef2ff;color:#6366f1;border-radius:6px;padding:3px 10px;font-size:.75rem;font-weight:600;margin-bottom:12px;">${p.tag}</span>
          <h3 style="font-size:1.05rem;font-weight:700;color:#0f172a;line-height:1.4;margin:0 0 16px;">${p.title}</h3>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:.8rem;color:#94a3b8;">
            <span>${p.date}</span>
            <span>${p.read} read</span>
          </div>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('blog-2', {
		label: 'Blog – Featured + List',
		category: 'Blog',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fff"/><rect x="3" y="4" width="32" height="32" rx="2" fill="#e0e7ff"/><rect x="37" y="4" width="20" height="9" rx="2" fill="#f1f5f9"/><rect x="37" y="15" width="20" height="9" rx="2" fill="#f1f5f9"/><rect x="37" y="26" width="20" height="9" rx="2" fill="#f1f5f9"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fff;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="display:grid;grid-template-columns:3fr 2fr;gap:40px;">
      <div>
        <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);border-radius:20px;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;font-size:64px;margin-bottom:28px;">🌟</div>
        <span style="display:inline-block;background:#eef2ff;color:#6366f1;border-radius:6px;padding:3px 12px;font-size:.75rem;font-weight:600;margin-bottom:14px;">Featured</span>
        <h2 style="font-size:1.6rem;font-weight:800;color:#0f172a;line-height:1.3;margin:0 0 16px;">The future of collaborative design: how AI is reshaping creative workflows</h2>
        <p style="color:#64748b;line-height:1.75;margin:0 0 20px;font-size:.95rem;">A deep dive into how modern teams are integrating AI tools to accelerate their creative process while maintaining a human touch.</p>
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:36px;height:36px;border-radius:50%;background:#e0e7ff;display:flex;align-items:center;justify-content:center;font-size:16px;">👩</div>
          <div>
            <p style="font-size:.875rem;font-weight:600;color:#0f172a;margin:0;">Emma Rodriguez</p>
            <p style="font-size:.8rem;color:#94a3b8;margin:0;">Mar 28 · 10 min read</p>
          </div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0;">
        <h3 style="font-size:1rem;font-weight:700;color:#0f172a;margin:0 0 24px;padding-bottom:16px;border-bottom:2px solid #f1f5f9;">More articles</h3>
        ${[
				{ title: 'Designing for accessibility: beyond the basics', date: 'Mar 21', tag: 'Design' },
				{ title: '10 lessons from our first product launch', date: 'Mar 14', tag: 'Product' },
				{ title: 'Why we chose Rust for our core infrastructure', date: 'Mar 7', tag: 'Engineering' },
				{ title: 'Building a culture of feedback on remote teams', date: 'Feb 28', tag: 'Culture' },
			].map(p => `
        <div style="padding:16px 0;border-bottom:1px solid #f1f5f9;">
          <span style="font-size:.7rem;font-weight:600;color:#6366f1;text-transform:uppercase;letter-spacing:.05em;">${p.tag}</span>
          <h4 style="font-size:.9rem;font-weight:600;color:#0f172a;line-height:1.4;margin:6px 0 4px;">${p.title}</h4>
          <p style="font-size:.8rem;color:#94a3b8;margin:0;">${p.date}</p>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
	});

	Blocks.add('blog-3', {
		label: 'Blog – Dark Editorial',
		category: 'Blog',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#1c1917"/><rect x="3" y="4" width="54" height="1.5" rx=".75" fill="#44403c"/><rect x="3" y="8" width="40" height="5" rx="1" fill="#f5f5f4"/><rect x="3" y="15" width="54" height="1.5" rx=".75" fill="#44403c"/><rect x="3" y="19" width="28" height="3" rx="1" fill="#a8a29e"/><rect x="3" y="24" width="54" height="1.5" rx=".75" fill="#44403c"/><rect x="3" y="28" width="28" height="3" rx="1" fill="#a8a29e"/><rect x="3" y="33" width="54" height="1.5" rx=".75" fill="#44403c"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#1c1917;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:900px;margin:0 auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <span style="font-size:.75rem;letter-spacing:.15em;text-transform:uppercase;color:#78716c;">The Journal</span>
      <a href="#" style="font-size:.75rem;color:#f97316;letter-spacing:.05em;text-decoration:none;">All issues →</a>
    </div>
    <hr style="border:none;border-top:2px solid #44403c;margin:0 0 40px;"/>
    ${[
				{ num: '001', tag: 'CULTURE', title: 'On building in public: the radical transparency experiment', date: 'March 28' },
				{ num: '002', tag: 'ENGINEERING', title: 'Zero-downtime deployments at scale: what we learned the hard way', date: 'March 21' },
				{ num: '003', tag: 'DESIGN', title: 'White space is not wasted space — it is the message', date: 'March 14' },
			].map(p => `
    <div style="padding:28px 0;border-bottom:1px solid #292524;display:grid;grid-template-columns:auto 1fr auto;gap:32px;align-items:center;">
      <span style="font-size:2.5rem;font-weight:900;color:#292524;font-variant-numeric:tabular-nums;">${p.num}</span>
      <div>
        <span style="font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#f97316;font-weight:600;">${p.tag}</span>
        <h3 style="font-size:1.15rem;font-weight:700;color:#f5f5f4;margin:8px 0 4px;line-height:1.35;">${p.title}</h3>
        <p style="font-size:.8rem;color:#78716c;margin:0;">${p.date}</p>
      </div>
      <a href="#" style="width:40px;height:40px;border:1px solid #44403c;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#78716c;text-decoration:none;flex-shrink:0;">→</a>
    </div>`).join('')}
  </div>
</section>`,
	});

	Blocks.add('blog-4', {
		label: 'Blog – Magazine Layout',
		category: 'Blog',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fff"/><rect x="3" y="3" width="54" height="16" rx="2" fill="#f1f5f9"/><rect x="3" y="22" width="26" height="15" rx="2" fill="#e2e8f0"/><rect x="31" y="22" width="12" height="15" rx="2" fill="#e2e8f0"/><rect x="45" y="22" width="12" height="15" rx="2" fill="#e2e8f0"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fff;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:56px;">
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#0f172a;margin:0 0 12px;">Ideas worth sharing</h2>
      <p style="color:#64748b;font-size:1rem;margin:0;">Insights from our team, every week.</p>
    </div>
    <div style="border-radius:20px;overflow:hidden;box-shadow:0 4px 6px rgba(0,0,0,.05),0 20px 48px rgba(0,0,0,.08);margin-bottom:24px;display:grid;grid-template-columns:1fr 1fr;">
      <div style="background:linear-gradient(135deg,#0f172a,#1e1b4b);padding:48px;display:flex;flex-direction:column;justify-content:flex-end;">
        <span style="display:inline-block;background:#6366f1;color:#fff;border-radius:6px;padding:4px 12px;font-size:.75rem;font-weight:600;margin-bottom:16px;width:fit-content;">Editor's Pick</span>
        <h3 style="font-size:1.6rem;font-weight:800;color:#fff;line-height:1.3;margin:0 0 12px;">Rethinking the way we measure developer productivity</h3>
        <p style="font-size:.85rem;color:#94a3b8;margin:0;">April 2 · 12 min read</p>
      </div>
      <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);display:flex;align-items:center;justify-content:center;min-height:280px;font-size:80px;">📊</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;">
      ${[
				{ emoji: '🔐', tag: 'Security', title: 'Zero-trust architecture for startups' },
				{ emoji: '🎨', tag: 'Design', title: 'Color theory in the age of dark mode' },
				{ emoji: '🤖', tag: 'AI', title: 'Prompting strategies that actually work' },
			].map(p => `
      <div style="border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
        <div style="height:120px;background:#f8fafc;display:flex;align-items:center;justify-content:center;font-size:40px;">${p.emoji}</div>
        <div style="padding:20px;">
          <span style="font-size:.7rem;font-weight:600;color:#6366f1;text-transform:uppercase;letter-spacing:.05em;">${p.tag}</span>
          <h4 style="font-size:.95rem;font-weight:700;color:#0f172a;margin:8px 0 0;line-height:1.4;">${p.title}</h4>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('blog-5', {
		label: 'Blog – Minimal List',
		category: 'Blog',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fafaf9"/><rect x="3" y="5" width="54" height="6" rx="1" fill="#e7e5e4"/><rect x="3" y="15" width="54" height="6" rx="1" fill="#e7e5e4"/><rect x="3" y="25" width="54" height="6" rx="1" fill="#e7e5e4"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fafaf9;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:720px;margin:0 auto;">
    <h2 style="font-size:clamp(2rem,4vw,2.75rem);font-weight:900;color:#1c1917;margin:0 0 64px;letter-spacing:-.03em;">Writing.</h2>
    ${[
				{ date: 'Apr 2, 2024', title: 'Why good design is mostly invisible', tag: 'Design', read: '5 min' },
				{ date: 'Mar 28, 2024', title: 'The compounding returns of documentation', tag: 'Culture', read: '7 min' },
				{ date: 'Mar 21, 2024', title: 'Choosing boring technology — revisited', tag: 'Engineering', read: '9 min' },
				{ date: 'Mar 14, 2024', title: 'How we run async standups across 6 time zones', tag: 'Process', read: '4 min' },
				{ date: 'Mar 7, 2024', title: 'The product intuition you cannot teach in school', tag: 'Product', read: '6 min' },
			].map(p => `
    <a href="#" style="display:grid;grid-template-columns:100px 1fr auto;align-items:center;gap:24px;padding:24px 0;border-top:1px solid #e7e5e4;text-decoration:none;color:inherit;">
      <span style="font-size:.8rem;color:#a8a29e;">${p.date}</span>
      <div>
        <h3 style="font-size:1.05rem;font-weight:600;color:#1c1917;margin:0 0 4px;line-height:1.4;">${p.title}</h3>
        <span style="font-size:.75rem;color:#78716c;">${p.tag} · ${p.read} read</span>
      </div>
      <span style="color:#d6d3d1;font-size:1.2rem;">→</span>
    </a>`).join('')}
  </div>
</section>`,
	});

	// ─────────────────────────────────────────────
	// ABOUT US SECTIONS
	// ─────────────────────────────────────────────

	Blocks.add('about-1', {
		label: 'About – Mission Statement',
		category: 'About Us',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#1e1b4b"/><rect x="8" y="10" width="44" height="8" rx="2" fill="rgba(129,140,248,0.4)"/><rect x="12" y="22" width="36" height="3" rx="1" fill="rgba(129,140,248,0.25)"/><rect x="16" y="28" width="28" height="3" rx="1" fill="rgba(129,140,248,0.25)"/></svg>`,
		content: `
<section style="padding:120px 40px;background:linear-gradient(180deg,#1e1b4b 0%,#0f172a 100%);font-family:sans-serif;box-sizing:border-box;text-align:center;">
  <div style="max-width:760px;margin:0 auto;">
    <p style="font-size:.85rem;letter-spacing:.15em;text-transform:uppercase;color:#818cf8;margin:0 0 24px;font-weight:600;">Our mission</p>
    <h2 style="font-size:clamp(2.5rem,6vw,4.5rem);font-weight:800;color:#f8fafc;line-height:1.15;margin:0 0 32px;">We exist to make great software accessible to everyone.</h2>
    <p style="font-size:1.2rem;color:#94a3b8;line-height:1.8;margin:0 0 56px;">Technology should empower, not intimidate. We build tools that put world-class capabilities in the hands of every builder, creator, and entrepreneur — regardless of their background or resources.</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:32px;text-align:center;">
      ${[
				{ num: '50K+', label: 'Active users' },
				{ num: '98%', label: 'Satisfaction rate' },
				{ num: '12', label: 'Countries served' },
			].map(s => `
      <div>
        <p style="font-size:2.5rem;font-weight:800;color:#818cf8;margin:0 0 4px;">${s.num}</p>
        <p style="font-size:.9rem;color:#64748b;margin:0;">${s.label}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('about-2', {
		label: 'About – Story + Values',
		category: 'About Us',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#f8fafc"/><rect x="3" y="4" width="26" height="32" rx="2" fill="#e0e7ff"/><rect x="32" y="4" width="12" height="14" rx="2" fill="#f1f5f9"/><rect x="46" y="4" width="12" height="14" rx="2" fill="#f1f5f9"/><rect x="32" y="22" width="12" height="14" rx="2" fill="#f1f5f9"/><rect x="46" y="22" width="12" height="14" rx="2" fill="#f1f5f9"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#f8fafc;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;">
    <div>
      <p style="color:#6366f1;font-weight:600;font-size:.85rem;letter-spacing:.1em;text-transform:uppercase;margin:0 0 16px;">Our story</p>
      <h2 style="font-size:clamp(1.8rem,3vw,2.5rem);font-weight:800;color:#0f172a;margin:0 0 24px;">Built by builders, for builders</h2>
      <p style="color:#64748b;line-height:1.8;margin:0 0 20px;font-size:.975rem;">It started with frustration. Three engineers tired of stitching together dozens of tools to do one job. We believed there had to be a better way — and when we couldn't find it, we built it.</p>
      <p style="color:#64748b;line-height:1.8;margin:0 0 32px;font-size:.975rem;">Today, tens of thousands of teams trust us to power their most important workflows. But we're just getting started.</p>
      <a href="#" style="display:inline-block;background:#6366f1;color:#fff;padding:13px 28px;border-radius:8px;font-weight:600;font-size:.9rem;text-decoration:none;">Read our full story</a>
    </div>
    <div>
      <h3 style="font-size:1.1rem;font-weight:700;color:#0f172a;margin:0 0 28px;">What we believe in</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        ${[
				{ icon: '🎯', title: 'Clarity', desc: 'Simple solutions to complex problems.' },
				{ icon: '💪', title: 'Ownership', desc: 'We take responsibility for outcomes.' },
				{ icon: '🌍', title: 'Impact', desc: 'Building for the long term.' },
				{ icon: '🤝', title: 'Trust', desc: 'Earned through consistency.' },
			].map(v => `
        <div style="background:#fff;border-radius:12px;padding:24px;border:1px solid #e2e8f0;">
          <span style="font-size:1.5rem;display:block;margin-bottom:12px;">${v.icon}</span>
          <h4 style="font-size:.95rem;font-weight:700;color:#0f172a;margin:0 0 6px;">${v.title}</h4>
          <p style="font-size:.85rem;color:#64748b;margin:0;line-height:1.6;">${v.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
	});

	Blocks.add('about-3', {
		label: 'About – Stats & Culture',
		category: 'About Us',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#0f172a"/><rect x="3" y="5" width="12" height="12" rx="2" fill="rgba(99,102,241,0.5)"/><rect x="17" y="5" width="12" height="12" rx="2" fill="rgba(99,102,241,0.35)"/><rect x="31" y="5" width="12" height="12" rx="2" fill="rgba(99,102,241,0.25)"/><rect x="45" y="5" width="12" height="12" rx="2" fill="rgba(99,102,241,0.15)"/><rect x="3" y="22" width="54" height="4" rx="1" fill="#1e293b"/><rect x="3" y="30" width="40" height="3" rx="1" fill="#1e293b"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#0f172a;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:1100px;margin:0 auto;">
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;margin-bottom:80px;border-radius:16px;overflow:hidden;">
      ${[
				{ num: '2019', label: 'Founded', sub: 'In a garage' },
				{ num: '3M+', label: 'Projects built', sub: 'And counting' },
				{ num: '$0', label: 'VC funding', sub: 'Profitable from day 1' },
				{ num: '47', label: 'Team members', sub: 'Across 12 countries' },
			].map((s, i) => `
      <div style="background:${['#6366f1', '#4f46e5', '#4338ca', '#3730a3'][i]};padding:36px 28px;text-align:center;">
        <p style="font-size:2.25rem;font-weight:800;color:#fff;margin:0 0 4px;">${s.num}</p>
        <p style="font-size:.875rem;font-weight:600;color:rgba(255,255,255,.8);margin:0 0 4px;">${s.label}</p>
        <p style="font-size:.75rem;color:rgba(255,255,255,.5);margin:0;">${s.sub}</p>
      </div>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;">
      <div>
        <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#f8fafc;margin:0 0 24px;line-height:1.2;">A culture of craft and curiosity</h2>
        <p style="color:#94a3b8;line-height:1.8;margin:0 0 20px;">We hire people who care obsessively about their work and move with urgency. No bureaucracy, no approval chains — just talented people solving hard problems together.</p>
        <a href="#" style="display:inline-flex;align-items:center;gap:8px;color:#818cf8;font-weight:600;text-decoration:none;">View open roles <span>→</span></a>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
        ${['Remote first 🌐', 'Async by default ⏰', '4-day work week 🎉', 'Unlimited PTO 🏖️'].map(p => `
        <div style="background:#1e293b;border-radius:12px;padding:20px;font-size:.9rem;color:#e2e8f0;font-weight:500;">${p}</div>`).join('')}
      </div>
    </div>
  </div>
</section>`,
	});

	Blocks.add('about-4', {
		label: 'About – Timeline',
		category: 'About Us',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#fafaf9"/><line x1="30" y1="2" x2="30" y2="38" stroke="#e7e5e4" stroke-width="2"/><circle cx="30" cy="10" r="3" fill="#f97316"/><circle cx="30" cy="20" r="3" fill="#f97316"/><circle cx="30" cy="30" r="3" fill="#f97316"/><rect x="33" y="8" width="22" height="4" rx="1" fill="#e7e5e4"/><rect x="5" y="18" width="22" height="4" rx="1" fill="#e7e5e4"/><rect x="33" y="28" width="22" height="4" rx="1" fill="#e7e5e4"/></svg>`,
		content: `
<section style="padding:100px 40px;background:#fafaf9;font-family:sans-serif;box-sizing:border-box;">
  <div style="max-width:800px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:80px;">
      <p style="color:#f97316;font-weight:600;font-size:.85rem;letter-spacing:.1em;text-transform:uppercase;margin:0 0 12px;">Our journey</p>
      <h2 style="font-size:clamp(2rem,4vw,3rem);font-weight:900;color:#1c1917;margin:0;letter-spacing:-.03em;">How we got here</h2>
    </div>
    <div style="position:relative;">
      <div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:#e7e5e4;transform:translateX(-50%);"></div>
      ${[
				{ year: '2019', side: 'right', title: 'The beginning', desc: 'Founded in a small apartment with nothing but a laptop and a big idea.' },
				{ year: '2020', side: 'left', title: 'First 100 customers', desc: 'Grew to 100 paying customers through word of mouth alone.' },
				{ year: '2021', side: 'right', title: 'Series A — $12M', desc: 'Raised our first round of funding to accelerate growth.' },
				{ year: '2022', side: 'left', title: '100K users', desc: 'Hit a major milestone and expanded the team to 25 people.' },
				{ year: '2024', side: 'right', title: 'Today', desc: 'Serving millions worldwide, profitable, and still growing.' },
			].map(e => `
      <div style="display:grid;grid-template-columns:1fr 32px 1fr;gap:0;align-items:center;margin-bottom:48px;">
        <div style="${e.side === 'right' ? 'grid-column:1;text-align:right;padding-right:32px;' : 'grid-column:3;text-align:left;padding-left:32px;grid-row:1;'}">
          ${e.side === 'right' ? `<span style="font-size:.8rem;font-weight:700;color:#f97316;display:block;margin-bottom:6px;">${e.year}</span><h3 style="font-size:1rem;font-weight:700;color:#1c1917;margin:0 0 6px;">${e.title}</h3><p style="font-size:.85rem;color:#78716c;margin:0;line-height:1.6;">${e.desc}</p>` : ''}
        </div>
        <div style="grid-column:2;display:flex;align-items:center;justify-content:center;">
          <div style="width:12px;height:12px;border-radius:50%;background:#f97316;border:3px solid #fafaf9;box-shadow:0 0 0 2px #f97316;"></div>
        </div>
        <div style="${e.side === 'left' ? 'grid-column:3;padding-left:32px;' : 'grid-column:1;text-align:right;padding-right:32px;'}">
          ${e.side === 'left' ? `<span style="font-size:.8rem;font-weight:700;color:#f97316;display:block;margin-bottom:6px;">${e.year}</span><h3 style="font-size:1rem;font-weight:700;color:#1c1917;margin:0 0 6px;">${e.title}</h3><p style="font-size:.85rem;color:#78716c;margin:0;line-height:1.6;">${e.desc}</p>` : ''}
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});

	Blocks.add('about-5', {
		label: 'About – Full Width Image',
		category: 'About Us',
		media: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" rx="3" fill="#6366f1"/><rect x="3" y="3" width="54" height="20" rx="2" fill="rgba(255,255,255,0.15)"/><rect x="3" y="26" width="22" height="3" rx="1" fill="rgba(255,255,255,0.7)"/><rect x="3" y="32" width="40" height="2" rx="1" fill="rgba(255,255,255,0.35)"/></svg>`,
		content: `
<section style="font-family:sans-serif;box-sizing:border-box;">
  <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:80px 40px;text-align:center;position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;background:url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80') center/cover no-repeat;opacity:0.15;"></div>
    <div style="position:relative;z-index:1;max-width:700px;margin:0 auto;">
      <h2 style="font-size:clamp(2.5rem,6vw,4rem);font-weight:800;color:#fff;margin:0 0 20px;line-height:1.1;">We're on a mission to change how teams work.</h2>
      <p style="font-size:1.2rem;color:rgba(255,255,255,.85);line-height:1.7;margin:0;">Not just faster — fundamentally better. More focused, more human, more meaningful.</p>
    </div>
  </div>
  <div style="background:#fff;padding:80px 40px;">
    <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:48px;text-align:center;">
      ${[
				{ icon: '🏆', title: 'Award-winning', desc: 'Recognized as the fastest growing SaaS company of 2023.' },
				{ icon: '🔒', title: 'SOC 2 Certified', desc: 'Enterprise-grade security trusted by Fortune 500 companies.' },
				{ icon: '♻️', title: 'Carbon neutral', desc: 'Committed to net-zero emissions by end of 2025.' },
				{ icon: '🌱', title: '1% for the Planet', desc: 'We donate 1% of revenue to environmental nonprofits.' },
			].map(f => `
      <div>
        <span style="font-size:2.5rem;display:block;margin-bottom:16px;">${f.icon}</span>
        <h3 style="font-size:1rem;font-weight:700;color:#0f172a;margin:0 0 8px;">${f.title}</h3>
        <p style="font-size:.875rem;color:#64748b;line-height:1.65;margin:0;">${f.desc}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`,
	});
}