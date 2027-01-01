# Week 01 · Build a reproducible research workspace

Create a private project that another person can run from a clean checkout. Keep the first calculation small enough to audit by hand.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-01) · [Main guide](../../guide/QuantLab.pdf#page=11)

## Weekly lab

**Audit a tiny return calculator**

Your first research change is a return calculation that a colleague can check with a pocket calculator. Start with a deliberately broken implementation. Write down the sign and approximate size of each expected answer before running a test. Then repair the logic and make the input contract explicit. Deliver a tested function, the two ways of calculating cumulative return, and a short change note. Include the actual Python version and one example of how an incorrect denominator would change a reported result.

## Companion files

- [AGENTS.example.md](AGENTS.example.md) · Define the coding agent’s scope and independent tests.

## Five two-hour sessions

### Monday · Choose one shell

[Microsoft Learn / Install Linux on Windows with WSL · Install and verify a distribution](https://learn.microsoft.com/en-us/windows/wsl/install)

Use WSL2 or an existing Linux shell. Record the working directory, Git, Python and compiler versions. Start a fresh shell and find the same project.

### Tuesday · Review a small change

[Chacon & Straub / Pro Git, 2nd ed. · §§2.1–2.4 and 3.2, basic branching](https://git-scm.com/book/en/v2)

Create src, tests, data and runs. Ignore private data and credentials. Commit a README, change it on a branch, inspect the diff and undo one edit.

### Thursday · Set the coding agent’s remit

[OpenAI / Codex project instructions in AGENTS.md · Project instructions and discovery](https://developers.openai.com/codex/guides/agents-md/)

Write five rules covering data cutoffs, permitted files, test ownership, offline execution and review. Ask the agent to restate its task before it edits.

### Friday · Isolate the Python environment

[Python tutorial / §12 Virtual environments and packages · §§12.2–12.3, venv and pip](https://docs.python.org/3/tutorial/venv.html)

Install pytest, NumPy and pandas into a virtual environment. Save dependency versions. Write a simple return function and rebuild the environment once.

### Saturday · Write the test first

[pytest / Parametrizing fixtures and test functions · Parametrizing test functions](https://docs.pytest.org/en/stable/how-to/parametrize.html)

Supply 100→103, 100→90 and 0→1 as fixtures. Have the agent implement the function. Swap the denominator on purpose and prove a test fails.

## Weekly evidence

A setup guide, one reviewed change and passing tests. A price move from 100 to 103 returns 0.03. An invalid starting price raises an error.

## Extension

In a new Git branch, deliberately use the ending price as denominator. Record the failing case, restore the function, then compare the diff before committing.

[All weeks](../../README.md) · [Next week](../week-02/)
