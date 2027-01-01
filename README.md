# QuantLab • Agentic quantitative intelligence

Build and audit a financial research system over **64 weeks**. Start with probability and financial statements, move through point-in-time research, simulated execution and C++ performance, and finish with a prospective paper study.

[Open the tracker](https://praveenmsft.github.io/quantlab-48-weeks/) · [Download the study guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf) · [Browse the sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html) · [Weekly directory](#weekly-directory)

[Week 1](weeks/week-01/) · [First lab](weeks/week-01/lab.ipynb) · [Guide in this repository](guide/QuantLab.pdf) · [Tracker and backups](#study-tracker)

## Course sequence

Work five two-hour sessions each week on Monday, Tuesday, Thursday, Friday and Saturday. The complete course has **320 sessions, 64 labs and 640 study hours**. The default calendar runs from Monday 4 January 2027 through Saturday 25 March 2028. Set another start Monday in the tracker to shift your personal calendar. The dated PDFs and this directory use the default dates.

The 48 original weeks retain their objectives, evidence requirements and identifiers. Each now includes a new applied exercise. Sixteen additional practice weeks carry a letter after the parent week. For example, [W06](weeks/week-06/) is followed by [W06A](weeks/week-06A/), [W06B](weeks/week-06B/) and then [W07](weeks/week-07/). Follow **Step** for chronological order. Use the **W code** for files, progress and the check commands.

| Steps | Learning focus | Hours | Start |
| --- | --- | ---: | --- |
| 01–11 | Probability, uncertainty and statistical evidence | 110 | [W01](weeks/week-01/) |
| 12–16 | Random paths, pricing and hedging | 50 | [W07](weeks/week-07/) |
| 17–26 | Financial statements, research agents and evidence | 100 | [W11](weeks/week-11/) |
| 27–36 | Markets, order replay and temporal graphs | 100 | [W19](weeks/week-19/) |
| 37–45 | Forecasts, validation, costs and replication | 90 | [W27](weeks/week-27/) |
| 46–53 | C++ performance and operating controls | 80 | [W31](weeks/week-31/) |
| 54–64 | Independent review, monitoring and capstone | 110 | [W39](weeks/week-39/) |

## Use the four repositories

The [source navigator](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html) connects **153 assigned resources** to **225 weekly assignments**. Search by topic, week or source type. The broader index contains 1,662 entries, including overlaps, older projects and commercial listings. You can also open [the navigator file](guide/sources.html) in a local browser from your clone.

| Repository | Use in the course | Example |
| --- | --- | --- |
| [Awesome Systematic Trading](https://github.com/paperswithbacktest/awesome-systematic-trading) | Follow papers, lectures and strategy code from economic idea to dated execution rule. | [W29A · Compare ETF rules](weeks/week-29A/) |
| [Quant Trading Math](https://github.com/51bodila/quant-trading-math/tree/main) | Derive formulas by hand, then audit the functions, unit tests and synthetic returns. | [W41A · Audit a selected Sharpe ratio](weeks/week-41A/) |
| [Machine Learning for Trading](https://github.com/stefan-jansen/machine-learning-for-trading) | Use third-edition workflows, selected second-edition derivations and dated data examples. | [W24A · Replay a corrected graph](weeks/week-24A/) |
| [Awesome Quant](https://github.com/wilsonfreitas/awesome-quant) | Compare packages and data sources against an independent calculation. | [W22A · Check queue assumptions](weeks/week-22A/) |

Use the first assigned source as a starting point and the others as comparisons. Links to repository files pin the reviewed revision where available. External libraries, data providers and video sites may have their own terms or access limits. Keep the original notebook kernel for the local exercises. If you run upstream code, isolate it in a separate environment and follow its documented requirements. The course enables no paid APIs or live trading. Use the supplied fixtures when access is restricted and label any proxy calculation explicitly.

## Socratic tutor pilot

Open [Week 03](https://praveenmsft.github.io/quantlab-48-weeks/#week-03) and choose **Socratic tutor** to try the five-question diagnostic. Weeks **03, 06, 20, 24 and 30** include guided practice, transfer questions and spaced reviews. Browser practice is free. The optional VS Code discussion starts only when you send a prompt. Tutor results are separate from course progress.

[Read the tutor guide](TUTOR.md) for the two-hour routine, notebook inspector, scoring and backup instructions.

## Start in VS Code

1. If you already have the clone, use **File → Open Folder** on the directory containing this README. Otherwise select **Git: Clone** in the Command Palette and enter `https://github.com/PraveenMSFT/quantlab-48-weeks.git`. Anyone can read the public course. Use a personal fork to publish your own work.
2. Install the recommended Python and Jupyter extensions from **Extensions → Recommended**. With Anaconda or Miniconda, open an Anaconda Prompt or a Conda-enabled terminal in the repository root. Create the environment once.

   ```sh
   conda env create -f environment.yml
   conda activate quantlab
   python -m ipykernel install --user --name quantlab --display-name "Python (QuantLab)"
   ```

3. Choose **Python: Select Interpreter** and select `quantlab`. Open [the first notebook](weeks/week-01/lab.ipynb), click **Select Kernel** and choose **Python (QuantLab)**. The notebook kernel and the terminal interpreter should both use this environment. Alternatively, run `jupyter lab` from the activated environment.
4. Read the [weekly PDF](weeks/week-01/week.pdf). Run the setup and each starter cell in order. A **Pending** message identifies a remaining TODO. Predict the answer, complete the function, run its check and explain one failure case. Preserve the supplied checks. Before finishing, restart the kernel and run all cells.

The Python starters use the standard library and include local teaching data. Some assignments compare those results with published data that you obtain separately. The lightweight environment provides Python 3.12, JupyterLab, a kernel and notebook format support. Optional deeper exercises may require additional packages, data or tools. For example, install the packages for Week 1’s environment exercise with `conda install -n quantlab -c conda-forge pytest numpy pandas`.

## A weekly routine

- **Study for 45 minutes.** Read the linked section and derive a result or predict an output by hand.
- **Build for 55 minutes.** Complete the next notebook step or companion exercise. Keep the scope small and testable.
- **Verify for 20 minutes.** Check an edge case, record the evidence and mark your progress. On Saturday compare your work with the weekly submission criteria.

Use **Source Control** in VS Code to create a study branch, for example `study/week-01`. Review the diff, stage only the intended changes and commit with a specific message. Use **Publish Branch** once, then **Push** when ready. Keep private data, personal notes, secrets and progress exports outside the repository. Inspect notebook outputs before publishing changes.

## Check your work

Run these commands from the repository root. The first inspects structure and syntax. The remaining commands execute code from trusted notebooks and report passed and pending checks. A successful run can still contain unfinished exercises.

```sh
python tools/check_course.py
python tools/check_course.py --week 1 --run
python tools/check_course.py --week 06B --run
python tools/check_course.py --run
```

In VS Code, **Terminal → Run Task** provides shortcuts for the full notebook check, an SQL week selector and native builds. Inspect any unfamiliar code before execution. The course runner executes Python directly in your environment.

## Hosted notebooks

In [Google Colab](https://colab.research.google.com/), choose **File → Upload notebook** and select one local notebook such as `weeks/week-06A/lab.ipynb`. The self-contained Python lab runs without a mounted repository. Use the adjacent PDF separately. When finished, download the edited `.ipynb`, compare it with your local copy and commit the intended changes in VS Code. Other hosted Jupyter environments can use the same upload workflow. Upload only material you are permitted to share with the host.

## Study tracker

Open the [live study tracker](https://praveenmsft.github.io/quantlab-48-weeks/). All 64 weekly PDFs, notebooks and exercises are public. You can study as a guest or sign in to use the same progress on your phone and laptop.

**Returning learners** keep their original start date, checkmarks, notes, lab completions and tutor records under the same week IDs. The 16 new weeks start blank. Dates after an insertion move with the expanded schedule. A lower completion percentage reflects the larger number of sessions. Use the same browser origin for guest work or the same GitHub account for saved work.

1. **Sign in with GitHub** on the hosted tracker. Read the disclosure and choose **Continue with GitHub**. The app requests identity and email only. It has no repository permissions.
2. **Bring existing work across** if you want it in your account. Choose **Copy browser progress** and confirm, or **Keep separate**. The guest copy remains on that browser. When copying, checked items are combined. Review the confirmation before replacing a different cloud note or date.
3. **Wait for Synced** after making edits. Checkmarks, lab completion, notes and your start date save automatically. The tracker checks again on reconnect, when the tab regains focus and every minute while visible. **Sync now** checks immediately. If two devices edit the same note or date differently, review both versions before choosing one. Independent edits are combined.
4. **Return on another device or in a later week** by signing in with the same GitHub account. Each tab has its own sign-in session. Closing it can discard unsynced edits. If offline, keep it open and reconnect or use **Progress & backup → Export progress**. Sign out on shared devices. Signing out restores that browser's guest view and leaves saved account progress in the cloud.

Supabase stores progress separately from GitHub. Database access is restricted to the signed-in owner. Project administrators can access records. Keep financial credentials and sensitive information out of notes. JSON exports contain your notes in plain text. For technical details, see [deployment, privacy and tests](supabase/README.md).

### Local and guest tracking

Open [index.html](index.html) from your local folder in a browser for guest tracking. For a stable browser origin, start the following server at the repository root, then visit [127.0.0.1:8000](http://127.0.0.1:8000/). Press **Ctrl+C** in the serving terminal when finished.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Select a week, open its PDF and notebook, mark sessions and the lab, and add notes. **Progress & backup** lets you move the default start of Monday 4 January 2027 to another Monday. PDF dates remain fixed. The tracker counts 320 sessions, and weekly completion also requires its lab.

Guest progress uses browser storage. A local file, a local server and the public site each have their own storage. To move between them, **Export progress** at the original location, then **Import backup** in the intended guest or signed-in view. After confirmation a 64-week import replaces that view’s progress. A 48-week backup replaces only the original weeks and the start date, retaining any work in the added weeks. Export the current view first. Git and notebook checks operate independently.

## Companion exercises

**SQL and graphs.** Edit `starter.sql` in weeks 12, 14, 14A, 23, 24, 24A, 26 or 43. Run `python tools/sql_lab.py 24` with your chosen week code. For the added temporal graph lab run `python tools/sql_lab.py 24A`. The script creates a fresh in-memory SQLite database and displays the last query. Weeks 23, 24 and 26 also include Cypher templates for a disposable Neo4j graph using the schema documented in the file.

**C++17.** Weeks 31–34 and 45 pair a Python reference exercise with a compiled starter. Install CMake 3.20 or later and a C++17 toolchain such as Visual Studio Build Tools with Desktop development with C++, GCC or Clang. Use a terminal where the compiler is available.

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

For a single week, append `--target week31` to the build command and `-R "^week31$"` to the test command. CTest skips exercises that print **PENDING**. Complete the TODOs, rebuild, rerun and compare the resulting trace with your reference.

**Operations.** Week 2 includes a Compose exercise. Week 35’s workflow is an inactive example. Week 36 includes a Dockerfile with commands in its header. Use synthetic inputs and the supplied review and protocol templates in weeks 38 and 48. This course requires no brokerage account or live orders.

## Weekly directory

Select the week code for the folder, the lesson for its PDF or the lab title for its notebook. Each week includes a separate source list and a link to its tracker entry.

| Step | Week | Start | Lesson PDF | Hands-on notebook | Resources | Companion |
| ---: | --- | --- | --- | --- | --- | --- |
| 01 | [W01](weeks/week-01/) | 4 Jan 2027 | [Build a reproducible research workspace](weeks/week-01/week.pdf) | [Audit a tiny return calculator](weeks/week-01/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-01) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W01) | [AGENTS.example.md](weeks/week-01/AGENTS.example.md) |
| 02 | [W02](weeks/week-02/) | 11 Jan 2027 | [Run one complete pipeline](weeks/week-02/week.pdf) | [Replay a request exactly once](weeks/week-02/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-02) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W02) | [compose.yaml](weeks/week-02/compose.yaml) |
| 03 | [W03](weeks/week-03/) | 18 Jan 2027 | [How much should a signal change belief?](weeks/week-03/week.pdf) | [Audit an alert with a low base rate](weeks/week-03/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-03) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W03) | — |
| 04 | [W03A](weeks/week-03A/) | 25 Jan 2027 | [Bayes with dependent evidence](weeks/week-03A/week.pdf) | [Reprice an alert with dependent reports](weeks/week-03A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-03A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W03A) | — |
| 05 | [W04](weeks/week-04/) | 1 Feb 2027 | [Expected return, dependence and risk](weeks/week-04/week.pdf) | [Reconcile analytic and simulated risk](weeks/week-04/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-04) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W04) | — |
| 06 | [W04A](weeks/week-04A/) | 8 Feb 2027 | [Sampling error and coverage](weeks/week-04A/week.pdf) | [Measure coverage under dependence](weeks/week-04A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-04A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W04A) | — |
| 07 | [W05](weeks/week-05/) | 15 Feb 2027 | [Linear algebra for risk and prediction](weeks/week-05/week.pdf) | [Fit a line and constrain an allocation](weeks/week-05/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-05) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W05) | — |
| 08 | [W05A](weeks/week-05A/) | 22 Feb 2027 | [Conditioning and constrained risk](weeks/week-05A/week.pdf) | [Stress-test a nearly singular covariance matrix](weeks/week-05A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-05A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W05A) | — |
| 09 | [W06](weeks/week-06/) | 1 Mar 2027 | [What counts as statistical evidence?](weeks/week-06/week.pdf) | [Separate estimation from statistical evidence](weeks/week-06/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-06) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06) | — |
| 10 | [W06A](weeks/week-06A/) | 8 Mar 2027 | [Estimation, power and regression](weeks/week-06A/week.pdf) | [Trace regression bias and power](weeks/week-06A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-06A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06A) | — |
| 11 | [W06B](weeks/week-06B/) | 15 Mar 2027 | [Selection, shrinkage and calibration](weeks/week-06B/week.pdf) | [Audit a family of signals and a probability forecast](weeks/week-06B/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-06B) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W06B) | — |
| 12 | [W07](weeks/week-07/) | 22 Mar 2027 | [Random walks and event clocks](weeks/week-07/week.pdf) | [Generate a reproducible event clock](weeks/week-07/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-07) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W07) | — |
| 13 | [W08](weeks/week-08/) | 29 Mar 2027 | [From Brownian motion to simulated prices](weeks/week-08/week.pdf) | [Compare exact and Euler price paths](weeks/week-08/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-08) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W08) | — |
| 14 | [W09](weeks/week-09/) | 5 Apr 2027 | [Pricing by replication](weeks/week-09/week.pdf) | [Replicate a one-period European option](weeks/week-09/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-09) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W09) | — |
| 15 | [W10](weeks/week-10/) | 12 Apr 2027 | [Volatility, sensitivities and hedging error](weeks/week-10/week.pdf) | [Invert a price and audit the Greeks](weeks/week-10/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-10) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W10) | — |
| 16 | [W10A](weeks/week-10A/) | 19 Apr 2027 | [Pricing assumptions under stress](weeks/week-10A/week.pdf) | [Balance a hedge with dividends and fees](weeks/week-10A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-10A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W10A) | — |
| 17 | [W11](weeks/week-11/) | 26 Apr 2027 | [Read a business through three statements](weeks/week-11/week.pdf) | [Reconcile a fictional annual report](weeks/week-11/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-11) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W11) | — |
| 18 | [W12](weeks/week-12/) | 3 May 2027 | [Which facts were available then?](weeks/week-12/week.pdf) | [Replay a filing before and after correction](weeks/week-12/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-12) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W12) | [starter.sql](weeks/week-12/starter.sql) |
| 19 | [W13](weeks/week-13/) | 10 May 2027 | [Compare peers without hindsight](weeks/week-13/week.pdf) | [Audit dated peers and market exposure](weeks/week-13/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-13) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W13) | — |
| 20 | [W14](weeks/week-14/) | 17 May 2027 | [Macro releases and the revision problem](weeks/week-14/week.pdf) | [Build a release-aware macro feature](weeks/week-14/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-14) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W14) | [starter.sql](weeks/week-14/starter.sql) |
| 21 | [W14A](weeks/week-14A/) | 24 May 2027 | [Reconstruct an information vintage](weeks/week-14A/week.pdf) | [Recover a feature from a filing and a macro vintage](weeks/week-14A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-14A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W14A) | [starter.sql](weeks/week-14A/starter.sql) |
| 22 | [W15](weeks/week-15/) | 31 May 2027 | [A research agent with a bounded task](weeks/week-15/week.pdf) | [Build a research workflow that can say “unknown”](weeks/week-15/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-15) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W15) | — |
| 23 | [W16](weeks/week-16/) | 7 Jun 2027 | [Company, peer and market research](weeks/week-16/week.pdf) | [Build a dated company brief from four evidence packets](weeks/week-16/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-16) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W16) | — |
| 24 | [W17](weeks/week-17/) | 14 Jun 2027 | [Can the research agent be trusted?](weeks/week-17/week.pdf) | [Evaluate evidence retrieval and repeated answers](weeks/week-17/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-17) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W17) | — |
| 25 | [W18](weeks/week-18/) | 21 Jun 2027 | [Turn evidence into testable hypotheses](weeks/week-18/week.pdf) | [Replay a versioned hypothesis queue](weeks/week-18/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-18) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W18) | — |
| 26 | [W18A](weeks/week-18A/) | 28 Jun 2027 | [Read a paper like a reviewer](weeks/week-18A/week.pdf) | [Compare a research claim with a placebo](weeks/week-18A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-18A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W18A) | — |
| 27 | [W19](weeks/week-19/) | 5 Jul 2027 | [Orders, queues and exchange events](weeks/week-19/week.pdf) | [Match a limit buy against a price-time queue](weeks/week-19/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-19) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W19) | — |
| 28 | [W20](weeks/week-20/) | 12 Jul 2027 | [Read a real limit order book](weeks/week-20/week.pdf) | [Inspect a quote and walk visible depth](weeks/week-20/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-20) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W20) | — |
| 29 | [W21](weeks/week-21/) | 19 Jul 2027 | [Execution quality and inventory risk](weeks/week-21/week.pdf) | [Stress inventory and queue assumptions](weeks/week-21/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-21) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W21) | — |
| 30 | [W22](weeks/week-22/) | 26 Jul 2027 | [Replay and reconcile each fill](weeks/week-22/week.pdf) | [Recover a feed gap and protect the ledger](weeks/week-22/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-22) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W22) | — |
| 31 | [W22A](weeks/week-22A/) | 2 Aug 2027 | [Queue assumptions and non-fills](weeks/week-22A/week.pdf) | [Trace queue position and the cost of a non-fill](weeks/week-22A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-22A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W22A) | — |
| 32 | [W23](weeks/week-23/) | 9 Aug 2027 | [A financial graph with stable identity](weeks/week-23/week.pdf) | [Resolve a reused ticker and trace its claims](weeks/week-23/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-23) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W23) | [starter.cypher](weeks/week-23/starter.cypher) · [starter.sql](weeks/week-23/starter.sql) |
| 33 | [W24](weeks/week-24/) | 16 Aug 2027 | [Ask what was known on a past date](weeks/week-24/week.pdf) | [Reconstruct a correction on two independent clocks](weeks/week-24/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-24) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W24) | [starter.cypher](weeks/week-24/starter.cypher) · [starter.sql](weeks/week-24/starter.sql) |
| 34 | [W24A](weeks/week-24A/) | 23 Aug 2027 | [Audit a temporal graph](weeks/week-24A/week.pdf) | [Recover a dated evidence path after a correction](weeks/week-24A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-24A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W24A) | [starter.sql](weeks/week-24A/starter.sql) |
| 35 | [W25](weeks/week-25/) | 30 Aug 2027 | [Explain a trade from the event log](weeks/week-25/week.pdf) | [Trace a disputed fill and reconcile the daily mark](weeks/week-25/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-25) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W25) | — |
| 36 | [W26](weeks/week-26/) | 6 Sep 2027 | [Does a graph improve research?](weeks/week-26/week.pdf) | [Compare flat search with a dated graph](weeks/week-26/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-26) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W26) | [starter.cypher](weeks/week-26/starter.cypher) · [starter.sql](weeks/week-26/starter.sql) |
| 37 | [W27](weeks/week-27/) | 13 Sep 2027 | [Financial time series and factors](weeks/week-27/week.pdf) | [Separate return dynamics from factor exposure](weeks/week-27/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-27) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W27) | — |
| 38 | [W27A](weeks/week-27A/) | 20 Sep 2027 | [Dependence, breaks and volatility](weeks/week-27A/week.pdf) | [Score volatility forecasts across a break](weeks/week-27A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-27A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W27A) | — |
| 39 | [W28](weeks/week-28/) | 27 Sep 2027 | [Features and labels at three horizons](weeks/week-28/week.pdf) | [Audit a three-horizon feature registry](weeks/week-28/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-28) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28) | — |
| 40 | [W28A](weeks/week-28A/) | 4 Oct 2027 | [Label maturity and purged validation](weeks/week-28A/week.pdf) | [Remove unresolved labels from validation folds](weeks/week-28A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-28A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28A) | — |
| 41 | [W28B](weeks/week-28B/) | 11 Oct 2027 | [Compare prediction models fairly](weeks/week-28B/week.pdf) | [Compare ridge and a tree ensemble on frozen folds](weeks/week-28B/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-28B) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28B) | — |
| 42 | [W29](weeks/week-29/) | 18 Oct 2027 | [Strategies, allocation and costs](weeks/week-29/week.pdf) | [Rebalance from drifted weights and charge both sides](weeks/week-29/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-29) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W29) | — |
| 43 | [W29A](weeks/week-29A/) | 25 Oct 2027 | [Reconcile an ETF strategy](weeks/week-29A/week.pdf) | [Reconcile active weights, cash and trading costs](weeks/week-29A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-29A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W29A) | — |
| 44 | [W30](weeks/week-30/) | 1 Nov 2027 | [Backtests that can fail honestly](weeks/week-30/week.pdf) | [Build a paired walk-forward comparison](weeks/week-30/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-30) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W30) | — |
| 45 | [W30A](weeks/week-30A/) | 8 Nov 2027 | [Reproduce a published statistic](weeks/week-30A/week.pdf) | [Reproduce the diversified factor’s volatility](weeks/week-30A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-30A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W30A) | — |
| 46 | [W31](weeks/week-31/) | 15 Nov 2027 | [Port a tested component to C++](weeks/week-31/week.pdf) | [Match integer book updates across languages](weeks/week-31/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-31) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W31) | [starter.cpp](weeks/week-31/starter.cpp) |
| 47 | [W32](weeks/week-32/) | 22 Nov 2027 | [Measure the cost of a design](weeks/week-32/week.pdf) | [Measure throughput and tail latency separately](weeks/week-32/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-32) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W32) | [starter.cpp](weeks/week-32/starter.cpp) |
| 48 | [W33](weeks/week-33/) | 29 Nov 2027 | [Move events safely between threads](weeks/week-33/week.pdf) | [Check wraparound and FIFO delivery](weeks/week-33/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-33) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W33) | [starter.cpp](weeks/week-33/starter.cpp) |
| 49 | [W34](weeks/week-34/) | 6 Dec 2027 | [Decode, recover and isolate the fast path](weeks/week-34/week.pdf) | [Decode a toy packet and repair a gap](weeks/week-34/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-34) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W34) | [starter.cpp](weeks/week-34/starter.cpp) |
| 50 | [W35](weeks/week-35/) | 13 Dec 2027 | [Run the pipeline unattended](weeks/week-35/week.pdf) | [Resume a daily job after an interrupted commit](weeks/week-35/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-35) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W35) | [workflow.example.yml](weeks/week-35/workflow.example.yml) |
| 51 | [W36](weeks/week-36/) | 20 Dec 2027 | [Deploy and observe a private test system](weeks/week-36/week.pdf) | [Detect overload and verify an in-memory restore](weeks/week-36/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-36) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W36) | [Dockerfile](weeks/week-36/Dockerfile) |
| 52 | [W37](weeks/week-37/) | 27 Dec 2027 | [Risk limits, review and rollback](weeks/week-37/week.pdf) | [Pause a simulated venue when limits expire](weeks/week-37/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-37) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W37) | — |
| 53 | [W38](weeks/week-38/) | 3 Jan 2028 | [Demonstrate the first working system](weeks/week-38/week.pdf) | [Reproduce one complete simulated decision](weeks/week-38/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-38) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W38) | [review.md](weeks/week-38/review.md) |
| 54 | [W39](weeks/week-39/) | 10 Jan 2028 | [When does an effect have a causal meaning?](weeks/week-39/week.pdf) | [Recover a known effect under confounding](weeks/week-39/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-39) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W39) | — |
| 55 | [W40](weeks/week-40/) | 17 Jan 2028 | [Forecast distributions and transfer uncertainty](weeks/week-40/week.pdf) | [Score probabilities and calibrate intervals](weeks/week-40/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-40) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W40) | — |
| 56 | [W41](weeks/week-41/) | 24 Jan 2028 | [A fixed-sample statistical referee](weeks/week-41/week.pdf) | [Audit selection before opening a holdout](weeks/week-41/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-41) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W41) | — |
| 57 | [W41A](weeks/week-41A/) | 31 Jan 2028 | [Challenge a selected result](weeks/week-41A/week.pdf) | [Audit Sharpe ratios under alternative trial histories](weeks/week-41A/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-41A) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W41A) | — |
| 58 | [W42](weeks/week-42/) | 7 Feb 2028 | [Monitor evidence without repeated peeking](weeks/week-42/week.pdf) | [Observe a predeclared evidence boundary](weeks/week-42/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-42) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W42) | — |
| 59 | [W43](weeks/week-43/) | 14 Feb 2028 | [Compress memory without changing history](weeks/week-43/week.pdf) | [Compress a revision history without losing answers](weeks/week-43/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-43) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W43) | [starter.sql](weeks/week-43/starter.sql) |
| 60 | [W44](weeks/week-44/) | 21 Feb 2028 | [Compile a research view into a rule](weeks/week-44/week.pdf) | [Turn a liquidity view into a bounded policy](weeks/week-44/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-44) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W44) | — |
| 61 | [W45](weeks/week-45/) | 28 Feb 2028 | [Enforce the approved runtime limits](weeks/week-45/week.pdf) | [Check integer rounding and policy fallback](weeks/week-45/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-45) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W45) | [starter.cpp](weeks/week-45/starter.cpp) |
| 62 | [W46](weeks/week-46/) | 6 Mar 2028 | [Turn outcomes into research questions](weeks/week-46/week.pdf) | [Detect an execution-cost incident without retraining](weeks/week-46/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-46) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W46) | — |
| 63 | [W47](weeks/week-47/) | 13 Mar 2028 | [What is the extra system worth?](weeks/week-47/week.pdf) | [Separate research productivity from net economic value](weeks/week-47/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-47) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W47) | — |
| 64 | [W48](weeks/week-48/) | 20 Mar 2028 | [Launch a prospective paper study](weeks/week-48/week.pdf) | [Rehearse a locked prospective review](weeks/week-48/lab.ipynb) | [Study](https://praveenmsft.github.io/quantlab-48-weeks/#week-48) · [Sources](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W48) | [protocol.md](weeks/week-48/protocol.md) |
