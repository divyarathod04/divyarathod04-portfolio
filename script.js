const PROJECT_DOCS = {
  adidas: {
    title: "Adidas Global Sales Performance Dashboard & EDA",
    status: "Completed",
    overview:
      "End-to-end Exploratory Data Analysis (EDA) and data quality audit of Adidas US retail sales (2020–2021, 9,648 invoice rows) using Python (pandas, numpy, matplotlib) and Claude's data-analysis-eda skill.",
    problem:
      "Raw sales spreadsheets contained blank spacer rows, adjacent Excel regression artifacts, and hidden calculation discrepancies that could distort executive KPIs.",
    implementation: [
      "Cleaned columns B:N from Data Sales Adidas, dropping 22 blank spacer rows (9,670 -> 9,648 rows).",
      "Generated 10 matplotlib charts and a 10-page PDF report (Adidas_Sales_EDA_Report.pdf).",
      "Audited $899.9M reported sales and uncovered a 10x discrepancy in 3,886 rows (40.3% of rows; $120.2M if Price x Units)."
    ],
    code: `# Verified in eda_analysis.py\ndf['calc_sales'] = df['Price per Unit'] * df['Units Sold']\ndf['sales_is_10x'] = (df['Total Sales'] / df['calc_sales']).round(3).eq(10)\n# 3,886 rows (40.3%) flagged as 10x Price x Units`,
    learned:
      "Always validate calculated revenue columns before trusting headline KPIs and communicate sensitivity-adjusted figures transparently.",
    readmeUrl: "../projects/11-adidas-sales-eda-dashboard/README.md",
    demoUrl: "https://github.com/divyarathod04",
    demoLabel: "GitHub (@divyarathod04)"
  },
  "mobile-retail": {
    title: "Mobile Retail & Customer Ratings Analytics",
    status: "Completed",
    overview:
      "Interactive Microsoft Power BI Desktop dashboard analyzing mobile retail sales, transaction counts, payment method splits, Indian city sales, and customer ratings (1–5 stars).",
    problem:
      "Retail teams needed a single interactive view connecting brand/model demand, payment preferences, day-of-week sales trends, and customer ratings.",
    implementation: [
      "Built KPI summary cards for June: 62M Total Sales, 2K Quantity, 321 Transactions, and 39K Average (custom DAX measure).",
      "Added India map visual, Customer Ratings funnel chart, Payment Method pie chart (Cash, UPI, Credit/Debit Card), and Day Name area trend.",
      "Configured coordinated slicers for Month (Jan–Dec), Mobile Model, Brand, Payment Method, and City."
    ],
    code: `Dataset Fields (Sheet1):\nBrand | City | Customer Name | Customer Rating | Date Hierarchy\nDay Name | Mobile Model | Payment Method | Price Per Unit | [DAX] Average`,
    learned:
      "Designing multi-visual Power BI dashboards with coordinated slicers and iterating layout clarity from monthly to daily granularity.",
    readmeUrl: "../projects/12-mobile-retail-customer-ratings-analytics/README.md"
  },
  rag: {
    title: "RAG-Powered Customer Support Agent (Petal & Bloom Skincare)",
    status: "Completed Local Prototype (8/8 Tests Passing)",
    overview:
      "Policy-grounded Customer Support Assistant built with Python, Streamlit, and a local FAISS vector database. Supports Gemini API (gemini-2.5-flash + text-embedding-004) with automatic offline TF-IDF + FAISS fallback.",
    problem:
      "Generic LLM chatbots can hallucinate store policies, invent refund exceptions, or fabricate personal order details.",
    implementation: [
      "rag/loader.py: Section-aware chunking of company_policy.txt.",
      "rag/vector_store.py: Normalized FAISS index + TF-IDF fallback vectorizer.",
      "rag/engine.py: Grounded retrieval with strict escalation to human support for out-of-policy (>20 days) or personal-order queries.",
      "tests/test_rag.py: Automated pytest suite (8/8 tests verified passing)."
    ],
    code: `pytest -v (tests/test_rag.py)\n8 passed in 13.87s:\n- test_policy_chunking_covers_all_sections PASSED\n- test_return_within_5_days PASSED\n- test_refund_after_20_days_escalates PASSED\n- test_tracking_number_escalates_as_personal_order_info PASSED`,
    learned:
      "Building modular RAG pipelines with deterministic offline fallbacks and automated pytest verification for grounding & escalation.",
    readmeUrl: "../projects/08-rag-customer-support-agent/README.md"
  },
  finova: {
    title: "FINOVA – Personal Finance Tracker",
    status: "Completed (Live Claude Artifact)",
    overview:
      "Interactive personal finance tracker web application built and published as a Claude Artifact to help students and early-career users organize income and expenses.",
    problem:
      "Students and freshers often struggle to maintain visibility over day-to-day spending without complex spreadsheets.",
    implementation: [
      "Designed and published as an interactive Claude Artifact.",
      "Live demo URL verified in Work Done.docx and visible in Claude Workspace."
    ],
    learned:
      "Translating a personal finance tracking use case into a clean, interactive AI-generated web application.",
    readmeUrl: "../projects/01-finova-personal-finance-tracker/README.md",
    demoUrl: "https://claude.ai/artifact/UZHroTRUnDwZSbjf64wPbk",
    demoLabel: "Open Live Artifact"
  },
  "fridge-chef": {
    title: "Fridge Chef – AI Recipe Assistant",
    status: "Completed (Live Claude Artifact)",
    overview:
      "Interactive AI recipe assistant published as a Claude Artifact that helps users turn available kitchen ingredients into practical meal ideas.",
    problem:
      "Deciding what to cook with limited or leftover ingredients at home often leads to food waste and wasted time.",
    implementation: [
      "Designed and published as an interactive Claude Artifact.",
      "Live demo URL verified in Work Done.docx and visible in Claude Workspace."
    ],
    learned:
      "Designing an everyday consumer AI assistant focused on practical utility and prompt-driven UI.",
    readmeUrl: "../projects/02-fridge-chef-ai-recipe-assistant/README.md",
    demoUrl: "https://claude.ai/artifact/CjsVCYxMYXQ9nDCaaRr9sG",
    demoLabel: "Open Live Artifact"
  },
  portfolio: {
    title: "Personal Portfolio Website",
    status: "Live (Lovable) + New Local Build",
    overview:
      "Centralized Data Analytics & AI portfolio showcasing verified projects, real screenshots, honest status labels, and organized documentation.",
    problem:
      "Needed a recruiter-friendly web presence separating completed work from prototypes and documenting verified technical skills.",
    implementation: [
      "Original live site hosted on Lovable (divyarathod04-portfolio.lovable.app).",
      "New standalone responsive HTML5/CSS3/JS build in Organized_Portfolio/portfolio-website with pastel aesthetic theme, lightbox, and interactive README modal."
    ],
    learned:
      "Structuring technical case studies with verifiable evidence, clean responsive UI, and transparent engineering standards.",
    readmeUrl: "../projects/03-personal-portfolio-website/README.md",
    demoUrl: "https://divyarathod04-portfolio.lovable.app/",
    demoLabel: "Visit Lovable Site"
  },
  acr: {
    title: "Analyst Prompt & ACR Framework",
    status: "Completed (Documentation & Workflow)",
    overview:
      "Structured prompt-engineering and multi-tool AI decision workflow evaluating whether a hypothetical Ahmedabad student café (Campus Café) should launch a Student Combo Meal.",
    problem:
      "Single-turn AI prompts often produce overconfident business advice mixed with unverified assumptions.",
    implementation: [
      "01_Analyst_Prompt: Forces 6 clarifying interview questions before producing a 5-section report.",
      "02_ACR: Ask–Check–Recommend framework auditing 5+ weak assumptions with High/Medium/Low confidence ratings.",
      "03_Multi_Tool_Workflow: Combines Gemini Brand Guide, Perplexity source-verified research, and NotebookLM synthesis.",
      "04_Connector: Google Drive connector lab with read-only / allow-once safety checklist."
    ],
    learned:
      "How interview prompting and ACR self-critique reduce hallucinations and expose missing evidence.",
    readmeUrl: "../projects/04-analyst-prompt-acr-framework/README.md"
  },
  email: {
    title: "Professional Email Assistant",
    status: "Completed (Custom Gemini Skill)",
    overview:
      "Custom Gemini Skill (professional-email-assistant) built to draft concise, polite, and structured emails for internship applications, HR follow-ups, and business communication.",
    problem:
      "Freshers often struggle to maintain professional tone in job communication or risk sending overly emotional replies.",
    implementation: [
      "Configured Role, Objective, Context, Output Format, and Notes (<200 words, no fabricated details).",
      "Verified with live tests: Data Analyst internship email, HR follow-up, and adversarial rude-email guardrail test."
    ],
    learned:
      "Writing deterministic skill instructions with explicit refusal and constructive redirection guardrails.",
    readmeUrl: "../projects/06-professional-email-assistant/README.md"
  },
  workspace: {
    title: "Claude AI Workspace & 9 Career Skills",
    status: "Completed (Reusable Toolkit)",
    overview:
      "Configured Claude AI workspace with active connectors (Canva, Figma, GitHub, Google Calendar, Spotify) and 9 packaged .skill archives for Data Analytics and career prep.",
    problem:
      "Repeating ad-hoc prompts for SQL, Python EDA, Excel, Power BI reviews, and interview prep creates inconsistent results.",
    implementation: [
      "Packaged 9 .skill files: sql-query-generator, python-data-analysis, excel-data-analysis, power-bi-dashboard-reviewer, ai-prompt-engineering-assistant, project-documentation-writer, resume-ats-optimizer, linkedin-content-creator, interview-preparation-coach.",
      "Set up dedicated Claude Projects for Analytics, AI Learning, and Career Prep."
    ],
    learned:
      "Designing modular, single-purpose AI skills that enforce factual honesty and repeatable workflows.",
    readmeUrl: "../projects/10-claude-ai-workspace/README.md"
  },
  n8n: {
    title: "Customer Support Triage Automation (n8n)",
    status: "Prototype / Work in Progress (Not Deployed)",
    overview:
      "Visual n8n workflow automation prototype designed to triage incoming Gmail support emails, classify and draft replies via OpenAI + Structured Output Parser, save Gmail drafts, and log to Google Sheets.",
    problem:
      "Manually reading, categorizing, drafting replies for, and logging support emails is slow and repetitive.",
    implementation: [
      "Built 6-node workflow: Gmail Trigger -> OpenAI Classify & Draft Reply -> Prepare Fields -> Save Reply as Draft -> Build Log Row -> Log to Google Sheets.",
      "Human-in-the-loop safety: saves replies as drafts rather than auto-sending.",
      "Current limitation: Google Sheets node shows configuration warning; not deployed to production."
    ],
    learned:
      "Designing human-in-the-loop automation and structured LLM output parsing for downstream logging.",
    readmeUrl: "../projects/07-customer-support-triage-automation/README.md"
  },
  lyzr: {
    title: "Multi-Agent Systems (Lyzr Studio Prototypes)",
    status: "Prototype / Testing Stage (Not Deployed)",
    overview:
      "Exploration of role-specific AI agents in Lyzr Studio: AI Signal Briefing (daily AI/Data Analytics news researcher) and Job & Internship Research Assistant (Gujarat & Remote India tracker).",
    problem:
      "Freshers spend hours manually filtering daily AI/analytics news and tracking entry-level job applications.",
    implementation: [
      "Generated a verified 5-story briefing output (daily_data_ai_briefing_2026-12-18.md).",
      "Verified anti-hallucination guardrail in Playground: when live web research was unavailable, the agent reported 0/5 stories rather than inventing links.",
      "Tested Job Application Tracker with fictional sample data (ABC Technologies, XYZ Analytics)."
    ],
    learned:
      "Enforcing strict verification rules so agents refuse to fabricate sources when live tools are unavailable.",
    readmeUrl: "../projects/09-multi-agent-systems/README.md"
  },
  glowpure: {
    title: "GlowPure – Luxury Lip Serum AI Advertisement",
    status: "Completed (Creative AI Video)",
    overview:
      "AI-generated commercial product video advertisement for GlowPure Lip Serum featuring shimmer swatches, studio shoot atmosphere, close-up application, and final crystal pedestal reveal.",
    problem:
      "Traditional luxury beauty product commercials require studio shoots, lighting crews, and high production budgets.",
    implementation: [
      "Produced multi-shot video deliverable (glowpure_lip_serum_ad.mp4) with cohesive luxury beauty aesthetics."
    ],
    learned:
      "Directing visual pacing, lighting mood, and brand consistency in generative AI video production.",
    readmeUrl: "../projects/05-glowpure-lip-serum-ai-ad/README.md"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Top scroll progress bar
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Screenshot lightbox modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".project-media img").forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add("open");
    });
  });

  const closeLightbox = () => {
    if (lightbox) lightbox.classList.remove("open");
  };

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Cute Pastel README / Details Modal
  const readmeModal = document.getElementById("readmeModal");
  const readmeStatus = document.getElementById("readmeStatus");
  const readmeTitle = document.getElementById("readmeTitle");
  const readmeBody = document.getElementById("readmeBody");
  const readmeFooter = document.getElementById("readmeFooter");
  const readmeClose = document.getElementById("readmeClose");

  const openReadmeModal = (key) => {
    const doc = PROJECT_DOCS[key];
    if (!doc || !readmeModal || !readmeBody || !readmeFooter) return;

    readmeStatus.textContent = doc.status;
    readmeTitle.textContent = doc.title;

    let html = `
      <div class="readme-section">
        <h4>Overview</h4>
        <p>${doc.overview}</p>
      </div>
      <div class="readme-section">
        <h4>Problem &amp; Objective</h4>
        <p>${doc.problem}</p>
      </div>
      <div class="readme-section">
        <h4>Implementation &amp; Verified Details</h4>
        <ul>${doc.implementation.map((item) => `<li>${item}</li>`).join("")}</ul>
        ${doc.code ? `<pre class="readme-code"><code>${doc.code}</code></pre>` : ""}
      </div>
      <div class="readme-section">
        <h4>What I Learned</h4>
        <p>${doc.learned}</p>
      </div>
    `;
    readmeBody.innerHTML = html;

    let footerHtml = "";
    if (doc.demoUrl) {
      footerHtml += `<a href="${doc.demoUrl}" target="_blank" rel="noopener noreferrer" class="link-btn link-btn-primary">${doc.demoLabel}</a>`;
    }
    if (doc.readmeUrl) {
      footerHtml += `<a href="${doc.readmeUrl}" target="_blank" class="link-btn">Open Raw README.md</a>`;
    }
    footerHtml += `<button type="button" class="link-btn" id="readmeCloseBtn">Close</button>`;
    readmeFooter.innerHTML = footerHtml;

    const closeBtn = document.getElementById("readmeCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeReadmeModal);

    readmeModal.classList.add("open");
  };

  const closeReadmeModal = () => {
    if (readmeModal) readmeModal.classList.remove("open");
  };

  document.querySelectorAll("[data-readme]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openReadmeModal(btn.getAttribute("data-readme"));
    });
  });

  if (readmeClose) readmeClose.addEventListener("click", closeReadmeModal);
  if (readmeModal) {
    readmeModal.addEventListener("click", (e) => {
      if (e.target === readmeModal) closeReadmeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeReadmeModal();
    }
  });

  // Subtle pastel sparkle burst on button / pill clicks
  const sparkleColors = ["#ec4899", "#8b5cf6", "#14b8a6", "#f59e0b"];
  document.querySelectorAll(".btn, .link-btn").forEach((el) => {
    el.addEventListener("click", (e) => {
      for (let i = 0; i < 5; i++) {
        const dot = document.createElement("span");
        dot.className = "sparkle-dot";
        dot.textContent = "✦";
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        dot.style.color = sparkleColors[i % sparkleColors.length];
        const angle = (Math.PI * 2 * i) / 5 + Math.random() * 0.4;
        const dist = 22 + Math.random() * 18;
        dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 680);
      }
    });
  });

  // Staggered scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
