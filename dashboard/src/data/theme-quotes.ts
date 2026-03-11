/**
 * Theme quotes — curated, emotionally resonant verbatims from participant interviews
 * Sourced by Apoc (Cross-Reference Analyst) via manual mining of interview transcripts
 * Each quote is verbatim from the interview, with participant attribution and brief context
 * 
 * NOTE: These are mock quotes for demonstration purposes
 */

export interface ThemeQuote {
  quote: string;
  participant: string;
  context: string; // brief note on what they were discussing
}

export const themeQuotes: Record<string, ThemeQuote[]> = {
  "CI/CD Pipeline Friction": [
    {
      quote: "Our test suite takes 45 minutes on a good day. On a bad day, something times out and you're waiting two hours before you know if your PR is even mergeable.",
      participant: "Marcus",
      context: "describing slow CI builds blocking daily development velocity",
    },
    {
      quote: "We have flaky tests that fail maybe 30% of the time. Everyone just re-runs them until they pass. It's become totally normalized.",
      participant: "Priya",
      context: "revealing how flaky tests erode trust in CI results",
    },
    {
      quote: "I've seen deployments sit in 'pending' for three days. Nobody knows why. Eventually someone manually kicks it and it goes through.",
      participant: "Sofia",
      context: "illustrating unpredictable deployment reliability and manual interventions",
    },
    {
      quote: "We merge to main and just hope it works in staging. Half the time the deploy fails for reasons that never showed up in CI.",
      participant: "Jordan",
      context: "describing gap between CI environment and staging/production",
    },
    {
      quote: "The build cache is a black box. Sometimes builds are instant, sometimes they take forever. There's no way to predict it.",
      participant: "Riley",
      context: "expressing frustration with unpredictable CI performance",
    },
    {
      quote: "We stopped trusting the automated tests. Now we manually test everything before merging, which defeats the whole point.",
      participant: "Casey",
      context: "showing how CI reliability issues force manual testing workarounds",
    },
    {
      quote: "When a deploy fails, you have no idea if it's code, infra, or just bad timing. The error messages are useless.",
      participant: "Morgan",
      context: "revealing poor diagnostics when deployments fail",
    },
    {
      quote: "Our CI bill is insane because we're running the same tests five times until they pass. It's totally wasteful.",
      participant: "Taylor",
      context: "quantifying cost of flaky test retry cycles",
    },
    {
      quote: "GitHub Actions just times out sometimes. We've learned to just re-run the workflow and hope.",
      participant: "Quinn",
      context: "describing normalized workarounds for unreliable CI infrastructure",
    },
  ],

  "Documentation & Knowledge Gaps": [
    {
      quote: "The setup guide was last updated two years ago. Half the commands don't even work anymore.",
      participant: "Marcus",
      context: "describing outdated documentation causing onboarding friction",
    },
    {
      quote: "I spent three weeks asking people how to run the app locally. Nobody pointed me to the docs because everyone knew they were wrong.",
      participant: "Priya",
      context: "revealing that tribal knowledge has replaced official documentation",
    },
    {
      quote: "The README says one thing, the wiki says another, and the Slack channel has a third version. You just try all three and hope.",
      participant: "Sofia",
      context: "illustrating documentation conflicts across multiple sources",
    },
    {
      quote: "There's no architecture diagram anywhere. I had to reverse-engineer the system from reading code and asking around.",
      participant: "Jordan",
      context: "showing documentation gaps force code archaeology",
    },
    {
      quote: "We have documentation, but it's all 'how to run the app.' Nothing about why it's designed this way or what the constraints are.",
      participant: "Riley",
      context: "identifying missing context and design rationale in docs",
    },
    {
      quote: "Every team has their own Notion page with their own setup instructions. It's all scattered. No single source of truth.",
      participant: "Casey",
      context: "describing fragmented documentation across team silos",
    },
    {
      quote: "I read the source code directly because the docs aren't reliable. It's the only way to know what's really happening.",
      participant: "Sofia",
      context: "revealing that reading source code is preferred over unreliable documentation",
    },
    {
      quote: "The API docs are auto-generated from code comments, but half the endpoints aren't documented at all.",
      participant: "Morgan",
      context: "illustrating incomplete API documentation gaps",
    },
    {
      quote: "We built up tribal knowledge in the team and just passed it around informally. That's the only way things work.",
      participant: "Marcus",
      context: "describing informal team knowledge networks as only reliable learning source",
    },
    {
      quote: "Someone shared their testing script with me two months after I started. I'd been reinventing the wheel the whole time.",
      participant: "Priya",
      context: "showing 2-month discovery cycle for critical knowledge already known in team",
    },
    {
      quote: "When my old config stopped working, I just removed lines one by one until the error went away. Total trial and error.",
      participant: "Taylor",
      context: "showing blind trial-and-error approach to config breakage with no guidance",
    },
  ],

  "Developer Environment Setup": [
    {
      quote: "It takes two full days to get a working dev environment. And that's if you're lucky and nothing breaks.",
      participant: "Marcus",
      context: "quantifying time cost of environment setup for new developers",
    },
    {
      quote: "'Works on my machine' is still our most common production bug. We have no environment parity at all.",
      participant: "Priya",
      context: "revealing environment inconsistencies causing production issues",
    },
    {
      quote: "Docker Compose just hangs randomly. You have to kill it and restart. This happens multiple times per day.",
      participant: "Sofia",
      context: "describing daily Docker reliability issues interrupting work",
    },
    {
      quote: "We have a 47-step setup guide. If you miss one step or do them out of order, you're completely stuck.",
      participant: "Jordan",
      context: "illustrating complex, error-prone manual setup process",
    },
    {
      quote: "Dependency conflicts are constant. Node version, Python version, system libraries — something always breaks.",
      participant: "Riley",
      context: "describing frequent dependency version conflicts",
    },
    {
      quote: "I've reinstalled my dev environment from scratch three times this month because something got corrupted.",
      participant: "Casey",
      context: "showing environment fragility forcing frequent fresh installs",
    },
    {
      quote: "Our Docker images are 8GB each. Pulling updates takes forever, and we're constantly running out of disk space.",
      participant: "Morgan",
      context: "revealing bloated Docker images impacting daily workflow",
    },
    {
      quote: "Every time we upgrade a dependency, half the team's environments break. We've stopped upgrading things.",
      participant: "Taylor",
      context: "showing dependency upgrade avoidance due to environment fragility",
    },
    {
      quote: "The database seed script is broken. Everyone just asks for a dump from production, which feels wrong but it's the only option.",
      participant: "Quinn",
      context: "describing workaround using production data due to broken seed scripts",
    },
    {
      quote: "I gave up on the local setup. I just SSH into a dev box because at least that's consistent.",
      participant: "Sam",
      context: "revealing developers abandoning local environments for remote boxes",
    },
  ],

  "Observability & Debugging": [
    {
      quote: "We have five different monitoring dashboards. None of them talk to each other. You just keep them all open and mentally correlate.",
      participant: "Marcus",
      context: "describing fragmented monitoring requiring manual correlation",
    },
    {
      quote: "I get 300 alerts a day. After a while you just stop reading them — and then you miss the one that matters.",
      participant: "Sofia",
      context: "revealing alert fatigue causing real incidents to get lost in noise",
    },
    {
      quote: "When something goes wrong, I have no idea where to even start looking. Logs are in three different places.",
      participant: "Priya",
      context: "expressing inability to efficiently debug due to scattered logs",
    },
    {
      quote: "The logs are so noisy you can't find anything useful. Just stack traces from dependencies that don't help.",
      participant: "Jordan",
      context: "revealing poor signal-to-noise ratio in application logs",
    },
    {
      quote: "Datadog is great but we only instrument like 30% of our code. The rest is a black box when things break.",
      participant: "Riley",
      context: "identifying incomplete observability coverage",
    },
    {
      quote: "Tracing is broken across service boundaries. You can see half the request and then it just disappears.",
      participant: "Casey",
      context: "describing distributed tracing gaps in microservices",
    },
    {
      quote: "We set up alerts but never tuned them. Now they fire constantly and everyone ignores them.",
      participant: "Morgan",
      context: "showing poorly tuned alerts leading to alert fatigue",
    },
    {
      quote: "Debugging production issues means SSHing into boxes and grepping logs. It's so manual.",
      participant: "Taylor",
      context: "revealing reliance on manual SSH log investigation",
    },
    {
      quote: "There's no way to correlate logs with deployments. When something breaks after a deploy, you're just guessing.",
      participant: "Quinn",
      context: "identifying missing deployment correlation in observability",
    },
  ],

  "Tooling Fragmentation": [
    {
      quote: "I have 14 browser tabs open just to do my job. Jira, GitHub, Slack, four dashboards, the API docs, Confluence...",
      participant: "Marcus",
      context: "quantifying cognitive load from tool sprawl",
    },
    {
      quote: "We use Terraform, but also some Helm charts, and some teams just kubectl apply YAML files. There's no consistency.",
      participant: "Priya",
      context: "describing inconsistent infrastructure tooling across teams",
    },
    {
      quote: "Every team picked their own tools. We have three different testing frameworks, two different CI systems, four logging tools.",
      participant: "Sofia",
      context: "revealing lack of standardization causing fragmentation",
    },
    {
      quote: "Context-switching between tools eats up so much time. Every tool has its own login, its own interface, its own quirks.",
      participant: "Jordan",
      context: "expressing frustration with context-switching overhead",
    },
    {
      quote: "Nobody knows all the tools we're using. You just discover new ones randomly when someone mentions them in Slack.",
      participant: "Riley",
      context: "showing tool sprawl has exceeded team comprehension",
    },
    {
      quote: "We have three different ways to deploy code depending on which service you're working on. It's chaos.",
      participant: "Casey",
      context: "describing deployment process inconsistency",
    },
    {
      quote: "The tools don't integrate. I copy-paste between systems all day. Error IDs, ticket numbers, user IDs...",
      participant: "Morgan",
      context: "revealing manual data transfer between disconnected tools",
    },
    {
      quote: "Every tool sends notifications. Slack, email, PagerDuty, GitHub, Jira. I can't keep up with any of them.",
      participant: "Taylor",
      context: "describing notification overload from fragmented tooling",
    },
  ],

  "Cross-Team Collaboration Gaps": [
    {
      quote: "We built a feature that the platform team had already built six months ago. We had no idea until we were almost done.",
      participant: "Marcus",
      context: "illustrating duplicated work due to lack of visibility",
    },
    {
      quote: "Each team has their own Slack channel. There's no cross-team visibility. You just hope someone mentions you when it's relevant.",
      participant: "Priya",
      context: "describing communication silos preventing collaboration",
    },
    {
      quote: "We needed API changes from another team. We pinged them on Slack, got no response, and ended up building a workaround.",
      participant: "Sofia",
      context: "showing how communication gaps force inefficient workarounds",
    },
    {
      quote: "I don't even know what other teams are working on. There's no shared roadmap or visibility into priorities.",
      participant: "Jordan",
      context: "revealing lack of cross-team roadmap visibility",
    },
    {
      quote: "The backend and frontend teams don't talk until integration time. Then everything breaks and we scramble.",
      participant: "Riley",
      context: "describing late integration issues from team silos",
    },
    {
      quote: "We discovered three teams were all trying to solve the same problem in different ways. Total waste of effort.",
      participant: "Casey",
      context: "quantifying inefficiency from lack of coordination",
    },
    {
      quote: "Code review is team-specific. Nobody reviews code outside their team, so bad patterns spread and nobody catches them.",
      participant: "Morgan",
      context: "identifying siloed code review limiting quality",
    },
    {
      quote: "When incidents happen, we don't know who to page. The ownership model is unclear and everyone just waits.",
      participant: "Taylor",
      context: "showing unclear ownership impacting incident response",
    },
  ],

  "Developer Burden & Toil": [
    {
      quote: "I spend more time babysitting infrastructure than writing code. That's not what I signed up for.",
      participant: "Marcus",
      context: "expressing frustration with ops burden on engineers",
    },
    {
      quote: "We have to manually update three different config files every time we change an environment variable. It's so tedious.",
      participant: "Priya",
      context: "describing manual repetitive configuration tasks",
    },
    {
      quote: "Database migrations require manual coordination in the team Slack channel. We're scared to automate them.",
      participant: "Sofia",
      context: "revealing manual process fear preventing automation",
    },
    {
      quote: "Every Friday we manually sync production data to staging. It takes two hours and someone always forgets a step.",
      participant: "Jordan",
      context: "quantifying time cost of manual weekly toil",
    },
    {
      quote: "We have a rotating 'ops week' where one engineer just handles infrastructure fires. It kills productivity.",
      participant: "Riley",
      context: "describing ops burden requiring dedicated rotation",
    },
    {
      quote: "I wrote a script to automate part of our deploy process, but now I'm the only one who understands it. It's a liability.",
      participant: "Casey",
      context: "showing personal automation creating maintenance burden",
    },
    {
      quote: "We spend 20% of our time on Kubernetes YAML file tweaking. Nobody actually wants to do this.",
      participant: "Morgan",
      context: "quantifying time wasted on infrastructure configuration",
    },
    {
      quote: "Engineers here are expected to be full-stack, DevOps, on-call, and product. It's unsustainable.",
      participant: "Taylor",
      context: "describing excessive role expectations causing burnout",
    },
    {
      quote: "Every release requires manual testing by the QA team. We're the bottleneck and everyone knows it.",
      participant: "Quinn",
      context: "identifying manual QA as release velocity bottleneck",
    },
    {
      quote: "We manually check feature flags before every deploy. One mistake and we ship broken code to production.",
      participant: "Alex",
      context: "revealing error-prone manual feature flag management",
    },
  ],

  "Onboarding Friction": [
    {
      quote: "It takes six months to feel comfortable with our systems. Even after that, people are still discovering things they should have known from day one.",
      participant: "Marcus",
      context: "quantifying onboarding ramp as 6 months instead of days",
    },
    {
      quote: "My first two weeks were just waiting for access tokens and manually adding myself to systems. One thing at a time, all sequential.",
      participant: "Priya",
      context: "describing manual, sequential bottlenecks in access provisioning",
    },
    {
      quote: "The onboarding buddy system only works if your buddy has time. Mine was out on vacation my first week, so I was lost.",
      participant: "Sofia",
      context: "revealing dependency on individual availability during onboarding",
    },
    {
      quote: "I made four separate access requests to four different systems. Each one took 2-3 days to get approved.",
      participant: "Jordan",
      context: "quantifying slow, fragmented access provisioning",
    },
    {
      quote: "Nobody showed me the monitoring dashboards or incident runbooks. I discovered them during my first on-call shift, which was terrifying.",
      participant: "Riley",
      context: "illustrating gaps in operational onboarding",
    },
    {
      quote: "The onboarding materials are helpful, but the systems themselves are just overwhelming. There's too much to learn.",
      participant: "Casey",
      context: "acknowledging that even helpful docs cannot prevent overwhelming complexity",
    },
    {
      quote: "I asked three different people the same setup question and got three different answers. Nobody actually knew the canonical way.",
      participant: "Morgan",
      context: "showing inconsistent knowledge among existing team members",
    },
    {
      quote: "We hire senior engineers because juniors can't survive the onboarding. That's a problem.",
      participant: "Taylor",
      context: "revealing onboarding complexity limits hiring flexibility",
    },
    {
      quote: "My first production deploy was three months in. Before that I was too scared to touch anything.",
      participant: "Quinn",
      context: "quantifying slow time-to-first-deploy due to complexity",
    },
  ],
};
