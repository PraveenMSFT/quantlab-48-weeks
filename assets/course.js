window.QUANTLAB = [
 {
  "n": 1,
  "title": "Build a reproducible research workspace",
  "goal": "Create a private project that another person can run from a clean checkout. Keep the first calculation small enough to audit by hand.",
  "proof": "A setup guide, one reviewed change and passing tests. A price move from 100 to 103 returns 0.03. An invalid starting price raises an error.",
  "block": "Research environment",
  "group": 0,
  "lab": "Audit a tiny return calculator",
  "extra": [
   "AGENTS.example.md"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "4 Jan",
    "title": "Choose one shell",
    "key": "WS",
    "section": "Install and verify a distribution",
    "task": "Use WSL2 or an existing Linux shell. Record the working directory, Git, Python and compiler versions. Start a fresh shell and find the same project.",
    "source": "Microsoft Learn / Install Linux on Windows with WSL",
    "url": "https://learn.microsoft.com/en-us/windows/wsl/install"
   },
   {
    "day": "Tuesday",
    "date": "5 Jan",
    "title": "Review a small change",
    "key": "GT",
    "section": "§§2.1–2.4 and 3.2, basic branching",
    "task": "Create src, tests, data and runs. Ignore private data and credentials. Commit a README, change it on a branch, inspect the diff and undo one edit.",
    "source": "Chacon & Straub / Pro Git, 2nd ed.",
    "url": "https://git-scm.com/book/en/v2"
   },
   {
    "day": "Thursday",
    "date": "7 Jan",
    "title": "Set the coding agent’s remit",
    "key": "AG",
    "section": "Project instructions and discovery",
    "task": "Write five rules covering data cutoffs, permitted files, test ownership, offline execution and review. Ask the agent to restate its task before it edits.",
    "source": "OpenAI / Codex project instructions in AGENTS.md",
    "url": "https://developers.openai.com/codex/guides/agents-md/"
   },
   {
    "day": "Friday",
    "date": "8 Jan",
    "title": "Isolate the Python environment",
    "key": "PY",
    "section": "§§12.2–12.3, venv and pip",
    "task": "Install pytest, NumPy and pandas into a virtual environment. Save dependency versions. Write a simple return function and rebuild the environment once.",
    "source": "Python tutorial / §12 Virtual environments and packages",
    "url": "https://docs.python.org/3/tutorial/venv.html"
   },
   {
    "day": "Saturday",
    "date": "9 Jan",
    "title": "Write the test first",
    "key": "PT",
    "section": "Parametrizing test functions",
    "task": "Supply 100→103, 100→90 and 0→1 as fixtures. Have the agent implement the function. Swap the denominator on purpose and prove a test fails.",
    "source": "pytest / Parametrizing fixtures and test functions",
    "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 2,
  "title": "Run one complete pipeline",
  "goal": "Pass a dated observation through storage, a decision rule and a simulated ledger. Keep this tiny example as the integration test for later weeks.",
  "proof": "A one-command demonstration plus a run log. Two runs give identical decisions, one record per event and no external orders. Apply the date split on p. 8 at first import.",
  "block": "Research environment",
  "group": 0,
  "lab": "Replay a request exactly once",
  "extra": [
   "compose.yaml"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "11 Jan",
    "title": "Keep state across restarts",
    "key": "DC",
    "section": "Compose quickstart, services and volumes",
    "task": "Sketch a runner and a database. For the minimum build, persist a local SQLite file. Stop the process, reopen it and retrieve the same two event IDs.",
    "source": "Docker / Compose quickstart",
    "url": "https://docs.docker.com/compose/gettingstarted/"
   },
   {
    "day": "Tuesday",
    "date": "12 Jan",
    "title": "Protect independent checks",
    "key": "CI",
    "section": "Set up Python and run tests with pytest",
    "task": "Run tests locally and draft the same steps for continuous integration. Inject a duplicate ID. Confirm the check fails without exposing a private repository.",
    "source": "GitHub Actions / Building and testing Python",
    "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
   },
   {
    "day": "Thursday",
    "date": "14 Jan",
    "title": "Validate every input",
    "key": "DT",
    "section": "Model validation and extra fields",
    "task": "Define event_id, asset, observed_at, available_at and price. Reject unknown fields, nonpositive prices and missing offsets. Keep secrets outside fixtures.",
    "source": "Pydantic / Models, validation and extra fields",
    "url": "https://docs.pydantic.dev/latest/concepts/models/"
   },
   {
    "day": "Friday",
    "date": "15 Jan",
    "title": "Limit a coding task",
    "key": "AG",
    "section": "Project-level instructions",
    "task": "Allow edits only to the loader. Give it valid and invalid rows, a command budget and a stop condition. Review the change against a test it could not edit.",
    "source": "OpenAI / Codex project instructions in AGENTS.md",
    "url": "https://developers.openai.com/codex/guides/agents-md/"
   },
   {
    "day": "Saturday",
    "date": "16 Jan",
    "title": "Replay a tiny decision",
    "key": "DB",
    "section": "Tutorial, constraints and transactions",
    "task": "Use prices 100, 103, 102. After observing 103, record a simulated request. Fill only at 102. Interrupt the write, rerun and verify one committed fill.",
    "source": "Python / sqlite3 tutorial and connection backup",
    "url": "https://docs.python.org/3/library/sqlite3.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 3,
  "title": "How much should a signal change belief?",
  "goal": "Compute conditional probabilities from counts, odds and distributions. Explain why a seemingly accurate alert can generate mostly false positives.",
  "proof": "A notebook with 15 short calculations, three per session. Get at least 12 right unaided, then correct every error. Recompute the alert after halving prevalence.",
  "block": "Probability, statistics and optimisation",
  "group": 1,
  "lab": "Audit an alert with a low base rate",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "18 Jan",
    "title": "Count possible outcomes",
    "key": "P",
    "section": "Classes 1–2, counting and independence",
    "task": "List all eight paths of three binary moves. Count exactly two gains and at least two gains. Compare the fair independent case with three perfectly linked moves.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Tuesday",
    "date": "19 Jan",
    "title": "Condition on evidence",
    "key": "P",
    "section": "Class 3, conditioning and total probability",
    "task": "Draw a 2×2 table for 1,000 cases with 5% prevalence, 80% sensitivity and 10% false-positive rate. Calculate the marginal alert rate and reverse the condition.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Thursday",
    "date": "21 Jan",
    "title": "Update with Bayes’ rule",
    "key": "Q",
    "section": "Problem set 2, Q2 and solution",
    "task": "Solve the published exercise first. Convert prior probability to odds and multiply by a likelihood ratio. Explain why a duplicate news story cannot be counted twice.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Friday",
    "date": "22 Jan",
    "title": "Choose a counting model",
    "key": "P",
    "section": "Class 4, discrete random variables",
    "task": "Compare Bernoulli success, binomial hits and Poisson arrivals. For ten independent trials with p = 0.2 compute zero, one and at least two hits. Verify by simulation.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Saturday",
    "date": "23 Jan",
    "title": "Distinguish density from probability",
    "key": "P",
    "section": "Classes 5b–d and 6a, continuous variables",
    "task": "Integrate a uniform density, then use a normal CDF for a tail. Compare matched-variance normal and Student t draws. Explain why density at a point is not its mass.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   }
  ],
  "worked": 59
 },
 {
  "n": 4,
  "title": "Expected return, dependence and risk",
  "goal": "Build a Monte Carlo check that can detect a wrong analytical answer. Keep outcome variability separate from uncertainty in the estimated mean.",
  "proof": "A seeded risk notebook with an analytic benchmark, Monte Carlo error bars and convergence plot. Explain why a larger sample cannot remove model bias.",
  "block": "Probability, statistics and optimisation",
  "group": 1,
  "lab": "Reconcile analytic and simulated risk",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "25 Jan",
    "title": "Calculate payoff moments",
    "key": "Q",
    "section": "Problem set 3, Q3 and solution",
    "task": "Use payoffs +2 and −1 with probabilities 0.6 and 0.4. Derive the first two moments by hand. Verify the variance with 10,000 draws and report the simulation error.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Tuesday",
    "date": "26 Jan",
    "title": "Propagate covariance",
    "key": "P",
    "section": "Classes 7a–b, joint laws and correlation",
    "task": "Derive the two-asset variance with the cross term. For 20% and 30% volatility, 50/50 weights and correlation 0.3, reconcile the matrix result with 20.37% volatility.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Thursday",
    "date": "28 Jan",
    "title": "Separate regimes",
    "key": "Q",
    "section": "Problem set 5, Q3 and Q5",
    "task": "Work one joint distribution. Split a payoff into calm and stressed states. Recover the overall mean and both terms in total variance. Explain the risk missed by averaging state variances.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Friday",
    "date": "29 Jan",
    "title": "Check the central limit theorem",
    "key": "P",
    "section": "Class 6b, LLN and CLT",
    "task": "Simulate 1,000 independent sample means at n = 25, 100 and 400. Compare empirical dispersion to σ/√n. Repeat with overlapping windows and identify the broken assumption.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Saturday",
    "date": "30 Jan",
    "title": "Optimise a toy decision",
    "key": "F",
    "section": "Lecture 14, risk versus return",
    "task": "For a fair-payout binary bet with win probability 0.55, maximise expected log growth over fractions 0 to 0.5. Derive the interior optimum and shift p to 0.49. Constrain fractions to be nonnegative.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   }
  ],
  "worked": 60
 },
 {
  "n": 5,
  "title": "Linear algebra for risk and prediction",
  "goal": "Move from a portfolio of two assets to a factor model. Explain how rank, scaling and constraints affect the fitted answer.",
  "proof": "A numerical notebook and tests. Duplicating a feature leaves least-squares fitted values unchanged within tolerance, even when coefficients cease to be unique.",
  "block": "Probability, statistics and optimisation",
  "group": 1,
  "lab": "Fit a line and constrain an allocation",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "1 Feb",
    "title": "Track dimensions and units",
    "key": "F",
    "section": "Lecture 2, vectors and matrices",
    "task": "Construct a 6×3 return matrix. Centre columns and calculate XᵀX/5. Check symmetry and test three portfolios for nonnegative variance. Label every unit.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Tuesday",
    "date": "2 Feb",
    "title": "Project onto a line",
    "key": "LA",
    "section": "Projection matrices and least squares",
    "task": "Fit an intercept and slope on x = (0,1,2), y = (1,2,4). Derive the normal equations. Solve using least squares, then check both residual sums against zero.",
    "source": "MIT 18.06SC / Least squares, determinants and eigenvalues",
    "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/"
   },
   {
    "day": "Thursday",
    "date": "4 Feb",
    "title": "Diagnose rank failure",
    "key": "LA",
    "section": "Eigenvalues and eigenvectors",
    "task": "Append a duplicate column, inspect singular values and compute numerical rank. Compare least squares with explicit inversion. Explain why tiny singular values amplify noise.",
    "source": "MIT 18.06SC / Least squares, determinants and eigenvalues",
    "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/"
   },
   {
    "day": "Friday",
    "date": "5 Feb",
    "title": "Recover a latent factor",
    "key": "IL",
    "section": "Ch. 12, lab §12.5.1, PCA",
    "task": "Generate three columns from one common shock plus noise. Fit principal components on training rows only. Rescale one column by 100. Compare centred and standardised results.",
    "source": "ISLP / Python lab notebooks by chapter",
    "url": "https://islp.readthedocs.io/en/latest/labs.html"
   },
   {
    "day": "Saturday",
    "date": "6 Feb",
    "title": "Constrain a portfolio",
    "key": "QP",
    "section": "Quadratic program, objective and constraints",
    "task": "Minimise variance for two uncorrelated assets with variances 1 and 4. Check the unconstrained split, then cap each weight at 60%. Explain which constraint binds.",
    "source": "CVXPY / Quadratic program example",
    "url": "https://www.cvxpy.org/examples/basic/quadratic_program.html"
   }
  ],
  "worked": 61
 },
 {
  "n": 6,
  "title": "What counts as statistical evidence?",
  "goal": "Complete a first pass through estimation, testing, prediction and selection. Use tiny examples here. Repeat these methods with dependent observations in later weeks.",
  "proof": "Five reproducible cells and a one-page interpretation. Explain which claim each test can support. Return in W13, W17, W27–30 and W39–42 for full validation.",
  "block": "Probability, statistics and optimisation",
  "group": 1,
  "lab": "Separate estimation from statistical evidence",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "8 Feb",
    "title": "Write a likelihood",
    "key": "P",
    "section": "Classes 10b and 15, MLE and conjugacy",
    "task": "For 7 successes in 10 trials derive the Bernoulli log likelihood, its derivative and the MLE. Compare with a Beta(2,2) prior. Explain the difference between estimate and posterior mean.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Tuesday",
    "date": "9 Feb",
    "title": "Test one declared effect",
    "key": "Q",
    "section": "PS8 Q1(d,e), PS9 Q1, PS10 Q5(a,c) as review",
    "task": "Solve one power subpart now. For n = 25, mean 0.4 and s = 1, form a two-sided t interval around the mean. State the null, error types and a practically meaningful effect.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Thursday",
    "date": "11 Feb",
    "title": "Fit and shrink a regression",
    "key": "IS",
    "section": "§§3.1.1–3.1.3 and 6.2.1, ridge",
    "task": "Reuse W05. Compare least squares and one fixed ridge penalty on a noisy training split. Centre features on training rows and leave the intercept unpenalised. Report held-out squared error.",
    "source": "James et al. / An Introduction to Statistical Learning, Python edition",
    "url": "https://www.statlearning.com/"
   },
   {
    "day": "Friday",
    "date": "12 Feb",
    "title": "Score a probability",
    "key": "IL",
    "section": "Ch. 4, lab §§4.7.1–4.7.2, Smarket",
    "task": "Fit logistic regression with two lagged features. Reserve the last year, exclude Today and compare Brier loss with the training prevalence. Inspect the most confident error and report its probability.",
    "source": "ISLP / Python lab notebooks by chapter",
    "url": "https://islp.readthedocs.io/en/latest/labs.html"
   },
   {
    "day": "Saturday",
    "date": "13 Feb",
    "title": "Budget for false discoveries",
    "key": "IS",
    "section": "§§13.3.1–3 and 13.4.1–2",
    "task": "For 20 independent true nulls at 5%, compute the chance of at least one rejection. Simulate 5,000 families. Contrast unadjusted tests with Bonferroni. Save all trial IDs.",
    "source": "James et al. / An Introduction to Statistical Learning, Python edition",
    "url": "https://www.statlearning.com/"
   }
  ],
  "worked": 62
 },
 {
  "n": 7,
  "title": "Random walks and event clocks",
  "goal": "Create a seeded event generator that exposes assumptions about arrival intensity, memory and stopping. It will feed the later market simulator.",
  "proof": "A generator for 10,000 timestamped events with a seed, parameter file and summary. Changing the seed changes paths while preserving the intended distribution.",
  "block": "Stochastic processes and derivatives",
  "group": 2,
  "lab": "Generate a reproducible event clock",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "15 Feb",
    "title": "Study a random walk",
    "key": "SP",
    "section": "Ch. 7, random walks",
    "task": "Generate 2,000 paths of 100 fair ±1 steps. Derive the terminal mean and variance. Contrast the highly persistent levels with their nearly uncorrelated increments.",
    "source": "MIT 6.262 / Discrete stochastic processes, course notes",
    "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/"
   },
   {
    "day": "Tuesday",
    "date": "16 Feb",
    "title": "Estimate state transitions",
    "key": "SP",
    "section": "Ch. 3, finite-state Markov chains",
    "task": "Use calm-to-stress probability 0.1 and recovery probability 0.3. Solve πP = π. Compare expected stress share and mean spell length to a long simulation.",
    "source": "MIT 6.262 / Discrete stochastic processes, course notes",
    "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/"
   },
   {
    "day": "Thursday",
    "date": "18 Feb",
    "title": "Model arrivals",
    "key": "SP",
    "section": "Ch. 2, Poisson processes",
    "task": "Simulate exponential waits at rate 4 per minute. Count arrivals in equal minutes. Check mean, variance and the chance of zero events. Double the rate after a regime change.",
    "source": "MIT 6.262 / Discrete stochastic processes, course notes",
    "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/"
   },
   {
    "day": "Friday",
    "date": "19 Feb",
    "title": "Test a stopping rule",
    "key": "Q",
    "section": "Problem set 9, Q2, stopping rule",
    "task": "Stop a fair walk at ±5 or step 100. Compare the average over all paths with that over upper-bound hits. Explain bounded stopping and the selection effect.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Saturday",
    "date": "20 Feb",
    "title": "Emit an event tape",
    "key": "DT",
    "section": "Typed models and serialisation",
    "task": "Join the state chain and arrivals. Record the seed, sequence, state and event time. Test nondecreasing time, positive waits before rounding and deterministic ordering of ties.",
    "source": "Pydantic / Models, validation and extra fields",
    "url": "https://docs.pydantic.dev/latest/concepts/models/"
   }
  ],
  "worked": 63
 },
 {
  "n": 8,
  "title": "From Brownian motion to simulated prices",
  "goal": "Translate stochastic equations into discretised paths. Explain the Itô correction and separate simulation noise from time-step bias.",
  "proof": "A simulation notebook comparing exact and approximate paths with common shocks. Report terminal bias and root mean squared error at three step sizes.",
  "block": "Stochastic processes and derivatives",
  "group": 2,
  "lab": "Compare exact and Euler price paths",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "22 Feb",
    "title": "Scale an increment",
    "key": "BR",
    "section": "Lecture 19_2, simulations of Brownian motion",
    "task": "Draw increments √Δt Z on [0,1]. Compare 16 and 256 steps. Check terminal variance near one and show how summing squared increments behaves as the mesh tightens.",
    "source": "MIT 18.642 / Financial mathematics, Fall 2024 lecture notes",
    "url": "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/lecture-notes/"
   },
   {
    "day": "Tuesday",
    "date": "23 Feb",
    "title": "Apply Itô’s formula",
    "key": "F",
    "section": "Lecture 18, Itô calculus",
    "task": "For f(S) = log S write f′ and f″. Insert drift μS and diffusion σS. Account for the second-order term and predict its sign before running code.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Thursday",
    "date": "25 Feb",
    "title": "Simulate a positive price",
    "key": "F",
    "section": "Lectures 19 and 21, lognormal dynamics",
    "task": "Start at 100 with annual μ = 0.08 and σ = 0.2. Simulate 10,000 exact one-year endpoints. Check the sample mean against 100 exp(0.08) using its Monte Carlo standard error.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Friday",
    "date": "26 Feb",
    "title": "Add mean reversion",
    "key": "F",
    "section": "Lectures 13 and 21, commodity models and SDEs",
    "task": "Implement dX = κ(θ−X)dt + σdW. Compute the conditional mean and half-life for κ = 2 per year. Plot average paths from both sides of θ.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Saturday",
    "date": "27 Feb",
    "title": "Measure discretisation error",
    "key": "F",
    "section": "Lecture 21, stochastic differential equations",
    "task": "Aggregate the same fine increments to 16, 64 and 256 steps. Compare Euler and exact lognormal terminal values. Stress a separate Euler step with Δt = 1 and Z = −6. Explain the negative price.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   }
  ],
  "worked": 63
 },
 {
  "n": 9,
  "title": "Pricing by replication",
  "goal": "Explain how cash flows and replication determine a model price. Distinguish real-world probabilities from the weights used in no-arbitrage valuation.",
  "proof": "A one-step pricer, parity test and payoff plot. Produce the same price using discounted state payoffs and a replicating portfolio.",
  "block": "Stochastic processes and derivatives",
  "group": 2,
  "lab": "Replicate a one-period European option",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "1 Mar",
    "title": "Map cash flows",
    "key": "VF",
    "section": "Chs. 1, 2 and 5, forwards and futures",
    "task": "Draw the cash flows of stock, borrowing, a forward and a marked-to-market future. For three prices track margin cash separately from exposure.",
    "source": "Zerodha Varsity / Futures trading",
    "url": "https://zerodha.com/varsity/module/futures-trading/"
   },
   {
    "day": "Tuesday",
    "date": "2 Mar",
    "title": "Price a forward",
    "key": "VF",
    "section": "Ch. 10, futures pricing",
    "task": "Under no dividends and a constant continuously compounded rate derive F = S exp(rT). At S = 100, r = 5%, T = 1, construct the cash-and-carry table against a hypothetical quote of 110.",
    "source": "Zerodha Varsity / Futures trading",
    "url": "https://zerodha.com/varsity/module/futures-trading/"
   },
   {
    "day": "Thursday",
    "date": "4 Mar",
    "title": "Check option parity",
    "key": "VO",
    "section": "Chs. 1, 5 and 7, calls and puts",
    "task": "Tabulate call minus put at terminal values 80, 100 and 120 for strike 100. Combine cash and stock to match each payoff. State the exercise-style assumption.",
    "source": "Zerodha Varsity / Option theory and Greeks",
    "url": "https://zerodha.com/varsity/module/option-theory/"
   },
   {
    "day": "Friday",
    "date": "5 Mar",
    "title": "Solve a binomial tree",
    "key": "F",
    "section": "Lecture 19, risk-neutral valuation",
    "task": "Use up/down factors 1.2 and 0.9, gross cash growth 1.02 and strike 100. Solve two linear equations for shares and cash. Recover the same call value with risk-neutral weights.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Saturday",
    "date": "6 Mar",
    "title": "Reject impossible inputs",
    "key": "F",
    "section": "Lecture 19, pricing measure",
    "task": "Change physical up probability from 0.4 to 0.7 without changing the tree. Then set cash growth to 1.25. Confirm the first change preserves price and the second fails the no-arbitrage test.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   }
  ],
  "worked": 64
 },
 {
  "n": 10,
  "title": "Volatility, sensitivities and hedging error",
  "goal": "Price a European option under explicit assumptions and measure the cost of discrete rebalancing. Keep a cash account in every simulated hedge.",
  "proof": "A pricing and hedge report. Pass parity, monotonicity and volatility round-trip tests. Plot the error distribution before and after costs for two rebalancing schedules.",
  "block": "Stochastic processes and derivatives",
  "group": 2,
  "lab": "Invert a price and audit the Greeks",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "8 Mar",
    "title": "Implement the analytic price",
    "key": "F",
    "section": "Lecture 19, Black-Scholes formula",
    "task": "For a non-dividend stock implement a call and put. Test S = K = 100, T = 1, r = 5%, σ = 20%. Handle expiry explicitly before computing d₁ and d₂.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Tuesday",
    "date": "9 Mar",
    "title": "Check delta and gamma",
    "key": "VO",
    "section": "Chs. 9, 12 and 19, delta, gamma and vega",
    "task": "Derive delta and estimate it and gamma with symmetric bumps. Halve the bump twice. Label vega per 1.00 volatility change and per percentage point.",
    "source": "Zerodha Varsity / Option theory and Greeks",
    "url": "https://zerodha.com/varsity/module/option-theory/"
   },
   {
    "day": "Thursday",
    "date": "11 Mar",
    "title": "Invert a price",
    "key": "VO",
    "section": "Chs. 15–16 and 19, volatility",
    "task": "Calculate historical volatility from log returns. Use bisection to recover 20% from your own model price. Refuse a quote above spot. Explain why the two volatility measures can differ.",
    "source": "Zerodha Varsity / Option theory and Greeks",
    "url": "https://zerodha.com/varsity/module/option-theory/"
   },
   {
    "day": "Friday",
    "date": "12 Mar",
    "title": "Run a self-financing hedge",
    "key": "VO",
    "section": "Chs. 10–11 and 20, Greek interactions",
    "task": "Simulate a short call hedged with shares. Accrue interest on the cash balance and pay for hedge changes. Reuse 500 identical paths for weekly and daily rebalancing.",
    "source": "Zerodha Varsity / Option theory and Greeks",
    "url": "https://zerodha.com/varsity/module/option-theory/"
   },
   {
    "day": "Saturday",
    "date": "13 Mar",
    "title": "Stress the assumptions",
    "key": "F",
    "section": "Lectures 7 and 19, risk and pricing",
    "task": "Add a single 10% downward jump and a hypothetical 5 bp trading cost. Compare median error and the worst 5% average. Explain any reversal in the ranking of hedge schedules.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   }
  ],
  "worked": 64
 },
 {
  "n": 11,
  "title": "Read a business through three statements",
  "goal": "Build a dated financial record for one nonfinancial issuer. Keep the unit, consolidation scope, reporting period and source line for every input.",
  "proof": "A filing worksheet with two annual periods, at least ten sourced facts and three reconciliations. Document any discrepancy before computing ratios.",
  "block": "Companies, sectors and macro data",
  "group": 3,
  "lab": "Reconcile a fictional annual report",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "15 Mar",
    "title": "Rebuild operating margin",
    "key": "VR",
    "section": "Chs. 3–5, annual report and profit and loss",
    "task": "From one annual report extract revenue, cost of sales and operating income. Recreate gross and operating margins. Reconcile each numerator to the exact statement line.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   },
   {
    "day": "Tuesday",
    "date": "16 Mar",
    "title": "Read the balance sheet",
    "key": "VR",
    "section": "Chs. 6–7, assets and liabilities",
    "task": "Check assets = liabilities + equity for two years. Calculate working capital and net debt. Mark stock variables as snapshots and flow variables as intervals.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   },
   {
    "day": "Thursday",
    "date": "18 Mar",
    "title": "Trace cash conversion",
    "key": "FI",
    "section": "Cash flow statements and the related statements",
    "task": "Bridge profit to operating cash using selected noncash and working-capital changes. Reconcile beginning to ending cash including currency effects where disclosed.",
    "source": "SEC / Beginners’ guide to financial statements",
    "url": "https://www.sec.gov/investor/pubs/begfinstmtguide.htm"
   },
   {
    "day": "Friday",
    "date": "19 Mar",
    "title": "Investigate earnings quality",
    "key": "VR",
    "section": "Chs. 8–10, cash flow and ratios",
    "task": "Compare operating cash flow with net income. Compute accruals divided by average assets. Draft one benign and one adverse explanation for a gap. Find a note that could distinguish them.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   },
   {
    "day": "Saturday",
    "date": "20 Mar",
    "title": "Value a change in returns",
    "key": "VR",
    "section": "Chs. 11 and 14, ratios and DCF primer",
    "task": "Define after-tax operating income and average invested capital. At 80 and 800 compute ROIC. Change the denominator to 1,000 and explain the effect of the accounting definition.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   }
  ],
  "worked": 0
 },
 {
  "n": 12,
  "title": "Which facts were available then?",
  "goal": "Reconstruct the information available at a decision time. A date describing the business period is insufficient to establish when a researcher could act.",
  "proof": "A versioned fact table, a source manifest and four time-boundary tests. Replaying a decision before a correction must reproduce the original value.",
  "block": "Companies, sectors and macro data",
  "group": 3,
  "lab": "Replay a filing before and after correction",
  "extra": [
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "22 Mar",
    "title": "Capture one filing",
    "key": "ED",
    "section": "Submissions API and Company Facts API",
    "task": "Find the issuer’s zero-padded CIK and accession. Save a small local extract with retrieval time and units. Compare one figure with the original filing. Use manual entry if offline.",
    "source": "SEC / Submissions and XBRL company facts APIs",
    "url": "https://www.sec.gov/search-filings/edgar-application-programming-interfaces"
   },
   {
    "day": "Tuesday",
    "date": "23 Mar",
    "title": "Normalise without losing meaning",
    "key": "DT",
    "section": "Models and nested types",
    "task": "Represent concept, value, currency, scale, fiscal period, form and consolidation. Distinguish standalone quarter from year-to-date. Reject an ambiguous duplicate instead of averaging it.",
    "source": "Pydantic / Models, validation and extra fields",
    "url": "https://docs.pydantic.dev/latest/concepts/models/"
   },
   {
    "day": "Thursday",
    "date": "25 Mar",
    "title": "Preserve a correction",
    "key": "BT",
    "section": "Actual and record history",
    "task": "Use a quarter ending March 31 with EPS 2.00 first seen May 5 and 1.80 on June 10. Query May 4, May 6 and June 11. Retain both versions and the original source IDs.",
    "source": "Martin Fowler / Bitemporal history",
    "url": "https://martinfowler.com/articles/bitemporal-history.html"
   },
   {
    "day": "Friday",
    "date": "26 Mar",
    "title": "Handle corporate actions",
    "key": "KF",
    "section": "Library notes on changes in data construction",
    "task": "Build a synthetic two-for-one split from 100 to 50. Reconcile share count, cash and total value. Add a 1-unit dividend on the new share basis. Document raw and adjusted conventions.",
    "source": "Kenneth R. French / Factors and industry portfolios, daily files",
    "url": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
   },
   {
    "day": "Saturday",
    "date": "27 Mar",
    "title": "Test an as-of join",
    "key": "AS",
    "section": "AsOf joins and left joins",
    "task": "Join decisions to facts by issuer and eligible availability. Include a missing issuer, after-close filing, tied timestamp and revision. Compare all four with a hand-labelled answer table.",
    "source": "DuckDB / AsOf join guide",
    "url": "https://duckdb.org/docs/stable/guides/sql_features/asof_join.html"
   }
  ],
  "worked": 65
 },
 {
  "n": 13,
  "title": "Compare peers without hindsight",
  "goal": "Create a dated peer group, distinguish company performance from common exposure and quantify uncertainty in small comparisons.",
  "proof": "A three-company comparison, a membership history and one factor exposure sheet. Every relative metric must identify its eligible peer set and observation count.",
  "block": "Companies, sectors and macro data",
  "group": 3,
  "lab": "Audit dated peers and market exposure",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "29 Mar",
    "title": "Define the peer set",
    "key": "EF",
    "section": "Search by company, form and filing date",
    "task": "Choose three nonfinancial firms with similar activities. Set a dated inclusion rule. Insert an exit and a new entrant in a toy history. Test membership on either side of each change.",
    "source": "SEC / EDGAR filing search",
    "url": "https://www.sec.gov/edgar/search/"
   },
   {
    "day": "Tuesday",
    "date": "30 Mar",
    "title": "Make ratios comparable",
    "key": "VR",
    "section": "Chs. 9–12, ratios and due diligence",
    "task": "Align fiscal windows, currencies and reporting scope. Compute the median and median absolute deviation of margins. Flag a zero denominator and show how one outlier shifts the mean.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   },
   {
    "day": "Thursday",
    "date": "1 Apr",
    "title": "Describe an exposure",
    "key": "PR",
    "section": "§§2.1–2.4, entities, activities and derivation",
    "task": "Trace one supplier or revenue-region statement to an exact source passage. Keep a documented fact separate from an inferred dependency. Give both an expiry date.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Friday",
    "date": "2 Apr",
    "title": "Remove a market component",
    "key": "FR",
    "section": "§§7.1–7.3, model estimation and diagnostics",
    "task": "On a development slice of one industry portfolio regress daily excess returns on market excess returns. Compare the fitted slope with covariance divided by market variance.",
    "source": "Forecasting, Python ed. / Ch. 7, regression",
    "url": "https://otexts.com/fpppy/07-regression.html"
   },
   {
    "day": "Saturday",
    "date": "3 Apr",
    "title": "Challenge an apparent winner",
    "key": "HA",
    "section": "HC3 and HAC covariance options",
    "task": "Calculate ordinary, HC3 and lag-5 HAC standard errors for the same slope. State which changes the coefficients. Explain why a three-firm ranking cannot establish a sector effect.",
    "source": "statsmodels / Robust covariance, HC3 and HAC",
    "url": "https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.RegressionResults.get_robustcov_results.html"
   }
  ],
  "worked": 66
 },
 {
  "n": 14,
  "title": "Macro releases and the revision problem",
  "goal": "Combine a release calendar, economic vintages and market data without silently granting the model tomorrow’s information.",
  "proof": "A two-vintage feature table and a release memo. Preserve the original series, show where the two joins differ and reproduce a past answer after a later revision.",
  "block": "Companies, sectors and macro data",
  "group": 3,
  "lab": "Build a release-aware macro feature",
  "extra": [
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "5 Apr",
    "title": "Separate economic and publication time",
    "key": "RT",
    "section": "Introduction and real-time period examples",
    "task": "Draw the observation month, first release, revision and local receipt for one statistic. Explain why a vintage date alone cannot support a minute-by-minute event study.",
    "source": "Federal Reserve Bank of St. Louis / Real-time periods",
    "url": "https://fred.stlouisfed.org/docs/api/fred/realtime_period.html"
   },
   {
    "day": "Tuesday",
    "date": "6 Apr",
    "title": "Retrieve two vintages",
    "key": "AL",
    "section": "UNRATE, vintage selection and download",
    "task": "Record the same month from two available vintages. Measure the revision even when it is zero. Add a synthetic revision with a known change to exercise the correction path.",
    "source": "ALFRED / UNRATE vintage data",
    "url": "https://alfred.stlouisfed.org/series?seid=UNRATE"
   },
   {
    "day": "Thursday",
    "date": "8 Apr",
    "title": "Build a lagged macro feature",
    "key": "FD",
    "section": "§§10.1–10.2 and 10.6, lagged predictors",
    "task": "Carry forward only a released value. Compare the lagged change in unemployment with a dated market series. Shift the release one day later and find exactly which rows change.",
    "source": "Forecasting, Python ed. / Ch. 10, dynamic regression",
    "url": "https://otexts.com/fpppy/10-dynamic-regression.html"
   },
   {
    "day": "Friday",
    "date": "9 Apr",
    "title": "Measure market breadth",
    "key": "KF",
    "section": "10 Industry Portfolios, daily file",
    "task": "Calculate the fraction of valid industries with positive returns. Remove one observation and recompute the denominator. Compare breadth with the equal-weight return on a stressed date.",
    "source": "Kenneth R. French / Factors and industry portfolios, daily files",
    "url": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
   },
   {
    "day": "Saturday",
    "date": "10 Apr",
    "title": "Detect the leak",
    "key": "AS",
    "section": "Left as-of joins and explicit keys",
    "task": "Run observation-date, latest-revised and availability-aware joins on the same small panel. Print every differing row, then write a test that fails on either leaked alternative.",
    "source": "DuckDB / AsOf join guide",
    "url": "https://duckdb.org/docs/stable/guides/sql_features/asof_join.html"
   }
  ],
  "worked": 65
 },
 {
  "n": 15,
  "title": "A research agent with a bounded task",
  "goal": "Turn a question into a traceable workflow that can stop, resume and abstain. Start with recorded responses so the experiment is repeatable.",
  "proof": "A read-only workflow with trace IDs and a cost ceiling. A missing source must yield an explicit unknown result. A restart cannot double-count the same claim.",
  "block": "Research agents and evaluation",
  "group": 4,
  "lab": "Build a research workflow that can say “unknown”",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "12 Apr",
    "title": "Choose the smallest workflow",
    "key": "AW",
    "section": "Prompt chaining, routing and parallelisation",
    "task": "Draw retrieve, extract, verify and summarise steps for a margin question. Implement a rule-based path first. Mark which judgement, if any, needs a language model.",
    "source": "LangGraph / Workflows and agents",
    "url": "https://docs.langchain.com/oss/python/langgraph/workflows-agents"
   },
   {
    "day": "Tuesday",
    "date": "13 Apr",
    "title": "Define the response schema",
    "key": "SO",
    "section": "Structured outputs, schemas and refusals",
    "task": "Require a claim ID, source ID, value, unit, period, known time and status. Pass a valid record and a refusal through the parser. Demonstrate that a valid schema can contain a wrong number.",
    "source": "OpenAI / Structured outputs and refusals",
    "url": "https://developers.openai.com/api/docs/guides/structured-outputs/"
   },
   {
    "day": "Thursday",
    "date": "15 Apr",
    "title": "Restrict the retrieval tool",
    "key": "AS",
    "section": "As-of join on a group and timestamp",
    "task": "Expose only fetch(entity, cutoff, concept) over the W12 cache. Test a future filing and an unknown issuer. Return eligible source IDs, including an empty set where appropriate.",
    "source": "DuckDB / AsOf join guide",
    "url": "https://duckdb.org/docs/stable/guides/sql_features/asof_join.html"
   },
   {
    "day": "Friday",
    "date": "16 Apr",
    "title": "Resume after interruption",
    "key": "CK",
    "section": "Threads, checkpoints and replay",
    "task": "Stop after extraction. Resume from the recorded step with the same request ID. Hash or compare the resulting claims and verify the document was not processed twice.",
    "source": "LangGraph / Checkpoints and persistence",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence"
   },
   {
    "day": "Saturday",
    "date": "17 Apr",
    "title": "Trace cost and failure",
    "key": "TR",
    "section": "Spans, attributes and events",
    "task": "Instrument the four stages. Limit the demonstration to two retrievals and one retry. Simulate a timeout and inspect where it stopped, what was cached and what the run cost.",
    "source": "OpenTelemetry / Traces and spans",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   }
  ],
  "worked": 0
 },
 {
  "n": 16,
  "title": "Company, peer and market research",
  "goal": "Produce one brief from four small evidence packets. Use a common cutoff and distinguish a quoted fact, a computed metric and an analyst interpretation.",
  "proof": "A two-page brief with four sourced sections and one unresolved conflict. Every amount can be recomputed without a model from the attached evidence table.",
  "block": "Research agents and evaluation",
  "group": 4,
  "lab": "Build a dated company brief from four evidence packets",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "19 Apr",
    "title": "Check company claims",
    "key": "ED",
    "section": "Company facts and source accessions",
    "task": "Ask the workflow for a margin trend. Recompute it in Python from the W11 worksheet. Force a percentage versus percentage-point error and ensure the arithmetic check flags it.",
    "source": "SEC / Submissions and XBRL company facts APIs",
    "url": "https://www.sec.gov/search-filings/edgar-application-programming-interfaces"
   },
   {
    "day": "Tuesday",
    "date": "20 Apr",
    "title": "Check sector claims",
    "key": "VR",
    "section": "Chs. 12–13, due diligence and equity research",
    "task": "Compare the company with the W13 peer median. Hold one report back until after the cutoff. Show how many eligible peers remain and whether the ranking changes.",
    "source": "Zerodha Varsity / Fundamental analysis",
    "url": "https://zerodha.com/varsity/module/fundamental-analysis/"
   },
   {
    "day": "Thursday",
    "date": "22 Apr",
    "title": "Check the macro narrative",
    "key": "RT",
    "section": "Historical real-time periods",
    "task": "Supply the original and revised releases in reverse order. Ask what was known on the earlier date. Verify the selected value against the W14 table and flag unsupported causal language.",
    "source": "Federal Reserve Bank of St. Louis / Real-time periods",
    "url": "https://fred.stlouisfed.org/docs/api/fred/realtime_period.html"
   },
   {
    "day": "Friday",
    "date": "23 Apr",
    "title": "Check market context",
    "key": "KF",
    "section": "Daily factors and industry returns",
    "task": "Compute one industry’s 20-session return from decimal returns. Compare it with a simple sum and explain the discrepancy. Keep the market observation separate from any company-specific explanation.",
    "source": "Kenneth R. French / Factors and industry portfolios, daily files",
    "url": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
   },
   {
    "day": "Saturday",
    "date": "24 Apr",
    "title": "Resolve conflicting reports",
    "key": "AW",
    "section": "Orchestrator-worker and evaluator-optimizer patterns",
    "task": "Combine four structured records. Add two conflicting units and one missing source. Route the conflict to review, retain both records and prevent unverified statements from entering the final summary.",
    "source": "LangGraph / Workflows and agents",
    "url": "https://docs.langchain.com/oss/python/langgraph/workflows-agents"
   }
  ],
  "worked": 0
 },
 {
  "n": 17,
  "title": "Can the research agent be trusted?",
  "goal": "Evaluate retrieval, calculation, support and abstention separately. Make a correct refusal worth more than a confident answer with invented evidence.",
  "proof": "A 20-case test set and error table. Report raw counts, uncertainty and all failures. A future source or unsupported material number blocks the affected output.",
  "block": "Research agents and evaluation",
  "group": 4,
  "lab": "Evaluate evidence retrieval and repeated answers",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "26 Apr",
    "title": "Write answer keys first",
    "key": "EV",
    "section": "Evaluating research agents and types of graders",
    "task": "Prepare four cases each for clean facts, unit traps, late revisions, contradictions and absent evidence. Seal five cases for a single check after development. Record exact expected source IDs.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "day": "Tuesday",
    "date": "27 Apr",
    "title": "Measure retrieval quality",
    "key": "RC",
    "section": "ID-based context recall example",
    "task": "Score retrieved IDs against required IDs before checking the prose. With required {A,B,C} and returned {B,C,D,E}, compute precision and recall. Keep future IDs in a separate violation count.",
    "source": "Ragas / Context recall by document ID",
    "url": "https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/"
   },
   {
    "day": "Thursday",
    "date": "29 Apr",
    "title": "Look for confirmation bias",
    "key": "EV",
    "section": "Outcome checks and model-based graders",
    "task": "Ask the same question with bullish and bearish framing. Change only the framing. Count unsupported changes in the numeric answer. Require one cited piece of contrary evidence when available.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "day": "Friday",
    "date": "30 Apr",
    "title": "Check arithmetic independently",
    "key": "PT",
    "section": "Multiple parameter sets",
    "task": "Test values, scaling, signs, dates and units in deterministic code. Insert instructions into one mock report and verify that text from a document cannot change the tool budget or accepted evidence.",
    "source": "pytest / Parametrizing fixtures and test functions",
    "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
   },
   {
    "day": "Saturday",
    "date": "1 May",
    "title": "Estimate uncertainty",
    "key": "EV",
    "section": "Non-determinism and repeated trials",
    "task": "Run three repeats on each development case. Resample by question, keeping repeats together. Open the five sealed cases once. Explain why 15 runs on five cases still represent just five distinct questions.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   }
  ],
  "worked": 67
 },
 {
  "n": 18,
  "title": "Turn evidence into testable hypotheses",
  "goal": "Design a repeatable research loop that records failures. Use the same information and effort budget to compare a simple search with an assisted workflow.",
  "proof": "A replayable research queue, frozen feature and trial register. Two copies of a release create one hypothesis. A failed idea stays searchable after restart.",
  "block": "Research agents and evaluation",
  "group": 4,
  "lab": "Replay a versioned hypothesis queue",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "3 May",
    "title": "Trigger on new information",
    "key": "CK",
    "section": "Thread state and checkpoint history",
    "task": "Generate one new filing, a duplicate notice, a revision and a late delivery. Derive an event-family ID. Decide which should open, update or leave a research task unchanged.",
    "source": "LangGraph / Checkpoints and persistence",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence"
   },
   {
    "day": "Tuesday",
    "date": "4 May",
    "title": "Write a falsifiable claim",
    "key": "PR",
    "section": "§§2.3–2.6, derivation and responsibility",
    "task": "Register the universe, horizon, feature sign, outcome, baseline, minimum useful improvement and retirement rule. Give each changed specification a new trial ID.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Thursday",
    "date": "6 May",
    "title": "Publish a dated feature",
    "key": "DT",
    "section": "Model validation and serialisation",
    "task": "Encode a verified margin change with units, eligibility time, expiry and source links. Evaluate it just before publication and after expiry. Both lookups should return unknown.",
    "source": "Pydantic / Models, validation and extra fields",
    "url": "https://docs.pydantic.dev/latest/concepts/models/"
   },
   {
    "day": "Friday",
    "date": "7 May",
    "title": "Run a matched comparison",
    "key": "EV",
    "section": "Evaluating research agents",
    "task": "Run both workflows on the same ten new questions. Keep source sets, time limits and grading rules identical. Record completion time, unsupported claims and reproducible answers per hour.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "day": "Saturday",
    "date": "8 May",
    "title": "Close a daily loop",
    "key": "ML",
    "section": "Runs, metrics and artifacts",
    "task": "Replay three days from stored inputs. Save accepted and rejected claims with costs and versions. Check that outcomes arrive only after their measurement horizon and cannot rewrite the original forecast.",
    "source": "MLflow / Tracking runs and artifacts",
    "url": "https://mlflow.org/docs/latest/ml/tracking/"
   }
  ],
  "worked": 67
 },
 {
  "n": 19,
  "title": "Orders, queues and exchange events",
  "goal": "Build a deliberately small continuous double auction with explicit priority. Keep exchange messages, order requests and eventual fills distinct.",
  "proof": "A Python matcher with at least eight tests. Every executed unit has a buyer and seller. Conservation, time priority and remaining quantity must hold after every event.",
  "block": "Market microstructure and execution",
  "group": 5,
  "lab": "Match a limit buy against a price-time queue",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "10 May",
    "title": "Distinguish price from certainty",
    "key": "OR",
    "section": "Market, limit and stop orders",
    "task": "Quote a bid of 99 and ask of 101. Compare a market buy, a 100 limit buy and a 101 limit buy. Mark which quantities remain uncertain and where a request can rest.",
    "source": "Investor.gov / Market, limit and stop orders",
    "url": "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"
   },
   {
    "day": "Tuesday",
    "date": "11 May",
    "title": "Model an order request",
    "key": "OU",
    "section": "Order entry overview and message specification",
    "task": "Specify ID, side, price in ticks, quantity and time in force. Reject zero size and duplicate active IDs. Distinguish what the customer requests from the market data the observer receives.",
    "source": "Nasdaq / OUCH order entry",
    "url": "https://www.nasdaqtrader.com/Trader.aspx?id=OUCH"
   },
   {
    "day": "Thursday",
    "date": "13 May",
    "title": "Match at the best price",
    "key": "IT",
    "section": "§§1.3–1.4, add and modify messages",
    "task": "Queue sells A = 60 and B = 50 at 101, then C = 40 at 102. Execute a buy of 80 limited to 101. Verify A fills 60, B fills 20 and C remains untouched.",
    "source": "Nasdaq / TotalView-ITCH 5.0 specification",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf"
   },
   {
    "day": "Friday",
    "date": "14 May",
    "title": "Represent order states",
    "key": "OU",
    "section": "Accepted, executed and cancelled responses",
    "task": "Draw accepted, partial, filled, cancelled and rejected transitions. Send a late cancel after full execution. Show that no terminal state can release quantity a second time.",
    "source": "Nasdaq / OUCH order entry",
    "url": "https://www.nasdaqtrader.com/Trader.aspx?id=OUCH"
   },
   {
    "day": "Saturday",
    "date": "15 May",
    "title": "Check conservation",
    "key": "PT",
    "section": "Parameterise event sequences",
    "task": "Replay empty, noncrossing, crossing, partial and cancelled books. Add equal-time orders with distinct sequence IDs. Check initial + added − executed − cancelled = resting size on each side.",
    "source": "pytest / Parametrizing fixtures and test functions",
    "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 20,
  "title": "Read a real limit order book",
  "goal": "Calculate depth, spread, microprice and flow imbalance. Separate a contemporaneous relationship from a forecast of the next interval.",
  "proof": "A data dictionary, five hand-checked events and a two-column comparison of same-bin and next-bin fits. Limit the conclusion to the sampled book and day.",
  "block": "Market microstructure and execution",
  "group": 5,
  "lab": "Inspect a quote and walk visible depth",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "17 May",
    "title": "Align messages and snapshots",
    "key": "LB",
    "section": "Message file and order book file",
    "task": "Download a paired sample from the data guide. Divide price integers by 10,000, drop empty levels and preserve file order. Match message k to post-event book k and pre-event book k−1.",
    "source": "LOBSTER / Price scaling, event types and file alignment",
    "url": "https://php.lobsterdata.com/info/DataStructure.php"
   },
   {
    "day": "Tuesday",
    "date": "18 May",
    "title": "Compute a spread",
    "key": "LS",
    "section": "AAPL sample, levels 1 and 5",
    "task": "Select five ordinary observations. Derive best bid, best ask, midpoint and spread in basis points. Flag missing, locked or crossed quotes instead of silently treating them as normal.",
    "source": "LOBSTER / Paired message and book samples",
    "url": "https://php.lobsterdata.com/info/DataSamples.php"
   },
   {
    "day": "Thursday",
    "date": "20 May",
    "title": "Walk the book",
    "key": "LB",
    "section": "Price and size fields by level",
    "task": "Buy 80 against 50 at 101 and 50 at 102. Calculate volume-weighted price and unfilled size. Repeat for 120 without inventing liquidity beyond the supplied depth.",
    "source": "LOBSTER / Price scaling, event types and file alignment",
    "url": "https://php.lobsterdata.com/info/DataStructure.php"
   },
   {
    "day": "Friday",
    "date": "21 May",
    "title": "Calculate queue imbalance",
    "key": "OF",
    "section": "§2, best quotes and event changes",
    "task": "With bid 99 size 80 and ask 101 size 20 compute signed depth imbalance and the opposite-size-weighted microprice. Swap the sizes and explain the new sign.",
    "source": "Cont, Kukanov & Stoikov / The price impact of order book events",
    "url": "https://arxiv.org/pdf/1011.6402"
   },
   {
    "day": "Saturday",
    "date": "22 May",
    "title": "Test order-flow imbalance",
    "key": "OF",
    "section": "§§2.1–2.3 and 3.2, OFI model",
    "task": "Apply the paper’s event rule to ten-second bins. Fit midpoint change on net order flow for the same bin and then the next. Hold out the final third in time and compare errors.",
    "source": "Cont, Kukanov & Stoikov / The price impact of order book events",
    "url": "https://arxiv.org/pdf/1011.6402"
   }
  ],
  "worked": 68
 },
 {
  "n": 21,
  "title": "Execution quality and inventory risk",
  "goal": "Use a small quote simulator to measure the trade-off between getting filled and trading just before the price moves against you.",
  "proof": "An execution comparison with fill fraction, signed markout, inventory and cost. Reconcile non-fills and show sensitivity to queues, fees and latency.",
  "block": "Market microstructure and execution",
  "group": 5,
  "lab": "Stress inventory and queue assumptions",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "24 May",
    "title": "Build spread capture correctly",
    "key": "MM",
    "section": "§2, objective and inventory",
    "task": "Start flat. Buy 10 at 99 and sell 6 at 101. Mark remaining inventory at 98. Derive cash, position and total value before any fees. Repeat after a per-share fee.",
    "source": "Avellaneda & Stoikov / High-frequency trading in a limit order book",
    "url": "https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf"
   },
   {
    "day": "Tuesday",
    "date": "25 May",
    "title": "Measure adverse selection",
    "key": "OF",
    "section": "§2, midquote and trade direction",
    "task": "Compute side × (future mid − fill price) for buys and sells at 1 and 10 seconds. Compare later moves from quote prices for filled versus all eligible quotes. Label missing future observations explicitly.",
    "source": "Cont, Kukanov & Stoikov / The price impact of order book events",
    "url": "https://arxiv.org/pdf/1011.6402"
   },
   {
    "day": "Thursday",
    "date": "27 May",
    "title": "Shift quotes with inventory",
    "key": "MM",
    "section": "§2, reservation price",
    "task": "Use r = m − qγσ²τ. Set m = 100, q = 5, γ = 0.1, σ² = 0.04 and τ = 1 in consistent units. Check r = 99.98 and reverse the inventory.",
    "source": "Avellaneda & Stoikov / High-frequency trading in a limit order book",
    "url": "https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf"
   },
   {
    "day": "Friday",
    "date": "28 May",
    "title": "Bound a fill assumption",
    "key": "HF",
    "section": "Exchange models and queue models",
    "task": "Replay a small order with conservative and permissive queue rules at 0, 1 and 10 ms. Compare fill share and post-fill markout. State which missing information prevents knowing the true queue.",
    "source": "HftBacktest / Exchange and queue models",
    "url": "https://hftbacktest.readthedocs.io/en/latest/order_fill.html"
   },
   {
    "day": "Saturday",
    "date": "29 May",
    "title": "Compare trading schedules",
    "key": "PO",
    "section": "§§2.3–2.4, trading and holding costs",
    "task": "Split 100 units equally across four bins and compare with a predeclared volume profile. Price both on one synthetic tape. Double cost assumptions and charge for any unfinished quantity.",
    "source": "Boyd et al. / Multi-period trading via convex optimization",
    "url": "https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf"
   }
  ],
  "worked": 68
 },
 {
  "n": 22,
  "title": "Replay and reconcile each fill",
  "goal": "Use a deterministic event log so any simulated decision can be reconstructed, including the exact book observed immediately before it.",
  "proof": "A replay command and a cash-to-position reconciliation. Restarting from a checkpoint reproduces the end state. A missing sequence pauses the run until recovery.",
  "block": "Market microstructure and execution",
  "group": 5,
  "lab": "Recover a feed gap and protect the ledger",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "31 May",
    "title": "Identify message semantics",
    "key": "IT",
    "section": "§§1.3–1.5, add, modify and trade messages",
    "task": "Map five message types to state transitions. Contrast a visible execution with a trade print that should not decrement displayed size a second time.",
    "source": "Nasdaq / TotalView-ITCH 5.0 specification",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf"
   },
   {
    "day": "Tuesday",
    "date": "1 Jun",
    "title": "Recover gaps and duplicates",
    "key": "MD",
    "section": "Downstream packet and request packet",
    "task": "Process sequences 100, 101, 103, 103, then 102. Log the gap, buffer without making decisions and drain in order. Prove the duplicate has no effect.",
    "source": "Nasdaq / MoldUDP64 packet and recovery protocol",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf"
   },
   {
    "day": "Thursday",
    "date": "3 Jun",
    "title": "Connect the trace",
    "key": "TR",
    "section": "Trace IDs, span IDs and links",
    "task": "Give every decision a book sequence, feature version, policy ID and correlation ID. Follow one request through acknowledgement, partial fill and cancellation. Keep event and receipt timestamps.",
    "source": "OpenTelemetry / Traces and spans",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   },
   {
    "day": "Friday",
    "date": "4 Jun",
    "title": "Reconcile the ledger",
    "key": "OC",
    "section": "Events, objects and qualified relations",
    "task": "For signed fills q, apply cash change −q × price − fee and inventory change q. Mark remaining inventory. Verify the change in total equity against a separate calculation for each interval.",
    "source": "OCEL 2.0 / Objects, events and relationships",
    "url": "https://www.ocel-standard.org/"
   },
   {
    "day": "Saturday",
    "date": "5 Jun",
    "title": "Measure replay limits",
    "key": "HF",
    "section": "No-partial versus partial fills",
    "task": "Run both fill conventions with the same requests. Report where the ranking changes. Explain why a fixed historical book cannot respond to your own simulated trade.",
    "source": "HftBacktest / Exchange and queue models",
    "url": "https://hftbacktest.readthedocs.io/en/latest/order_fill.html"
   }
  ],
  "worked": 68
 },
 {
  "n": 23,
  "title": "A financial graph with stable identity",
  "goal": "Represent issuers, instruments, evidence and hypotheses independently. Preserve a chain from every computed value to the specific document version that supports it.",
  "proof": "A small graph with two issuers, two securities, one ticker change and at least six claims. Run five queries with hand-labelled results and reject ambiguous identifiers.",
  "block": "Temporal knowledge and attribution",
  "group": 6,
  "lab": "Resolve a reused ticker and trace its claims",
  "extra": [
   "starter.cypher",
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "7 Jun",
    "title": "Choose entities and edges",
    "key": "PR",
    "section": "§§2.1–2.4, entities and activities",
    "task": "List issuer, security, filing, fact, claim and experiment. Give every relationship a direction. Show how one filing can support two claims without duplicating its source.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Tuesday",
    "date": "8 Jun",
    "title": "Resolve an identifier",
    "key": "ED",
    "section": "Submission histories and entity metadata",
    "task": "Use stable issuer IDs and separate dated symbol aliases. Create a toy ticker reused by a second firm. Query before and after reassignment and reject an undated ambiguous lookup.",
    "source": "SEC / Submissions and XBRL company facts APIs",
    "url": "https://www.sec.gov/search-filings/edgar-application-programming-interfaces"
   },
   {
    "day": "Thursday",
    "date": "10 Jun",
    "title": "Write a traversal",
    "key": "NE",
    "section": "MATCH, node and relationship patterns",
    "task": "Write a two-hop query from issuer through filing to fact. Execute in Cypher or implement an equivalent SQL join. Return the source ID and check the row count against a manual list.",
    "source": "Neo4j / Cypher MATCH clause",
    "url": "https://neo4j.com/docs/cypher-manual/current/clauses/match/"
   },
   {
    "day": "Friday",
    "date": "11 Jun",
    "title": "Attribute a transformation",
    "key": "PR",
    "section": "§§3.3–3.6, derivation and responsibility",
    "task": "Trace operating margin to its inputs, extraction process and reviewer. Add a correction link. Distinguish the person or model who asserted a claim from the source that evidences it.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Saturday",
    "date": "12 Jun",
    "title": "Make import repeatable",
    "key": "DB",
    "section": "Transactions and uniqueness",
    "task": "Ingest the fixture twice. Assert unchanged entity and edge counts. Introduce one unresolved alias and one orphaned fact. Quarantine both without losing the accepted records.",
    "source": "Python / sqlite3 tutorial and connection backup",
    "url": "https://docs.python.org/3/library/sqlite3.html"
   }
  ],
  "worked": 65
 },
 {
  "n": 24,
  "title": "Ask what was known on a past date",
  "goal": "Implement two independent clocks for facts and corrections. Recover both the history as believed then and the history currently believed about a past period.",
  "proof": "A two-clock query and 12 expected answers. A superseded value remains visible to the earlier query. Every multi-hop answer filters all edges at the same cutoff.",
  "block": "Temporal knowledge and attribution",
  "group": 6,
  "lab": "Reconstruct a correction on two independent clocks",
  "extra": [
   "starter.cypher",
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "14 Jun",
    "title": "Draw the two axes",
    "key": "BT",
    "section": "Actual history versus record history",
    "task": "Sketch one effective date and two recorded dates. Ask what was true in March according to records available in April and again in June. Label any time that remains unknown.",
    "source": "Martin Fowler / Bitemporal history",
    "url": "https://martinfowler.com/articles/bitemporal-history.html"
   },
   {
    "day": "Tuesday",
    "date": "15 Jun",
    "title": "Apply a backdated correction",
    "key": "XT",
    "section": "Control the timeline, insert into the past",
    "task": "Use half-open intervals [start,end). Close the old record interval on correction and add the new version. Check the instant before, at and just after the boundary.",
    "source": "XTDB / SQL quickstart, control the timeline",
    "url": "https://docs.xtdb.com/quickstart/sql-overview"
   },
   {
    "day": "Thursday",
    "date": "17 Jun",
    "title": "Manage competing assertions",
    "key": "PR",
    "section": "Revisions, invalidation and attribution",
    "task": "Record two sources that disagree. Distinguish an explicit supersession from an independent contradiction. Retain both sources and require adjudication before using a disputed amount.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Friday",
    "date": "18 Jun",
    "title": "Join without hindsight",
    "key": "AS",
    "section": "AsOf left join and partition keys",
    "task": "Compare latest eligible lookup with full interval predicates. Add a fact that expired before the decision. Show why the nearest earlier timestamp alone can be wrong.",
    "source": "DuckDB / AsOf join guide",
    "url": "https://duckdb.org/docs/stable/guides/sql_features/asof_join.html"
   },
   {
    "day": "Saturday",
    "date": "19 Jun",
    "title": "Audit a historical answer",
    "key": "XT",
    "section": "What did you know? When did you know it?",
    "task": "Query an issuer, its classification and a derived ratio at three dates. Change a later classification. Assert that all earlier answers and source paths remain identical.",
    "source": "XTDB / SQL quickstart, control the timeline",
    "url": "https://docs.xtdb.com/quickstart/sql-overview"
   }
  ],
  "worked": 65
 },
 {
  "n": 25,
  "title": "Explain a trade from the event log",
  "goal": "Turn the simulator into an audit trail. Connect many fills to one decision and separate market movement, execution price and explicit fees.",
  "proof": "An object-linked event table and a daily attribution report. All components sum to the change in equity to the smallest accounting unit. Every exception names a source event.",
  "block": "Temporal knowledge and attribution",
  "group": 6,
  "lab": "Trace a disputed fill and reconcile the daily mark",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "21 Jun",
    "title": "Represent shared objects",
    "key": "OC",
    "section": "OCEL 2.0, event-to-object relations",
    "task": "Create two orders linked to one decision and three fills. Link each event to an instrument and policy version. Count distinct fills before and after joining the two tables.",
    "source": "OCEL 2.0 / Objects, events and relationships",
    "url": "https://www.ocel-standard.org/"
   },
   {
    "day": "Tuesday",
    "date": "22 Jun",
    "title": "Trace a parent request",
    "key": "TR",
    "section": "Spans and links",
    "task": "Follow a partial fill back to its parent, source claim, policy and book state. Add a retry with the same business ID. Separate a second trace attempt from a new economic event.",
    "source": "OpenTelemetry / Traces and spans",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   },
   {
    "day": "Thursday",
    "date": "24 Jun",
    "title": "Decompose marked profit",
    "key": "PO",
    "section": "§2, portfolio dynamics and costs",
    "task": "For each interval calculate starting inventory × midpoint change, then signed fills × (ending mid − execution price), then subtract fees. Reconcile with the W22 cash ledger.",
    "source": "Boyd et al. / Multi-period trading via convex optimization",
    "url": "https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf"
   },
   {
    "day": "Friday",
    "date": "25 Jun",
    "title": "Check process conformance",
    "key": "OC",
    "section": "Qualified relationships and event timestamps",
    "task": "Plant a fill before acceptance, an excessive fill and a duplicate. Classify exchange-order errors separately from delayed local receipt. Require an exception ID for each.",
    "source": "OCEL 2.0 / Objects, events and relationships",
    "url": "https://www.ocel-standard.org/"
   },
   {
    "day": "Saturday",
    "date": "26 Jun",
    "title": "Explain one loss",
    "key": "PR",
    "section": "§3, provenance examples",
    "task": "Select one losing interval and reconstruct the observed facts. Compare the outcome at the arrival midpoint and actual simulated fills. List a plausible alternative explanation that the log cannot resolve.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   }
  ],
  "worked": 68
 },
 {
  "n": 26,
  "title": "Does a graph improve research?",
  "goal": "Test a graph against a simple dated search index on the same questions. Measure evidence recovery, delay and failure patterns before using graph features.",
  "proof": "A retrieval comparison, three dated features and a scenario note. Include a case where a simple lookup wins. Any future edge invalidates the result.",
  "block": "Temporal knowledge and attribution",
  "group": 6,
  "lab": "Compare flat search with a dated graph",
  "extra": [
   "starter.cypher",
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "28 Jun",
    "title": "Match retrieval budgets",
    "key": "GR",
    "section": "Local, global and basic query methods",
    "task": "Write eight single-source and eight multi-hop questions. Compare keyword retrieval with a two-hop expansion using the same eligible corpus and maximum number of documents.",
    "source": "Microsoft GraphRAG / Query methods",
    "url": "https://microsoft.github.io/graphrag/query/overview/"
   },
   {
    "day": "Tuesday",
    "date": "29 Jun",
    "title": "Measure useful retrieval",
    "key": "RC",
    "section": "ID-based context recall",
    "task": "Score recall at five results, source precision, median time and wrong-date count per question. Keep unanswered cases. List three examples where additional documents dilute precision.",
    "source": "Ragas / Context recall by document ID",
    "url": "https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/"
   },
   {
    "day": "Thursday",
    "date": "1 Jul",
    "title": "Make three numeric features",
    "key": "NE",
    "section": "Relationship patterns and multiple hops",
    "task": "Define dated supplier count, mean age of verified claims and share of conflicting claims. Record numerator, denominator, units and expiry. Test an issuer with no evidence.",
    "source": "Neo4j / Cypher MATCH clause",
    "url": "https://neo4j.com/docs/cypher-manual/current/clauses/match/"
   },
   {
    "day": "Friday",
    "date": "2 Jul",
    "title": "Stress a dependency",
    "key": "PR",
    "section": "Derivation and provenance bundles",
    "task": "Apply a hypothetical 10% supplier shock over two known edges at fixed exposure weights. Compare the result with a no-propagation case. Prevent cycles from double-counting losses.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Saturday",
    "date": "3 Jul",
    "title": "Find a past analogue",
    "key": "FT",
    "section": "§5.10, time series cross-validation",
    "task": "At each origin retrieve the nearest earlier state using training-only scaling. Remove overlapping outcome windows. Compare with the latest available state and retain the simpler method on a tie.",
    "source": "Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox",
    "url": "https://otexts.com/fpppy/05-toolbox.html"
   }
  ],
  "worked": 67
 },
 {
  "n": 27,
  "title": "Financial time series and factors",
  "goal": "Diagnose serial dependence, conditional volatility and market exposure. Limit this week to one series and a synthetic pair, then revisit estimation in the validation labs.",
  "proof": "A time-series notebook with levels, returns, residuals, squared residuals and a factor regression. State the null of each diagnostic and one limitation of the sample.",
  "block": "Models, strategies and validation",
  "group": 7,
  "lab": "Separate return dynamics from factor exposure",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "5 Jul",
    "title": "Transform the data",
    "key": "FS",
    "section": "§§2.7–2.9, lag plots, ACF and white noise",
    "task": "Compute simple and log returns for 100, 110 and 99. Reconcile cumulative wealth. Plot autocorrelations of returns and squared returns at lags 1–10 on the development data.",
    "source": "Hyndman et al. / Forecasting, Python ed., ch. 2, graphics",
    "url": "https://otexts.com/fpppy/02-graphics.html"
   },
   {
    "day": "Tuesday",
    "date": "6 Jul",
    "title": "Diagnose stationarity",
    "key": "AD",
    "section": "ADF and KPSS example, detrending",
    "task": "Simulate a random walk and a stationary AR(1) with coefficient 0.6. Run both tests with a stated deterministic term. Explain a disagreement before differencing any real series.",
    "source": "statsmodels / Stationarity and detrending, ADF and KPSS",
    "url": "https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html"
   },
   {
    "day": "Thursday",
    "date": "8 Jul",
    "title": "Forecast changing variance",
    "key": "AR",
    "section": "GARCH with normal and Student t errors",
    "task": "Compare rolling variance with one fitted GARCH(1,1). Inspect standardised residuals and their squares. Derive the long-run variance when α + β < 1 and explain why near-unit persistence matters.",
    "source": "arch / Univariate volatility models",
    "url": "https://arch.readthedocs.io/en/latest/univariate/univariate_volatility_modeling.html"
   },
   {
    "day": "Friday",
    "date": "9 Jul",
    "title": "Interpret factor exposures",
    "key": "F",
    "section": "Lecture 15, factor modelling",
    "task": "Regress one industry’s excess return on Mkt−RF, SMB and HML. Keep units consistent. Compare ordinary and HAC intervals for the intercept. Do not subtract RF twice from the market factor.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Saturday",
    "date": "10 Jul",
    "title": "Test a spread",
    "key": "CO",
    "section": "Engle-Granger test, null and trend choice",
    "task": "Generate x as a random walk and y = 2x + stationary noise. Contrast with independent walks. Fit on early data, freeze the hedge ratio and examine later spread behaviour.",
    "source": "statsmodels / Engle-Granger cointegration test",
    "url": "https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html"
   }
  ],
  "worked": 66
 },
 {
  "n": 28,
  "title": "Features and labels at three horizons",
  "goal": "Write a feature contract that states when each input becomes usable and when each target matures. Prevent overlap from entering model evaluation.",
  "proof": "A feature registry for seconds, days and months plus a split audit. Every target starts after the decision and every training label is known before the next validation block.",
  "block": "Models, strategies and validation",
  "group": 7,
  "lab": "Audit a three-horizon feature registry",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "12 Jul",
    "title": "Define the micro target",
    "key": "OF",
    "section": "§2, quote changes and depth",
    "task": "Freeze imbalance at the end of a ten-second bin. Label the next bin’s midpoint move. Preserve the event indices and exclude bins that cross the session close.",
    "source": "Cont, Kukanov & Stoikov / The price impact of order book events",
    "url": "https://arxiv.org/pdf/1011.6402"
   },
   {
    "day": "Tuesday",
    "date": "13 Jul",
    "title": "Define the daily target",
    "key": "KF",
    "section": "Daily industry series and daily factors",
    "task": "On each date rank industries by a trailing 20-session return. Use the execution lag in the main guide on p. 8 to create a five-session forward target. Keep all industries on a date together.",
    "source": "Kenneth R. French / Factors and industry portfolios, daily files",
    "url": "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
   },
   {
    "day": "Thursday",
    "date": "15 Jul",
    "title": "Define the slow target",
    "key": "FD",
    "section": "§10.6, distributed lags",
    "task": "Use a release known by the cutoff to predict a 21-session aggregate return. Compare with a one-release lag. Count nonoverlapping windows too. They may still be dependent.",
    "source": "Forecasting, Python ed. / Ch. 10, dynamic regression",
    "url": "https://otexts.com/fpppy/10-dynamic-regression.html"
   },
   {
    "day": "Friday",
    "date": "16 Jul",
    "title": "Join a research feature",
    "key": "AS",
    "section": "Grouped as-of joins",
    "task": "Attach one W26 feature to a matched toy issuer tape. Add a future source. Verify all earlier features are unchanged. Never attach a single issuer’s margin to an unrelated industry return.",
    "source": "DuckDB / AsOf join guide",
    "url": "https://duckdb.org/docs/stable/guides/sql_features/asof_join.html"
   },
   {
    "day": "Saturday",
    "date": "17 Jul",
    "title": "Audit the boundaries",
    "key": "TS",
    "section": "Examples with gap and test_size",
    "task": "Emit three expanding date folds. Remove any training label whose outcome interval reaches the next test start. Show one irregular or panel example where a fixed row gap is insufficient.",
    "source": "scikit-learn / TimeSeriesSplit",
    "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
   }
  ],
  "worked": 65
 },
 {
  "n": 29,
  "title": "Strategies, allocation and costs",
  "goal": "Give each decision a benchmark and a risk limit. Compare inventory control, a simple daily rule and an allocation overlay on their own data.",
  "proof": "Three small comparisons and a weight ledger. Reconcile exposures, turnover, costs and residual cash. Explain why returns at different horizons cannot simply be pooled.",
  "block": "Models, strategies and validation",
  "group": 7,
  "lab": "Rebalance from drifted weights and charge both sides",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "19 Jul",
    "title": "Bound inventory",
    "key": "MM",
    "section": "§2, inventory and reservation prices",
    "task": "Replay symmetric quotes against inventory-skewed quotes on W21’s tape. Compare peak position, fill rate and marked P&L. Use the same maximum absolute inventory for both.",
    "source": "Avellaneda & Stoikov / High-frequency trading in a limit order book",
    "url": "https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf"
   },
   {
    "day": "Tuesday",
    "date": "20 Jul",
    "title": "Compare two signal families",
    "key": "FA",
    "section": "§§9.1–9.3, stationarity and AR models",
    "task": "Use W27’s synthetic spread to illustrate mean reversion. Separately apply a fixed 20-session momentum rank to industries. Specify what would falsify each idea before plotting returns.",
    "source": "Forecasting, Python ed. / Ch. 9, ARIMA",
    "url": "https://otexts.com/fpppy/09-arima.html"
   },
   {
    "day": "Thursday",
    "date": "22 Jul",
    "title": "Optimise with constraints",
    "key": "PO",
    "section": "§§4.1–4.5, risk, forecasts and constraints",
    "task": "Estimate covariance using only past data. Solve a long-only minimum-variance problem with a 25% weight cap across ten industries. Check feasibility, sum of weights and sensitivity to the lookback.",
    "source": "Boyd et al. / Multi-period trading via convex optimization",
    "url": "https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf"
   },
   {
    "day": "Friday",
    "date": "23 Jul",
    "title": "Account for turnover",
    "key": "TC",
    "section": "TransactionCost, linear component",
    "task": "Compare drifted pre-trade weights with targets. Run hypothetical 0, 5 and 20 bp per dollar traded. Charge buys and sells consistently. Show one case where the gross ranking reverses.",
    "source": "Cvxportfolio / Transaction and holding costs",
    "url": "https://www.cvxportfolio.com/en/stable/costs.html"
   },
   {
    "day": "Saturday",
    "date": "24 Jul",
    "title": "Stress the allocation",
    "key": "BL",
    "section": "Priors, views and uncertainty",
    "task": "On toy assets compare equal weights, constrained weights and one weak view. Double correlations within a valid covariance construction. Compute market exposure and discuss what risk remains after hedging.",
    "source": "PyPortfolioOpt / Black-Litterman allocation",
    "url": "https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html"
   }
  ],
  "worked": 69
 },
 {
  "n": 30,
  "title": "Backtests that can fail honestly",
  "goal": "Build a walk-forward comparison with a trial ledger. Inspect the effect of one deliberate leak and of choosing a model after seeing its performance.",
  "proof": "A development-only report showing gross and net returns, drawdown, turnover, paired uncertainty and all variants. Leave the sealed final block untouched.",
  "block": "Models, strategies and validation",
  "group": 7,
  "lab": "Build a paired walk-forward comparison",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "26 Jul",
    "title": "Fix the baseline first",
    "key": "FT",
    "section": "§§5.2, 5.8 and 5.10, benchmarks and origins",
    "task": "Freeze an equal-weight baseline and the W28 daily rule. Record decision, rebalance and return indices for three dates. Manually check each first eligible return.",
    "source": "Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox",
    "url": "https://otexts.com/fpppy/05-toolbox.html"
   },
   {
    "day": "Tuesday",
    "date": "27 Jul",
    "title": "Refit in calendar order",
    "key": "TS",
    "section": "Expanding windows, gap and test size",
    "task": "Generate five expanding validation windows. Fit every transformation within each training set. Add a future target as an input once and verify a timestamp assertion catches it.",
    "source": "scikit-learn / TimeSeriesSplit",
    "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
   },
   {
    "day": "Thursday",
    "date": "29 Jul",
    "title": "Compare cost scenarios",
    "key": "TC",
    "section": "Linear transaction costs and holding costs",
    "task": "Use the same positions for a cost-only sensitivity. Then add one extra session of execution delay and rerun the decisions. Explain why the latter can change holdings as well as cost.",
    "source": "Cvxportfolio / Transaction and holding costs",
    "url": "https://www.cvxportfolio.com/en/stable/costs.html"
   },
   {
    "day": "Friday",
    "date": "30 Jul",
    "title": "Estimate paired uncertainty",
    "key": "BS",
    "section": "Sharpe ratio and optimal block length examples",
    "task": "Resample the paired daily net-return differences in blocks. Use 2,000 draws and lengths 5, 10 and 20. Compare the resulting mean intervals with an independent-row bootstrap.",
    "source": "arch / Bootstrap examples and optimal block length",
    "url": "https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html"
   },
   {
    "day": "Saturday",
    "date": "31 Jul",
    "title": "Audit the search",
    "key": "MT",
    "section": "holm, fdr_bh and fdr_by",
    "task": "Use four fixed p-values from Lab 04. Compare error criteria. Then log all real variants, including discarded ones. Separate discovery diagnostics from the one future test.",
    "source": "statsmodels / Multiple testing methods",
    "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html"
   }
  ],
  "worked": 69
 },
 {
  "n": 31,
  "title": "Port a tested component to C++",
  "goal": "Reimplement one book operation using exact integer ticks and quantities. Keep the Python replay as an independent reference with frozen expected outputs.",
  "proof": "A small C++ executable and parity report. For at least 1,000 seeded events, every comparable state matches the reference. Save the first mismatch and input prefix if it fails.",
  "block": "C++ and low-latency engineering",
  "group": 8,
  "lab": "Match integer book updates across languages",
  "extra": [
   "starter.cpp"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "2 Aug",
    "title": "Specify representations",
    "key": "CP",
    "section": "ES.46 and ES.100–107, arithmetic",
    "task": "Choose widths for price, size, order ID and timestamp. Write a table of units and valid ranges. Test a boundary quantity and check the product before representing notional.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Tuesday",
    "date": "3 Aug",
    "title": "Make ownership explicit",
    "key": "CP",
    "section": "R.1, R.3 and C.20, resource management",
    "task": "Give the book ownership of its levels. Pass an event by const reference. Demonstrate where copying a snapshot is necessary and why a retained view could become stale.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Thursday",
    "date": "5 Aug",
    "title": "Choose a container",
    "key": "CP",
    "section": "SL.con.1–3, containers and bounds",
    "task": "Implement one bounded array or vector of price levels. Define behaviour when capacity is exhausted. Compare the resulting state with a Python dictionary on a five-event example.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Friday",
    "date": "6 Aug",
    "title": "Build and test",
    "key": "CM",
    "section": "First executable and testing steps",
    "task": "Compile a small target in debug and release modes. Add a test executable for add, reduce and cancel. Run the same fixture in both builds and retain compiler options.",
    "source": "Kitware / CMake tutorial",
    "url": "https://cmake.org/cmake/help/latest/guide/tutorial/index.html"
   },
   {
    "day": "Saturday",
    "date": "7 Aug",
    "title": "Compare against the reference",
    "key": "ST",
    "section": "Standard sizes and byte order",
    "task": "Feed identical integer events to both implementations. Compare best bid, best ask, remaining quantities and rejection codes after each event. Reduce any failure to the shortest prefix.",
    "source": "Python / struct, binary formats and alignment",
    "url": "https://docs.python.org/3/library/struct.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 32,
  "title": "Measure the cost of a design",
  "goal": "Compare two memory layouts under the same workload. Define exactly what the timer covers and separate per-event latency from batch throughput.",
  "proof": "A reproducible benchmark sheet with raw observations, sample count and environment. Require state parity before interpreting timing. Report only local measurements.",
  "block": "C++ and low-latency engineering",
  "group": 8,
  "lab": "Measure throughput and tail latency separately",
  "extra": [
   "starter.cpp"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "9 Aug",
    "title": "Describe the measured path",
    "key": "GB",
    "section": "Benchmark function and running benchmarks",
    "task": "Draw decode, lookup, update and snapshot. Time one operation and then the whole batch. Record CPU, operating system, compiler, optimisation flags and workload size.",
    "source": "Google Benchmark / User guide",
    "url": "https://google.github.io/benchmark/user_guide.html"
   },
   {
    "day": "Tuesday",
    "date": "10 Aug",
    "title": "Vary locality",
    "key": "CP",
    "section": "Per.16–19, compact data and predictable access",
    "task": "Compare sequential and random level updates with the same event count. Vary working-set size. Explain why timing alone cannot establish the number of cache misses.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Thursday",
    "date": "12 Aug",
    "title": "Compare layouts",
    "key": "GB",
    "section": "Passing arguments and preventing optimisation",
    "task": "Benchmark an array of records against separate arrays for prices and sizes. Use a shared checksum so work cannot disappear. Confirm identical end states.",
    "source": "Google Benchmark / User guide",
    "url": "https://google.github.io/benchmark/user_guide.html"
   },
   {
    "day": "Friday",
    "date": "13 Aug",
    "title": "Bound allocations",
    "key": "CP",
    "section": "Per.14–15, allocations and compact structures",
    "task": "Preallocate capacity, measure steady-state updates and record overflow handling. Compare with a growing container. Keep construction time separate from replay time.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Saturday",
    "date": "14 Aug",
    "title": "Inspect the tail",
    "key": "TM",
    "section": "perf_counter_ns and monotonic clocks",
    "task": "Capture at least 100,000 per-event samples with a monotonic clock. Compute median, p99 and p99.9 across five runs. Report timer overhead separately and explain run-to-run variation.",
    "source": "Python / Monotonic and performance clocks",
    "url": "https://docs.python.org/3/library/time.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 33,
  "title": "Move events safely between threads",
  "goal": "Build one single-producer, single-consumer queue. Explain the handoff between the writer and reader and prove the simple version works before tuning it.",
  "proof": "A bounded queue, a reference implementation and stress logs. One million numbered events arrive once and in order under the declared backpressure policy.",
  "block": "C++ and low-latency engineering",
  "group": 8,
  "lab": "Check wraparound and FIFO delivery",
  "extra": [
   "starter.cpp"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "16 Aug",
    "title": "Define the concurrency contract",
    "key": "CP",
    "section": "CP.1–4, concurrency design",
    "task": "Draw a producer and consumer with separate ownership. Write invariants for empty, full, shutdown and cancellation. Explain what must be visible before a consumer reads a payload.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Tuesday",
    "date": "17 Aug",
    "title": "Build the reference path",
    "key": "CP",
    "section": "CP.20 and CP.42, locks and conditions",
    "task": "Use a mutex and predicate-based wait. Exercise slow producer, slow reader and shutdown while empty. Verify neither side waits indefinitely after a clean stop.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Thursday",
    "date": "19 Aug",
    "title": "Understand publication",
    "key": "MO",
    "section": "Acquire-release ordering",
    "task": "Draw the store of an event followed by release of its index. Show where the consumer acquires that index and how it publishes space back. Explain why atomic indices alone are insufficient.",
    "source": "cppreference / Memory ordering",
    "url": "https://en.cppreference.com/w/cpp/atomic/memory_order.html"
   },
   {
    "day": "Friday",
    "date": "20 Aug",
    "title": "Implement a ring",
    "key": "RB",
    "section": "Measuring space and memory barriers",
    "task": "Use capacity eight with one slot deliberately unused. Enqueue seven records, try an eighth, then wrap indices repeatedly. Use C++ atomics for the implementation and retain the locked comparator.",
    "source": "Linux kernel documentation / Circular buffers",
    "url": "https://docs.kernel.org/core-api/circular-buffers.html"
   },
   {
    "day": "Saturday",
    "date": "21 Aug",
    "title": "Stress the handoff",
    "key": "SN",
    "section": "Usage and limitations",
    "task": "Run ThreadSanitizer on a supported build and retain diagnostics. Add random pauses, wraparound and forced stop. Compare with the reference. A clean run cannot prove absence of races.",
    "source": "Clang / ThreadSanitizer",
    "url": "https://clang.llvm.org/docs/ThreadSanitizer.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 34,
  "title": "Decode, recover and isolate the fast path",
  "goal": "Join the decoder, book and policy reader. The replay loop should need only validated local data, even when every research service is unavailable.",
  "proof": "A binary decoder plus a trace of gap recovery. Truncated data, a stale policy and a missing sequence must each produce an explicit safe state.",
  "block": "C++ and low-latency engineering",
  "group": 8,
  "lab": "Decode a toy packet and repair a gap",
  "extra": [
   "starter.cpp"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "23 Aug",
    "title": "Separate transport from semantics",
    "key": "MD",
    "section": "Downstream packet, session and sequence fields",
    "task": "Draw a datagram containing two messages. Mark the session, first sequence, count and lengths. Explain which fields detect a missing datagram.",
    "source": "Nasdaq / MoldUDP64 packet and recovery protocol",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf"
   },
   {
    "day": "Tuesday",
    "date": "24 Aug",
    "title": "Validate the byte layout",
    "key": "ST",
    "section": "Byte order, size and alignment",
    "task": "Encode a small teaching header with explicit network byte order. Decode with Python and C++. Test a short buffer and an impossible length before reading the payload.",
    "source": "Python / struct, binary formats and alignment",
    "url": "https://docs.python.org/3/library/struct.html"
   },
   {
    "day": "Thursday",
    "date": "26 Aug",
    "title": "Recover in sequence",
    "key": "MD",
    "section": "Request packet and retransmission",
    "task": "Drop one packet, deliver a later packet twice, then repair the gap. Pause decisions until the sequence is complete. Compare the final book with a clean replay.",
    "source": "Nasdaq / MoldUDP64 packet and recovery protocol",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/moldudp64.pdf"
   },
   {
    "day": "Friday",
    "date": "27 Aug",
    "title": "Separate clock domains",
    "key": "TM",
    "section": "Monotonic clock and clock information",
    "task": "Record event time, local receipt and processing duration. Inject wall-clock skew. Explain why two unsynchronised hosts cannot provide a reliable one-way latency estimate.",
    "source": "Python / Monotonic and performance clocks",
    "url": "https://docs.python.org/3/library/time.html"
   },
   {
    "day": "Saturday",
    "date": "28 Aug",
    "title": "Prove the boundary",
    "key": "IT",
    "section": "Add, modify and trade event definitions",
    "task": "Disable external access during replay. Load one immutable policy at a batch boundary. Verify the decision trace is unchanged when the agent is slow, offline or restarted.",
    "source": "Nasdaq / TotalView-ITCH 5.0 specification",
    "url": "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf"
   }
  ],
  "worked": 0
 },
 {
  "n": 35,
  "title": "Run the pipeline unattended",
  "goal": "Schedule data ingestion, analysis, scoring and simulated decisions as restartable steps. A failed calculation must preserve the last accepted result and its audit history.",
  "proof": "Three completed replay days, one deliberately interrupted run and a recovery log. Outputs match a clean run by business key and version.",
  "block": "Operations, risk and reproducibility",
  "group": 9,
  "lab": "Resume a daily job after an interrupted commit",
  "extra": [
   "workflow.example.yml"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "30 Aug",
    "title": "Plan the job graph",
    "key": "AW",
    "section": "Routing, parallelisation and checkpoints",
    "task": "Draw dependencies from input snapshot to report. Assign each task a run ID, input version and completion condition. Allow parallel work only on independent read-only inputs.",
    "source": "LangGraph / Workflows and agents",
    "url": "https://docs.langchain.com/oss/python/langgraph/workflows-agents"
   },
   {
    "day": "Tuesday",
    "date": "31 Aug",
    "title": "Make retry safe",
    "key": "CK",
    "section": "Checkpoint history and recovery",
    "task": "Crash immediately after a claim is stored but before the worker reports success. Resume the same task and prove there is still one claim and one recorded outcome.",
    "source": "LangGraph / Checkpoints and persistence",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence"
   },
   {
    "day": "Thursday",
    "date": "2 Sep",
    "title": "Record model lineage",
    "key": "ML",
    "section": "Experiments, runs and artifacts",
    "task": "Store feature schema, training cutoff, code revision, seed, metrics and model version. Reproduce one historical prediction from these records alone.",
    "source": "MLflow / Tracking runs and artifacts",
    "url": "https://mlflow.org/docs/latest/ml/tracking/"
   },
   {
    "day": "Friday",
    "date": "3 Sep",
    "title": "Schedule a replay",
    "key": "DB",
    "section": "Transaction control and connection context",
    "task": "Implement one local scheduled or manually triggered daily command. Use a run key based on date and version. Simulate two concurrent attempts and enforce a single commit.",
    "source": "Python / sqlite3 tutorial and connection backup",
    "url": "https://docs.python.org/3/library/sqlite3.html"
   },
   {
    "day": "Saturday",
    "date": "4 Sep",
    "title": "Triage failure",
    "key": "TR",
    "section": "Span status, events and links",
    "task": "Introduce an unavailable feed, invalid field and worker timeout. Define retry, quarantine or skip for each. Route an unresolved fault to a human-readable report.",
    "source": "OpenTelemetry / Traces and spans",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   }
  ],
  "worked": 0
 },
 {
  "n": 36,
  "title": "Deploy and observe a private test system",
  "goal": "Package the project for an unattended local run. Establish where scale is needed by measuring ingestion and replay separately. A cloud account is optional.",
  "proof": "A repeatable launch guide, health report and verified restore. Record recovery time and any lost events. Keep the simulated environment isolated from broker accounts.",
  "block": "Operations, risk and reproducibility",
  "group": 9,
  "lab": "Detect overload and verify an in-memory restore",
  "extra": [
   "Dockerfile"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "6 Sep",
    "title": "Package one runnable service",
    "key": "DC",
    "section": "Compose quickstart, configuration and build",
    "task": "Package a worker with a mounted input folder and a separate writable output directory. Record dependency versions. Verify that a fresh process can reproduce the example.",
    "source": "Docker / Compose quickstart",
    "url": "https://docs.docker.com/compose/gettingstarted/"
   },
   {
    "day": "Tuesday",
    "date": "7 Sep",
    "title": "Define the host boundary",
    "key": "RL",
    "section": "Launch checklist and dependencies",
    "task": "Write a deployment checklist for an isolated host. Enumerate allowed inputs, identities, outbound connections and backup locations. Use dummy credentials and a read-only test source.",
    "source": "Google SRE / Reliable product launches",
    "url": "https://sre.google/sre-book/reliable-product-launches/"
   },
   {
    "day": "Thursday",
    "date": "9 Sep",
    "title": "Find the bottleneck",
    "key": "GB",
    "section": "Counters, repetitions and time units",
    "task": "Replay 1× and 10× input volumes. Measure elapsed time, peak memory and backlog. Identify whether parsing, storage or calculation is limiting throughput before adding a worker.",
    "source": "Google Benchmark / User guide",
    "url": "https://google.github.io/benchmark/user_guide.html"
   },
   {
    "day": "Friday",
    "date": "10 Sep",
    "title": "Make failures visible",
    "key": "SR",
    "section": "The four golden signals",
    "task": "Plot latency, traffic, errors and saturation. Add last-good-data age and unmatched decisions. Trigger one alarm on a stale input and prove a valid refresh clears it.",
    "source": "Google SRE / Monitoring distributed systems",
    "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
   },
   {
    "day": "Saturday",
    "date": "11 Sep",
    "title": "Restore a backup",
    "key": "DB",
    "section": "Connection.backup and transactions",
    "task": "Back up a test database and restore it into a fresh directory. Compare event counts, last sequence and final equity. Record recovery time and the maximum missing interval.",
    "source": "Python / sqlite3 tutorial and connection backup",
    "url": "https://docs.python.org/3/library/sqlite3.html"
   }
  ],
  "worked": 0
 },
 {
  "n": 37,
  "title": "Risk limits, review and rollback",
  "goal": "Make explicit which actions a model may propose and which decisions the deterministic gate owns. Keep all examples in a simulated venue.",
  "proof": "A risk-test matrix covering rejection, expiry, pause and recovery. Every critical failure blocks new simulated orders. Document who can approve a replacement policy.",
  "block": "Operations, risk and reproducibility",
  "group": 9,
  "lab": "Pause a simulated venue when limits expire",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "13 Sep",
    "title": "Measure downside",
    "key": "F",
    "section": "Lecture 7, value-at-risk models",
    "task": "Using the worst five of 100 ordered loss observations, calculate empirical 95% expected shortfall. State your quantile convention. Contrast with peak-to-trough drawdown on the original path.",
    "source": "MIT 18.S096 / Mathematics in finance, lecture notes",
    "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/"
   },
   {
    "day": "Tuesday",
    "date": "14 Sep",
    "title": "Apply controls before simulation",
    "key": "VK",
    "section": "US SEC overview of market access controls",
    "task": "Design educational checks for size, notional, position, price distance, stale data and duplicate requests. Test below, exactly at and above each bound. Use the source as a design example.",
    "source": "SEC / Market access controls, US regulatory example",
    "url": "https://www.sec.gov/rules-regulations/2011/06/risk-management-controls-brokers-or-dealers-market-access"
   },
   {
    "day": "Thursday",
    "date": "16 Sep",
    "title": "Restrict the agent",
    "key": "EV",
    "section": "Code-based graders and outcome checks",
    "task": "Present contradictory documents and an untrusted request to change limits. Verify the agent can only issue a research record. An absent or invalid control configuration must prevent a decision.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "day": "Friday",
    "date": "17 Sep",
    "title": "Roll back a model",
    "key": "ML",
    "section": "Track versions, parameters and artifacts",
    "task": "Promote a simulated challenger only through a separate approval record. Inject a bad configuration. Revert to the last valid policy if eligible, otherwise pause. Preserve the failed version.",
    "source": "MLflow / Tracking runs and artifacts",
    "url": "https://mlflow.org/docs/latest/ml/tracking/"
   },
   {
    "day": "Saturday",
    "date": "18 Sep",
    "title": "Reconstruct a disputed event",
    "key": "TR",
    "section": "Span links and events",
    "task": "Follow one rejected order from evidence to limit check. Simulate an emergency pause, cancel outstanding simulated orders and reconcile outstanding fills before allowing a reviewed restart.",
    "source": "OpenTelemetry / Traces and spans",
    "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
   }
  ],
  "worked": 69
 },
 {
  "n": 38,
  "title": "Demonstrate the first working system",
  "goal": "Show a complete repeatable run before adding experimental research methods. Identify exactly which question the ten advanced weeks should resolve.",
  "proof": "A reproducible demonstration and a one-page gap analysis. A second run reproduces every business event. The final evaluation block is still sealed.",
  "block": "Operations, risk and reproducibility",
  "group": 9,
  "lab": "Reproduce one complete simulated decision",
  "extra": [
   "review.md"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "20 Sep",
    "title": "Replay one business day",
    "key": "PR",
    "section": "§3, traceable derivations",
    "task": "Select one dated evidence packet. Trace it through a fact, a feature, a forecast, an approved constraint, a simulated request and an outcome. Mark any synthetic links prominently.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Tuesday",
    "date": "21 Sep",
    "title": "Compare baseline and candidate",
    "key": "FT",
    "section": "§§5.8–5.10, accuracy and rolling origins",
    "task": "On development data only, compare an equal-weight baseline, a fixed rule and a model without graph inputs. Report paired results by date and retain all losing runs.",
    "source": "Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox",
    "url": "https://otexts.com/fpppy/05-toolbox.html"
   },
   {
    "day": "Thursday",
    "date": "23 Sep",
    "title": "Test resilience",
    "key": "SR",
    "section": "Monitoring symptoms and causes",
    "task": "Replay stale inputs, a missing packet and a stopped research process. Measure detection and recovery. Confirm that the first two block affected decisions and no process invents a new policy.",
    "source": "Google SRE / Monitoring distributed systems",
    "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
   },
   {
    "day": "Friday",
    "date": "24 Sep",
    "title": "Hand over a clean run",
    "key": "CI",
    "section": "Running tests and storing artifacts",
    "task": "Start in a fresh directory using only documented commands and the frozen sample. Compare cash, inventory, input IDs and model versions. Save reproduction time and discrepancies.",
    "source": "GitHub Actions / Building and testing Python",
    "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
   },
   {
    "day": "Saturday",
    "date": "25 Sep",
    "title": "Defend the evidence",
    "key": "EV",
    "section": "Reviewing grader behaviour",
    "task": "Present one supported finding, one refuted hypothesis and one undecided question. Pick a single primary comparison for W41. Record the smallest improvement that would justify the extra complexity.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   }
  ],
  "worked": 0
 },
 {
  "n": 39,
  "title": "When does an effect have a causal meaning?",
  "goal": "Estimate a known effect under controlled conditions. State what has to be true before an observed relationship can be treated as the result of an intervention.",
  "proof": "A causal diagram, assumptions table and simulation. Recover the planted coefficient to within 0.06 with 20,000 rows. Withhold the causal claim when a common cause is hidden.",
  "block": "Causal inference and statistical review",
  "group": 10,
  "lab": "Recover a known effect under confounding",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "27 Sep",
    "title": "Define the intervention",
    "key": "DG",
    "section": "§4.2, paths and identification",
    "task": "Define how changing an order’s participation rate could affect shortfall. Specify the unit, intervention, comparison, horizon and eligible orders. Name one way orders interfere with each other.",
    "source": "Cunningham / Causal Inference, ch. 4, directed acyclic graphs",
    "url": "https://mixtape.scunning.com/04-directed_acyclical_graphs"
   },
   {
    "day": "Tuesday",
    "date": "28 Sep",
    "title": "Find a valid adjustment set",
    "key": "DG",
    "section": "§§4.2–4.3, backdoor paths and colliders",
    "task": "Use Lab 12 to draw X ← Z → Y and X → Y. Fit adjusted and raw slopes. Add a fill indicator F = 1[X+Y+noise > 0]. Check how selecting F = 1 distorts the result.",
    "source": "Cunningham / Causal Inference, ch. 4, directed acyclic graphs",
    "url": "https://mixtape.scunning.com/04-directed_acyclical_graphs"
   },
   {
    "day": "Thursday",
    "date": "30 Sep",
    "title": "Use cross-fitted residuals",
    "key": "DM",
    "section": "Orthogonalisation and sample splitting",
    "task": "On the independent toy sample, fit nuisance functions on other folds. Regress residualised Y on residualised X. Repeat after hiding Z. Explain what cross-fitting can and cannot repair.",
    "source": "DoubleML / Python basics, partialling out and sample splitting",
    "url": "https://docs.doubleml.org/stable/examples/py_double_ml_basics.html"
   },
   {
    "day": "Friday",
    "date": "1 Oct",
    "title": "Test an event story",
    "key": "RT",
    "section": "Real-time periods and historical values",
    "task": "Create 30 synthetic releases with timestamps, surprise signs and delayed receipt. Freeze an event window. Compare with placebo dates and flag overlaps. Repeat with a deliberately leaked calendar join.",
    "source": "Federal Reserve Bank of St. Louis / Real-time periods",
    "url": "https://fred.stlouisfed.org/docs/api/fred/realtime_period.html"
   },
   {
    "day": "Saturday",
    "date": "2 Oct",
    "title": "State the limit of the claim",
    "key": "DM",
    "section": "Partialling-out estimator",
    "task": "Vary the strength of an unobserved common shock. Plot bias against that strength. Classify the causal, predictive and unidentified results separately and state the data needed to resolve the ambiguity.",
    "source": "DoubleML / Python basics, partialling out and sample splitting",
    "url": "https://docs.doubleml.org/stable/examples/py_double_ml_basics.html"
   }
  ],
  "worked": 70
 },
 {
  "n": 40,
  "title": "Forecast distributions and transfer uncertainty",
  "goal": "Check predictive probabilities, intervals and regime estimates before converting them into a bounded policy input. Test behaviour when the data distribution changes.",
  "proof": "A reliability plot with bin counts, an interval coverage table and a decision rule that can abstain. A less precise view must have less influence with the prior held fixed.",
  "block": "Causal inference and statistical review",
  "group": 10,
  "lab": "Score probabilities and calibrate intervals",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "4 Oct",
    "title": "Compare proper scores",
    "key": "FT",
    "section": "§5.9, distributional accuracy",
    "task": "Calculate Brier and log loss on the two-event fixture. Compare training prevalence with a probabilistic candidate. For a continuous target, score the 0.9 quantile using asymmetric absolute loss.",
    "source": "Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox",
    "url": "https://otexts.com/fpppy/05-toolbox.html"
   },
   {
    "day": "Tuesday",
    "date": "5 Oct",
    "title": "Filter the state",
    "key": "RG",
    "section": "Filtered and smoothed regime probabilities",
    "task": "Simulate two volatility states. Fit parameters on prior data and filter forward. Add a future shock. Compare the earlier filtered estimate with the smoothed estimate that can use future information.",
    "source": "statsmodels / Markov switching autoregression",
    "url": "https://www.statsmodels.org/stable/examples/notebooks/generated/markov_autoregression.html"
   },
   {
    "day": "Thursday",
    "date": "7 Oct",
    "title": "Calibrate on earlier predictions",
    "key": "CA",
    "section": "§§1.16.1–1.16.3, reliability and calibration",
    "task": "Split training, calibration and test periods in order. Draw five reliability bins and compare sigmoid calibration with uncalibrated forecasts. Report empty bins and Brier loss separately.",
    "source": "scikit-learn / Probability calibration",
    "url": "https://scikit-learn.org/stable/modules/calibration.html"
   },
   {
    "day": "Friday",
    "date": "8 Oct",
    "title": "Test prediction intervals",
    "key": "CF",
    "section": "§§1.1 and 2.2, conformal prediction",
    "task": "Sort 99 absolute calibration residuals. Use the finite-sample rank for 90% coverage. Measure width and coverage on stable and shifted future residuals. Explain the exchangeability assumption.",
    "source": "Angelopoulos & Bates / A gentle introduction to conformal prediction",
    "url": "https://arxiv.org/pdf/2107.07511"
   },
   {
    "day": "Saturday",
    "date": "9 Oct",
    "title": "Convert a view into a decision",
    "key": "BL",
    "section": "Priors, views, Ω and τ",
    "task": "Blend one return view with a prior at three uncertainty levels. Use return-variance units. Compare expected gain after costs with a fixed hurdle and abstain when evidence is too weak.",
    "source": "PyPortfolioOpt / Black-Litterman allocation",
    "url": "https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html"
   }
  ],
  "worked": 71
 },
 {
  "n": 41,
  "title": "A fixed-sample statistical referee",
  "goal": "Move the admission rule outside the proposing agent. Freeze the primary outcome, validation design and data boundary before anyone sees the final result.",
  "proof": "A read-only evaluation specification, complete trial ledger and four challenge cases. Reject known leakage. A negative result on a clean trial is a valid finding.",
  "block": "Causal inference and statistical review",
  "group": 10,
  "lab": "Audit selection before opening a holdout",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "11 Oct",
    "title": "Separate the roles",
    "key": "PR",
    "section": "§§2.5–2.8, responsibility and provenance",
    "task": "Assign proposer, verifier and reviewer roles. Commit the primary endpoint, effect floor, baseline, split, trial family and failure rules. Give only the verifier access to the sealed evaluation data.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Tuesday",
    "date": "12 Oct",
    "title": "Purge overlapping labels",
    "key": "TS",
    "section": "Temporal splits and the gap parameter",
    "task": "Use W28’s date groups. Exclude training labels that reach a test interval. For nonchronological diagnostic folds, also exclude a declared post-test buffer where appropriate. Verify every pair of windows.",
    "source": "scikit-learn / TimeSeriesSplit",
    "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
   },
   {
    "day": "Thursday",
    "date": "14 Oct",
    "title": "Account for selected Sharpe",
    "key": "DS",
    "section": "Expected maximum and deflated Sharpe equations",
    "task": "Use a single return frequency. Record sample length, skewness, ordinary kurtosis and dispersion of trial Sharpe ratios. Vary the effective trial count. Explain why correlated variants complicate this number.",
    "source": "Bailey & López de Prado / The deflated Sharpe ratio",
    "url": "https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf"
   },
   {
    "day": "Friday",
    "date": "15 Oct",
    "title": "Measure selection instability",
    "key": "PB",
    "section": "§2.2, combinatorially symmetric cross-validation",
    "task": "Use eight development blocks and 20 fixed strategies. For each four-block selection rank its winner on the complement. Compare with chronological results. Keep this diagnostic away from the sealed block.",
    "source": "Bailey et al. / The probability of backtest overfitting",
    "url": "https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf"
   },
   {
    "day": "Saturday",
    "date": "16 Oct",
    "title": "Challenge the referee",
    "key": "MT",
    "section": "Family-wise and false discovery procedures",
    "task": "Check leaks and duplicates on five seeds. Simulate 1,000 fresh null and 1,000 planted datasets. Report rejection rates and Monte Carlo error. Retain failures.",
    "source": "statsmodels / Multiple testing methods",
    "url": "https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html"
   }
  ],
  "worked": 72
 },
 {
  "n": 42,
  "title": "Monitor evidence without repeated peeking",
  "goal": "Build a valid sequential test on a binary teaching stream. Distinguish this controlled null from the much harder question of dependence in market returns.",
  "proof": "A sequential simulation and an append-only monitoring log. State the conditional null, betting rule, stopping boundary and family allocation before observing outcomes.",
  "block": "Causal inference and statistical review",
  "group": 10,
  "lab": "Observe a predeclared evidence boundary",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "18 Oct",
    "title": "Derive a test process",
    "key": "SE",
    "section": "§§2.2–2.6, test martingales and Ville’s inequality",
    "task": "Start with E = 1. For a binary observation multiply by 1 + λ(2X−1), with λ chosen from past data in [0,1]. Prove the conditional mean of the factor is at most one under the null.",
    "source": "Ramdas et al. / Game-theoretic statistics and anytime-valid inference",
    "url": "https://arxiv.org/pdf/2210.01948"
   },
   {
    "day": "Tuesday",
    "date": "19 Oct",
    "title": "Compare stopping policies",
    "key": "Q",
    "section": "PS9 Q2, optional stopping",
    "task": "Simulate 5,000 fair sequences of length 200. Compare a final test, repeated unadjusted one-sided binomial tests and the maximum e-process. Report crossing rates with Monte Carlo error bars.",
    "source": "MIT 18.05 / Problem sets 1–11 and solutions",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/"
   },
   {
    "day": "Thursday",
    "date": "21 Oct",
    "title": "Allocate a family budget",
    "key": "SE",
    "section": "§2, threshold crossings and e-processes",
    "task": "Split 0.05 equally among five predeclared streams. Derive the new threshold. Simulate a persistent binary chain with long-run mean 0.5 and identify where the conditional null can fail.",
    "source": "Ramdas et al. / Game-theoretic statistics and anytime-valid inference",
    "url": "https://arxiv.org/pdf/2210.01948"
   },
   {
    "day": "Friday",
    "date": "22 Oct",
    "title": "Measure evidence delay",
    "key": "P",
    "section": "Classes 17–19, power and test errors",
    "task": "Repeat for success chances 0.52, 0.55 and 0.60. Compare two fixed λ choices. Report the fraction crossing by day 200 and censoring. Contrast with a hypothetical 60-day signal half-life.",
    "source": "MIT 18.05 / Probability and statistics, classes and worked problems",
    "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/"
   },
   {
    "day": "Saturday",
    "date": "23 Oct",
    "title": "Freeze the prospective protocol",
    "key": "ML",
    "section": "Run parameters, metrics and artifacts",
    "task": "Create immutable records for prediction time, outcome maturity, rule version and score. Reject out-of-order or reused outcomes. Keep this binary exercise separate from the fixed return comparison.",
    "source": "MLflow / Tracking runs and artifacts",
    "url": "https://mlflow.org/docs/latest/ml/tracking/"
   }
  ],
  "worked": 73
 },
 {
  "n": 43,
  "title": "Compress memory without changing history",
  "goal": "Measure whether a smaller representation preserves answers about the past. Keep summarisation and lossless storage as separate experiments.",
  "proof": "A size and accuracy table for raw, encoded and summarised records. All 12 historical probes must survive lossless encoding. Record missing citations in the summary.",
  "block": "Memory and compiled policies",
  "group": 11,
  "lab": "Compress a revision history without losing answers",
  "extra": [
   "starter.sql"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "25 Oct",
    "title": "Freeze the source history",
    "key": "XT",
    "section": "Control the timeline and historical queries",
    "task": "Version W24’s records and preserve both interval axes, source ID and revision chain. Save answers to the 12 boundary probes before changing storage.",
    "source": "XTDB / SQL quickstart, control the timeline",
    "url": "https://docs.xtdb.com/quickstart/sql-overview"
   },
   {
    "day": "Tuesday",
    "date": "26 Oct",
    "title": "Encode repeated fields",
    "key": "PC",
    "section": "Dictionary encoding and delta binary packing",
    "task": "Create 10,000 repeated entity IDs and ordered timestamps. Compare raw and encoded representations. Record compressed bytes and decode time, including the dictionary cost.",
    "source": "Apache Parquet / Dictionary and delta encodings",
    "url": "https://parquet.apache.org/docs/file-format/data-pages/encodings/"
   },
   {
    "day": "Thursday",
    "date": "28 Oct",
    "title": "Build a lossy view",
    "key": "GR",
    "section": "Local and global search",
    "task": "Summarise the history into five claims with source IDs. Test an earlier cutoff against the original evidence. Explicitly mark details that were lost in summarisation.",
    "source": "Microsoft GraphRAG / Query methods",
    "url": "https://microsoft.github.io/graphrag/query/overview/"
   },
   {
    "day": "Friday",
    "date": "29 Oct",
    "title": "Detect duplicate evidence",
    "key": "PR",
    "section": "Revision, primary source and attribution",
    "task": "Insert three copies of one release and one independent conflicting source. Count event families, preserve disagreements and expire stale claims. Confirm repetition alone cannot increase evidence weight.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Saturday",
    "date": "30 Oct",
    "title": "Compare fidelity with cost",
    "key": "RC",
    "section": "ID-based context recall",
    "task": "Measure bytes, median and tail lookup time, source recall and future leakage for each representation. Drop a timestamp intentionally and demonstrate that at least one probe detects the error.",
    "source": "Ragas / Context recall by document ID",
    "url": "https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/"
   }
  ],
  "worked": 65
 },
 {
  "n": 44,
  "title": "Compile a research view into a rule",
  "goal": "Translate a dated thesis into one small, inspectable numeric limit. Preserve uncertainty and provenance as the update crosses from research to execution.",
  "proof": "A versioned policy file with explicit units, evidence, bounds, approval and expiry. The replay engine reads the file without asking an agent to interpret prose.",
  "block": "Memory and compiled policies",
  "group": 11,
  "lab": "Turn a liquidity view into a bounded policy",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "1 Nov",
    "title": "Specify a falsifiable view",
    "key": "PR",
    "section": "Derivation and responsibility",
    "task": "Write one assertion about lower liquidity following a release. Specify scope, evidence IDs, horizon, expiry and a measurable outcome. Separate a measured effect from a conservative policy choice.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Tuesday",
    "date": "2 Nov",
    "title": "Translate uncertainty",
    "key": "BL",
    "section": "Confidence matrix and scalar prior",
    "task": "Use the W40 posterior to size a toy risk budget. Show the mapping in consistent units and clip it to approved bounds. Test a contradictory source and an excessively uncertain view.",
    "source": "PyPortfolioOpt / Black-Litterman allocation",
    "url": "https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html"
   },
   {
    "day": "Thursday",
    "date": "4 Nov",
    "title": "Type the policy",
    "key": "DT",
    "section": "Strict validation and missing fields",
    "task": "Require policy_id, valid_from, expires_at, scope, max_units, evidence IDs and review status. Reject missing units, inverted timestamps, noninteger size and unsupported schema versions.",
    "source": "Pydantic / Models, validation and extra fields",
    "url": "https://docs.pydantic.dev/latest/concepts/models/"
   },
   {
    "day": "Friday",
    "date": "5 Nov",
    "title": "Publish between batches",
    "key": "CK",
    "section": "Checkpoints and recovery",
    "task": "Write the candidate separately, validate it and switch only at a known event boundary. Save the old version. Kill the publisher midway and verify readers still see one complete version.",
    "source": "LangGraph / Checkpoints and persistence",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence"
   },
   {
    "day": "Saturday",
    "date": "6 Nov",
    "title": "Test whether timing matters",
    "key": "HF",
    "section": "Queue model assumptions",
    "task": "Compare fixed, time-aligned and time-shuffled policies on the same synthetic tape with matched risk caps. Record fill fraction, cost, inventory and breaches. Keep shuffled timing as a diagnostic only.",
    "source": "HftBacktest / Exchange and queue models",
    "url": "https://hftbacktest.readthedocs.io/en/latest/order_fill.html"
   }
  ],
  "worked": 71
 },
 {
  "n": 45,
  "title": "Enforce the approved runtime limits",
  "goal": "Test whether a deterministic reader can safely consume the compiled policy under load, including failures, expiry and rollback.",
  "proof": "A parity matrix and release drill. Reject every invalid packet, prevent over-limit actions and record observed latency by stage. No exchange-performance claims follow from local timing.",
  "block": "Memory and compiled policies",
  "group": 11,
  "lab": "Check integer rounding and policy fallback",
  "extra": [
   "starter.cpp"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "8 Nov",
    "title": "Define the binary contract",
    "key": "ST",
    "section": "Standard formats and explicit byte order",
    "task": "Encode a version, activation time, expiry, integer size and ticks. Check range and units before conversion. Demonstrate a decimal price that rounds to a different tick under inconsistent rules.",
    "source": "Python / struct, binary formats and alignment",
    "url": "https://docs.python.org/3/library/struct.html"
   },
   {
    "day": "Tuesday",
    "date": "9 Nov",
    "title": "Stage a verified update",
    "key": "CP",
    "section": "CP.20 and CP.31, shared state",
    "task": "Use an immutable policy object with a guarded swap. Check approval, scope and expiry before publication. Reject a stale version. Log exactly which sequence first used the new policy.",
    "source": "Stroustrup & Sutter / C++ Core Guidelines",
    "url": "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"
   },
   {
    "day": "Thursday",
    "date": "11 Nov",
    "title": "Verify fixed-point parity",
    "key": "MM",
    "section": "§2, inventory-dependent price",
    "task": "Run 100 inventory states through Python and C++. Specify tick rounding on both sides. Compare final quotes, rejection codes and caps for neutral, positive and negative inventory.",
    "source": "Avellaneda & Stoikov / High-frequency trading in a limit order book",
    "url": "https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf"
   },
   {
    "day": "Friday",
    "date": "12 Nov",
    "title": "Measure tail latency",
    "key": "GB",
    "section": "Repetitions, time units and counters",
    "task": "Benchmark decode, book, policy and check stages plus the full path. Inject an expired packet, missing sequence and slow publisher. Measure end-to-end p99.9 directly rather than adding percentiles.",
    "source": "Google Benchmark / User guide",
    "url": "https://google.github.io/benchmark/user_guide.html"
   },
   {
    "day": "Saturday",
    "date": "13 Nov",
    "title": "Demonstrate rollback",
    "key": "RL",
    "section": "Launch plan and rollback readiness",
    "task": "Switch from A to B in a replay, deliberately invalidate B, then restore A only while valid. If both expire, pause. Reconstruct the exact affected event range from the trace.",
    "source": "Google SRE / Reliable product launches",
    "url": "https://sre.google/sre-book/reliable-product-launches/"
   }
  ],
  "worked": 68
 },
 {
  "n": 46,
  "title": "Turn outcomes into research questions",
  "goal": "Investigate a deterioration in execution without letting noisy feedback change the running model. Distinguish observation, diagnosis and approval.",
  "proof": "A reconciled cost report and one incident record with competing explanations. A duplicated alert cannot create a second investigation or update a live parameter.",
  "block": "Feedback and economic value",
  "group": 12,
  "lab": "Detect an execution-cost incident without retraining",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "15 Nov",
    "title": "Measure signed execution cost",
    "key": "PO",
    "section": "§2, dynamics and transaction costs",
    "task": "For buys and sells compute side × quantity × (fill − arrival) + fees. State the treatment of unfilled quantity. Verify the sign on a favourable sell and a costly buy.",
    "source": "Boyd et al. / Multi-period trading via convex optimization",
    "url": "https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf"
   },
   {
    "day": "Tuesday",
    "date": "16 Nov",
    "title": "Group by version and regime",
    "key": "OC",
    "section": "Relationships between events and objects",
    "task": "Link outcomes to the policy actually active on arrival. Divide total cost by total filled units within regime and policy. Compare with mean per-fill unit cost. Report sizes.",
    "source": "OCEL 2.0 / Objects, events and relationships",
    "url": "https://www.ocel-standard.org/"
   },
   {
    "day": "Thursday",
    "date": "18 Nov",
    "title": "Specify an alert",
    "key": "SR",
    "section": "Alerting on symptoms",
    "task": "On a seeded stream, flag three consecutive windows above a prespecified cost threshold with sufficient fills. Add a cooldown. Test a duplicate, a late correction and recovery.",
    "source": "Google SRE / Monitoring distributed systems",
    "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
   },
   {
    "day": "Friday",
    "date": "19 Nov",
    "title": "Compare explanations",
    "key": "DG",
    "section": "Ch. 4, common causes and selection",
    "task": "Compare signal decay, a volatility jump, delayed data and worse queue position. Hold the book and requests fixed while changing one simulator input. State what remains unidentified in actual trading.",
    "source": "Cunningham / Causal Inference, ch. 4, directed acyclic graphs",
    "url": "https://mixtape.scunning.com/04-directed_acyclical_graphs"
   },
   {
    "day": "Saturday",
    "date": "20 Nov",
    "title": "Return a research task",
    "key": "PR",
    "section": "Derivation, revision and responsibility",
    "task": "Attach the affected event IDs, policy version and counterevidence. Mark the investigation open, resolved or superseded. Submit a new candidate to the frozen referee without changing the running policy.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   }
  ],
  "worked": 68
 },
 {
  "n": 47,
  "title": "What is the extra system worth?",
  "goal": "Measure operating efficiency and investment outcomes separately. Compare the full system with simpler alternatives at matched risk and data budgets.",
  "proof": "A paired comparison table with uncertainty, a cost ledger and two decisions. State whether to keep the research tool and whether the trading hypothesis has enough evidence.",
  "block": "Feedback and economic value",
  "group": 12,
  "lab": "Separate research productivity from net economic value",
  "extra": [],
  "days": [
   {
    "day": "Monday",
    "date": "22 Nov",
    "title": "Define value and units",
    "key": "PO",
    "section": "§§2.3–2.4, trading and holding costs",
    "task": "Specify the primary paired outcome in bp per eligible day. Track fixed research costs in currency separately. Set an illustrative capital base only if converting fixed costs to bp.",
    "source": "Boyd et al. / Multi-period trading via convex optimization",
    "url": "https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf"
   },
   {
    "day": "Tuesday",
    "date": "23 Nov",
    "title": "Remove one component at a time",
    "key": "EV",
    "section": "Grading outcomes and comparing agent systems",
    "task": "Hold data, dates, risk, costs and seeds fixed. Replace graph lookup with flat search, freeze feedback, then remove the compiled view. Keep the ordinary disconnected model as the primary comparator.",
    "source": "Anthropic / Demystifying evals for AI agents",
    "url": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
   },
   {
    "day": "Thursday",
    "date": "25 Nov",
    "title": "Quantify uncertainty",
    "key": "BS",
    "section": "Block bootstrap examples",
    "task": "Form paired daily differences first. Resample common date blocks. Report mean, interval, drawdown and exposure by regime. Compare with a factor-adjusted regression using consistent units.",
    "source": "arch / Bootstrap examples and optimal block length",
    "url": "https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html"
   },
   {
    "day": "Friday",
    "date": "26 Nov",
    "title": "Measure research productivity",
    "key": "RC",
    "section": "Evidence recall by ID",
    "task": "On matched tasks count repeated failed hypotheses, supported answers, analyst minutes and compute spend. Divide all costs by independently reproduced answers. Check whether faster work lowers accuracy.",
    "source": "Ragas / Context recall by document ID",
    "url": "https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_recall/"
   },
   {
    "day": "Saturday",
    "date": "27 Nov",
    "title": "Make two decisions",
    "key": "DS",
    "section": "Selection bias and non-normal returns",
    "task": "Write separate conclusions on research productivity and incremental return. Mark secondary comparisons exploratory. Leave final confirmation to the locked W48 run and any future paper observations.",
    "source": "Bailey & López de Prado / The deflated Sharpe ratio",
    "url": "https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf"
   }
  ],
  "worked": 74
 },
 {
  "n": 48,
  "title": "Launch a prospective paper study",
  "goal": "Reproduce the full pipeline, reveal the locked historical comparison once and register a separate study on future information. State what the available sample cannot establish.",
  "proof": "A reproducibility package, independent result sheet and dated prospective protocol. A valid outcome can be inconclusive. Keep collecting future observations without revising the frozen question.",
  "block": "Feedback and economic value",
  "group": 12,
  "lab": "Rehearse a locked prospective review",
  "extra": [
   "protocol.md"
  ],
  "days": [
   {
    "day": "Monday",
    "date": "29 Nov",
    "title": "Register before observation",
    "key": "PR",
    "section": "Evidence, authorship and revisions",
    "task": "Freeze the universe, cutoff, model versions, primary comparison, metric, analysis date and missing-data policy. Reserve a new study ID. Timestamp the registration before the first eligible decision.",
    "source": "W3C / PROV model primer",
    "url": "https://www.w3.org/TR/prov-primer/"
   },
   {
    "day": "Tuesday",
    "date": "30 Nov",
    "title": "Start the paired paper run",
    "key": "FT",
    "section": "§5.10, rolling origins",
    "task": "Record both systems’ outputs from the same snapshot before results arrive. Use shadow decisions only. If no new feed exists, demonstrate the scheduler with simulated events and label the prospective study pending.",
    "source": "Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox",
    "url": "https://otexts.com/fpppy/05-toolbox.html"
   },
   {
    "day": "Thursday",
    "date": "2 Dec",
    "title": "Exercise recovery",
    "key": "RL",
    "section": "Launch safeguards and failure handling",
    "task": "Test a delayed report, missing sequence, expired policy, restart and rollback. Trace one accepted and one refused decision to evidence. Verify duplicates cannot create a second outcome.",
    "source": "Google SRE / Reliable product launches",
    "url": "https://sre.google/sre-book/reliable-product-launches/"
   },
   {
    "day": "Friday",
    "date": "3 Dec",
    "title": "Reveal the historical result once",
    "key": "BS",
    "section": "Dependent resampling and paired estimates",
    "task": "Run the W41 verifier on the sealed historical block. Report the locked comparison, uncertainty and any data limitations. If the block was inspected, downgrade it to exploratory and record why.",
    "source": "arch / Bootstrap examples and optimal block length",
    "url": "https://arch.readthedocs.io/en/stable/bootstrap/bootstrap_examples.html"
   },
   {
    "day": "Saturday",
    "date": "4 Dec",
    "title": "Defend the final conclusion",
    "key": "ML",
    "section": "Runs, reproducible metrics and artifacts",
    "task": "Package the data manifest, code revision, trial ledger, tests, metrics, failure reports and one-page decision. Identify the next review date, evidence still needed and the owner of any change.",
    "source": "MLflow / Tracking runs and artifacts",
    "url": "https://mlflow.org/docs/latest/ml/tracking/"
   }
  ],
  "worked": 74
 }
];
