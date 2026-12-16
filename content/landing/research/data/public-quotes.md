# Public quotes: working with AI agents

Collected 2026-12-11 for Step 2 (`lp-research`) of Words With Agents.

## Sources checked

- **Reddit (via Redlib):** `r/AI_Agents`, `r/aiagents`, `r/CRM`, `r/PhdProductivity`, `r/UXDesign`, `r/PromptEngineering`, `r/legaltech`, `r/ClaudeAI`, `r/ProductMarketing`, `r/CustomerSuccess`, `r/ACCA`, `r/Accounting`, `r/humanresources`, `r/MarketingandAI` (20 threads fetched across product marketing, customer success, finance/accounting, HR, sales, legal, academic research, UX design, operations, and multi-step agent workflows).
- **Hacker News (via Algolia search API):** 10 targeted queries across 2025-01 to 2026-12 covering agent mistakes, non-technical understanding, trust/approval, sales, research citations, instructions, and human-in-the-loop workflows (7 threads selected).
- **Blocked or limited:** Redlib returned HTTP 404 (`CONTENT_UNAVAILABLE`) for subreddit-scoped search on `r/ClaudeAI` (global search + direct thread fetch worked for `1ux9br7`). Direct `reddit.com/*.json` requests return HTTP 403 from this environment, and Redlib's `get_post` response exposes only `author`, `score`, `body`, and `truncated` per comment (no comment IDs, permalinks, or timestamps). Reddit quotes therefore link to the thread URL and mark `date not shown`. Every omission is marked `[...]`. No usernames are included; roles are marked `stated` when the author named their role and `inferred` otherwise.

---

## Quotes

1. "I've been trying out/building with AI agents, and honestly, the reliability is driving me crazy. For anything multi-step, it feels like a roll of the dice whether it completes the task right or quietly breaks on step three."
   - Role/source: Inferred role: builder trying multi-step agents, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

2. "the silent part is the real problem, more than the failure rate. a step that errors is cheap, a step that returns something plausible and wrong poisons every step after it. checking each output against something that isn't the model fixed most of mine."
   - Role/source: Inferred role: agent workflow practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

3. "Even if each step is 95% reliable, 10 dependent steps would only have about a 60% chance of all succeeding if errors were independent. Retries help, but without state validation, checkpoints and proper recovery, they can just repeat the same mistake. Feels like reliability engineering matters as much as the model itself here."
   - Role/source: Inferred role: agent workflow practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

4. "Most orchestrators branch on what the agent says ('task complete'). I call that the 'Narrated Ledger'. The issue is 'task complete' is just a token. If Step 3 runs perfectly but acts on stale data, it will still report 'task complete'. Your system sees 'task complete', triggers Step 4 and 5, and you now have agents working perfectly well on a completely invalid premise. That's your silent drift."
   - Role/source: Inferred role: production agent builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

5. "It's a mismatch between intent and understanding. You ask it to do some research, maybe collect some data from forums on Reddit and before you know it's written 8,000 lines of code and asking for permission to signup to a scrapping service for $50 a month"
   - Role/source: Inferred role: practitioner managing agents, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

6. "Everything that can be handled deterministically, should be handled by a script. That means, your typical agentic workflow is a mix of: Inference, i.e. LLM usage, Script execution, e.g. Python calls, Data exchange, i.e. API invocation using structured data. And LLM usage is quite often the smallest part."
   - Role/source: Inferred role: enterprise workflow builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xc50g6

7. "Using AI to summarize calls or suggest what to do next is one thing, but letting it actually take action is a different story. [...] I think I would be comfortable letting it handle research, update records, and draft follow-ups, but I'd probably want to review anything involving direct communication with a prospect."
   - Role/source: Inferred role: sales workflow owner, `r/CRM` (`date not shown`) — https://www.reddit.com/r/CRM/comments/1y5g0av

8. "Over and above trusting an AI agent, it's just as important to trust your CRM data. The last thing you want is an agent drafting outreach from duplicate records, stale job titles, or half-filled notes. So, first clean up the records the agent will read from, then run the agent with a strict human checkpoint reviewing everything it does for a few weeks."
   - Role/source: Inferred role: CRM practitioner, `r/CRM` (`date not shown`) — https://www.reddit.com/r/CRM/comments/1y5g0av

9. "I'd draw the line based on how reversible the action is and how much it could damage a customer relationship. [...] For me, the goal wouldn't be to automate the entire sales process. It would be to remove repetitive admin while keeping human judgment at the points where a mistake could cost a relationship. [...] The key is granting permission per action, not trusting or distrusting the agent as a whole."
   - Role/source: Inferred role: sales operations practitioner, `r/CRM` (`date not shown`) — https://www.reddit.com/r/CRM/comments/1y5g0av

10. "My bot drafts emails for each funnel stage straight from the CRM over MCP, and I approve and send. It saves hours, and nothing goes out with my name on it unless I've seen it."
    - Role/source: Inferred role: sales practitioner using CRM + MCP, `r/CRM` (`date not shown`) — https://www.reddit.com/r/CRM/comments/1y5g0av

11. "I use Claude purely as a reviewer of my own work, never to generate prose and I think that's the most defensible line to draw."
    - Role/source: Stated role: PhD researcher, `r/PhdProductivity` (`date not shown`) — https://www.reddit.com/r/PhdProductivity/comments/1xobkly

12. "I use it to write code, help conduct literature reviews, format tables, and will it have review my work (in Co-Pilot or Claude incognito so it isn't used as training data) by giving instructing to tell me which paragraphs need work or contain grammatical errors, but never by having it generate text, and I always go make all changes myself. [...] I'm only using in ways where it is very much still my work and I am the decision-maker and AI is just a tool."
    - Role/source: Stated role: PhD researcher, `r/PhdProductivity` (`date not shown`) — https://www.reddit.com/r/PhdProductivity/comments/1xobkly

13. "I would not use AI to write for me, both on the moral basis and on a practical one. Morally, I want my PhD to be my own achievement. Practically, I have seen AI hallucinating dumb shit too many times to trust it."
    - Role/source: Stated role: PhD student, `r/PhdProductivity` (`date not shown`) — https://www.reddit.com/r/PhdProductivity/comments/1xobkly

14. "I'll use it for data analysis, occasionally to help outline an experiment or document. But not for writing, remember that it trains on everything you input into it. So basically you're giving your own ideas to another company for free, before you publish or graduate."
    - Role/source: Stated role: academic researcher, `r/PhdProductivity` (`date not shown`) — https://www.reddit.com/r/PhdProductivity/comments/1xobkly

15. "Tokens before components. Without a design system, Claude will happily invent a new grey on every screen. Write down colours, type scale and spacing as named tokens with a one-line rule each ('accent = primary actions only'). [...] Phrase rules as 'use X' rather than 'don't do Y'. It follows positive rules much more reliably. Treat artifacts as prototypes."
    - Role/source: Stated role: product designer using Claude Design, `r/UXDesign` (`date not shown`) — https://www.reddit.com/r/UXDesign/comments/1xuszsy

16. "Trust comes from constraints you can prove, not personality you write into the prompt. Three things that moved the needle for us: (1) a hard dollar cap per action that the agent physically cannot exceed - one incident cost us $133 in 21 unwanted calls before we added it; (2) a velocity limit so a bug or retry loop can't spam - say 10 actions per hour; (3) anything outside the normal pattern routes to a human approval queue instead of executing. Then show users the receipts: an audit log of what the agent did and why. People trust an agent that says 'here's my decision record' way more than one that just sounds confident."
    - Role/source: Inferred role: production agent operator, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xrj3ge

17. "And for 'done', don't take the agent's word. Read the result back from the real system and compare it to what was asked. Trust comes from that check, not from the agent sounding sure."
    - Role/source: Inferred role: agent workflow practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1xrj3ge

18. "practical starting point: pick one thing you do manually every week and ask 'what's the step right before this where I'm looking something up?' that lookup step is where most agents add value first."
    - Role/source: Inferred role: practitioner advising non-technical users, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1rdm9lm

19. "validation between steps works best when the check runs the thing instead of asking a model: after each subtask a command that returns pass/fail (tests, schema check, row count against the source), and the step isn't done until its output is shown. then every so often seed one known-wrong result and confirm the check actually fails. a check that has never failed isn't evidence, and the agent's own 'done' is only a pointer."
    - Role/source: Inferred role: prompt & workflow practitioner, `r/PromptEngineering` (`date not shown`) — https://www.reddit.com/r/PromptEngineering/comments/1xmksi0

20. "The underrated workflow is human approval before irreversible actions, particularly when money, accounts or external communications are involved."
    - Role/source: Inferred role: workflow practitioner, `r/PromptEngineering` (`date not shown`) — https://www.reddit.com/r/PromptEngineering/comments/1xmksi0

21. "For the human approval step, save the exact draft the person approved. If the agent edits the message or changes the recipient afterward, put it back in the approval queue. For example, show 'To: Sam; Subject: Delivery update' and the full body in the review screen, then have the send step use that saved version. Otherwise a perfectly good approval can apply to a different email than the one that goes out."
    - Role/source: Inferred role: workflow practitioner, `r/PromptEngineering` (`date not shown`) — https://www.reddit.com/r/PromptEngineering/comments/1xmksi0

22. "The one that changed things for me wasnt in the agent at all. It was writing down what done looks like as one real example of a good output and pasting that in, instead of another paragraph of instructions. Compare against the example, not against prose. agents got better the day i stopped making the prompts longer."
    - Role/source: Inferred role: workflow practitioner, `r/PromptEngineering` (`date not shown`) — https://www.reddit.com/r/PromptEngineering/comments/1xmksi0

23. "checkpoints are great until a tool times out after it already did the thing. On retry, have the agent check whether the ticket exists before creating it again. Otherwise congrats, your recovery workflow makes duplicates lol"
    - Role/source: Inferred role: operations/workflow practitioner, `r/PromptEngineering` (`date not shown`) — https://www.reddit.com/r/PromptEngineering/comments/1xmksi0

24. "Our triage agent used to read a ticket, draft the reply, and file the follow-up. It was wrong often enough that nobody trusted the reply or the filing, so the whole agent died. We cut it down to just drafting and tagging, a human confirms with one click, and the filing became a dumb script. Same volume, half the errors, and suddenly people actually used it."
    - Role/source: Inferred role: support/operations practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wo4ips

25. "we split 'decide what to send' from 'send'. the drafting step can research and write, but it has no send permission at all. a dumb second step sends only the exact draft a person approved. the drafter got more useful once it stopped trying to be careful, because being careful is now someone else's job."
    - Role/source: Inferred role: operations workflow builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wo4ips

26. "the split that actually helped was separating deciding from doing. when one agent both picked the target and clicked it, a wrong click got narrated into success, because the thing judging the outcome was the same thing that chose it. [...] same model, same tools, it just is not allowed to grade its own homework after seeing the answer."
    - Role/source: Inferred role: agent workflow builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wo4ips

27. "Post-call notes are one I'd keep narrow. Let the AI capture the issue, what was actually agreed, and the next step not decide refunds or send customer messages as well. 'I'll ask billing about a refund' should stay a pending request, not become 'refund approved.' [...] Fewer responsibilities only help if the overall workflow leaves people with less cleanup."
    - Role/source: Inferred role: support operations practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wo4ips

28. "Removing tools and autonomy didn't make it dumber; it made the failure mode obvious. Incomplete brief -> blocked. Failed check -> blocked. 'Smart' multi-step exploration mostly hid those gaps behind confident prose."
    - Role/source: Inferred role: intake & planning workflow practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wiqouj

29. "I had a research digest agent with search, summarization, scoring, the works. It felt clever. Then a colleague asked me to forward one of the papers it had \"summarized,\" and the paper did not exist. The agent had hallucinated a perfectly plausible citation, and I'd spent two weeks skimming its output without ever clicking a link. That was the embarrassing moment: I had built a machine for confidently lying to me and called it productivity."
    - Role/source: Inferred role: research workflow builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wiqouj

30. "The browser example in the comments gives you a concrete way to judge the approval step. Can the person see the destination, account, and exact submission before clicking, or do they have to repeat the agent's browsing to check it? I'd measure how much work that review takes alongside the errors it catches. A final approval only saves time if the result is easy to inspect."
    - Role/source: Inferred role: workflow reviewer, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wiqouj

31. "I used to think more autonomy was the goal, but the setups that actually earned my trust were the ones that got predictable within their lane, not the ones trying to handle everything. Predictability turned out to matter more than raw capability for actually relying on it day to day."
    - Role/source: Inferred role: daily agent user, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1wiqouj

32. "The users of these tools are typically not technical & have better things to do than try to keep up with AI trends & models. Related, about 1/2 the lawyers I talk to actively distrust AI content so something being supported by AI is not always a positive for them. [...] Trust is everything in this domain and an unexplained wrong answer just destroys credibility"
    - Role/source: Stated role: legal data & workflow practitioner, `r/legaltech` (`date not shown`) — https://www.reddit.com/r/legaltech/comments/1vn35qc

33. "Concrete example from my own tool. We had a function that turned a document into text for the AI. It switched on node type against a list, and returned an empty string for anything not on that list. Tables weren't on the list. So every table in every contract reached the model as nothing at all. Not degraded, not summarised. Absent. [...] The prompts were fine. The output was confident, fluent and blind to the pricing schedule. You cannot prompt your way out of that, and you can't see it from the outside."
    - Role/source: Stated role: legal AI builder, `r/legaltech` (`date not shown`) — https://www.reddit.com/r/legaltech/comments/1vn35qc

34. "It depends: if you sent client info to Claude or GPT, any of the frontier models really, there are issues with privilege and the platform essentially taking the client's (or your) data."
    - Role/source: Inferred role: legal practitioner, `r/legaltech` (`date not shown`) — https://www.reddit.com/r/legaltech/comments/1vn35qc

35. "If my name is on it, or my billing code is attached to it, then it's my responsibility whether I read it or not."
    - Role/source: Stated role: lawyer, `r/legaltech` (`date not shown`) — https://www.reddit.com/r/legaltech/comments/1vn2udc

36. "Noone asks for cryptographic proof of everything and if you spoke to most lawyers, they'd give you a blank expression because they don't know what cryptographic proof means. Oversight simply means a lawyer has read the content and approves of it."
    - Role/source: Stated role: lawyer, `r/legaltech` (`date not shown`) — https://www.reddit.com/r/legaltech/comments/1vn2udc

37. "what ive seen actually stick is never a general agent, its narrow workflows with one job each. like a request comes in, gets sorted, the right data gets pulled from whatever system, a draft gets written and a person approves it in slack or email before anything goes out. boring but it runs every day without anyone babysitting it. the stuff that needed babysitting was always the tools trying to do the whole job end to end."
    - Role/source: Inferred role: operations practitioner, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1yfzvbp

38. "The ones that sat in a tab nobody opened all had the same problem: they could chat about the work, but I couldn't tell in 30 seconds if the work actually happened. Once I could check the end state, I stopped babysitting it, because a miss was obvious. I still let it retry the small stuff. I don't let it delete, send, or spend without me."
    - Role/source: Inferred role: operations workflow builder, `r/AI_Agents` (`date not shown`) — https://www.reddit.com/r/AI_Agents/comments/1yfzvbp

39. "where I'd get conservative is the promotion step. a wrong note in one person's rules file costs one person. promoted to company memory it becomes nine people's reality, silently. I'd want a lightweight human sign-off before anything graduates from 'this user's preference' to 'the org knows this'"
    - Role/source: Inferred role: team agent operator, `r/aiagents` (`date not shown`) — https://www.reddit.com/r/aiagents/comments/1ygo93r

40. "Corrections go into a file the moment they happen here and the agent reads it at the start of every session, so Tuesday's lesson is just there on Wednesday. The shared pool dies because nobody owns it, it fills up with stuff nobody trusts."
    - Role/source: Inferred role: team workflow practitioner, `r/aiagents` (`date not shown`) — https://www.reddit.com/r/aiagents/comments/1ygo93r

41. "the thing i've landed on for the rules i really care about (design stuff, one accent color, one radius, real error states) is to make them checkable instead of prose the model has to remember. a tiny script/gate that fails when the output breaks a rule catches the drift deterministically, and the canary tells you when to go look. the two together are way more reliable than hoping it keeps the rules in context."
    - Role/source: Inferred role: Claude user enforcing project rules, `r/ClaudeAI` (`date not shown`) — https://www.reddit.com/r/ClaudeAI/comments/1ux9br7

42. "The non-technical marketing person can't use it because they don't understand programming tools. AI is by programmers for programmers. AI agents might make perfect sense to someone who understands a posix pipe. Marketers don't."
    - Role/source: Inferred role: technical commenter, Hacker News (`2026-09-09`) — https://news.ycombinator.com/item?id=49626901

43. "I am just beginning to wrap my head around AI agents running business processes much less communicating it to my nontechnical counterparts. If you have any good articles, please let me know."
    - Role/source: Inferred role: technical lead communicating with non-technical peers, Hacker News (`2026-11-17`) — https://news.ycombinator.com/item?id=50537084

44. "A technical person (such as yourself, presumably) can make an informed tradeoff, but a non-technical person i.e. the general public as OP described just sees it as a black box that makes purchases and appointments, and then gets surprised when their bank details end up in Slack[0], hacks a local gym[1] or the agent sends a stranger their address[2]."
    - Role/source: Inferred role: technical commenter, Hacker News (`2026-10-13`) — https://news.ycombinator.com/item?id=50068801

45. "One underexplored reason: companies can't give AI agents real authority. The moment an agent needs to do anything beyond summarizing text — update a CRM, transfer funds, modify infrastructure — the security question kills it. No one wants an agent that can take irreversible actions with no approval chain. Until the trust architecture problem is solved, AI stays in read-only mode for most enterprises."
    - Role/source: Inferred role: enterprise observer, Hacker News (`2026-02-18`) — https://news.ycombinator.com/item?id=47060977

46. "I think the difference with Deep Research – and other hallucination and extrapolation-prone research agents – is that without assistance, that verifying synthesized information is much more of a slog than, say, doing your own research and judging the quality of sources as you go, which 'deduplicates' querying and verifying."
    - Role/source: Inferred role: researcher / reader, Hacker News (`2025-02-26`) — https://news.ycombinator.com/item?id=43183723

47. "My fear is that frontier LLMs are becoming the next Adobe Suites. Take Claude Artifacts for instance, where presentations, spreadsheets are now supposed to live in the Claude desktop app..."
    - Role/source: Inferred role: technical commenter, Hacker News (`2026-12-07`) — https://news.ycombinator.com/item?id=50794477

48. "I actually thought about this while writing my comment, people are already doing it with Claude and Artifacts. Claude is trying to become that personal OS. I didn't want to be locked into one provider so I built my own, but most people will go this route."
    - Role/source: Inferred role: technical commenter, Hacker News (`2026-11-27`) — https://news.ycombinator.com/item?id=50672224

49. "You can give Claude the exact same instructions and skills, get some incredible results today and absolute garbage tomorrow. Now, say you've built a workflow with seven different steps. One of those steps confidently gets something wrong and passes it down the chain. The remaining steps just carry on working with that wrong information. By the time the final output gets to you, you might have a really impressive-looking report that's wrong in ways you wouldn't even notice. And that's assuming you actually read it!"
    - Role/source: Stated role: product marketer, `r/ProductMarketing` (`date not shown`) — https://www.reddit.com/r/ProductMarketing/comments/1y93hj7

50. "And when it's wrong you're the one who has to explain it in the meeting. But Claude said so isn't getting anyone out of that."
    - Role/source: Inferred role: product marketer, `r/ProductMarketing` (`date not shown`) — https://www.reddit.com/r/ProductMarketing/comments/1y93hj7

51. "Where I struggle is that it misses the context, or it's already out of date by the time I leave my next meeting. It's also hard to make sure everyone is working from the same context. My Claude knows things that my PM's Claude doesn't, and the other way around."
    - Role/source: Stated role: product marketing manager (PMM), `r/ProductMarketing` (`date not shown`) — https://www.reddit.com/r/ProductMarketing/comments/1y93hj7

52. "Saving the prompt is the easy part, and most people stop there. What made ours reusable was saving the inputs with it: which account fields, call notes, and ticket history the prompt expects, plus one example of a good output. Without that, the next person runs the same prompt on half the context and decides it does not work."
    - Role/source: Inferred role: customer success practitioner, `r/CustomerSuccess` (`date not shown`) — https://www.reddit.com/r/CustomerSuccess/comments/1xb5q76

53. "I used to save prompts and stopped, because the prompt was rarely the part that made it work. What made it work was the context I gave it: account notes, the last few emails, one example of a reply I actually liked. So now I save good examples instead of prompts."
    - Role/source: Inferred role: customer success practitioner, `r/CustomerSuccess` (`date not shown`) — https://www.reddit.com/r/CustomerSuccess/comments/1xb5q76

54. "The biggest lesson: save the context, not just the prompt. A great QBR prompt is useless without the account background, tone guidelines and an example of a good output. Once those live with the prompt, results stop being hit or miss. What I still haven't solved is sharing these across a team without everyone ending up with their own slightly different version."
    - Role/source: Inferred role: customer success / sales ops practitioner, `r/CustomerSuccess` (`date not shown`) — https://www.reddit.com/r/CustomerSuccess/comments/1xb5q76

55. "going back to old chats usually backfires because the context gets polluted over time and the output quality slowly degrades. keeping a messy scratchpad of the raw prompts with bracketed placeholders for the account details is way faster for starting fresh"
    - Role/source: Inferred role: customer success practitioner, `r/CustomerSuccess` (`date not shown`) — https://www.reddit.com/r/CustomerSuccess/comments/1xb5q76

56. "I work in FP&A, I use AI to help me write emails. [...] I would use it to spellcheck draft proposals or instruct it to identify an item in a spreadsheet so we can discuss it. Then again I go check myself bcs most times AI misses things so once I locate. I then search the reference."
    - Role/source: Stated role: FP&A finance practitioner, `r/ACCA` (`date not shown`) — https://www.reddit.com/r/ACCA/comments/1yhfjvu

57. "Nothing beyond rephrasing emails and layouts of excels. Cannot trust their output on anything else more complex as it will bend figures to fit the outcome."
    - Role/source: Inferred role: finance/accounting practitioner, `r/ACCA` (`date not shown`) — https://www.reddit.com/r/ACCA/comments/1yhfjvu

58. "Finance manager here, regional role, multi-entity reporting. [...] Month end variance commentary. I give it the numbers and my notes and it drafts the commentary. I still review every line but it saves me hours. [...] What hasn't changed is judgement. It doesn't know why a number moved, what the business is doing or what the VP will ask. That part is still on you."
    - Role/source: Stated role: finance manager, `r/ACCA` (`date not shown`) — https://www.reddit.com/r/ACCA/comments/1yhfjvu

59. "Accountants also add the trust layer and accountability. So when a fuck-up happens, client can easily point the blame. Neither claude nor chat is gonna have liability if you use these AI generated reports for an investor/due-diligence deliverable or tax prep. It's gonna be just more rework costs when you hand it off to someone more competent."
    - Role/source: Inferred role: accountant, `r/Accounting` (`date not shown`) — https://www.reddit.com/r/Accounting/comments/1yg1qow

60. "I use it for fraud detection on resumes (but I refuse to use it for evaluating resumes as I find that highly questionable). [...] I also transcribe all of my interviews now and save those as a record while also using exact actual quotes to fill out or evaluation form. It still takes a manual review to clean it up after."
    - Role/source: Inferred role: HR practitioner, `r/humanresources` (`date not shown`) — https://www.reddit.com/r/humanresources/comments/1tpue8x

61. "I received an email from a HR administrator that was SO clearly written by AI, they hadn't even bothered to take out the m-dashes. I wouldn't have minded except it was quite a sensitive subject and I needed very specific advice. A bit concerning they put my email with my confidential info into copilot and it chucked out a response, and also feels quite dismissive. I guess AI is fine for automating processes and systems but for actual human responses, I don't think AI is okay."
    - Role/source: Stated role: employee / HR community commenter, `r/humanresources` (`date not shown`) — https://www.reddit.com/r/humanresources/comments/1tpue8x

62. "Use Claude for this, use Claude for that, and I'll tell you what, in one sentence: it was AWFUL. It was underwhelmingly awful for me, like I still had to do it all myself in the end. I feel like sometimes Claude thinks way too hard that it ends up confusing itself. There are also a million AI tools for basically every tiny part of marketing. But then I look at the actual workflow and it's still jumping between 15 tabs and very haphazard workflow."
    - Role/source: Inferred role: marketer, `r/MarketingandAI` (`date not shown`) — https://www.reddit.com/r/MarketingandAI/comments/1w1icf1
