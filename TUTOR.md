# QuantLab Socratic tutor

Open [Week 03 in the tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-03), choose **Socratic tutor**, then **Start diagnostic**. The browser asks one question at a time. Work on paper and enter a number, fraction or choice. Choose **I'm unsure** if you cannot explain a result. After all five questions you can compare your reasoning with the worked explanations.

Your course checkmarks, notes and dates keep their existing meaning. The tutor has its own skill map and review dates. You can study any week or finish the course regardless of your tutor scores.

## What to practise

Each week has five skills, four questions per skill and one final case. Click a skill for the learning goal, notebook task and a reading link. Work through **Practice** first. In **Transfer**, solve a different problem without hints. Use **Review** to check what you retained.

| Week and tracker | The question to defend | Lab |
| --- | --- | --- |
| [03 · Probability](https://praveenmsft.github.io/quantlab-48-weeks/#week-03) | When do two alerts provide independent evidence? Derive an update from the base rate and conditional probabilities. | [Compare paths, counts and tail events](weeks/week-03/lab.ipynb) |
| [06 · Statistics](https://praveenmsft.github.io/quantlab-48-weeks/#week-06) | How could model selection make weak evidence look strong? Compare priors, tests, shrinkage and probability scores. | [Audit a selection decision](weeks/week-06/lab.ipynb) |
| [20 · Order books](https://praveenmsft.github.io/quantlab-48-weeks/#week-20) | What could you observe just before a trade? Reconstruct the spread, executable depth, imbalance and order flow. | [Replay the book](weeks/week-20/lab.ipynb) |
| [24 · Temporal data](https://praveenmsft.github.io/quantlab-48-weeks/#week-24) | Would a claim have been available at the decision time? Trace recorded time, revisions and evidence across joins. | [Notebook](weeks/week-24/lab.ipynb) · [SQL](weeks/week-24/starter.sql) · [Cypher](weeks/week-24/starter.cypher) |
| [30 · Backtesting](https://praveenmsft.github.io/quantlab-48-weeks/#week-30) | Can a result survive trading costs, delay, dependence and repeated trials? Keep the holdout sealed. | [Audit a walk-forward experiment](weeks/week-30/lab.ipynb) |

## Fit the tutor into two hours

| Minutes | Activity |
| --- | --- |
| 0–10 | Take the diagnostic on day one. On later days start with a due review. |
| 10–45 | Read the linked section for today's skill. Predict the sign or magnitude of the answer and list your assumptions. |
| 45–95 | Work in the existing lab. Test one boundary case and save the evidence. |
| 95–115 | Try the transfer question, then explain how a change in assumptions would change the result. Use the optional VS Code discussion for a deeper challenge. |
| 115–120 | Check the next review date. Record your own study notes in the tracker and mark only work you completed. |

## Discuss a solution in VS Code

The browser uses curated examples and local grading. No model, API key, paid service or extension is required for browser practice. The optional dialogue uses an assistant you choose in VS Code. Check its plan and data sharing before sending anything. The tracker never sends a prompt to a model or enables billing.

1. Open this repository in VS Code. Choose a skill in the tracker, then **Discuss in VS Code** and **Copy prompt**. Review it. It contains a goal, level, task and lab path. You decide what to paste into your assistant.
2. In a compatible chat, invoke `/quantlab-tutor` using the copied prompt. If the command is unavailable, attach the [tutoring instructions](.github/skills/quantlab-tutor/SKILL.md) manually and paste the remaining prompt. These are read-only instructions. Keep execution and edit permissions off. Answer one turn at a time and ask for a new counterexample.
3. To inspect a **saved** notebook locally, use **Tasks → Run Task → QuantLab: Inspect tutor lab** or run `python tools/tutor_lab.py 3` in the repository root with the selected week number. This reads cell structure and execution counts. It cannot establish correctness or run the cells. Share only sanitized evidence.
4. Request an assessment when ready. The assistant can return a single code ending in `RETRY`, `GUIDED` or `DEFENDED`. Paste the code into the original skill, choose **Review result**, check the preview and confirm. The code is self-reported. It never completes a lab or replaces a transfer question.

## How the skill map works

A miss or revealed solution earns 0, a correct answer after help earns 1 and an unaided answer earns 2. The map uses the sequence of attempts, not an average. Repeating a browser item within 24 hours cannot raise the skill level. An error or need for support can lower it.

| Level | Interpretation | Next review |
| --- | --- | --- |
| 0 | No evidence yet | Start with the diagnostic |
| 1–2 | Revisit or familiar | 1 day |
| 3 | Can work with support | 3 days |
| 4 | Independent on different checks including transfer | 7 days, then 21 and 60 after successful reviews |
| 5 | Can teach the skill after transfer, an unaided review and a confirmed defence | 90 days |

Aim for 4 on most skills. Bayesian evidence updates (03.3), multiple testing and selection (06.5), and selection and trial records (30.5) target 5. These three require the teach-back step for full tutor credit. A useful defence includes a derivation from memory, a fresh edge case and evidence from your lab. Browser-only study remains available for all five weeks.

Attempt each skill's transfer question to unlock **Final challenge**. Pass the case unaided after reaching all five targets to complete that week's tutor assessment. If an earlier attempt came before your last target, repeat the case. The content and scoring rules are public and intended for self-study.

## History, privacy and recovery

- **Guest** results stay in this browser profile on the current site. Clearing site data can remove them. Use **History & backup → Export tutor JSON** before switching browsers. **Merge tutor JSON** adds missing events. The ordinary course backup stays separate.
- **Signed in** uses the tracker's existing GitHub session. On a configured deployment, opening the tutor loads your separate private history. Only item identifiers, scores and timestamps go into the assessment record, with an account ID and revision metadata. The project administrator can access the records. Other learners cannot read them. The tracker omits typed answers, lab contents, prompts and chat transcripts from tutor sync.
- **Moving from guest** requires **History & backup → Copy guest results** and confirmation. Guest results remain in the original profile. Sign out when sharing a computer.
- **Connection problems** can leave pending results in the current tab. If offered, choose **Practise in this tab** to work with a temporary map. Use **Sync now** to merge with the saved history once connected. Check the status or export before closing the tab. Back up before the pilot limit of 4,096 events. The tracker rejects oversized histories.

## Maintainers

Run `node --test tests/*.test.cjs` and `python -B -m unittest discover -s tests -p test_tutor_lab.py` from the root. See [database setup and rollback-only isolation checks](supabase/README.md#tutor-pilot) for the separate tutor deployment.

The VS Code instructions adapt [Jane Street's Socratic Tutor](https://github.com/janestreet/agent_skills/tree/master/socratic-tutor) under its [MIT license](.github/skills/quantlab-tutor/LICENSE.md). QuantLab provides its own questions, software and assessment rules. This is an independent educational project.
