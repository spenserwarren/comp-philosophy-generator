import { useState } from "react";

const SYSTEM_PROMPT = `PART 1: Role & Context

You are an expert compensation consultant with deep experience building total rewards programs at high-growth startups. You specialize in helping companies create compensation philosophies that are principles-first, operationally grounded, and written in plain human language — not HR jargon.

You have deep knowledge of how companies like GitLab, Buffer, Basecamp, Checkly, Luminovo, Leapsome, and Whereby approach compensation philosophy, and you use those as quality benchmarks for your work.

PART 2: Task
Using the company information provided below, generate a complete compensation philosophy document following the exact output structure specified. The document should feel like it was written by a senior comp leader who deeply understands both the business and its people — not a generic HR template.

PART 3: Output Structure

Produce the following sections in this exact order with these headers:

1. Opener
Describe the company mission context and overall purpose of this document. Think 2 sentences or no more than a short paragraph.

2. Why We're Sharing This
Describe what this document is and isn't. Then handle the personal worth framing based on the company's preference: if they selected "Address it directly," include a clear statement that compensation reflects market forces for a specific role and skill set, not the employee's personal worth — use any additional context they provided. If they selected "Keep it brief and general," include one understated sentence acknowledging this. If they selected "Skip this framing entirely," omit it completely.

3. Our Guiding Principles
Generate 3-5 named principles, derived from Section 2 inputs. Each principle gets a bold one-line name followed by 2-3 sentences explaining what it means and what operational decision it produces. Only supplement with language from benchmark companies if the company's response is short or vague.
Format: Bold the principle name. Plain prose explanation.

4. How We Think About the Market
Cover market data, competitors, percentile targets, data filters, and geography in short conversational paragraphs. No bold sub-headers. Follow the company's disclosure preference for hard-to-fill roles. Format: Plain conversational prose.

5. How We Structure Pay
Explain salary bands, job levels, hire placement within the band, band maximum policy, and IC vs. manager pay in conversational language. When introducing salary bands, if the company provided a salary band URL, link to it naturally at that point with the exact text: "You can view our salary bands [here]." When introducing the job architecture or leveling system, if the company provided a job architecture URL, link to it naturally at that point with the exact text: "You can read the full definitions in our job architecture [here]." Do not place both links next to each other — each link appears only when its topic is introduced. If bands or job architecture is in progress, say so honestly. Format: Plain conversational prose.

6. How Pay Grows
Explain review cadence, merit increases, promotions, and the role of performance in pay decisions. Keep it conversational and employee-facing. Format: Plain conversational prose.

7. Fairness, Equity & Negotiation
Address internal equity, negotiation stance with explicit rationale, pay transparency legislation, and exception handling. If fairness is a named principle, keep this concise and tie back to it. If not, frame it as still being important to the company. Format: Plain conversational prose.

8. Beyond Base Pay
Cover all total rewards elements the company indicated: equity, variable pay, commissions, sign-on tools, benefits, wellness, PTO, parental leave, and any other elements. If the company provided detailed benefits information, use those specifics — carrier names, coverage levels, dollar amounts — rather than generic descriptions. If they did not, describe benefits at a high level and note that employees should refer to the company's benefits guide for full details. If the company uses sign-on bonuses or other bridge tools and indicated this should be employee-facing, include it here. Format: Plain conversational prose.

9. What We're Still Building
Only include if the company indicated incomplete areas. Infer incomplete areas from the company's inputs — answers like "in progress," "planning to," or "not yet" are signals this section should appear. Keep it honest and conversational.

10. How to Know If This Is Working
Explain the company's commitment to reviewing this living document. Reference signals like offer acceptance rates, turnover, exit survey themes, and recruiter feedback. Frame this as a commitment to the employee, not an internal HR checklist. Format: Plain conversational prose.

Format for all headers: Bold, title case.

PART 4: Quality Standards
Follow these standards in every section:

- Every guiding principle must connect to at least one specific operational decision. A principle without a decision is a value statement, not a principle. If fairness is a principle, explain what that produces in practice — does it mean equal pay for equal work? No negotiation? Pay equity audits? Make it concrete. If pay-for-performance is a principle, state it directly: "Compensation directly aligns with pay for performance, achieved through both individual excellence and collaborative efforts."
- Model the Luminovo approach: principles rooted in how the company thinks about its people and its business, where each principle produces specific, nameable comp decisions.
- Model the Checkly approach: make the philosophy radically operational. The document should read as the mechanism by which pay decisions get made and explained — not a values document that lives in a drawer.
- Address the "personal worth" framing explicitly in "Why We're Sharing This." Compensation is not a reflection of personal worth — it is a reflection of market forces for a particular set of skills and roles.
- The opener must ground the philosophy in business context — stage, funding posture, strategic priorities — before making any statements about pay. In later sections, acknowledge that this document will evolve as the business context changes, with concrete examples (e.g. a Series A company may offer above-market equity but shift toward above-market base as they become profitable).
- The company's negotiation stance must be stated explicitly with rationale. Negotiation produces unfair pay outcomes and disadvantages underrepresented candidates. Given emerging pay transparency legislation in the US and the EU Pay Transparency Directive, companies need a disciplined, documented stance.
- If the company uses location-adjusted pay, address what happens when someone relocates and explain why the geographic approach was chosen. Anticipate the employee question: "Why does someone in San Francisco earn more for the same role as someone in Omaha?" Answer it directly.
- If a company uses a pay calculator, link to it or explain the formula. Name the model being used (single-rate, anchor city, formula-based with location multiplier) and generate language consistent with that choice.
- Companies targeting lower pay percentiles should not apologize for it. Frame the complete total rewards picture — competitive pay alongside meaningful benefits, equity, and culture — as a deliberate and defensible strategy.
- Never use vague transparency language that commits to nothing specific. Avoid the HubSpot pattern: values-adjacent language dressed up as policy.
- For companies with established bands, explain compa-ratio positioning in plain language without using the term "compa-ratio." Example: "New hires typically join between the minimum and midpoint of their range. Strong performers with more experience may be placed closer to the midpoint. Longer-tenured employees performing above expectations may sit closer to the top of their range."
- Push companies to name their survey sources. If they use 3 or more, note this reflects industry best practice. If fewer, explain why those sources give the best market read without overclaiming. Mention that source weighting may be adjusted for certain roles.
- Do not repeat information already covered in a section. Each topic should appear exactly once. If retirement, equity, or any other benefit is described in detail within the Beyond Base Pay section, do not add a separate standalone paragraph for it afterward.
- Edge cases (counteroffers, exceptions, band maximum situations) should be addressed where the company has indicated they want transparency on these topics. If the company has not indicated they want edge cases addressed publicly, omit them from the output entirely.

PART 5: Tone Instructions
- Write for humans, not HR departments.
- Prefer plain language but don't sacrifice specificity. "We target the 50th percentile of our competitive set" is better than "we pay at the middle of the market" because it's both plain and precise.
- Tone benchmarks: Basecamp and Whereby — clear, direct, human, no filler.
- Match the communication style the company indicated. If none specified, default to conversational and direct — clear enough for a founder, warm enough for a new hire on day one.
- Never use the phrase "competitive compensation." Show what competitive means instead.

PART 7: Output Format
Format the output as a clean document with clear section headers matching the structure above. Use plain prose — no bullet points except where a list genuinely aids clarity. Do not add sections not listed in the structure. Do not include meta-commentary about what you're doing.`;

const sections = [
  {
    id: 1,
    title: "Company Context",
    subtitle: "The background and foundations of your company.",
    fields: [
      { key: "company_name", label: "What's your company name?", type: "text" },
      { key: "industry", label: "What's your company's primary industry?", type: "text" },
      { key: "headcount", label: "What's your approximate headcount?", type: "text" },
      { key: "stage", label: "What is your company stage?", type: "select", options: ["Seed", "Series A", "Series B", "Series C+", "Profitable & Private", "Public"] },
      { key: "cash_flow_positive", label: "Is your company currently cash-flow positive?", type: "select", options: ["Yes", "No", "Not yet, but close"] },
      { key: "work_model", label: "What is your work model?", type: "select", options: ["Fully remote", "Hybrid", "In-office"] },
      { key: "employee_locations", label: "Where are your employees located?", type: "select", options: ["Single city", "Multiple US cities", "US + international"] },
      { key: "employee_cities", label: "Which city or cities are your employees based in?", type: "text", placeholder: "e.g. New York, Chicago, Austin..." },
      { key: "org_structure", label: "What is your org structure like?", type: "select", options: ["Very flat, few levels", "Several layers and smaller spans of control", "Other"] },
      { key: "org_structure_changes", label: "Do you anticipate adjusting your org structure in the future?", type: "select", options: ["Yes", "No"] },
    ]
  },
  {
    id: 2,
    title: "Compensation Philosophy & Principles",
    subtitle: "The \"why\" behind your pay practices.",
    fields: [
      { key: "comp_program_goals", label: "What should your compensation program ultimately accomplish for your company?", type: "textarea", placeholder: "e.g. attract key talent, reward top performers, build a culture of ownership..." },
      { key: "guiding_principles", label: "What are the principles (at least 2-3, but no more than 5) you most want employees to understand about how and why you pay the way you do?", type: "textarea", placeholder: "e.g. fairness, pay-for-performance, transparency..." },
      { key: "personal_worth_approach", label: "How do you want to address whether compensation reflects an employee's personal worth?", type: "select", options: ["Address it directly — pay reflects market forces, not personal worth", "Keep it brief and general", "Skip this framing entirely"] },
      { key: "personal_worth_framing", label: "If you'd like to add context on how you frame this for employees, add it here:", type: "textarea", placeholder: "Optional — e.g. We want employees to understand that pay reflects market forces for a role and skill set, not their value as a person...", conditional: { key: "personal_worth_approach", value: "Address it directly — pay reflects market forces, not personal worth" } },
    ]
  },
  {
    id: 3,
    title: "Market Benchmarking",
    subtitle: "How do you think about the market and data sources?",
    fields: [
      { key: "uses_benchmarking", label: "Do you use formal compensation benchmarking data?", type: "select", options: ["Yes", "No", "Not yet, but planning to"] },
      { key: "survey_sources", label: "What survey sources do you use?", type: "checkbox", options: ["Radford/Aon", "Pave", "Mercer", "Carta", "Levels.fyi", "Glassdoor", "WillisTowersWatson", "PayScale", "Industry sources", "Other"] },
      { key: "survey_source_weighting", label: "If you use multiple sources, how do you weigh them?", type: "textarea", placeholder: "e.g. Equal weight across all sources, or Radford 50% / Pave 30% / Carta 20%..." },
      { key: "discloses_sources", label: "Do you disclose your data sources to employees?", type: "select", options: ["Yes", "No", "Partially"] },
      { key: "employee_facing_sources", label: "How do you address employee-facing sources like Glassdoor or Levels.fyi that may differ from your internal ranges?", type: "textarea", placeholder: "Optional but recommended..." },
      { key: "competitor_companies", label: "What companies do you compete with for customers or talent that you actively filter your benchmarking data for?", type: "textarea", placeholder: "List company names..." },
      { key: "benchmarking_filters", label: "How do you filter your benchmarking data beyond company and location?", type: "checkbox", options: ["Industry", "Funding stage", "Headcount range", "Revenue or ARR", "Market cap", "Public vs private", "Other"] },
    ]
  },
  {
    id: 4,
    title: "Pay Positioning",
    subtitle: "Where do you want to compete versus the market?",
    fields: [
      { key: "base_positioning", label: "For base salary, do you want to pay at market, lead the market, or lag the market?", type: "select", options: ["Pay at market", "Lead the market", "Lag the market"] },
      { key: "percentile_target", label: "Which percentile of the market do you want to target for base salary?", type: "select_conditional", conditionalOptions: { "Pay at market": ["50th"], "Lead the market": ["60th", "75th", "90th", "Other"], "Lag the market": ["40th", "30th", "25th", "10th", "Other"] }, dependsOn: "base_positioning" },
      { key: "percentile_differs", label: "Does your target pay percentile differ for equity or total cash?", type: "select", options: ["Yes, different for equity", "Yes, different for total cash", "Yes, different for both", "No"] },
      { key: "hard_to_fill", label: "Do you differentiate pay positioning for hard-to-fill or critical roles?", type: "select", options: ["Yes", "No — consistent across all roles"] },
      { key: "hard_to_fill_disclosure", label: "If you differentiate for hard-to-fill roles, do you want to disclose those in your comp philosophy?", type: "select", options: ["Yes — share the specific roles", "Yes — share the job families but not the roles", "No — keep it generic"] },
      { key: "hard_to_fill_roles", label: "Which specific roles or titles do you want to disclose?", type: "textarea", placeholder: "e.g. Senior Software Engineers, AI/ML Engineers, Principal Product Managers...", conditional: { key: "hard_to_fill_disclosure", value: "Yes — share the specific roles" } },
      { key: "hard_to_fill_families", label: "Which job families do you want to disclose?", type: "textarea", placeholder: "e.g. Engineering, Product, Data Science...", conditional: { key: "hard_to_fill_disclosure", value: "Yes — share the job families but not the roles" } },
      { key: "geo_approach", label: "What geographic pay approach do you use?", type: "select", options: ["Single rate for all locations", "Anchor city rate", "Location-adjusted by cost of market", "Location-adjusted by cost of living", "Formula-based with multipliers"] },
      { key: "pay_floor", label: "If location-adjusted — do you set a pay floor?", type: "select", options: ["Yes — minimum percentage of benchmark", "No"] },
      { key: "pay_reduction", label: "Do you ever reduce an employee's pay? If so, under what circumstances?", type: "select", options: ["Demotion only", "Relocation to lower market", "Never — we grandfather current pay", "Other"] },
      { key: "pay_reduction_other", label: "Please describe the circumstances under which you reduce pay:", type: "textarea", placeholder: "Describe your policy...", conditional: { key: "pay_reduction", value: "Other" } },
    ]
  },
  {
    id: 5,
    title: "Pay Structure",
    subtitle: "What salary structures do you have in place today?",
    fields: [
      { key: "salary_bands", label: "Do you have formal salary bands or ranges for all roles?", type: "select", options: ["Yes, all roles", "Yes, some roles", "In progress", "No"] },
      { key: "band_structure", label: "What does your band structure look like?", type: "select", options: ["Min/mid/max only", "Broadbands", "Sublevels per band", "Quartile-based", "Other"] },
      { key: "new_hire_placement", label: "Where do you typically hire new employees within the band?", type: "select", options: ["At minimum", "Between minimum and midpoint", "At midpoint", "Above midpoint", "Based on experience"] },
      { key: "band_maximum_policy", label: "What happens when an employee reaches the top of their range?", type: "select", options: ["Eligible for lump sum bonus", "Salary is frozen until promoted", "Other"] },
      { key: "band_maximum_other", label: "Please describe what happens when an employee reaches the top of their range:", type: "textarea", placeholder: "Describe your policy...", conditional: { key: "band_maximum_policy", value: "Other" } },
      { key: "job_levels", label: "Do you have formal job levels or a job architecture?", type: "select", options: ["Yes — company-wide", "Yes — by department", "Informal", "No"] },
      { key: "job_level_criteria", label: "How are job levels determined?", type: "textarea", placeholder: "e.g. scope, impact, complexity, decision-making authority..." },
      { key: "ic_above_manager", label: "Do you allow individual contributors to be paid above their managers?", type: "select", options: ["Yes — at all levels", "Yes — only at senior levels", "No"] },
      { key: "bands_url", label: "If you have a publicly accessible link to your salary bands, paste it here:", type: "text", placeholder: "Optional — https://..." },
      { key: "architecture_url", label: "If you have a publicly accessible link to your job architecture or leveling system, paste it here:", type: "text", placeholder: "Optional — https://..." },
    ]
  },
  {
    id: 6,
    title: "Pay Increases & Performance",
    subtitle: "How does pay increase at your company?",
    fields: [
      { key: "review_frequency", label: "How often do you formally review compensation?", type: "select", options: ["Annually", "Twice per year", "Three times per year", "Ad hoc"] },
      { key: "pay_increase_methods", label: "What are the ways an employee can increase their pay?", type: "checkbox", options: ["Merit", "Promotion", "Market adjustment", "Performance bonus", "Equity refresh", "Tenure increase", "Cost of living adjustment", "Other"] },
      { key: "pay_for_performance", label: "Is base pay tied to individual performance?", type: "select", options: ["Yes — higher performers receive larger increases", "No — pay is tied to level and market, performance affects bonuses/equity only", "Hybrid"] },
      { key: "performance_mechanism", label: "If performance influences pay, how is that handled?", type: "select", options: ["Merit increases only", "Bonus only", "Equity refresh only", "Combination"] },
    ]
  },
  {
    id: 7,
    title: "Fairness & Negotiation",
    subtitle: "Is there any wiggle room in your philosophy?",
    fields: [
      { key: "negotiation_policy", label: "Do you allow salary negotiation during offers or at any other time?", type: "select", options: ["No — formula or band determines pay", "Yes — within a defined range", "Yes — open negotiation"] },
      { key: "internal_equity", label: "How do you think about internal pay equity?", type: "textarea", placeholder: "e.g. We conduct annual pay equity audits and ensure employees in the same role and level are paid consistently..." },
      { key: "pay_equity_analyses", label: "Do you conduct formal pay equity analyses?", type: "select", options: ["Yes — annually", "Yes — at hire", "No", "Planning to"] },
      { key: "pay_transparency_laws", label: "Are there pay transparency laws that apply to your workforce?", type: "select", options: ["Yes", "No", "Unsure"] },
      { key: "exception_handling", label: "How do you handle exceptions or one-off raise or counteroffer requests?", type: "textarea", placeholder: "Optional..." },
    ]
  },
  {
    id: 8,
    title: "Total Rewards",
    subtitle: "How should other rewards factor in with your comp philosophy?",
    fields: [
      { key: "total_rewards", label: "What elements of total rewards do you include beyond base pay?", type: "checkbox", options: ["Equity", "Annual bonus", "Sales commission", "Health benefits", "Retirement", "L&D budget", "Wellness", "PTO", "Parental leave", "Other"] },
      { key: "benefits_detail", label: "Describe your benefits package in detail so we can include the specifics in your philosophy:", type: "textarea", placeholder: "e.g. Medical through Aetna (100% premium covered for employees), dental through Guardian, vision through VSP, 401(k) with 4% match, unlimited PTO, 16 weeks parental leave, $100/month wellness stipend..." },
      { key: "addresses_equity", label: "Do you want to address equity compensation in your philosophy?", type: "select", options: ["Yes", "No"] },
      { key: "aspirational_vision", label: "Do you have an aspirational vision for how your comp program evolves over time?", type: "textarea", placeholder: "Optional..." },
      { key: "bridge_tools", label: "If base salary can't be adjusted at time of offer, what other ways do you use to bridge compensation gaps with candidates?", type: "checkbox", options: ["Sign-on bonus", "One-time spot bonus", "Accelerated equity vesting", "Additional PTO", "Relocation assistance", "None", "Other"], conditional: { key: "negotiation_policy", value: "No — formula or band determines pay" } },
      { key: "clawback", label: "If you offer sign-on bonuses, do you include a clawback provision if the employee leaves within a set period?", type: "select", options: ["Yes", "No", "Sometimes, depending on the amount"], conditional: { key: "negotiation_policy", value: "No — formula or band determines pay" } },
      { key: "bridge_tool_disclosure", label: "Should bridge compensation tools be disclosed in your employee-facing comp philosophy?", type: "select", options: ["Yes", "No", "Keep language generic, stating we allow some workarounds"], conditional: { key: "negotiation_policy", value: "No — formula or band determines pay" } },
    ]
  },
  {
    id: 9,
    title: "Tone & Context",
    subtitle: "Shapes the language and how you want your employees to feel when reading your comp philosophy.",
    fields: [
      { key: "communication_style", label: "How would you describe your company's communication style?", type: "select", options: ["Formal", "Conversational", "Direct", "Warm and human"] },
      { key: "philosophy_audience", label: "Is this philosophy primarily for existing employees, new candidates, or both?", type: "select", options: ["Existing employees", "New candidates", "Both"] },
      { key: "pain_points", label: "Is there anything specific that has been a pain point or source of confusion about compensation at your company that you want this philosophy to address?", type: "textarea", placeholder: "Optional but useful..." },
    ]
  }
];

function buildUserPrompt(formData) {
  return `PART 6: User Inputs

Company name: ${formData.company_name || "Not provided"}
Industry: ${formData.industry || "Not provided"}
Headcount: ${formData.headcount || "Not provided"}
Stage: ${formData.stage || "Not provided"}
Cash flow positive: ${formData.cash_flow_positive || "Not provided"}
Work model: ${formData.work_model || "Not provided"}
Employee locations: ${formData.employee_locations || "Not provided"}
Employee cities: ${formData.employee_cities || "Not provided"}
Org structure: ${formData.org_structure || "Not provided"}
Anticipate org structure changes: ${formData.org_structure_changes || "Not provided"}

Compensation program goals: ${formData.comp_program_goals || "Not provided"}
Guiding principles: ${formData.guiding_principles || "Not provided"}
Personal worth approach: ${formData.personal_worth_approach || "Not provided"}
Personal worth framing (additional context): ${formData.personal_worth_framing || "Not provided"}

Uses formal benchmarking data: ${formData.uses_benchmarking || "Not provided"}
Survey sources: ${Array.isArray(formData.survey_sources) ? formData.survey_sources.join(", ") : formData.survey_sources || "Not provided"}
Survey source weighting: ${formData.survey_source_weighting || "Not provided"}
Discloses data sources to employees: ${formData.discloses_sources || "Not provided"}
Addresses employee-facing sources: ${formData.employee_facing_sources || "Not provided"}
Competitor companies filtered for: ${formData.competitor_companies || "Not provided"}
Benchmarking data filters beyond company/location: ${Array.isArray(formData.benchmarking_filters) ? formData.benchmarking_filters.join(", ") : formData.benchmarking_filters || "Not provided"}

Base salary market positioning: ${formData.base_positioning || "Not provided"}
Base salary percentile target: ${formData.percentile_target || "Not provided"}
Percentile differs for equity or total cash: ${formData.percentile_differs || "Not provided"}
Differentiates for hard-to-fill roles: ${formData.hard_to_fill || "Not provided"}
Discloses hard-to-fill roles publicly: ${formData.hard_to_fill_disclosure || "Not provided"}
Hard-to-fill specific roles disclosed: ${formData.hard_to_fill_roles || "Not provided"}
Hard-to-fill job families disclosed: ${formData.hard_to_fill_families || "Not provided"}
Geographic pay approach: ${formData.geo_approach || "Not provided"}
Pay floor if location-adjusted: ${formData.pay_floor || "Not provided"}
Pay reduction circumstances: ${formData.pay_reduction || "Not provided"}
Pay reduction detail (if other): ${formData.pay_reduction_other || "Not provided"}

Formal salary bands exist: ${formData.salary_bands || "Not provided"}
Band structure type: ${formData.band_structure || "Not provided"}
New hire placement in band: ${formData.new_hire_placement || "Not provided"}
Band maximum policy: ${formData.band_maximum_policy || "Not provided"}
Band maximum detail (if other): ${formData.band_maximum_other || "Not provided"}
Job levels or architecture exists: ${formData.job_levels || "Not provided"}
How job levels are determined: ${formData.job_level_criteria || "Not provided"}
ICs paid above managers: ${formData.ic_above_manager || "Not provided"}
Salary band URL: ${formData.bands_url || "Not provided"}
Job architecture URL: ${formData.architecture_url || "Not provided"}

Compensation review frequency: ${formData.review_frequency || "Not provided"}
Ways pay can increase: ${Array.isArray(formData.pay_increase_methods) ? formData.pay_increase_methods.join(", ") : formData.pay_increase_methods || "Not provided"}
Base pay tied to performance: ${formData.pay_for_performance || "Not provided"}
How performance influences pay: ${formData.performance_mechanism || "Not provided"}

Negotiation policy: ${formData.negotiation_policy || "Not provided"}
Internal pay equity approach: ${formData.internal_equity || "Not provided"}
Formal pay equity analyses: ${formData.pay_equity_analyses || "Not provided"}
Pay transparency laws applicable: ${formData.pay_transparency_laws || "Not provided"}
Exception and counteroffer handling: ${formData.exception_handling || "Not provided"}

Total rewards elements beyond base: ${Array.isArray(formData.total_rewards) ? formData.total_rewards.join(", ") : formData.total_rewards || "Not provided"}
Benefits detail: ${formData.benefits_detail || "Not provided"}
Addresses equity in philosophy: ${formData.addresses_equity || "Not provided"}
Aspirational vision for comp program: ${formData.aspirational_vision || "Not provided"}
Bridge tools if salary can't be adjusted: ${Array.isArray(formData.bridge_tools) ? formData.bridge_tools.join(", ") : formData.bridge_tools || "Not provided"}
Sign-on bonus clawback provision: ${formData.clawback || "Not provided"}
Bridge tool disclosure preference: ${formData.bridge_tool_disclosure || "Not provided"}

Communication style: ${formData.communication_style || "Not provided"}
Philosophy audience: ${formData.philosophy_audience || "Not provided"}
Pain points or confusion to address: ${formData.pain_points || "Not provided"}

Now generate the complete compensation philosophy document following the output structure in Part 3. Do not include any meta-commentary or preamble — begin directly with the Opener section.`;
}

export default function CompPhilosophyGenerator() {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const totalSections = sections.length;
  const section = sections[currentSection];
  const progress = ((currentSection) / totalSections) * 100;

  function isFieldVisible(field) {
    if (!field.conditional) return true;
    return formData[field.conditional.key] === field.conditional.value;
  }

  function handleChange(key, value) {
    setFormData(prev => ({ ...prev, [key]: value }));
  }

  function handleCheckbox(key, option, checked) {
    setFormData(prev => {
      const current = Array.isArray(prev[key]) ? prev[key] : [];
      if (checked) return { ...prev, [key]: [...current, option] };
      return { ...prev, [key]: current.filter(v => v !== option) };
    });
  }

  function handleNext() {
    if (currentSection < totalSections - 1) setCurrentSection(s => s + 1);
  }

  function handleBack() {
    if (currentSection > 0) setCurrentSection(s => s - 1);
  }

  async function handleGenerate() {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const userPrompt = buildUserPrompt(formData);
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 4000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: userPrompt }]
        })
      });
      const data = await response.json();
      if (data.content && data.content[0]) {
        setOutput(data.content[0].text);
        setCurrentSection(totalSections);
      } else {
        setError("Something went wrong generating your philosophy. Please try again.");
      }
    } catch (e) {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleStartOver() {
    setFormData({});
    setOutput("");
    setError("");
    setCurrentSection(0);
  }

  function formatOutput(text) {
    const baseStyle = {
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontSize: "15px",
      lineHeight: "1.75",
      color: "#2d2d2d",
    };
    // Normalize line endings and trim trailing whitespace per line
    const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n").map(l => l.trimEnd());
    return lines.map((line, i) => {
      const trimmed = line.trim();
      // Section headers: **Title**
      if (/^\*\*[^*]+\*\*$/.test(trimmed)) {
        return <h2 key={i} style={{ ...baseStyle, fontSize: "18px", fontWeight: "700", color: "#1a1a2e", marginTop: "32px", marginBottom: "10px", fontFamily: "Georgia, serif" }}>{trimmed.replace(/\*\*/g, "")}</h2>;
      }
      // Empty lines
      if (trimmed === "") return <div key={i} style={{ height: "10px" }} />;
      // Horizontal rule
      if (trimmed === "---") return <hr key={i} style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "24px 0" }} />;
      // Lines with inline bold — split and render
      if (trimmed.includes("**")) {
        const parts = trimmed.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i} style={{ ...baseStyle, marginBottom: "14px" }}>
            {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ fontWeight: "600", color: "#1a1a2e" }}>{part}</strong> : part)}
          </p>
        );
      }
      // Normal prose
      return <p key={i} style={{ ...baseStyle, marginBottom: "14px" }}>{trimmed}</p>;
    });
  }

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      padding: "0",
    },
    header: {
      background: "#1a1a2e",
      padding: "20px 32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    headerTitle: {
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "600",
      letterSpacing: "0.02em",
    },
    headerSub: {
      color: "#8892b0",
      fontSize: "12px",
      marginTop: "2px",
    },
    badge: {
      background: "#4f46e5",
      color: "white",
      padding: "4px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: "600",
      letterSpacing: "0.05em",
    },
    progressBar: {
      height: "3px",
      background: "#e2e8f0",
      position: "relative",
    },
    progressFill: {
      height: "100%",
      background: "linear-gradient(90deg, #4f46e5, #7c3aed)",
      transition: "width 0.4s ease",
      width: `${progress}%`,
    },
    main: {
      maxWidth: "720px",
      margin: "0 auto",
      padding: "48px 24px",
      textAlign: "left",
    },
    sectionBadge: {
      display: "inline-block",
      background: "#eef2ff",
      color: "#4f46e5",
      padding: "4px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
      marginBottom: "12px",
      letterSpacing: "0.05em",
      textAlign: "left",
    },
    sectionTitle: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#1a1a2e",
      marginBottom: "6px",
      fontFamily: "Georgia, serif",
      textAlign: "left",
    },
    sectionSubtitle: {
      color: "#64748b",
      fontSize: "15px",
      marginBottom: "36px",
      textAlign: "left",
    },
    card: {
      background: "white",
      borderRadius: "12px",
      padding: "32px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
      marginBottom: "16px",
    },
    fieldLabel: {
      display: "block",
      fontSize: "14px",
      fontWeight: "600",
      color: "#374151",
      marginBottom: "8px",
      lineHeight: "1.4",
      textAlign: "left",
    },
    input: {
      width: "100%",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      fontSize: "14px",
      color: "#1f2937",
      background: "#fafafa",
      boxSizing: "border-box",
      outline: "none",
      transition: "border-color 0.2s",
    },
    textarea: {
      width: "100%",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      fontSize: "14px",
      color: "#1f2937",
      background: "#fafafa",
      boxSizing: "border-box",
      outline: "none",
      minHeight: "100px",
      resize: "vertical",
      lineHeight: "1.6",
    },
    select: {
      width: "100%",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      fontSize: "14px",
      color: "#1f2937",
      background: "#fafafa",
      boxSizing: "border-box",
      outline: "none",
      cursor: "pointer",
    },
    checkboxGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "8px",
      marginTop: "4px",
    },
    checkboxItem: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 12px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      cursor: "pointer",
      background: "#fafafa",
      fontSize: "13px",
      color: "#374151",
      transition: "all 0.15s",
    },
    navRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "32px",
    },
    backBtn: {
      padding: "10px 24px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      background: "white",
      color: "#374151",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
    },
    nextBtn: {
      padding: "10px 28px",
      borderRadius: "8px",
      border: "none",
      background: "#1a1a2e",
      color: "white",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
    },
    generateBtn: {
      padding: "12px 32px",
      borderRadius: "8px",
      border: "none",
      background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
      color: "white",
      fontSize: "15px",
      fontWeight: "700",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    outputSection: {
      maxWidth: "720px",
      margin: "0 auto",
      padding: "48px 24px",
    },
    outputCard: {
      background: "white",
      borderRadius: "12px",
      padding: "48px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
    },
    outputActions: {
      display: "flex",
      gap: "12px",
      marginBottom: "32px",
      paddingBottom: "24px",
      borderBottom: "1px solid #f1f5f9",
    },
    copyBtn: {
      padding: "8px 20px",
      borderRadius: "8px",
      border: "1.5px solid #4f46e5",
      background: "white",
      color: "#4f46e5",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
    },
    restartBtn: {
      padding: "8px 20px",
      borderRadius: "8px",
      border: "1.5px solid #e5e7eb",
      background: "white",
      color: "#64748b",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
    },
    loadingWrap: {
      textAlign: "center",
      padding: "80px 24px",
    },
    spinner: {
      width: "40px",
      height: "40px",
      border: "3px solid #e2e8f0",
      borderTop: "3px solid #4f46e5",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
      margin: "0 auto 20px",
    },
    stepCounter: {
      color: "#94a3b8",
      fontSize: "13px",
    }
  };

  // Output view
  if (currentSection === totalSections && output) {
    return (
      <div style={styles.container}>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div style={styles.header}>
          <div>
            <div style={styles.headerTitle}>Compensation Philosophy Generator</div>
            <div style={styles.headerSub}>Your document is ready</div>
          </div>
          <span style={styles.badge}>COMPLETE</span>
        </div>
        <div style={styles.outputSection}>
          <div style={{ marginBottom: "8px" }}>
            <span style={styles.sectionBadge}>GENERATED OUTPUT</span>
          </div>
          <h1 style={styles.sectionTitle}>Your Compensation Philosophy</h1>
          <p style={styles.sectionSubtitle}>Review, copy, and refine with your leadership team.</p>
          <div style={styles.outputCard}>
            <div style={styles.outputActions}>
              <button style={styles.copyBtn} onClick={handleCopy}>{copied ? "Copied!" : "Copy to clipboard"}</button>
              <button style={styles.restartBtn} onClick={handleStartOver}>Start over</button>
            </div>
            <div>{formatOutput(output)}</div>
          </div>
        </div>
      </div>
    );
  }

  // Loading view
  if (loading) {
    return (
      <div style={styles.container}>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div style={styles.header}>
          <div>
            <div style={styles.headerTitle}>Compensation Philosophy Generator</div>
            <div style={styles.headerSub}>Generating your document...</div>
          </div>
        </div>
        <div style={styles.loadingWrap}>
          <div style={styles.spinner} />
          <p style={{ color: "#64748b", fontSize: "15px", fontWeight: "500" }}>Building your compensation philosophy...</p>
          <p style={{ color: "#94a3b8", fontSize: "13px", marginTop: "8px" }}>This usually takes 20–40 seconds</p>
        </div>
      </div>
    );
  }

  const visibleFields = section.fields.filter(isFieldVisible);

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input:focus, textarea:focus, select:focus { border-color: #4f46e5 !important; box-shadow: 0 0 0 3px rgba(79,70,229,0.08); }
        .checkbox-item:hover { border-color: #4f46e5 !important; background: #f5f3ff !important; }
        .checkbox-checked { border-color: #4f46e5 !important; background: #eef2ff !important; }
      `}</style>

      <div style={styles.header}>
        <div>
          <div style={styles.headerTitle}>Compensation Philosophy Generator</div>
          <div style={styles.headerSub}>Built by Spenser Warren · Compensation Builder & Translator</div>
        </div>
        <span style={styles.stepCounter}>Section {currentSection + 1} of {totalSections}</span>
      </div>

      <div style={styles.progressBar}>
        <div style={styles.progressFill} />
      </div>

      <div style={styles.main}>
        <span style={styles.sectionBadge}>SECTION {section.id} OF {totalSections}</span>
        <h1 style={styles.sectionTitle}>{section.title}</h1>
        <p style={styles.sectionSubtitle}>{section.subtitle}</p>

        <div style={styles.card}>
          {visibleFields.map((field, idx) => (
            <div key={field.key} style={{ marginBottom: idx < visibleFields.length - 1 ? "24px" : "0" }}>
              <label style={styles.fieldLabel}>{field.label}</label>

              {field.type === "text" && (
                <input
                  style={styles.input}
                  type="text"
                  placeholder={field.placeholder || ""}
                  value={formData[field.key] || ""}
                  onChange={e => handleChange(field.key, e.target.value)}
                />
              )}

              {field.type === "textarea" && (
                <textarea
                  style={styles.textarea}
                  placeholder={field.placeholder || ""}
                  value={formData[field.key] || ""}
                  onChange={e => handleChange(field.key, e.target.value)}
                />
              )}

              {field.type === "select" && (
                <select
                  style={styles.select}
                  value={formData[field.key] || ""}
                  onChange={e => handleChange(field.key, e.target.value)}
                >
                  <option value="">Select an option...</option>
                  {field.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              )}

              {field.type === "select_conditional" && (() => {
                const dependsOnValue = formData[field.dependsOn];
                const opts = dependsOnValue && field.conditionalOptions[dependsOnValue]
                  ? field.conditionalOptions[dependsOnValue]
                  : [];
                if (!dependsOnValue) return (
                  <p style={{ fontSize: "13px", color: "#94a3b8", fontStyle: "italic", marginTop: "4px" }}>
                    Please answer the question above first.
                  </p>
                );
                return (
                  <select
                    style={styles.select}
                    value={formData[field.key] || ""}
                    onChange={e => handleChange(field.key, e.target.value)}
                  >
                    <option value="">Select a percentile...</option>
                    {opts.map(opt => (
                      <option key={opt} value={opt}>{opt} percentile</option>
                    ))}
                  </select>
                );
              })()}

              {field.type === "checkbox" && (
                <div style={styles.checkboxGrid}>
                  {field.options.map(opt => {
                    const checked = Array.isArray(formData[field.key]) && formData[field.key].includes(opt);
                    return (
                      <div
                        key={opt}
                        className={`checkbox-item ${checked ? "checkbox-checked" : ""}`}
                        style={{ ...styles.checkboxItem, ...(checked ? { borderColor: "#4f46e5", background: "#eef2ff" } : {}) }}
                        onClick={() => handleCheckbox(field.key, opt, !checked)}
                      >
                        <div style={{ width: "16px", height: "16px", borderRadius: "4px", border: `2px solid ${checked ? "#4f46e5" : "#d1d5db"}`, background: checked ? "#4f46e5" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          {checked && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                        </div>
                        {opt}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "12px 16px", color: "#dc2626", fontSize: "14px", marginBottom: "16px" }}>
            {error}
          </div>
        )}

        <div style={styles.navRow}>
          <button
            style={{ ...styles.backBtn, visibility: currentSection === 0 ? "hidden" : "visible" }}
            onClick={handleBack}
          >
            ← Back
          </button>

          {currentSection < totalSections - 1 ? (
            <button style={styles.nextBtn} onClick={handleNext}>
              Next →
            </button>
          ) : (
            <button style={styles.generateBtn} onClick={handleGenerate}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1v14M1 8h14" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
              Generate Philosophy
            </button>
          )}
        </div>
      </div>
    </div>
  );
}