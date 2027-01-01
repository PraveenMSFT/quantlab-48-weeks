# QuantLab • Agentic quantitative intelligence

Build and audit a financial research system over **48 weeks**, with five two-hour sessions each week. Work from probability and financial statements through time-aware research, simulated execution, C++ performance and a paper-only capstone.

[Study guide](guide/QuantLab.pdf) · [Week 1](weeks/week-01/) · [First lab](weeks/week-01/lab.ipynb) · [Weekly directory](#weekly-directory) · [Study tracker](#study-tracker)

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

The starter exercises use Python’s standard library and synthetic data. The lightweight environment provides Python 3.12, JupyterLab, a kernel and notebook format support. Optional deeper exercises may require additional packages, data or tools. For example, install the packages for Week 1’s environment exercise with `conda install -n quantlab -c conda-forge pytest numpy pandas`.

## A weekly routine

- **Study for 45 minutes.** Read the linked section and derive a result or predict an output by hand.
- **Build for 55 minutes.** Complete the next notebook step or companion exercise. Keep the scope small and testable.
- **Verify for 20 minutes.** Check an edge case, record the evidence and mark your progress. On Saturday compare your work with the weekly submission criteria.

Use **Source Control** in VS Code to create a study branch, for example `study/week-01`. Review the diff, stage only the intended changes and commit with a specific message. Use **Publish Branch** once, then **Push** when ready. Keep private data, personal notes, secrets and progress exports outside the repository. Inspect notebook outputs before publishing changes.

## Check your work

Run these commands from the repository root. The first inspects structure and syntax. The other two execute code from trusted notebooks and report passed and pending checks. A successful run can still contain unfinished exercises.

```sh
python tools/check_course.py
python tools/check_course.py --week 1 --run
python tools/check_course.py --run
```

In VS Code, **Terminal → Run Task** provides shortcuts for the full notebook check, an SQL week selector and native builds. Inspect any unfamiliar code before execution. The course runner executes Python directly in your environment.

## Hosted notebooks

In [Google Colab](https://colab.research.google.com/), choose **File → Upload notebook** and select one local `weeks/week-NN/lab.ipynb`. The self-contained Python lab runs without a mounted repository. Use the adjacent PDF separately. When finished, download the edited `.ipynb`, compare it with your local copy and commit the intended changes in VS Code. Other hosted Jupyter environments can use the same upload workflow. Upload only material you are permitted to share with the host.

## Study tracker

Open the [live study tracker](https://praveenmsft.github.io/quantlab-48-weeks/). All 48 weekly PDFs, notebooks and exercises are public. You can study as a guest or sign in to use the same progress on your phone and laptop.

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

Select a week, open its PDF and notebook, mark sessions and the lab, and add notes. **Progress & backup** lets you move the default start of Monday 4 January 2027 to another Monday. PDF dates remain fixed. The tracker counts 240 sessions, and weekly completion also requires its lab.

Guest progress uses browser storage. A local file, a local server and the public site each have their own storage. To move between them, **Export progress** at the original location, then **Import backup** in the intended guest or signed-in view. Import replaces that view's current progress after confirmation. Git and notebook checks operate independently.

## Companion exercises

**SQL and graphs.** Edit `starter.sql` in weeks 12, 14, 23, 24, 26 or 43. Run `python tools/sql_lab.py 24` with your chosen week number. The script creates a fresh in-memory SQLite database and displays the last query. Weeks 23, 24 and 26 also include Cypher templates for a disposable Neo4j graph using the schema documented in the file.

**C++17.** Weeks 31–34 and 45 pair a Python reference exercise with a compiled starter. Install CMake 3.20 or later and a C++17 toolchain such as Visual Studio Build Tools with Desktop development with C++, GCC or Clang. Use a terminal where the compiler is available.

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

For a single week, append `--target week31` to the build command and `-R "^week31$"` to the test command. CTest skips exercises that print **PENDING**. Complete the TODOs, rebuild, rerun and compare the resulting trace with your reference.

**Operations.** Week 2 includes a Compose exercise. Week 35’s workflow is an inactive example. Week 36 includes a Dockerfile with commands in its header. Use synthetic inputs and the supplied review and protocol templates in weeks 38 and 48. This course requires no brokerage account or live orders.

## Weekly directory

Select a week number for its folder, a lesson title for the PDF or a lab title for the notebook.

| Week | Lesson PDF | Hands-on notebook | Companion |
| --- | --- | --- | --- |
| [01](weeks/week-01/) | [Build a reproducible research workspace](weeks/week-01/week.pdf) | [Audit a tiny return calculator](weeks/week-01/lab.ipynb) | [AGENTS.example.md](weeks/week-01/AGENTS.example.md) |
| [02](weeks/week-02/) | [Run one complete pipeline](weeks/week-02/week.pdf) | [Replay a request exactly once](weeks/week-02/lab.ipynb) | [compose.yaml](weeks/week-02/compose.yaml) |
| [03](weeks/week-03/) | [How much should a signal change belief?](weeks/week-03/week.pdf) | [Audit an alert with a low base rate](weeks/week-03/lab.ipynb) | — |
| [04](weeks/week-04/) | [Expected return, dependence and risk](weeks/week-04/week.pdf) | [Reconcile analytic and simulated risk](weeks/week-04/lab.ipynb) | — |
| [05](weeks/week-05/) | [Linear algebra for risk and prediction](weeks/week-05/week.pdf) | [Fit a line and constrain an allocation](weeks/week-05/lab.ipynb) | — |
| [06](weeks/week-06/) | [What counts as statistical evidence?](weeks/week-06/week.pdf) | [Separate estimation from statistical evidence](weeks/week-06/lab.ipynb) | — |
| [07](weeks/week-07/) | [Random walks and event clocks](weeks/week-07/week.pdf) | [Generate a reproducible event clock](weeks/week-07/lab.ipynb) | — |
| [08](weeks/week-08/) | [From Brownian motion to simulated prices](weeks/week-08/week.pdf) | [Compare exact and Euler price paths](weeks/week-08/lab.ipynb) | — |
| [09](weeks/week-09/) | [Pricing by replication](weeks/week-09/week.pdf) | [Replicate a one-period European option](weeks/week-09/lab.ipynb) | — |
| [10](weeks/week-10/) | [Volatility, sensitivities and hedging error](weeks/week-10/week.pdf) | [Invert a price and audit the Greeks](weeks/week-10/lab.ipynb) | — |
| [11](weeks/week-11/) | [Read a business through three statements](weeks/week-11/week.pdf) | [Reconcile a fictional annual report](weeks/week-11/lab.ipynb) | — |
| [12](weeks/week-12/) | [Which facts were available then?](weeks/week-12/week.pdf) | [Replay a filing before and after correction](weeks/week-12/lab.ipynb) | [starter.sql](weeks/week-12/starter.sql) |
| [13](weeks/week-13/) | [Compare peers without hindsight](weeks/week-13/week.pdf) | [Audit dated peers and market exposure](weeks/week-13/lab.ipynb) | — |
| [14](weeks/week-14/) | [Macro releases and the revision problem](weeks/week-14/week.pdf) | [Build a release-aware macro feature](weeks/week-14/lab.ipynb) | [starter.sql](weeks/week-14/starter.sql) |
| [15](weeks/week-15/) | [A research agent with a bounded task](weeks/week-15/week.pdf) | [Build a research workflow that can say “unknown”](weeks/week-15/lab.ipynb) | — |
| [16](weeks/week-16/) | [Company, peer and market research](weeks/week-16/week.pdf) | [Build a dated company brief from four evidence packets](weeks/week-16/lab.ipynb) | — |
| [17](weeks/week-17/) | [Can the research agent be trusted?](weeks/week-17/week.pdf) | [Evaluate evidence retrieval and repeated answers](weeks/week-17/lab.ipynb) | — |
| [18](weeks/week-18/) | [Turn evidence into testable hypotheses](weeks/week-18/week.pdf) | [Replay a versioned hypothesis queue](weeks/week-18/lab.ipynb) | — |
| [19](weeks/week-19/) | [Orders, queues and exchange events](weeks/week-19/week.pdf) | [Match a limit buy against a price-time queue](weeks/week-19/lab.ipynb) | — |
| [20](weeks/week-20/) | [Read a real limit order book](weeks/week-20/week.pdf) | [Inspect a quote and walk visible depth](weeks/week-20/lab.ipynb) | — |
| [21](weeks/week-21/) | [Execution quality and inventory risk](weeks/week-21/week.pdf) | [Stress inventory and queue assumptions](weeks/week-21/lab.ipynb) | — |
| [22](weeks/week-22/) | [Replay and reconcile each fill](weeks/week-22/week.pdf) | [Recover a feed gap and protect the ledger](weeks/week-22/lab.ipynb) | — |
| [23](weeks/week-23/) | [A financial graph with stable identity](weeks/week-23/week.pdf) | [Resolve a reused ticker and trace its claims](weeks/week-23/lab.ipynb) | [starter.cypher](weeks/week-23/starter.cypher) · [starter.sql](weeks/week-23/starter.sql) |
| [24](weeks/week-24/) | [Ask what was known on a past date](weeks/week-24/week.pdf) | [Reconstruct a correction on two independent clocks](weeks/week-24/lab.ipynb) | [starter.cypher](weeks/week-24/starter.cypher) · [starter.sql](weeks/week-24/starter.sql) |
| [25](weeks/week-25/) | [Explain a trade from the event log](weeks/week-25/week.pdf) | [Trace a disputed fill and reconcile the daily mark](weeks/week-25/lab.ipynb) | — |
| [26](weeks/week-26/) | [Does a graph improve research?](weeks/week-26/week.pdf) | [Compare flat search with a dated graph](weeks/week-26/lab.ipynb) | [starter.cypher](weeks/week-26/starter.cypher) · [starter.sql](weeks/week-26/starter.sql) |
| [27](weeks/week-27/) | [Financial time series and factors](weeks/week-27/week.pdf) | [Separate return dynamics from factor exposure](weeks/week-27/lab.ipynb) | — |
| [28](weeks/week-28/) | [Features and labels at three horizons](weeks/week-28/week.pdf) | [Audit a three-horizon feature registry](weeks/week-28/lab.ipynb) | — |
| [29](weeks/week-29/) | [Strategies, allocation and costs](weeks/week-29/week.pdf) | [Rebalance from drifted weights and charge both sides](weeks/week-29/lab.ipynb) | — |
| [30](weeks/week-30/) | [Backtests that can fail honestly](weeks/week-30/week.pdf) | [Build a paired walk-forward comparison](weeks/week-30/lab.ipynb) | — |
| [31](weeks/week-31/) | [Port a tested component to C++](weeks/week-31/week.pdf) | [Match integer book updates across languages](weeks/week-31/lab.ipynb) | [starter.cpp](weeks/week-31/starter.cpp) |
| [32](weeks/week-32/) | [Measure the cost of a design](weeks/week-32/week.pdf) | [Measure throughput and tail latency separately](weeks/week-32/lab.ipynb) | [starter.cpp](weeks/week-32/starter.cpp) |
| [33](weeks/week-33/) | [Move events safely between threads](weeks/week-33/week.pdf) | [Check wraparound and FIFO delivery](weeks/week-33/lab.ipynb) | [starter.cpp](weeks/week-33/starter.cpp) |
| [34](weeks/week-34/) | [Decode, recover and isolate the fast path](weeks/week-34/week.pdf) | [Decode a toy packet and repair a gap](weeks/week-34/lab.ipynb) | [starter.cpp](weeks/week-34/starter.cpp) |
| [35](weeks/week-35/) | [Run the pipeline unattended](weeks/week-35/week.pdf) | [Resume a daily job after an interrupted commit](weeks/week-35/lab.ipynb) | [workflow.example.yml](weeks/week-35/workflow.example.yml) |
| [36](weeks/week-36/) | [Deploy and observe a private test system](weeks/week-36/week.pdf) | [Detect overload and verify an in-memory restore](weeks/week-36/lab.ipynb) | [Dockerfile](weeks/week-36/Dockerfile) |
| [37](weeks/week-37/) | [Risk limits, review and rollback](weeks/week-37/week.pdf) | [Pause a simulated venue when limits expire](weeks/week-37/lab.ipynb) | — |
| [38](weeks/week-38/) | [Demonstrate the first working system](weeks/week-38/week.pdf) | [Reproduce one complete simulated decision](weeks/week-38/lab.ipynb) | [review.md](weeks/week-38/review.md) |
| [39](weeks/week-39/) | [When does an effect have a causal meaning?](weeks/week-39/week.pdf) | [Recover a known effect under confounding](weeks/week-39/lab.ipynb) | — |
| [40](weeks/week-40/) | [Forecast distributions and transfer uncertainty](weeks/week-40/week.pdf) | [Score probabilities and calibrate intervals](weeks/week-40/lab.ipynb) | — |
| [41](weeks/week-41/) | [A fixed-sample statistical referee](weeks/week-41/week.pdf) | [Audit selection before opening a holdout](weeks/week-41/lab.ipynb) | — |
| [42](weeks/week-42/) | [Monitor evidence without repeated peeking](weeks/week-42/week.pdf) | [Observe a predeclared evidence boundary](weeks/week-42/lab.ipynb) | — |
| [43](weeks/week-43/) | [Compress memory without changing history](weeks/week-43/week.pdf) | [Compress a revision history without losing answers](weeks/week-43/lab.ipynb) | [starter.sql](weeks/week-43/starter.sql) |
| [44](weeks/week-44/) | [Compile a research view into a rule](weeks/week-44/week.pdf) | [Turn a liquidity view into a bounded policy](weeks/week-44/lab.ipynb) | — |
| [45](weeks/week-45/) | [Enforce the approved runtime limits](weeks/week-45/week.pdf) | [Check integer rounding and policy fallback](weeks/week-45/lab.ipynb) | [starter.cpp](weeks/week-45/starter.cpp) |
| [46](weeks/week-46/) | [Turn outcomes into research questions](weeks/week-46/week.pdf) | [Detect an execution-cost incident without retraining](weeks/week-46/lab.ipynb) | — |
| [47](weeks/week-47/) | [What is the extra system worth?](weeks/week-47/week.pdf) | [Separate research productivity from net economic value](weeks/week-47/lab.ipynb) | — |
| [48](weeks/week-48/) | [Launch a prospective paper study](weeks/week-48/week.pdf) | [Rehearse a locked prospective review](weeks/week-48/lab.ipynb) | [protocol.md](weeks/week-48/protocol.md) |
