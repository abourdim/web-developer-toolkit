/**
 * The Prompt Field Guide — Workshop DIY v1.0
 * 24 prompts for web developers · 6 categories · Interactive builder
 * Full Workshop-DIY template features included
 */

const $ = id => document.getElementById(id);
const APP_VERSION = '1.0';
const LIGHT_THEMES = ['riad', 'medina'];

const LOGO_SVG = `<svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:44px;height:44px">
<rect x="4" y="4" width="52" height="52" rx="12" stroke="currentColor" stroke-width="2.5" fill="none"/>
<path d="M15 20h18M15 30h12M15 40h15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
<path d="M38 18l4 4-4 4M42 32l-4 4 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

/* ═══════════════════════════════════════════════════════════════════
   PROMPT DATA — 24 prompts, 6 categories
   ═══════════════════════════════════════════════════════════════════ */

const PROMPTS = [
// ══════ 1. DEBUGGING (4 prompts) ══════
{
  cat: 'debug', tier: 's',
  title: 'The Rubber Duck Debugger',
  principle: 'Give the AI a clear gap to close',
  prompt: `I have a bug. Here's what I expected:\n[expected behavior]\n\nHere's what actually happens:\n[actual behavior]\n\nRelevant code:\n\`\`\`[language]\n[paste code]\n\`\`\`\n\nEnvironment: [language/framework/version]\n\nWalk me through what this code does line by line, then identify where behavior diverges from my expectation.`,
  why: `This works because it forces the model into a systematic trace instead of pattern-matching on the error message. By separating expected vs. actual, you give the AI a clear "delta" to investigate. The line-by-line walkthrough catches logic errors that a surface scan misses.`,
  before: `Fix this bug in my code:\n[paste code]`,
  after: `I expected [X] but got [Y]. Walk through line by line, then identify the divergence.`,
},
{
  cat: 'debug', tier: 'a',
  title: 'The Stack Trace Interpreter',
  principle: 'Translate machine output to human insight',
  prompt: `Explain this error in plain English, then give me the fix.\n\nStack trace:\n\`\`\`\n[paste full stack trace]\n\`\`\`\n\nMy code at the error location:\n\`\`\`[language]\n[relevant code]\n\`\`\`\n\nWhat I was trying to do: [context]\n\nGive me: 1) What went wrong in plain English, 2) The root cause, 3) The fix with code, 4) How to prevent this class of error.`,
  why: `Stack traces are information-dense but read bottom-to-top, mix library internals with your code, and use jargon. Asking for "plain English" + context forces the model to decode the trace AND map it to your intent. The 4-part structure ensures you get prevention, not just a band-aid.`,
  before: `What does this error mean?\n[paste error]`,
  after: `Explain in plain English, show root cause, give fix, and explain prevention.`,
},
{
  cat: 'debug', tier: 'a',
  title: 'The CSS Detective',
  principle: 'Constrain the search space',
  prompt: `I have a CSS layout issue.\n\nExpected layout: [describe or sketch]\nActual result: [what's broken — overflow, misalignment, etc.]\n\nBrowser: [Chrome/Firefox/Safari + version]\nViewport: [desktop/mobile/specific breakpoint]\n\nHTML structure:\n\`\`\`html\n[simplified HTML]\n\`\`\`\n\nCSS:\n\`\`\`css\n[relevant CSS]\n\`\`\`\n\nDiagnose the issue. For each problem: explain WHY it happens (box model, stacking context, specificity, etc.) and give the minimal fix.`,
  why: `CSS bugs are hard because the root cause is often far from the symptom. By specifying browser, viewport, and expected vs. actual, you eliminate 80% of guesswork. Asking for "WHY it happens" gets you the mental model, not just a fix you'll forget.`,
  before: `My CSS isn't working. Here's my code.`,
  after: `Expected [X], getting [Y] in Chrome at 768px. Diagnose WHY and give minimal fix.`,
},
{
  cat: 'debug', tier: 'b',
  title: 'The Console Log Strategist',
  principle: 'Turn the AI into a debugging partner',
  prompt: `I need to debug [describe the issue] in my [framework] app.\n\nInstead of fixing it directly, create a debugging strategy:\n1. Where should I place console.log/breakpoints?\n2. What values should I inspect at each point?\n3. What's your hypothesis for the cause?\n4. What would confirm or rule out each hypothesis?\n\nCode:\n\`\`\`[language]\n[paste code]\n\`\`\``,
  why: `This teaches you to debug, not just fixes the bug. By asking for a strategy rather than a solution, you get a transferable skill. The hypothesis-testing structure mirrors how expert developers actually debug — form a theory, test it, narrow down.`,
  before: `Debug this for me.`,
  after: `Don't fix it — give me a debugging strategy with hypotheses and what to inspect.`,
},

// ══════ 2. CODE REVIEW (4 prompts) ══════
{
  cat: 'review', tier: 's',
  title: 'The Senior Dev Review',
  principle: 'Assign a role with specific review dimensions',
  prompt: `Act as a senior web developer doing a code review. Review this code across these dimensions:\n\n1. **Bugs** — logic errors, edge cases, off-by-one\n2. **Security** — XSS, injection, auth issues, exposed secrets\n3. **Performance** — unnecessary renders, N+1 queries, memory leaks\n4. **Readability** — naming, structure, comments, DRY\n5. **Accessibility** — ARIA, keyboard nav, screen readers\n6. **Browser compat** — does this work in [target browsers]?\n\nFor each issue: severity (critical/warning/suggestion), line reference, explanation, and fix.\n\n\`\`\`[language]\n[paste code]\n\`\`\``,
  why: `Without dimensions, AI reviews are shallow — they catch naming issues but miss security holes. The 6-dimension checklist forces systematic coverage. Severity levels prevent you from wasting time on nitpicks when there's a critical bug. Line references make issues actionable.`,
  before: `Review my code:\n[paste code]`,
  after: `Review across 6 dimensions. For each issue: severity, line ref, explanation, fix.`,
},
{
  cat: 'review', tier: 'a',
  title: 'The Security Audit',
  principle: 'Narrow scope for deeper results',
  prompt: `Perform a security audit on this web application code. Check for:\n\n- XSS vulnerabilities (stored, reflected, DOM-based)\n- SQL/NoSQL injection\n- CSRF vulnerabilities\n- Authentication/authorization flaws\n- Insecure data handling (PII exposure, hardcoded secrets)\n- Insecure dependencies\n- Missing input validation\n- Insecure HTTP headers\n\nFor each finding:\n- Risk level (critical/high/medium/low)\n- Attack scenario (how an attacker would exploit it)\n- Fix with code example\n- OWASP reference if applicable\n\n\`\`\`[language]\n[paste code]\n\`\`\``,
  why: `General reviews skim security. A dedicated security audit with an explicit checklist forces deep inspection. Attack scenarios prove the vulnerability is real, not theoretical. OWASP references connect to industry standards for credibility.`,
  before: `Is this code secure?`,
  after: `Security audit: XSS, injection, CSRF, auth, secrets. Attack scenario + OWASP ref for each.`,
},
{
  cat: 'review', tier: 'a',
  title: 'The Performance Profiler',
  principle: 'Quantify the impact',
  prompt: `Analyze this code for performance issues. For each problem:\n\n1. What's slow and why (with Big-O if relevant)\n2. Estimated impact (milliseconds, memory, bundle size)\n3. Optimized version with code\n4. Tradeoffs of the optimization\n\nContext: This runs [frequency — on every render / once on load / on user action]\nScale: [number of items/users/requests]\n\n\`\`\`[language]\n[paste code]\n\`\`\``,
  why: `"Make it faster" is useless without context. A loop that runs once doesn't need optimization. By specifying frequency and scale, you get relevant advice. Asking for tradeoffs prevents premature optimization — sometimes the "slow" version is correct.`,
  before: `Optimize this code.`,
  after: `Analyze perf with Big-O, estimated impact, tradeoffs. Context: runs [frequency] at [scale].`,
},
{
  cat: 'review', tier: 'b',
  title: 'The Accessibility Checker',
  principle: 'Test against real user scenarios',
  prompt: `Audit this HTML/CSS/JS for accessibility issues.\n\nTest against these user scenarios:\n1. Screen reader user (NVDA/VoiceOver)\n2. Keyboard-only navigation (no mouse)\n3. User with color blindness\n4. User on 400% zoom\n5. User with motion sensitivity\n\nFor each issue: WCAG level (A/AA/AAA), before/after code, and which user group it affects.\n\n\`\`\`html\n[paste code]\n\`\`\``,
  why: `Abstract a11y advice ("add ARIA labels") doesn't stick. User scenarios make violations concrete — "a blind user can't navigate your dropdown because it lacks role=listbox." WCAG levels help you prioritize (A is legal requirement, AAA is aspirational).`,
  before: `Check accessibility.`,
  after: `Audit against 5 real user scenarios. WCAG level + before/after for each issue.`,
},

// ══════ 3. WRITING CODE (4 prompts) ══════
{
  cat: 'write', tier: 's',
  title: 'The Spec-Driven Generator',
  principle: 'Specification in, implementation out',
  prompt: `Build a [component/function/module] with these exact specs:\n\n**Purpose:** [what it does]\n**Inputs:** [parameters with types]\n**Output:** [return value with type]\n**Edge cases:** [empty input, null, overflow, etc.]\n**Constraints:** [no external deps / must work in IE11 / must be < 50 lines]\n**Style:** [functional / OOP / hooks-based]\n\nInclude:\n- JSDoc/TSDoc comments\n- Input validation\n- Error handling\n- 3 usage examples\n- Unit test suggestions`,
  why: `Vague prompts get vague code. A spec eliminates ambiguity — the AI knows exactly what to build, including edge cases it would otherwise ignore. Constraints prevent over-engineering. Usage examples verify the output matches your mental model before you even run it.`,
  before: `Write a function that sorts users.`,
  after: `Build a sort function: inputs [User[], key, order], handles empty/null, functional style, with JSDoc and 3 examples.`,
},
{
  cat: 'write', tier: 's',
  title: 'The Language Translator',
  principle: 'Preserve intent, not syntax',
  prompt: `Convert this [source language] code to [target language].\n\nSource:\n\`\`\`[source language]\n[paste code]\n\`\`\`\n\nRequirements:\n- Use idiomatic [target language] patterns (not a line-by-line translation)\n- Preserve all business logic and edge case handling\n- Use [target framework]'s conventions for [routing/state/etc.]\n- Add comments where the approach differs significantly\n- Flag any features that don't have a direct equivalent\n\nShow the converted code, then list every behavioral difference between the two versions.`,
  why: `Naive translation produces "Python written in JavaScript syntax." Asking for idiomatic code with framework conventions gets real, usable output. The behavioral difference list catches subtle bugs — like Python's truthy/falsy rules vs. JavaScript's.`,
  before: `Convert this Python to JavaScript.`,
  after: `Convert to idiomatic JS, use framework conventions, flag missing equivalents, list behavioral differences.`,
},
{
  cat: 'write', tier: 'a',
  title: 'The Component Blueprint',
  principle: 'Design before implementation',
  prompt: `Design and implement a [React/Vue/Svelte] component:\n\n**Component:** [name and purpose]\n**Props:** [list with types and defaults]\n**State:** [internal state needed]\n**Events:** [callbacks/emits]\n**Slots/Children:** [composition API]\n\nBehavior:\n- [user story 1]\n- [user story 2]\n- [responsive behavior]\n- [loading/error/empty states]\n\nStyling: [Tailwind / CSS modules / styled-components]\nAccessibility: WCAG AA minimum\n\nProvide: component code, usage example, and Storybook story.`,
  why: `Components built without specs become messy — missing states, no error handling, hardcoded styles. The props/state/events structure mirrors how component libraries are designed. User stories ground the implementation in real usage. Storybook stories give you instant documentation.`,
  before: `Write a React dropdown component.`,
  after: `Design dropdown: props [options, value, onChange], states [open, loading, error, empty], WCAG AA, with Storybook story.`,
},
{
  cat: 'write', tier: 'b',
  title: 'The API Endpoint Writer',
  principle: 'Contract-first development',
  prompt: `Write a [Express/Fastify/Hono] API endpoint:\n\n**Route:** [METHOD /path]\n**Auth:** [none / JWT / API key]\n**Request body:**\n\`\`\`json\n[schema]\n\`\`\`\n**Response (success):**\n\`\`\`json\n[schema]\n\`\`\`\n**Response (error):** [error format]\n**Validation:** [rules per field]\n**Rate limit:** [requests/window]\n\nInclude: input validation, error handling, SQL injection prevention, and a curl example.`,
  why: `API endpoints written without a contract drift from what the frontend expects. By defining request/response schemas upfront, you get an endpoint that matches its documentation. The curl example is immediately testable — no Postman setup needed.`,
  before: `Write a POST endpoint for users.`,
  after: `POST /users with JSON schema, JWT auth, validation rules, rate limit, error format, and curl example.`,
},

// ══════ 4. REFACTORING (4 prompts) ══════
{
  cat: 'refactor', tier: 's',
  title: 'The Legacy Code Modernizer',
  principle: 'Incremental migration with safety nets',
  prompt: `Modernize this legacy code step by step.\n\nCurrent code:\n\`\`\`[language]\n[paste legacy code]\n\`\`\`\n\nTarget: Modern [ES2024 / TypeScript / React 18 / etc.]\n\nRules:\n1. Each step must be independently deployable\n2. No step should change external behavior\n3. Show the diff for each step\n4. Flag any step where behavior MIGHT change\n5. Add tests that would catch regressions\n\nStart with the lowest-risk, highest-impact changes first.`,
  why: `Big-bang rewrites fail. Step-by-step refactoring with "independently deployable" constraint means you can ship after each step and roll back if something breaks. "Lowest-risk, highest-impact first" gives you quick wins that justify the effort to your team.`,
  before: `Rewrite this in modern JavaScript.`,
  after: `Modernize step by step. Each step: independently deployable, no behavior change, show diff, add regression tests.`,
},
{
  cat: 'refactor', tier: 'a',
  title: 'The DRY Extractor',
  principle: 'Name the pattern before extracting it',
  prompt: `Identify repeated patterns in this codebase and extract them.\n\n\`\`\`[language]\n[paste code with repetition]\n\`\`\`\n\nFor each pattern found:\n1. Name it (what abstraction does it represent?)\n2. How many times it's repeated\n3. The extracted function/component/utility\n4. All call sites updated to use it\n5. What you would NOT extract (and why — sometimes repetition is better than the wrong abstraction)`,
  why: `"Remove duplication" is the most misapplied advice in programming. Not all repetition is bad — sometimes two similar functions will diverge later. Point 5 forces the AI to think about WHEN not to DRY, which is the hard part. Naming the pattern first prevents wrong abstractions.`,
  before: `Remove duplicate code.`,
  after: `Name each pattern, extract with all call sites, and flag what should NOT be extracted.`,
},
{
  cat: 'refactor', tier: 'a',
  title: 'The Type Safety Converter',
  principle: 'Types as documentation and guardrails',
  prompt: `Add TypeScript types to this JavaScript code.\n\n\`\`\`javascript\n[paste JS code]\n\`\`\`\n\nRequirements:\n- Infer types from usage (don't use \`any\`)\n- Create interfaces for all data shapes\n- Use union types for state machines\n- Use generics where the code is polymorphic\n- Add JSDoc comments on every exported type\n- Flag any places where the JS code has implicit type coercion bugs\n\nShow the typed version, then list all bugs that the types revealed.`,
  why: `Adding types isn't just about TypeScript — it's about finding bugs. Implicit coercion ('' == false, null + 1) causes real production issues. By asking the AI to "flag coercion bugs," you get a free audit on top of the type conversion.`,
  before: `Convert this to TypeScript.`,
  after: `Add types: no \`any\`, interfaces for data shapes, generics where polymorphic, flag all coercion bugs.`,
},
{
  cat: 'refactor', tier: 'b',
  title: 'The Complexity Reducer',
  principle: 'Measure before you cut',
  prompt: `Reduce the complexity of this function.\n\n\`\`\`[language]\n[paste complex function]\n\`\`\`\n\nAnalysis:\n1. Current cyclomatic complexity (count branches)\n2. Nesting depth\n3. Number of responsibilities\n\nRefactored version using:\n- Early returns (guard clauses)\n- Extract method for each responsibility\n- Replace conditionals with polymorphism/lookup tables where appropriate\n- Replace nested callbacks with async/await\n\nShow complexity score before and after.`,
  why: `"Simplify this" is subjective. Cyclomatic complexity is measurable. Showing before/after scores proves the refactoring actually reduced complexity. The specific techniques (guard clauses, extract method) guide the AI toward proven patterns rather than arbitrary restructuring.`,
  before: `This function is too complex. Simplify it.`,
  after: `Measure cyclomatic complexity, then reduce using guard clauses + extract method. Show score before/after.`,
},

// ══════ 5. ARCHITECTURE (4 prompts) ══════
{
  cat: 'arch', tier: 's',
  title: 'The System Design Architect',
  principle: 'Constraints drive good architecture',
  prompt: `Design the architecture for: [project description]\n\nConstraints:\n- Users: [expected scale]\n- Budget: [infra budget/month]\n- Team: [team size and skill level]\n- Timeline: [deadline]\n- Must integrate with: [existing systems]\n\nProvide:\n1. High-level architecture diagram (describe in text)\n2. Tech stack with justification for EACH choice\n3. Data model (entities + relationships)\n4. API design (key endpoints)\n5. What you'd build first (MVP scope)\n6. What you'd explicitly NOT build yet (and why)\n7. The 3 biggest risks and mitigation strategies`,
  why: `Architecture without constraints is fantasy. Budget, team size, and timeline are the real determinants — not which framework is "best." Point 6 (what NOT to build) is crucial — it prevents scope creep. Risks + mitigations show the AI has thought adversarially.`,
  before: `Design an architecture for a social media app.`,
  after: `Design for 10K users, $200/mo budget, 2 devs, 3-month deadline. Include what NOT to build and top 3 risks.`,
},
{
  cat: 'arch', tier: 'a',
  title: 'The Database Schema Designer',
  principle: 'Model the domain, not the UI',
  prompt: `Design a database schema for: [domain description]\n\nEntities I know about:\n- [entity 1 with known fields]\n- [entity 2 with known fields]\n\nRequirements:\n- Database: [PostgreSQL / MongoDB / etc.]\n- Must support: [key queries / reports]\n- Scale: [number of records / growth rate]\n\nProvide:\n1. Entity-Relationship diagram (text format)\n2. SQL CREATE TABLE statements (or equivalent)\n3. Indexes for the key queries\n4. Explain every normalization decision\n5. Show the 3 most complex queries and how the schema handles them\n6. Migration strategy if starting from [current schema]`,
  why: `Schemas designed around the UI break when the UI changes. "Model the domain" produces stable schemas. Explaining normalization decisions forces the AI to justify 3NF vs. denormalization. Showing complex queries proves the schema actually works for your access patterns.`,
  before: `Create a database for my app.`,
  after: `Design schema for [domain]. Justify normalization. Show 3 complex queries. Include indexes and migration.`,
},
{
  cat: 'arch', tier: 'a',
  title: 'The API Contract Designer',
  principle: 'Design the interface before the implementation',
  prompt: `Design a REST/GraphQL API for: [feature/product]\n\nConsumers: [web app / mobile app / third-party]\nAuth: [strategy]\n\nFor each endpoint/query:\n1. Route + method (or query/mutation name)\n2. Request schema (with types + validation)\n3. Response schema (success + every error case)\n4. Rate limits\n5. Pagination strategy\n6. Example request/response (with curl or GraphQL)\n\nAlso provide:\n- Versioning strategy\n- Error format (consistent across all endpoints)\n- Webhook design for [events]`,
  why: `APIs are contracts between teams. Designing them before implementation prevents the #1 source of frontend-backend friction: "the API doesn't return what I expected." Error format consistency is what separates professional APIs from hobby projects.`,
  before: `Design a REST API for my app.`,
  after: `Design API with schemas, every error case, rate limits, pagination, versioning, and webhook design.`,
},
{
  cat: 'arch', tier: 'b',
  title: 'The State Management Planner',
  principle: 'Classify state before choosing tools',
  prompt: `Plan the state management for my [React/Vue/Svelte] app.\n\nApp description: [what the app does]\n\nClassify every piece of state into:\n1. **Server state** — data from APIs (suggest: React Query / SWR / Apollo)\n2. **Client state** — UI-only (suggest: useState / Zustand / Pinia)\n3. **URL state** — belongs in the URL (suggest: router params / search params)\n4. **Form state** — form inputs (suggest: React Hook Form / Formik / native)\n5. **Derived state** — computed from other state (suggest: useMemo / computed)\n\nFor each category: list the specific pieces of state, where they live, and how they're accessed.\n\nThen show the data flow diagram.`,
  why: `Most state management problems come from putting state in the wrong category — caching server data in Redux, duplicating URL state in useState, etc. Classification first, tool choice second. This produces clean architecture where each piece of state has exactly one source of truth.`,
  before: `What state management should I use?`,
  after: `Classify every state into 5 categories (server/client/URL/form/derived), then choose tools for each.`,
},

// ══════ 6. DEVOPS & TESTING (4 prompts) ══════
{
  cat: 'devops', tier: 's',
  title: 'The Test Suite Generator',
  principle: 'Test behavior, not implementation',
  prompt: `Write a comprehensive test suite for this code.\n\n\`\`\`[language]\n[paste code]\n\`\`\`\n\nFramework: [Jest / Vitest / Playwright / Cypress]\n\nCover:\n1. **Happy path** — normal usage with expected inputs\n2. **Edge cases** — empty, null, undefined, max values, Unicode, special chars\n3. **Error cases** — invalid inputs, network failures, timeouts\n4. **Integration** — how this interacts with [dependencies]\n5. **Regression** — tests that would catch the bugs I've fixed before: [describe]\n\nFor each test:\n- Descriptive name following "should [behavior] when [condition]"\n- Arrange-Act-Assert structure\n- One assertion per test\n\nDo NOT test implementation details (private methods, internal state).`,
  why: `"Write tests" produces shallow happy-path coverage. The 5-category breakdown ensures edge cases and error handling are tested. "should X when Y" naming makes test failures self-documenting. "Do NOT test implementation details" prevents brittle tests that break on every refactor.`,
  before: `Write tests for this function.`,
  after: `Test suite: happy path, edge cases, errors, integration, regressions. "should X when Y" naming, AAA structure.`,
},
{
  cat: 'devops', tier: 'a',
  title: 'The CI/CD Pipeline Builder',
  principle: 'Automate the boring, catch the dangerous',
  prompt: `Create a CI/CD pipeline for my [project type] project.\n\nStack: [languages, frameworks, hosting]\nRepo: [GitHub / GitLab / Bitbucket]\nDeploy target: [Vercel / AWS / Docker / etc.]\n\nPipeline stages:\n1. **Lint** — [ESLint, Prettier, Stylelint]\n2. **Type check** — [TypeScript]\n3. **Test** — [unit, integration, e2e] with coverage threshold: [X%]\n4. **Build** — with environment-specific configs\n5. **Security scan** — dependency audit + SAST\n6. **Deploy** — staging on PR, production on main\n7. **Notify** — Slack/Discord on failure\n\nProvide the complete [GitHub Actions / GitLab CI] YAML file with comments.\nInclude: caching strategy, parallel jobs, and estimated run time.`,
  why: `CI/CD pipelines are write-once-run-forever — a well-designed one saves hundreds of hours. Specifying all 7 stages ensures nothing is forgotten. The coverage threshold makes quality gates enforced, not aspirational. Caching and parallelism prevent the pipeline from becoming a bottleneck.`,
  before: `Set up CI/CD for my project.`,
  after: `Full pipeline YAML: lint, typecheck, test (X% coverage), build, security, deploy, notify. With caching and parallelism.`,
},
{
  cat: 'devops', tier: 'a',
  title: 'The E2E Test Scriptwriter',
  principle: 'Test user journeys, not buttons',
  prompt: `Write E2E tests for this user journey using [Playwright / Cypress]:\n\nJourney: [describe the complete user flow]\nStarting state: [logged in / fresh session / specific data]\nExpected result: [what should be true at the end]\n\nFor each step:\n1. Action (what the user does)\n2. Assertion (what should be visible/true)\n3. Wait strategy (how to handle async — avoid arbitrary sleeps)\n\nInclude:\n- Page Object Model for each page involved\n- Test data setup/teardown\n- Screenshot on failure\n- Retry logic for flaky network calls\n- Mobile viewport variant`,
  why: `E2E tests that click individual buttons are fragile. User journeys test real workflows and catch integration issues. Page Object Model makes tests maintainable. Wait strategies (not sleep) prevent flakiness — the #1 reason teams abandon E2E tests.`,
  before: `Write Playwright tests for my login page.`,
  after: `Test the full login→dashboard→action→logout journey. Page Object Model, async waits, mobile variant.`,
},
{
  cat: 'devops', tier: 'b',
  title: 'The Docker Composer',
  principle: 'Production-parity from day one',
  prompt: `Create a Docker setup for my [project type] with:\n\nServices:\n- [app]: [framework] on port [X]\n- [database]: [PostgreSQL/MongoDB/Redis] with persistent volume\n- [additional services]\n\nProvide:\n1. Dockerfile (multi-stage build, minimal final image)\n2. docker-compose.yml (dev + prod profiles)\n3. .dockerignore\n4. Environment variable management (.env.example)\n5. Health checks for each service\n6. Volume strategy (code hot-reload in dev, static in prod)\n7. Network isolation between services\n\nOptimize for:\n- Build time (layer caching)\n- Image size (show final size)\n- Security (non-root user, minimal base image)`,
  why: `"Works on my machine" is solved by Docker, but bad Dockerfiles create new problems — 2GB images, 10-minute builds, running as root. Multi-stage builds, layer caching, and non-root users are best practices that most developers skip. This prompt gets them right from day one.`,
  before: `Create a Dockerfile for my Node app.`,
  after: `Full Docker setup: multi-stage Dockerfile, compose (dev+prod), health checks, hot-reload, non-root, optimized layers.`,
},
];

/* ═══════════════════════════════════════════════════════════════════
   RENDER PROMPTS
   ═══════════════════════════════════════════════════════════════════ */

const CAT_META = {
  debug:   { icon: '🪲', title: 'Debugging', desc: 'Bug hunting, stack traces, error interpretation' },
  review:  { icon: '🔍', title: 'Code Review', desc: 'Security, performance, accessibility, best practices' },
  write:   { icon: '✍️', title: 'Writing Code', desc: 'Generating, completing, translating between languages' },
  refactor:{ icon: '♻️', title: 'Refactoring', desc: 'Cleanup, optimization, modernization' },
  arch:    { icon: '🏗️', title: 'Architecture', desc: 'System design, database schemas, API design' },
  devops:  { icon: '⚡', title: 'DevOps & Testing', desc: 'CI/CD, test generation, infrastructure' },
};

function renderPrompts(filter) {
  const container = $('promptContainer');
  if (!container) return;

  const cats = filter === 'all' ? Object.keys(CAT_META) : [filter];
  let html = '';

  for (const cat of cats) {
    const meta = CAT_META[cat];
    const prompts = PROMPTS.filter(p => p.cat === cat);
    if (!prompts.length) continue;

    html += `<div class="section-divider"><h2>${meta.icon} ${meta.title} <span class="sd-count">${prompts.length}</span><span class="sd-line"></span></h2></div>`;

    for (const p of prompts) {
      const promptHtml = escHtml(p.prompt).replace(/\[([^\]]+)\]/g, '<span class="placeholder">[$1]</span>');

      html += `
<div class="prompt-card" data-cat="${p.cat}">
  <div class="pc-header">
    <div class="pc-title">${escHtml(p.title)}</div>
    <div class="pc-tier ${p.tier}">${p.tier.toUpperCase()} Tier</div>
  </div>
  <div class="pc-principle">${escHtml(p.principle)}</div>
  <div class="pc-prompt">${promptHtml}<button class="pc-copy" onclick="copyPrompt(this)">Copy</button></div>
  <details class="pc-expand">
    <summary>Why This Works</summary>
    <div class="pc-expand-body">${escHtml(p.why)}</div>
  </details>
  <details class="pc-expand">
    <summary>Before / After</summary>
    <div class="pc-compare">
      <div class="pc-compare-box before"><div class="pc-compare-label">❌ Weak Prompt</div><div class="pc-compare-text">${escHtml(p.before)}</div></div>
      <div class="pc-compare-box after"><div class="pc-compare-label">✅ Strong Prompt</div><div class="pc-compare-text">${escHtml(p.after)}</div></div>
    </div>
  </details>
</div>`;
    }
  }

  container.innerHTML = html;
}

function copyPrompt(btn) {
  const pre = btn.closest('.pc-prompt');
  if (!pre) return;
  // Get raw text without the copy button
  const clone = pre.cloneNode(true);
  clone.querySelector('.pc-copy')?.remove();
  const text = clone.textContent.trim();
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 1500);
    log('📋 Prompt copied: ' + text.slice(0, 40) + '...', 'success');
  }).catch(() => log('Copy failed', 'error'));
}

function copyCode(btn) {
  const pre = btn.parentElement.querySelector('pre');
  if (!pre) return;
  navigator.clipboard.writeText(pre.textContent).then(() => {
    btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500);
    log('📋 Copied', 'success');
  }).catch(() => log('Copy failed', 'error'));
}

function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ═══════ CATEGORY FILTER ═══════ */

function initCatNav() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPrompts(btn.dataset.cat);
      playSound('click');
    });
  });
}

/* ═══════ PROMPT BUILDER ═══════ */

function initBuilder() {
  const btn = $('buildPromptBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const task = $('builderTask')?.value;
    const lang = $('builderLang')?.value || 'JavaScript';
    const context = $('builderContext')?.value?.trim() || '';
    const detail = $('builderDetail')?.value || 'detailed';
    const format = $('builderFormat')?.value || 'explained';

    if (!task) { log('Select a task first', 'error'); return; }

    const templates = {
      debug: `I have a bug in my ${lang} code.\n\nExpected behavior:\n[describe what should happen]\n\nActual behavior:\n[describe what happens instead]\n\n${context ? `Context: ${context}\n\n` : ''}Relevant code:\n\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\n${detail === 'expert' ? 'Walk me through the code line by line, identify the root cause, explain the fix, and show how to prevent this class of bug.' : detail === 'detailed' ? 'Identify the root cause, explain why it happens, and give the fix with code.' : 'Give me the fix.'}${format === 'diff' ? '\n\nShow the fix as a diff.' : ''}`,

      review: `Review this ${lang} code for bugs, security, performance, and readability.\n\n${context ? `Context: ${context}\n\n` : ''}\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\nFor each issue: severity (critical/warning/suggestion), explanation, and fix.\n${format === 'checklist' ? '\nFormat as a checklist.' : ''}`,

      write: `Write ${lang} code for the following:\n\n${context || '[describe what you need]'}\n\nRequirements:\n- Include input validation and error handling\n- Add comments explaining the approach\n${detail === 'expert' ? '- Include JSDoc/TSDoc, edge case handling, and 3 usage examples\n- Suggest unit tests' : detail === 'detailed' ? '- Include a usage example' : ''}\n${format === 'code' ? '\nCode only, no explanation.' : format === 'diff' ? '\nShow as a diff from the current code.' : ''}`,

      refactor: `Refactor this ${lang} code:\n\n${context ? `Goal: ${context}\n\n` : ''}\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\n${detail === 'expert' ? 'Show step-by-step changes, each independently deployable. Measure complexity before and after. Add regression tests.' : detail === 'detailed' ? 'Explain each change and why it improves the code.' : 'Show the refactored version.'}\n${format === 'diff' ? '\nShow as a diff.' : ''}`,

      architect: `Design the architecture for:\n\n${context || '[describe the system]'}\n\nTech stack: ${lang}\n\n${detail === 'expert' ? 'Provide:\n1. Architecture diagram (text)\n2. Tech stack justification\n3. Data model\n4. API design\n5. MVP scope\n6. What NOT to build yet\n7. Top 3 risks + mitigations' : detail === 'detailed' ? 'Provide architecture overview, data model, and key API endpoints.' : 'Give a high-level architecture overview.'}`,

      test: `Write tests for this ${lang} code using [Jest/Vitest/Playwright].\n\n${context ? `Context: ${context}\n\n` : ''}\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\n${detail === 'expert' ? 'Cover: happy path, edge cases (empty, null, Unicode), error cases, integration.\nUse "should X when Y" naming and Arrange-Act-Assert.\nDo NOT test implementation details.' : detail === 'detailed' ? 'Cover happy path and key edge cases.' : 'Cover the happy path.'}\n${format === 'checklist' ? '\nAlso provide a test coverage checklist.' : ''}`,

      explain: `Explain this ${lang} code:\n\n${context ? `Context: ${context}\n\n` : ''}\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\n${detail === 'expert' ? 'Explain:\n1. What it does (high level)\n2. How it works (line by line)\n3. Why it\'s written this way (design decisions)\n4. What could go wrong (edge cases, bugs)\n5. How you\'d improve it' : detail === 'detailed' ? 'Explain what it does and how it works.' : 'Explain in one paragraph.'}`,

      convert: `Convert this ${lang} code to [target language]:\n\n${context ? `Context: ${context}\n\n` : ''}\`\`\`${lang.toLowerCase()}\n[paste code here]\n\`\`\`\n\nUse idiomatic [target language] patterns. Don't do a line-by-line translation.\n${detail === 'expert' ? 'Flag features without direct equivalents. List all behavioral differences.' : ''}`,
    };

    const prompt = templates[task] || 'Select a valid task.';
    const output = $('builtPrompt');
    const text = $('builtPromptText');
    if (output) output.style.display = '';
    if (text) text.textContent = prompt;
    log('🔨 Prompt built: ' + task, 'success');
  });
}

/* ═══════════════════════════════════════════════════════════════════
   WORKSHOP-DIY TEMPLATE FEATURES (condensed)
   ═══════════════════════════════════════════════════════════════════ */

/* ═══════ i18n ═══════ */
const LANG = {
  en: { title:'The Prompt Field Guide', subtitle:'24 battle-tested prompts for HTML · JS · CSS developers', builder:'Interactive Prompt Builder', help:'❓ Help', settings:'⚙️ Settings', splashHint:'tap to skip', langChanged:'🌐 Language → English', themeChanged:'🎨 Theme →', logCleared:'Log cleared', copied:'Copied!', copyFail:'Copy failed', ready:'🚀 Field Guide ready!', clear:'Clear', copy:'Copy', export:'Export', filterAll:'All', soundEffects:'🔊 Sound effects', t_mosque:'Mosque',t_zellige:'Zellige',t_andalus:'Andalus',t_riad:'Riad',t_medina:'Medina',t_space:'Space',t_jungle:'Jungle',t_robot:'Robot' },
  fr: { title:'Guide des Prompts', subtitle:'24 prompts pour développeurs web', builder:'Constructeur de Prompts', help:'❓ Aide', settings:'⚙️ Paramètres', splashHint:'appuyez pour passer', langChanged:'🌐 Langue → Français', themeChanged:'🎨 Thème →', logCleared:'Journal effacé', copied:'Copié !', copyFail:'Échec', ready:'🚀 Guide prêt !', clear:'Effacer', copy:'Copier', export:'Exporter', filterAll:'Tout', soundEffects:'🔊 Effets sonores', t_mosque:'Mosquée',t_zellige:'Zellige',t_andalus:'Andalous',t_riad:'Riad',t_medina:'Médina',t_space:'Espace',t_jungle:'Jungle',t_robot:'Robot' },
  ar: { title:'دليل البرمجة', subtitle:'24 طلب مُجرَّب لمطوري الويب', builder:'منشئ الطلبات', help:'❓ مساعدة', settings:'⚙️ إعدادات', splashHint:'انقر للتخطي', langChanged:'🌐 اللغة ← العربية', themeChanged:'🎨 المظهر ←', logCleared:'تم مسح السجل', copied:'تم النسخ!', copyFail:'فشل', ready:'🚀 الدليل جاهز!', clear:'مسح', copy:'نسخ', export:'تصدير', filterAll:'الكل', soundEffects:'🔊 مؤثرات', t_mosque:'مسجد',t_zellige:'زليج',t_andalus:'أندلس',t_riad:'رياض',t_medina:'مدينة',t_space:'فضاء',t_jungle:'أدغال',t_robot:'روبوت' }
};

let currentLang = 'en';
function setLanguage(lang) {
  currentLang = lang; const s = LANG[lang]; if (!s) return;
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (s[k] != null) el.textContent = s[k]; });
  document.title = s.title + ' — Workshop DIY';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  const sel = $('langSelect'); if (sel) sel.value = lang;
  try { localStorage.setItem('wdiy-lang', lang); } catch {}
  log(s.langChanged, 'info');
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  document.documentElement.classList.toggle('light-theme', LIGHT_THEMES.includes(name));
  const sel = $('themeSelect'); if (sel) sel.value = name;
  try { localStorage.setItem('wdiy-theme', name); } catch {}
  playThemeMelody(name);
  log((LANG[currentLang].themeChanged || 'Theme →') + ' ' + name, 'info');
}

/* ═══════ SOUND ═══════ */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null, soundEnabled = false;
function playSound(type) {
  if (!soundEnabled) return; if (!audioCtx) audioCtx = new AudioCtx();
  const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.connect(g); g.connect(audioCtx.destination);
  if (type==='click'){o.frequency.value=800;g.gain.value=.04;o.start(t);o.stop(t+.05)}
  else if (type==='success'){o.frequency.value=523;g.gain.value=.06;o.start(t);o.stop(t+.15)}
  else if (type==='error'){o.type='sawtooth';o.frequency.value=150;g.gain.value=.05;o.start(t);o.stop(t+.2)}
}
const THEME_MELODIES={'mosque-gold':[330,392,523],'zellige':[440,523,659],'andalus':[294,370,440],'space':[523,659,784],'jungle':[262,330,392],'robot':[440,554,659],'riad':[349,440,523],'medina':[294,349,440],'retro':[523,262,523]};
function playThemeMelody(n){if(!soundEnabled||!audioCtx)return;const notes=THEME_MELODIES[n];if(!notes)return;const t=audioCtx.currentTime;notes.forEach((f,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.value=f;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,t+.2+i*.15+.15);o.start(t+i*.15);o.stop(t+i*.15+.2)})}

/* ═══════ LOG ═══════ */
let logContainer;
function log(msg, type='info') {
  if (!logContainer) logContainer = $('logContainer'); if (!logContainer) return;
  const d = document.createElement('div'); d.className = 'log-line ' + type;
  d.textContent = '[' + new Date().toLocaleTimeString() + '] ' + msg;
  logContainer.appendChild(d); logContainer.scrollTop = logContainer.scrollHeight;
  if (type === 'success') playSound('success');
  else if (type === 'error') playSound('error');
}
function clearLog(){if(!logContainer)logContainer=$('logContainer');if(logContainer)logContainer.innerHTML='';log(LANG[currentLang].logCleared)}
async function copyLog(){if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;try{await navigator.clipboard.writeText(Array.from(logContainer.children).map(d=>d.textContent).join('\n'));log(LANG[currentLang].copied,'success')}catch{log(LANG[currentLang].copyFail,'error')}}
function exportLog(){if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;const b=new Blob([Array.from(logContainer.children).map(d=>d.textContent).join('\n')],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='log.txt';a.click();URL.revokeObjectURL(a.href)}

/* ═══════ SPLASH ═══════ */
let splashTimer;
function dismissSplash(){const s=$('splash');if(!s)return;s.classList.add('hidden');if(splashTimer)clearTimeout(splashTimer);setTimeout(()=>s.remove(),600);playSound('click')}
function initSplash(){const s=$('splash');if(!s)return;const sl=$('splashLogo');if(sl)sl.innerHTML=LOGO_SVG;splashTimer=setTimeout(dismissSplash,2500)}

/* ═══════ LOG FILTERS ═══════ */
function initLogFilters(){document.querySelectorAll('.log-filter').forEach(b=>{b.addEventListener('click',()=>{document.querySelectorAll('.log-filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');const f=b.dataset.filter;if(!logContainer)logContainer=$('logContainer');if(!logContainer)return;Array.from(logContainer.children).forEach(l=>{l.style.display=f==='all'||l.classList.contains(f)?'':'none'})})})}

/* ═══════ PANELS ═══════ */
function openPanel(pid,oid){const s=$(pid),o=$(oid);if(s)s.classList.add('open');if(o)o.classList.add('open')}
function closePanel(pid,oid,rid){const s=$(pid),o=$(oid);if(s)s.classList.remove('open');if(o)o.classList.remove('open');const b=$(rid);if(b)b.focus()}
function openHelp(){openPanel('helpPanel','helpOverlay')}function closeHelp(){closePanel('helpPanel','helpOverlay','helpBtn')}
function openSettings(){openPanel('settingsPanel','settingsOverlay')}function closeSettings(){closePanel('settingsPanel','settingsOverlay','settingsBtn')}
function openLog(){const s=$('logPanel');if(s)s.classList.add('open');document.body.classList.add('log-open')}
function closeLog(){const s=$('logPanel');if(s)s.classList.remove('open');document.body.classList.remove('log-open')}
function toggleLog(){const s=$('logPanel');s&&s.classList.contains('open')?closeLog():openLog()}
function initHelpTabs(){document.querySelectorAll('.help-tab').forEach(t=>{t.addEventListener('click',()=>{document.querySelectorAll('.help-tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.help-content').forEach(x=>x.classList.remove('active'));t.classList.add('active');const el=$('help'+t.dataset.tab.charAt(0).toUpperCase()+t.dataset.tab.slice(1));if(el)el.classList.add('active')})})}

/* ═══════ KONAMI + MATRIX ═══════ */
const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx=0;
function initKonami(){document.addEventListener('keydown',e=>{if(e.key===KONAMI[konamiIdx]){konamiIdx++;if(konamiIdx===KONAMI.length){konamiIdx=0;setTheme('retro');log('🕹️ RETRO MODE!','success')}}else konamiIdx=0})}

let matrixRunning=false,matrixAnim=null;
const ARABIC_CHARS='بسمالرحنيوكلتعدفقثصضطظغ٠١٢٣٤٥٦٧٨٩';
function toggleMatrix(){const c=$('matrixCanvas');if(!c)return;if(matrixRunning){matrixRunning=false;cancelAnimationFrame(matrixAnim);c.classList.remove('active');return}matrixRunning=true;c.classList.add('active');const ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=Math.floor(c.width/16),drops=Array(cols).fill(1);(function draw(){if(!matrixRunning)return;ctx.fillStyle='rgba(0,0,0,0.05)';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#33ff33';ctx.font='14px Amiri,serif';for(let i=0;i<drops.length;i++){ctx.fillText(ARABIC_CHARS[Math.floor(Math.random()*ARABIC_CHARS.length)],i*16,drops[i]*16);if(drops[i]*16>c.height&&Math.random()>.975)drops[i]=0;drops[i]++}matrixAnim=requestAnimationFrame(draw)})()}
function initMatrixTrigger(){const l=$('logoWrap');if(!l)return;let c=0,t=null;l.style.cursor='pointer';l.addEventListener('click',()=>{c++;if(t)clearTimeout(t);if(c>=3){c=0;toggleMatrix()}else t=setTimeout(()=>c=0,500)})}

/* ═══════ HIJRI + BREATHING + WHISPER ═══════ */
function initHijriDate(){const el=$('hijriDate');if(!el)return;try{el.textContent=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch{}}

let breathingActive=false,dhikrCount=0;
function toggleBreathing(){breathingActive=!breathingActive;document.querySelectorAll('.deco-band').forEach(b=>b.classList.toggle('breathing',breathingActive));if(!breathingActive&&dhikrCount>0)log('📿 Dhikr: '+dhikrCount,'success');if(!breathingActive)dhikrCount=0}
function incrementDhikr(){if(!breathingActive)return;dhikrCount++;playSound('click');const c=$('dhikrCounter');if(c)c.textContent=dhikrCount}

let recognition=null,whisperActive=false;
function toggleWhisper(){if(!('webkitSpeechRecognition' in window||'SpeechRecognition' in window)){log('🎤 Not supported','error');return}if(whisperActive){if(recognition)recognition.stop();whisperActive=false;log('🎤 Off','info');return}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;recognition=new SR();recognition.continuous=true;recognition.interimResults=false;recognition.lang=currentLang==='ar'?'ar-DZ':currentLang==='fr'?'fr-FR':'en-US';recognition.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal){const t=e.results[i][0].transcript.trim();if(t)log('🎤 '+t,'info')}};recognition.onerror=e=>log('🎤 '+e.error,'error');recognition.onend=()=>{if(whisperActive)recognition.start()};recognition.start();whisperActive=true;log('🎤 Whisper on','success')}

/* ═══════ PIXEL PET ═══════ */
const FOOTER_ICON = 'data:image/svg+xml;base64,' + btoa(LOGO_SVG.replace(/currentColor/g, '#888'));
function initPixelPet(){const pet=document.createElement('div');pet.className='pixel-pet pet-idle';pet.innerHTML='<img src="'+FOOTER_ICON+'" alt="Bot" />';pet.onclick=()=>playSound('success');const f=document.querySelector('.app-footer');if(f)f.insertBefore(pet,f.firstChild)}

/* ═══════ LOG RESIZE ═══════ */
function initLogResize(){const h=$('logResizeHandle'),p=$('logPanel');if(!h||!p)return;let d=false,sx,sw;h.addEventListener('mousedown',e=>{d=true;sx=e.clientX;sw=p.offsetWidth;document.body.style.cursor='col-resize';document.body.style.userSelect='none';e.preventDefault()});document.addEventListener('mousemove',e=>{if(!d)return;const dx=document.documentElement.dir==='rtl'?(e.clientX-sx):(sx-e.clientX);document.documentElement.style.setProperty('--log-width',Math.max(200,Math.min(sw+dx,innerWidth*.6))+'px')});document.addEventListener('mouseup',()=>{if(!d)return;d=false;document.body.style.cursor='';document.body.style.userSelect='';try{localStorage.setItem('wdiy-log-width',getComputedStyle(document.documentElement).getPropertyValue('--log-width'))}catch{}});try{const s=localStorage.getItem('wdiy-log-width');if(s)document.documentElement.style.setProperty('--log-width',s)}catch{}}

/* ═══════ INIT ═══════ */

function init() {
  initSplash();
  const lw = $('logoWrap'); if (lw) lw.innerHTML = LOGO_SVG;

  // Log
  const cb=$('clearLogBtn'),cpb=$('copyLogBtn'),exb=$('exportLogBtn');
  if(cb)cb.onclick=clearLog;if(cpb)cpb.onclick=copyLog;if(exb)exb.onclick=exportLog;
  initLogFilters();

  // Panels
  const hBtn=$('helpBtn'),hC=$('helpCloseBtn'),hO=$('helpOverlay');
  if(hBtn)hBtn.onclick=openHelp;if(hC)hC.onclick=closeHelp;if(hO)hO.onclick=closeHelp;
  initHelpTabs();
  const sBtn=$('settingsBtn'),sC=$('settingsCloseBtn'),sO=$('settingsOverlay');
  if(sBtn)sBtn.onclick=openSettings;if(sC)sC.onclick=closeSettings;if(sO)sO.onclick=closeSettings;
  const lBtn=$('logBtn'),lC=$('logCloseBtn');
  if(lBtn)lBtn.onclick=toggleLog;if(lC)lC.onclick=closeLog;
  initLogResize();

  // Sound
  const sTgl=$('soundToggle');
  if(sTgl){try{soundEnabled=localStorage.getItem('wdiy-sound')==='true'}catch{}sTgl.checked=soundEnabled;sTgl.addEventListener('change',()=>{soundEnabled=sTgl.checked;try{localStorage.setItem('wdiy-sound',soundEnabled)}catch{};if(soundEnabled)playSound('click')})}

  // Features
  const wBtn=$('whisperBtn');if(wBtn)wBtn.onclick=toggleWhisper;
  const bBtn=$('breathingBtn'),dD=$('dhikrDisplay'),dB=$('dhikrBtn');
  if(bBtn)bBtn.onclick=()=>{toggleBreathing();if(dD)dD.style.display=breathingActive?'flex':'none'};
  if(dB)dB.onclick=incrementDhikr;

  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeHelp();closeSettings();closeLog()}});
  const langSel=$('langSelect');if(langSel)langSel.addEventListener('change',()=>setLanguage(langSel.value));
  const themeSel=$('themeSelect');if(themeSel)themeSel.addEventListener('change',()=>setTheme(themeSel.value));
  try{const sl=localStorage.getItem('wdiy-lang'),st=localStorage.getItem('wdiy-theme');if(st)setTheme(st);if(sl)setLanguage(sl)}catch{}

  initKonami(); initMatrixTrigger(); initHijriDate(); initPixelPet();

  // Field Guide
  renderPrompts('all');
  initCatNav();
  initBuilder();

  log(LANG[currentLang].ready, 'success');
}

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
