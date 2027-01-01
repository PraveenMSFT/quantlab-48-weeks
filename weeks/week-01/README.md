# Week 01 · Build a reproducible research workspace

**Step 1 of 64** · Probability and statistical evidence · 4 Jan 2027 – 9 Jan 2027 · 10 hours

Create a private project that another person can run from a clean checkout. Keep the first calculation small enough to audit by hand.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-01) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W01) · [Main guide, p. 13](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=13)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-01/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-01/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-01/lab.ipynb)

## Weekly lab

**Audit a tiny return calculator**

Your first research change is a return calculation that a colleague can check with a pocket calculator. Start with a deliberately broken implementation. Write down the sign and approximate size of each expected answer before running a test. Then repair the logic and make the input contract explicit. Deliver a tested function, the two ways of calculating cumulative return, and a short change note. Include the actual Python version and one example of how an incorrect denominator would change a reported result.

## Companion files

- [AGENTS.example.md](AGENTS.example.md) · Define the coding agent’s scope and independent tests.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [Reproduction tiers](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/docs/what-this-is.md) · Guide · ML4T 3e
2. [Windows setup](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/docs/installation.md) · Guide · ML4T 3e
3. [Engine guide](https://github.com/wilsonfreitas/awesome-quant/blob/c285428fce3da53b9a3b0c5ef3594310046a2b52/docs/choosing-backtesting.md) · Guide · Awesome Quant

## Applied exercise

Read the reproduction tiers and compare simulator assumptions. Pin the four source revisions in a research manifest. Keep the original Python kernel for the baseline.

In the notebook, implement **a pinned experiment manifest**. Resolve the four commits against the linked repositories before using them. Add the actual Python version, calendar, data snapshot and fee assumption to the return calculator’s run record. A well-formed revision alone cannot establish reproducibility.

**Check your result**
A clean checkout passes the original return tests. Record where every optional dependency would live.

## Five two-hour sessions

### Monday · 4 Jan 2027 · Choose one shell

[Microsoft Learn / Install Linux on Windows with WSL · Install and verify a distribution](https://learn.microsoft.com/en-us/windows/wsl/install)

Use WSL2 or an existing Linux shell. Record the working directory, Git, Python and compiler versions. Start a fresh shell and find the same project.

### Tuesday · 5 Jan 2027 · Review a small change

[Chacon & Straub / Pro Git, 2nd ed. · §§2.1–2.4 and 3.2, basic branching](https://git-scm.com/book/en/v2)

Create src, tests, data and runs. Ignore private data and credentials. Commit a README, change it on a branch, inspect the diff and undo one edit.

### Thursday · 7 Jan 2027 · Set the coding agent’s remit

[OpenAI / Codex project instructions in AGENTS.md · Project instructions and discovery](https://developers.openai.com/codex/guides/agents-md/)

Write five rules covering data cutoffs, permitted files, test ownership, offline execution and review. Ask the agent to restate its task before it edits.

### Friday · 8 Jan 2027 · Isolate the Python environment

[Python tutorial / §12 Virtual environments and packages · §§12.2–12.3, venv and pip](https://docs.python.org/3/tutorial/venv.html)

Install pytest, NumPy and pandas into a virtual environment. Save dependency versions. Write a simple return function and rebuild the environment once.

### Saturday · 9 Jan 2027 · Write the test first

[pytest / Parametrizing fixtures and test functions · Parametrizing test functions](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Supply 100→103, 100→90 and 0→1 as fixtures. Have the agent implement the function. Swap the denominator on purpose and prove a test fails.

## Weekly evidence

A setup guide, one reviewed change and passing tests. A price move from 100 to 103 returns 0.03. An invalid starting price raises an error.

## Extension

In a new Git branch, deliberately use the ending price as denominator. Record the failing case, restore the function, then compare the diff before committing.

Run `python tools/check_course.py --week 01 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [W02 →](../week-02/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-01)
