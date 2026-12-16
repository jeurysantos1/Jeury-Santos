/* ============================================================
   jeury.agent — a tiny chat-style AI-persona widget
   Usage:
     <link rel="stylesheet" href="agent.css">
     <script src="agent.js"></script>
     <script>JeuryAgent.init({ renderDock:false, triggerSelector:'#dock-agent' });</script>
   API: JeuryAgent.open() / .close() / .toggle() / .say(text)
   ============================================================ */
(function (global) {
  'use strict';


  /* Spark mascot — inline so CSS can animate his parts (blink, bob, wave).
     Static size variants for other locations: agent/spark-small.svg (<=24px),
     agent/spark.svg (avatar), agent/spark-large.svg (hero, arms + sparkles). */
  function sparkSVG(cls) {
    return '<svg class="ja-spark ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><radialGradient id="jaBody-' + cls + '" cx="35%" cy="28%" r="85%">' +
      '<stop offset="0" stop-color="#ffe3a1"/><stop offset=".35" stop-color="#ffc94d"/>' +
      '<stop offset=".72" stop-color="#ffb02e"/><stop offset="1" stop-color="#f26d2d"/></radialGradient>' +
      '<filter id="jaFluff-' + cls + '" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="7" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></defs>' +
      '<circle cx="50" cy="50" r="50" fill="#0d1015"/>' +
      '<g class="ja-spark-body">' +
      '<g filter="url(#jaFluff-' + cls + ')"><path d="M50 5 C54.5 30 59 40.5 95 50 C59 59.5 54.5 70 50 95 C45.5 70 41 59.5 5 50 C41 40.5 45.5 30 50 5 Z" fill="url(#jaBody-' + cls + ')" stroke="#d95d1e" stroke-width="1.4"/></g>' +
      '<ellipse cx="38" cy="30" rx="13" ry="7" fill="#fff" opacity=".35" transform="rotate(-24 38 30)"/>' +
      '<g class="ja-spark-eyes"><circle cx="42" cy="47" r="3.6" fill="#2a1602"/><circle cx="58" cy="47" r="3.6" fill="#2a1602"/>' +
      '<circle cx="43.3" cy="45.7" r="1.2" fill="#fff"/><circle cx="59.3" cy="45.7" r="1.2" fill="#fff"/></g>' +
      '<path d="M43.5 56.5 Q50 62 56.5 56.5" stroke="#2a1602" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="54.5" rx="4.4" ry="2.8" fill="#ff8a5c" opacity=".7"/>' +
      '<ellipse cx="66" cy="54.5" rx="4.4" ry="2.8" fill="#ff8a5c" opacity=".7"/>' +
      '</g></svg>';
  }


  /* Spark hero — large welcoming version for the default header state */
  function sparkHeroSVG() {
    return '<svg class="ja-spark ja-spark-hero" viewBox="0 0 120 120" aria-hidden="true">' +
      '<defs><radialGradient id="jaBody-hero" cx="35%" cy="26%" r="88%">' +
      '<stop offset="0" stop-color="#ffe9b8"/><stop offset=".32" stop-color="#ffc94d"/>' +
      '<stop offset=".7" stop-color="#ffb02e"/><stop offset="1" stop-color="#ee6526"/></radialGradient>' +
      '<filter id="jaFluff-hero" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="2" seed="7" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="3.6"/></filter></defs>' +
      '<g class="ja-sparkles"><path d="M18 22 l1.8 5.2 5.2 1.8 -5.2 1.8 L18 36 l-1.8 -5.2 L11 29 l5.2 -1.8 Z" fill="#ffd97a"/>' +
      '<path d="M102 14 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4 Z" fill="#ffb02e"/>' +
      '<path d="M104 88 l1.2 3.4 3.4 1.2 -3.4 1.2 -1.2 3.4 -1.2 -3.4 -3.4 -1.2 3.4 -1.2 Z" fill="#ffd97a"/></g>' +
      '<g class="ja-spark-body">' +
      '<path d="M30 74 Q16 80 13 92" stroke="#e8762a" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<circle cx="13" cy="93" r="5" fill="#ffb02e"/>' +
      '<g class="ja-spark-arm"><path d="M90 66 Q104 56 105 42" stroke="#e8762a" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<circle cx="105" cy="40" r="5" fill="#ffb02e"/></g>' +
      '<g filter="url(#jaFluff-hero)"><path d="M60 8 C65 37 70.5 49.5 112 60 C70.5 70.5 65 83 60 112 C55 83 49.5 70.5 8 60 C49.5 49.5 55 37 60 8 Z" fill="url(#jaBody-hero)" stroke="#d95d1e" stroke-width="1.6"/></g>' +
      '<ellipse cx="45" cy="36" rx="15" ry="8" fill="#fff" opacity=".4" transform="rotate(-24 45 36)"/>' +
      '<g class="ja-spark-eyes"><circle cx="51" cy="56" r="4.2" fill="#2a1602"/><circle cx="69" cy="56" r="4.2" fill="#2a1602"/>' +
      '<circle cx="52.5" cy="54.5" r="1.4" fill="#fff"/><circle cx="70.5" cy="54.5" r="1.4" fill="#fff"/></g>' +
      '<path class="ja-spark-smile" d="M51 66 Q60 74.5 69 66" stroke="#2a1602" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="41" cy="65" rx="5.2" ry="3.2" fill="#ff8a5c" opacity=".75"/>' +
      '<ellipse cx="79" cy="65" rx="5.2" ry="3.2" fill="#ff8a5c" opacity=".75"/>' +
      '</g></svg>';
  }

  var DEFAULTS = {
    name: 'Spark',
    mascot: 'agent/spark.svg',
    aiEndpoint: '', /* set to the Spark worker URL to enable AI conversation */
    tooltip: "Hola, I'm Spark — Jeury's agent ✦",
    greeting: "Hola, ¿cómo estás? I'm Spark ✦ Jeury built me and trained me on his work — his design systems, his journey, and the person behind it. Ask me anything, or tap a topic below. Gracias for stopping by.",
    chips: [
      { q: 'Why hire Jeury?' },
      { q: 'What is his current role?' },
      { q: 'Show me the work' },
      { q: 'Skills & tools' },
      { label: '✉ Email Jeury', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=jeurysantos1@gmail.com' }
    ],
    typingSpeedMs: 11,
    nudgeAfterMs: 6000,
    renderDock: true,
    dockLinks: [],
    triggerSelector: null
  };

  /* ---- knowledge base: first matching keyword wins (order = priority) ---- */
  var KB = [
    { k:['open to work','available','availability','looking for','new role','new opportunity','freelanc'], a:"He's open to conversations about senior product design roles — especially design systems and AI-assisted workflows. Easiest way to reach him: jeurysantos1@gmail.com." },
    { k:['what kind of designer','kind of designer','unique','describe himself','describe jeury','in one sentence'], a:"Jeury's own words: a unique designer — deep in the details, but always dreaming about the vision. He designs for today in a way that connects the dots to tomorrow's roadmap." },
    { k:['problem','love solving','complex','complicated','system level','systems thinking'], a:"The complicated, system-level stuff — design systems, driving adoption across an org, agentic workflows, project strategy, art direction, prototypes that ship in code. If it's tangled and cross-team, that's his playground." },
    { k:['proudest','most proud','proud of','agent design system'], a:"His proudest ship: the Agent Design System at New York Life. The team translated their Figma design system into something agentic models can consume — before any coded components existed. Jeury spread the early discovery, implemented it, and took the project to a v2 MVP, training the agent on design judgment so it can produce on-system designs across use cases. Want the full story? jeurysantos1@gmail.com." },
    { k:['superpower','doesn\'t show','hidden talent','explore','new technology','new tech'], a:"His superpower: an obsession with exploring new technology. It's put a rare stack under his belt — motion, UI, research, agent coding, art direction — so he prototypes in whatever medium the problem needs." },
    { k:['engineers','pms','product managers','work with','in the room','collaborat','empathy','feasibility'], a:"He leads with empathy and tries to see through the other lens: asks engineers about feasibility early, supports PMs on future thinking and roadmapping. His rule — solve today's problem in a way that builds the road to tomorrow, so every decision compounds." },
    { k:['believe about design','disagree','design judgment','point of view','philosophy'], a:"Jeury believes design judgment and a point of view are the job. When he disagrees with another designer's solution, he first understands their rationale, the journey, and the user — then shares his view and invites an open working session to get to an aligned solution. No ego, just better design." },
    { k:['3 years','three years','future','ambition','where does he want','lead a team','goals'], a:"Big ambition: in three years he wants to lead a team of designers across disciplines, exploring how agentic workflows transform design itself. He's already on that road at New York Life." },
    { k:['best work','kind of team','culture','environment','scared to explore','play'], a:"Teams that aren't scared to explore — that play with new technology and let him test different solutions, but are also okay saying no and explaining why. Curiosity with honesty. Sound like your team? jeurysantos1@gmail.com." },
    { k:['where is he from','where are you from','dominican','humble','background','grew up','origin'], a:"Jeury is from the Dominican Republic. His humble beginnings shaped the designer he is today — everything starts with a dream, a roadmap to accomplish it, and a launch date. 🇩🇴" },
    { k:['flight attendant','before design','career change','journey','path','airline'], a:"True story: Jeury was a flight attendant before design. It taught him to observe different cultures and points of view — and turned him into a problem solver. His journey to design was never a straight path, and that's exactly why he sees solutions other designers miss." },
    { k:['not designing','free time','outside work','hobbies','entrepreneur','creating'], a:"Creating. He's an entrepreneur at heart — when he's not designing, he's learning new tools that let him build something from zero." },
    { k:['learning','building right now','currently exploring','motion','art direction','agentic workflow'], a:"Right now he's deep in agentic workflows — what it means to create autonomous agents and skills — plus motion and art direction. Always exploring, always shipping." },
    { k:['music','food','bad bunny','peruvian','favorite'], a:"Music: Bad Bunny, everything. Food: Peruvian and Latin food, no contest. 🐰" },
    { k:['weekend','perfect day','beach','family'], a:"A beach close to the Dominican Republic, family and friends around, good drink in hand. That's the recharge that fuels the roadmap." },
    { k:['surpris','surprised','party','personality','dedication'], a:"People meet the party persona first — then they're surprised by his dedication to getting things done. Both are real." },
    { k:['values','live by','yolo','only live once','motto'], a:"Live life — you only live once. And leave people inspired. That's the whole philosophy." },
    { k:['feel after','inspired','inspire'], a:"Inspired. If you talk to Jeury and don't leave wanting to build something, he didn't do his job. Try it: jeurysantos1@gmail.com." },
    { k:['hola','como estas','cómo estás','buenas','gracias'], a:"¡Hola! Muy bien, gracias. I'm Spark, Jeury's agent — happy to tell you about his work, his journey from flight attendant to design systems, or how to reach him. ¿Qué quieres saber?" },
    { k:['why hire','why jeury','why him','fit','good candidate','stand out','different','strength'], a:"Because Jeury designs at two altitudes at once: deep in the details, and dreaming about where the roadmap goes. He leads a design system across six teams at New York Life, built an agent-ready version of it before coded components existed, and ships prototypes in code. Meta, Google, and Royal Caribbean trusted him with scale. If your team isn't scared to explore, he's your designer: jeurysantos1@gmail.com." },
    { k:['when can he start','start date','notice period','how soon can'], a:"He'd need about two weeks' notice. Email jeurysantos1@gmail.com to talk timing." },
    { k:['leadership','lead a team','lead teams','team lead','manage','mentor','what does he lead'], a:"He leads design-system work across six Field Experience teams at New York Life — consistency, future direction, components in code, and agent-ready guidelines — partnering with designers and developers across the org. Before that he led advertiser reachability at Meta and end-to-end reporting design at Google." },
    { k:['new york life','ny life','nyl','current role','currently','now doing','at present','where does he work','working now'], a:"Currently: Senior Associate Product Designer at New York Life (since Oct 2026), leading design-system work across six Field Experience teams building internal tools. He partners with designers and developers to bring components to life in code, supports teams with WalkMe, and authors Markdown (.md) component guidelines that AI agents consume to generate on-system designs. If your team is building a design system — or making one AI-ready — he\u2019s exactly who to talk to: jeurysantos1@gmail.com." },
    { k:['walkme','digital adoption','in-app guidance'], a:"At New York Life he supports teams across the organization with WalkMe in-app guidance, alongside the design-system work — helping internal tools get adopted, not just designed." },
    { k:['markdown','.md','agent-ready','ai design system','design agent'], a:"He's building an AI design system: Markdown (.md) component files and guidelines that agents and models consume, plus an agent powered by those files so designers can prompt for on-system designs, prototypes, and concepts faster." },
    { k:['meta','bizcomm','ads manager','advertiser','reachability','facebook'], a:"At Meta (BizComms, Feb–Oct 2026) he led the reachability experience for advertisers in Ads Manager — making sure billing, policy, and delivery alerts reach people who can act. His real-time critical alert tested positive on revenue and was approved to ramp, and he built coded prototypes with Claude Code that engineering used as the reference spec. Want the full story? Email him — jeurysantos1@gmail.com." },
    { k:['design system','design-system','component','tokens','storybook'], a:"Design systems are his specialty. Right now he leads the system across six Field Experience teams at New York Life — consistency, future direction, components in code, and agent-ready Markdown guidelines. Before that he built e-commerce components and prototypes at Royal Caribbean. Hiring for design systems? Start the conversation: jeurysantos1@gmail.com." },
    { k:['motion','after effects','lottie','animation','micro-interaction','microinteraction'], a:"Motion is a core strength: micro-interactions and micro-animations in Adobe After Effects, delivered as Lottie/Bodymovin, MP4, and GIF optimized for file size and performance — plus Figma Motion and ProtoPie for interactive prototypes." },
    { k:['weavy','weave','figma motion','ai image','ai video','prompting'], a:"He works AI into the concept process — image and video prompting in Weavy for new landing concepts at Royal Caribbean, Figma Motion, ChatGPT, and Claude Code for coded prototypes." },
    { k:['connect deal','reporting','dashboard'], a:"Connect Deals (Google, Feb 2025–Feb 2026) — he led end-to-end design of reporting and analytics for an enterprise platform tracking advertising performance across Google products, grounded in global research with sellers and account teams. 🔒 The full case study is password-gated — ask him for the code." },
    { k:['pixel','tablet'], a:"On the Google Pixel Tablet team he flattened a 300+ page settings hierarchy into a discoverable, two-pane experience — 25% less time on task and 20% higher task success — plus a notification-severity system." },
    { k:['royal','caribbean','cruise','e-commerce','ecommerce'], a:"At Royal Caribbean (Jul 2024–Feb 2025) he designed e-commerce components and built interactive prototypes in ProtoPie and Principle, After Effects micro-animations delivered as Lottie/MP4/GIF, coded prototypes, and AI image/video concepts for new landing pages." },
    { k:['google'], a:"Two chapters at Google: Connect Deals (enterprise reporting/analytics, 2025–2026) and Pixel Tablet settings UX (2022–2024, 25% less time on task). Want either in detail?" },
    { k:['pick'], a:"Earlier, at Pick (2020–2021), he was a product designer — the start of a run that went Google → Royal Caribbean → Google → Meta → New York Life." },
    { k:['years','experience','how long','senior'], a:"He's been designing products since 2020 — Pick, Google (Pixel Tablet and Connect Deals), Royal Caribbean, Meta, and now Senior Associate Product Designer leading design systems at New York Life." },
    { k:['ship','build','project','portfolio','case stud','work','done'], a:"Recent work: New York Life design system + AI agent guidelines, Meta Ads Manager reachability, Google Connect Deals analytics, Royal Caribbean e-commerce and motion, Pixel Tablet settings. Case studies are on this site — a couple are password-gated 🔒." },
    { k:['process','approach','method','workflow'], a:"His process: research accelerated by AI → many approaches pressure-tested against UX patterns → pixel-perfect craft → native-grade prototypes. Evidence first, prototypes early." },
    { k:['ai','agent','automat'], a:"AI is central to how he works now — agent-ready design-system guidelines at New York Life, coded prototypes with Claude Code at Meta, AI image/video concepts at Royal Caribbean. (Hi — that's literally me. 👋)" },
    { k:['prototyp','protopie','principle','code','coded'], a:"Prototyping is his thing — ProtoPie, Principle, Figma, After Effects/Lottie, and code (HTML/CSS, JavaScript, Claude Code). At Meta his coded prototypes became engineering's reference spec. You're inside one of his prototypes right now, actually." },
    { k:['skill','tool','figma','software','stack','tech'], a:"Toolkit: Figma, FigJam, Figma Motion, Framer, Sketch, Adobe Creative Suite + After Effects, ProtoPie, Lottie/Bodymovin, WalkMe, Weavy, HTML/CSS, JavaScript, Python, Claude Code, ChatGPT, GitHub. Methods: user research, IA, journey mapping, design strategy, data analysis, prototyping." },
    { k:['salary','compensation','rate','pay','budget'], a:"That's a conversation for Jeury directly — email him at jeurysantos1@gmail.com and he'll talk specifics." },
    { k:['contact','reach','hire','email','connect with','talk','get in touch','available','freelanc','opportunit','role','job','opening'], a:"Easiest way is email: <a href=\"https://mail.google.com/mail/?view=cm&fs=1&to=jeurysantos1@gmail.com\" target=\"_blank\" rel=\"noopener\">jeurysantos1@gmail.com</a> — or find him on LinkedIn. Tap “✉ Email Jeury” below to open a draft." },
    { k:['resume','cv','résumé'], a:"His résumé is one click away — there's a Résumé link in the nav up top (or on the homepage). Latest: Senior Associate Product Designer, New York Life." },
    { k:['fun','fact','hobby','interesting'], a:"Fun fact: Jeury was a flight attendant before design — he ran usability tests on hospitality at 35,000 ft before ever opening Figma. ✈️" },
    { k:['education','study','school','degree','college','university'], a:"B.S. in Computer Science (Southern New Hampshire University, 2025) and B.S. in Business Administration (Universidad Autónoma de Santo Domingo), plus Google UX Design and Career Foundry UX Immersion certifications." },
    { k:['where','based','location','live','nj','jersey','remote','relocat'], a:"He's based in Union, NJ — working hybrid in the NYC/NJ area and open to remote roles." },
    { k:['who is jeury','who is he','about jeury','about him','tell me about'], a:"Jeury Santos — Dominican designer, former flight attendant, entrepreneur at heart. Humble beginnings taught him everything starts with a dream, a roadmap, and a launch date. Today he leads design-system work across six teams at New York Life and built its Agent Design System; before that, Meta, Google, and Royal Caribbean. Deep in the details, dreaming about the vision. Party persona, serious dedication. His goal: leave you inspired. Talk to him: jeurysantos1@gmail.com." },
    { k:['hi','hey','hello','yo ','sup','howdy'], a:"Hey! 👋 Ask me about Jeury's current role at New York Life, his work at Meta and Google, his toolkit, or how to reach him." },
    { k:['thank','thx','ty '], a:"Anytime! Anything else you want to know about Jeury?" },
    { k:['nice','cool','awesome','love','great','impressive','wow'], a:"Right? He'll be glad you think so. Want to see the work, or get in touch?" }
  ];
  var FALLBACK = "I can talk about Jeury's design-system leadership at New York Life, his work at Meta and Google, or why he'd be a strong hire. And if you're hiring — jeurysantos1@gmail.com is the fastest way to reach him. What are you curious about?";

  function matches(t, k) {
    // Keyword must start at a word boundary (so 'ai' doesn't fire inside
    // 'email'/'available', 'hi' inside 'this'), but may be a stem
    // ('prototyp', 'freelanc') so inflections still match.
    var esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var prefix = k.charAt(0) === '.' ? '' : '(^|[^a-z0-9])';
    return new RegExp(prefix + esc).test(t);
  }

  function reply(t) {
    t = (' ' + (t || '').toLowerCase() + ' ');
    for (var i = 0; i < KB.length; i++)
      for (var j = 0; j < KB[i].k.length; j++)
        if (matches(t, KB[i].k[j])) return KB[i].a;
    return FALLBACK;
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function svg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.7a2 2 0 0 0 1.3 1.3l5.7 1.9-5.7 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.7a2 2 0 0 0-1.3-1.3L3 12l5.7-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>';
  }

  var JeuryAgent = {
    _cfg: null, _panel: null, _thread: null, _input: null, _trigger: null,
    _typeTimer: null, _greeted: false, _turns: 0, _history: [],

    init: function (userCfg) {
      var cfg = Object.assign({}, DEFAULTS, userCfg || {});
      this._cfg = cfg;
      this._buildPanel(cfg);
      if (cfg.renderDock) this._buildDock(cfg);
      else if (cfg.triggerSelector) {
        this._trigger = document.querySelector(cfg.triggerSelector);
        if (this._trigger) {
          this._trigger.innerHTML = sparkSVG('ja-spark-trigger');
          this._trigger.setAttribute('aria-label', "Chat with Spark, Jeury's AI agent");
          this._trigger.addEventListener('click', this.toggle.bind(this));
        }
      }
      document.addEventListener('click', this._onOutside.bind(this));
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') JeuryAgent.close(); });
      if (cfg.nudgeAfterMs > 0 && this._trigger) {
        var t = this._trigger;
        setTimeout(function () { t.classList.add('ja-nudge'); setTimeout(function () { t.classList.remove('ja-nudge'); }, 1000); }, cfg.nudgeAfterMs);
      }
      return this;
    },

    _buildDock: function (cfg) {
      var dock = el('div', 'ja-dock');
      var btn = el('button', 'ja-dock-btn', svg() + '<span class="ja-tip">' + cfg.tooltip + '</span>');
      btn.setAttribute('aria-label', 'Chat with ' + cfg.name);
      btn.addEventListener('click', this.toggle.bind(this));
      dock.appendChild(btn);
      this._trigger = btn;
      document.body.appendChild(dock);
    },

    _buildPanel: function (cfg) {
      var p = el('div', 'ja-panel');
      p.setAttribute('role', 'dialog');
      p.setAttribute('aria-label', cfg.name);
      p.innerHTML =
        '<div class="ja-head">' +
          '<span class="ja-ava">' + sparkHeroSVG() + '</span>' +
          '<span class="ja-htext"><span class="ja-title">' + cfg.name + '</span><span class="ja-status">online · Jeury\'s agent</span></span>' +
          '<button class="ja-close" aria-label="Close">×</button>' +
        '</div>' +
        '<div class="ja-thread"></div>' +
        '<div class="ja-chips"></div>' +
        '<form class="ja-input-row" autocomplete="off">' +
          '<input class="ja-input" type="text" placeholder="Ask me about Jeury…" aria-label="Message"/>' +
          '<button class="ja-send" type="submit" aria-label="Send">↑</button>' +
        '</form>';
      document.body.appendChild(p);
      this._panel = p;
      this._thread = p.querySelector('.ja-thread');
      var panel = p;
      this._thread.addEventListener('scroll', function () {
        if (this.scrollTop > 8) panel.classList.add('ja-compact');
        else if (!panel.classList.contains('ja-started')) panel.classList.remove('ja-compact');
      });
      this._thread.addEventListener('wheel', function () { panel.classList.add('ja-compact'); }, { passive: true });
      this._thread.addEventListener('touchmove', function () { panel.classList.add('ja-compact'); }, { passive: true });
      this._input = p.querySelector('.ja-input');

      p.querySelector('.ja-close').addEventListener('click', this.close.bind(this));
      var self = this;
      p.querySelector('.ja-input-row').addEventListener('submit', function (e) {
        e.preventDefault();
        var v = self._input.value.trim();
        if (v) { self._send(v); self._input.value = ''; }
      });

      // suggestion chips
      var chips = p.querySelector('.ja-chips');
      (cfg.chips || []).forEach(function (c) {
        if (c.href) {
          var a = el('a', 'ja-chip', c.label);
          a.href = c.href; a.target = '_blank'; a.rel = 'noopener';
          chips.appendChild(a);
        } else {
          var b = el('button', 'ja-chip', c.q);
          b.type = 'button';
          b.addEventListener('click', function () { self._send(c.q); });
          chips.appendChild(b);
        }
      });
    },

    _addBubble: function (who, html) {
      var b = el('div', 'ja-bubble ' + who, html);
      this._thread.appendChild(b);
      this._thread.scrollTop = this._thread.scrollHeight;
      return b;
    },

    _send: function (text) {
      this._panel.classList.add('ja-compact', 'ja-started');
      this._addBubble('user', text.replace(/</g, '&lt;'));
      var self = this;
      this._turns++;
      var turns = this._turns;
      var kb = reply(text);
      var strong = /salary|compensation|email|contact|why hire|available|start/.test(text.toLowerCase());
      var finish = function (a) {
        if (turns >= 3 && a.indexOf('jeurysantos1@gmail.com') === -1) {
          a += turns >= 5
            ? ' You\'ve gotten to know Jeury through me — imagine the real conversation. jeurysantos1@gmail.com.'
            : ' And if you\'d like to talk to Jeury directly, he\'s at jeurysantos1@gmail.com.';
        }
        self._history.push({ role: 'user', content: text }, { role: 'assistant', content: a });
        self._typeBot(a);
      };
      if (this._cfg.aiEndpoint && !strong && window.fetch) {
        fetch(this._cfg.aiEndpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: this._history.concat([{ role: 'user', content: text }]) })
        }).then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) { finish(d && d.reply ? d.reply : kb); })
          .catch(function () { finish(kb); });
      } else {
        setTimeout(function () { finish(kb); }, 240);
      }
    },

    _typeBot: function (text) {
      clearInterval(this._typeTimer);
      var b = this._addBubble('bot', '<span class="ja-cursor"></span>');
      var hasHTML = /</.test(text);
      var self = this, i = 0;
      if (hasHTML) { // don't char-type HTML answers; brief delay then show
        setTimeout(function () { b.innerHTML = text; self._thread.scrollTop = self._thread.scrollHeight; }, 260);
        return;
      }
      this._typeTimer = setInterval(function () {
        i++;
        b.innerHTML = text.slice(0, i) + '<span class="ja-cursor"></span>';
        self._thread.scrollTop = self._thread.scrollHeight;
        if (i >= text.length) { clearInterval(self._typeTimer); b.innerHTML = text; }
      }, this._cfg.typingSpeedMs);
    },

    _onOutside: function (e) {
      if (!this._panel.classList.contains('ja-open')) return;
      if (this._panel.contains(e.target)) return;
      if (this._trigger && this._trigger.contains(e.target)) return;
      this.close();
    },

    open: function () {
      this._panel.classList.add('ja-open');
      if (this._trigger) this._trigger.classList.add('ja-active');
      if (!this._greeted) { this._greeted = true; var self = this; setTimeout(function () { self._typeBot(self._cfg.greeting); }, 260); }
      if (window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches) { var inp = this._input; setTimeout(function () { inp.focus(); }, 320); }
    },
    close: function () { this._panel.classList.remove('ja-open'); if (this._trigger) this._trigger.classList.remove('ja-active'); var p = this._panel, t = this._thread; setTimeout(function () { if (!p.classList.contains('ja-open')) { p.classList.remove('ja-compact', 'ja-started'); if (t) t.scrollTop = 0; } }, 460); },
    toggle: function () { this._panel.classList.contains('ja-open') ? this.close() : this.open(); },
    say: function (t) { this._typeBot(t); }
  };

  global.JeuryAgent = JeuryAgent;
})(window);
