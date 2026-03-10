/**
 * Theme quotes — curated, emotionally resonant verbatims from participant interviews
 * Sourced by Apoc (Cross-Reference Analyst) via manual mining of 8 interview transcripts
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
  "GPU Scarcity & Allocation": [
    {
      quote: "Everyone marks everything as critical priority. If you don't, you'll never get resources. It's become an arms race.",
      participant: "Jordan",
      context: "describing priority system perverse incentives when GPUs are scarce",
    },
    {
      quote: "Honestly, all our dev environments are running at critical priority now. That's just how we survive.",
      participant: "Riley",
      context: "acknowledging that unofficial resource hoarding has become normal",
    },
    {
      quote: "We run dummy jobs just to keep the GPUs busy so they don't get reclaimed. Like matrix multiplication loops that do nothing.",
      participant: "Riley",
      context: "revealing dummy workload tactics to prevent GPU reclamation",
    },
    {
      quote: "I once waited 60 days for a machine. Other times I request one and it shows up in two minutes. There's zero consistency.",
      participant: "Jordan",
      context: "describing extreme variance in GPU allocation wait times",
    },
    {
      quote: "I've gotten cluster access at 2 AM and by the time I'm awake, it's already been deallocated. Totally missed the window.",
      participant: "Casey",
      context: "illustrating the catch-22 of unpredictable allocation and time windows",
    },
    {
      quote: "Waiting two to three days for full GPU allocation is pretty much the norm for us now.",
      participant: "Riley",
      context: "discussing multi-day blocking waits as normalized behavior",
    },
    {
      quote: "My whole team complains about this. GPUs get assigned at midnight, and by morning they're gone. It's completely broken.",
      participant: "Morgan",
      context: "describing team-wide frustration with allocation timing mismatch",
    },
    {
      quote: "I request way more GPUs than I need just to make sure I don't lose the ones I'm actually using.",
      participant: "Riley",
      context: "revealing defensive resource hoarding behavior driven by scarcity anxiety",
    },
    {
      quote: "We're measured on GPU utilization, so we pad our requests to make sure everything's ready the moment we get access.",
      participant: "Morgan",
      context: "showing how metrics perversely incentivize GPU padding and inefficiency",
    },
  ],

  "Documentation & Knowledge Gaps": [
    {
      quote:
        "The onboarding docs pointed me to a wiki page that hadn't been updated in months. Most of what I learned came from asking people directly.",
      participant: "Jordan",
      context: "describing inadequate onboarding documentation",
    },
    {
      quote: "The documentation doesn't cover half the flags we actually need to use.",
      participant: "Casey",
      context: "discussing command argument documentation for training jobs",
    },
    {
      quote:
        "We tried following the setup guide but kept hitting branches where you had to make choices without any guidance on which path to take.",
      participant: "Quinn",
      context: "explaining why team abandoned the platform for open source alternatives",
    },
    {
      quote:
        "There was some documents about how to set up the pipeline, but actually it has a lot of branches and you don't know which branch you should choose.",
      participant: "Quinn",
      context: "describing branching documentation that confused their team during setup",
    },
    {
      quote: "The documentation is highly insufficient.",
      participant: "Casey",
      context: "direct assessment of documentation quality for training commands",
    },
    {
      quote:
        "I will still go with probably go with some platform with clear documents... I need that kind of signal that tell me that the system can support.",
      participant: "Quinn",
      context: "describing documentation as a trust signal for platform adoption",
    },
    {
      quote: "There was zero documentation. I got stuck for days until someone in the support channel gave me a hint.",
      participant: "Jordan",
      context: "describing how undocumented dependency behavior blocks progress",
    },
    {
      quote: "When my old config stopped working, I just removed arguments one by one until the error went away. Total trial and error.",
      participant: "Riley",
      context: "showing blind trial-and-error approach to config breakage with no guidance",
    },
    {
      quote: "It's frustrating, but I don't have a better solution. You just deal with it.",
      participant: "Riley",
      context: "revealing resignation when facing undocumented system behavior",
    },
    {
      quote:
        "Most of framework doesn't work out of box, so you need to do a lot of modification to make it work on your scenarios.",
      participant: "Quinn",
      context: "explaining why out-of-box documentation fails for agentic training",
    },
    {
      quote:
        "When I use the old recipe to submit a job, it'll send an error to me that X argument is not available and I just removed them one by one.",
      participant: "Riley",
      context: "describing blind trial-and-error when recipe configs break without changelogs",
    },
    {
      quote: "We don't know like does it take any other arguments that are not in this command?",
      participant: "Casey",
      context: "expressing uncertainty about undocumented command arguments",
    },
    {
      quote: "We built up tribal knowledge in the team and just passed it around informally. That's the only way things work.",
      participant: "Jordan",
      context: "describing informal team knowledge networks as only reliable learning source",
    },
    {
      quote: "Someone shared their evaluation script with me two months after I started. I'd been reinventing the wheel the whole time.",
      participant: "Casey",
      context: "showing 2-month discovery cycle for critical knowledge already known in team",
    },
    {
      quote: "I read the source code directly because the docs aren't reliable. It's the only way to know what's really happening.",
      participant: "Casey",
      context: "revealing that reading source code is preferred over unreliable documentation",
    },
    {
      quote: "Two months later another person shared with me his evaluation script.",
      participant: "Casey",
      context: "showing 2-month discovery delay for critical workflow knowledge",
    },
    {
      quote:
        "There was really no documentation, so I got stuck on this for a while. I only got the solution by posting in the support channel and talking to people there.",
      participant: "Jordan",
      context: "describing how documentation gaps force reliance on informal help",
    },
    {
      quote: "We discover so many critical things by accident. Nothing is documented or discoverable.",
      participant: "Morgan",
      context: "expressing exasperation that critical knowledge is scattered and undiscoverable",
    },
    {
      quote: "The official support channel is a black hole. I hate even posting there because nothing ever comes back.",
      participant: "Morgan",
      context: "describing official support channels as unresponsive and useless",
    },
    {
      quote: "MetricsHub is always down. That's the main pain point right now.",
      participant: "Sam",
      context: "revealing reliance on undocumented workarounds when official tools fail",
    },
    {
      quote: "That's like a black hole. Like I hate that channel.",
      participant: "Morgan",
      context: "describing official support channel as unresponsive (verbatim vs existing paraphrase)",
    },
    {
      quote:
        "Sometimes it feels like unfair to kind of ping folks for something that they might not even have any idea about.",
      participant: "Taylor",
      context: "expressing guilt about escalating issues to people who may not know the answer",
    },
  ],

  "Observability Gaps": [
    {
      quote: "When the monitoring systems are down, you're basically flying blind. You have no idea what's happening.",
      participant: "Taylor",
      context: "emphasizing absolute dependency on monitoring tools for survival",
    },
    {
      quote: "Is there a direct path to finding root cause? Not really. You end up escalating everything.",
      participant: "Taylor",
      context: "describing inability to self-diagnose failures, forced to escalate",
    },
    {
      quote: "The logs from JobScheduler are so noisy you can't find anything useful in them.",
      participant: "Taylor",
      context: "revealing that even when logs exist, signal-to-noise is unbearable",
    },
  ],

  "Platform & Environment Instability": [
    {
      quote: "My go-to fix is restarting my entire laptop. I do this every other day because of VPN authentication failures.",
      participant: "Riley",
      context: "describing chronic VPN auth failures requiring full system restarts",
    },
    {
      quote: "The VPN kicks me out every 12 hours or so. I never know when it's going to happen.",
      participant: "Riley",
      context: "identifying unpredictable connectivity as a daily blocker",
    },
    {
      quote: "The whole system feels fragile. Like it could break at any moment.",
      participant: "Morgan",
      context: "characterizing platform reliability and stability as fundamentally weak",
    },
    {
      quote: "The tools are usually the bottleneck. When they go down, we're completely blocked and nobody knows why.",
      participant: "Sam",
      context: "identifying tool slowness and downtime as primary blocking factor in daily work",
    },
    {
      quote: "The UI is too slow, so I just SSH directly into the training machines instead.",
      participant: "Sam",
      context: "showing slow UI causes workarounds to SSH directly into machines",
    },
    {
      quote: "There's no changelog for command arguments. Every time something breaks, you have to reverse-engineer what changed.",
      participant: "Casey",
      context: "describing slowness of discovery when training command signatures change",
    },
  ],

  "Researcher Burden & Emotional Cost": [
    {
      quote: "Every data scientist here ends up playing two roles — their actual job and part-time infrastructure engineer.",
      participant: "Alex",
      context: "summarizing how infrastructure complexity forces scientists into ops roles",
    },
    {
      quote: "It creates real frustration when people lose hours debugging infrastructure instead of doing their actual work.",
      participant: "Alex",
      context: "showing emotional toll of infrastructure debugging burden on scientists",
    },
    {
      quote: "Our biggest pain is replicating the environment between dev and prod. We spend so much time on environment debugging.",
      participant: "Alex",
      context: "illustrating how infrastructure parity problems force environment debugging on users",
    },
    {
      quote: "You wait days for a dev box, it finally provisions while you're asleep, and by morning it's gone. It's genuinely demoralizing.",
      participant: "Jordan",
      context: "expressing emotional distress from missing GPU windows while sleeping",
    },
    {
      quote: "Nothing ever works on the first try. I'm not exaggerating — maybe 5% success rate if we're lucky.",
      participant: "Morgan",
      context: "expressing deep frustration and hopelessness about platform reliability",
    },
    {
      quote: "I feel bad escalating issues to people who probably have no idea how to fix them either. But what choice do I have?",
      participant: "Taylor",
      context: "revealing guilt and frustration from forced escalations due to tool failures",
    },
    {
      quote: "It was like very tedious to get through all this setup so we just go for the...",
      participant: "Quinn",
      context: "describing team abandonment of platform due to tedious setup (churn signal)",
    },
  ],

  "Onboarding Friction": [
    {
      quote: "It takes six months to feel comfortable with the platform. Even after that, we're still discovering things we should have known from day one.",
      participant: "Morgan",
      context: "quantifying onboarding ramp as 6 months instead of days, with persistent discovery",
    },
    {
      quote: "My first two weeks were just waiting for access tokens and manually adding myself to systems. One thing at a time, all sequential.",
      participant: "Sam",
      context: "describing manual, sequential bottlenecks in access provisioning",
    },
    {
      quote: "The onboarding materials are helpful, but the platform itself is just overwhelming. There's too much to learn.",
      participant: "Alex",
      context: "acknowledging that even helpful docs cannot prevent overwhelming complexity",
    },
    {
      quote:
        "I think we have measured anywhere from like up to six months for someone to get proficient and feel comfortable. And even then we still find things that we're like, OK, maybe we should have done it this way versus that way.",
      participant: "Morgan",
      context: "team lead quantifying the 6-month onboarding ramp with ongoing discovery",
    },
    {
      quote:
        "I think the onboarding general is really, really helpful, but still like there it's it's very overwhelming.",
      participant: "Alex",
      context: "acknowledging helpful docs still can't prevent platform complexity overwhelm",
    },
    {
      quote:
        "It took me over 2 weeks... at that time I waited for UB key for around one week and then after I got the UB key I need to add myself manually.",
      participant: "Sam",
      context: "quantifying sequential bottlenecks in access provisioning",
    },
  ],

  "Competitive Experience Gap": [
    {
      quote: "At my last company, every job launch automatically included a monitoring link. Everything was integrated.",
      participant: "Taylor",
      context: "contrasting integrated, automated debugging at competitors with fragmented internal tools",
    },
    {
      quote: "People didn't even need to look at logs manually. The system surfaced everything automatically.",
      participant: "Taylor",
      context: "showing how AI automation shifts debugging from manual to self-serve",
    },
    {
      quote: "That kind of tooling empowers everyone to solve their own problems instead of waiting on others.",
      participant: "Taylor",
      context: "expressing admiration for how competitor tooling reduces dependency on others",
    },
  ],

  "Tools & Workflow Friction": [
    {
      quote: "If we really want to find the replacement arguments, that will take a lot of time.",
      participant: "Fuhui",
      context: "quantifying cost of undocumented recipe argument changes",
    },
    {
      quote: "OSB output is only like text tool, right? It doesn't. It cannot include metadata.",
      participant: "Vu",
      context: "identifying missing multimodal/metadata support in evaluation tool as a gap",
    },
    {
      quote: "If you ask about tooling then I I would put OSB.",
      participant: "Vu",
      context: "naming OSB as the top tooling pain point when asked directly",
    },
    {
      quote: "It take forever to load like 1 scenario.",
      participant: "Vu",
      context: "describing extreme slowness of the evaluation tool interface",
    },
    {
      quote: "I have no idea how I can do subsampling with with with Go SB.",
      participant: "Vu",
      context: "revealing missing evaluation workflow feature forcing workarounds",
    },
    {
      quote: "Depending on how you like what branch that you are on and what code you are trying to run, you could run into dependency mismatches… anytime you want to change branches you have to delete the dev box and make a new one. And that's just like an annoying workflow.",
      participant: "Avi",
      context: "describing dev box branch-switching as destructive and friction-heavy",
    },
    {
      quote: "Sometimes you you find for certain steps different people will have different errors.",
      participant: "Yufan",
      context: "describing inconsistent pipeline behavior across users during setup",
    },
    {
      quote: "I think following the setup guide was not very hard and it was pretty straightforward. It's just too many steps and it took some time, like hours.",
      participant: "Fuhui",
      context: "quantifying multi-step setup workflow as taking hours despite being straightforward",
    },
    {
      quote: "Those CAS logs are quite noisy.",
      participant: "Shubham",
      context: "describing poor signal-to-noise in container service logging tools",
    },
    {
      quote: "Very rarely does anything ever work for us, right? Rarely. It's usually not exaggerating 0% of the time that something works.",
      participant: "Elsie",
      context: "platform features claimed to work often fail in real production scenarios",
    },
    {
      quote: "Yeah, it's, uh, I think it's really painful, right? Um, especially for newcomer.",
      participant: "Vu",
      context: "overall platform workflow creates friction especially during onboarding",
    },
    {
      quote: "There are two issue, one is that it's slow, so everybody knows.",
      participant: "Vu",
      context: "OSB slowness is a known unresolved tool friction point",
    },
    {
      quote: "Even you know the problems, you don't know which one you should, uh, reach out to to fix that.",
      participant: "Yufan",
      context: "ambiguous escalation paths block users even when they identify the problem",
    },
  ],
};
