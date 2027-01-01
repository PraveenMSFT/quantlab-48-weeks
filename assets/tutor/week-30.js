(window.QuantTutorWeeks ||= {})[30] = {
  skills: [
    {
      title: "Baseline and timing",
      goal: "Freeze the comparator and identify the first return earned after an executable decision.",
      lab: "Label the dates behind baseline and candidate. Before calling paired(a, b), draw three decision, execution and return intervals and verify their shared index.",
      questions: [
        {
          q: "A signal uses Monday's closing price and first trades at Tuesday's open. Which is the earliest full interval the new position can earn?",
          choices: ["Monday open to Monday close", "Monday close to Tuesday open", "Tuesday open to Tuesday close", "Friday close to Monday close"], answer: 2,
          hint: "At the start of which interval is the new position actually held?",
          why: "The position starts at Tuesday's open. Any earlier return would credit the signal for price movement before execution."
        },
        {
          q: "An equal-weight baseline holds three assets at the start of a session. Their gross returns are +24, −9 and +3 bp, with no cash or costs. What is the baseline return?",
          answer: 6, unit: "bp",
          hint: "What fraction of the starting portfolio experiences each return?",
          why: "Each asset has weight one third. The portfolio earns (24 − 9 + 3) / 3 = 6 bp."
        },
        {
          q: "A signal is known after close 8 and executes at close 9. Return r[k] spans close k−1 to close k. Which index k gives the first complete return on the new holdings?",
          answer: 10, unit: "index",
          hint: "Which return starts at the execution close rather than ending there?",
          why: "The position exists from close 9 onward. Its first full interval runs from close 9 to close 10, recorded as r[10]."
        },
        {
          q: "A researcher compares one candidate against six benchmarks, then reports only the weakest benchmark. What should the audit require before making a primary performance claim?",
          choices: ["Disclose the search and freeze one comparator for a new evaluation", "Average the two weakest comparators", "Retain the most flattering comparison", "Delete the other benchmark runs"], answer: 0,
          hint: "Was the reported comparator chosen independently of the result being evaluated?",
          why: "Selecting the easiest opponent makes the observed advantage part of a search. Retain the exploratory comparisons and evaluate a predeclared baseline on fresh evidence."
        }
      ]
    },
    {
      title: "Expanding validation folds",
      goal: "Build complete chronological windows with a gap, using only data available at each training cutoff.",
      lab: "Print folds(n, initial, gap, width). For every tuple, check its exclusive training end, gap and full test width. Deliberately inject a future label into a development feature and catch it with a timestamp assertion.",
      questions: [
        {
          q: "Training uses zero-based rows [0, 12). Leave a gap of three complete rows before testing. What is the first test index?",
          answer: 15, unit: "index",
          hint: "Which three rows come immediately after the last training row, 11?",
          why: "The excluded gap contains rows 12, 13 and 14. The test begins at 12 + 3 = 15."
        },
        {
          q: "For 37 rows, an initial training size of 10, gap 2 and non-overlapping test width 6, how many complete expanding test folds fit?",
          answer: 4, unit: "folds",
          hint: "After setting aside the initial training rows and gap, how many full groups of six remain?",
          why: "There are 37 − 12 = 25 available test rows. Four complete six-row blocks end at exclusive index 36. The last row alone cannot form a fifth block."
        },
        {
          q: "A walk-forward model uses a scaler and a feature selector. At each fold, where should their parameters be learned?",
          choices: ["Across the entire series once", "On that fold's training rows, then held fixed for its test rows", "On that fold's test rows only", "On the full series except the sealed holdout"], answer: 1,
          hint: "Could the earliest model have observed the distribution of the later validation rows?",
          why: "Both transformations are fitted decisions. Estimate them inside each training window, then transform the test rows using the frozen parameters. Global fitting leaks information between folds."
        },
        {
          q: "A label for index i becomes available at the end of row i + 3. The model is frozen immediately before row 24 begins. What is the largest eligible training index i?",
          answer: 20, unit: "index",
          hint: "Which is the last row whose end has been observed by the freeze time?",
          why: "Row 23 has finished. Requiring i + 3 ≤ 23 gives i ≤ 20. Index 21 would use an outcome from row 24."
        }
      ]
    },
    {
      title: "Costs and execution delay",
      goal: "Compare net performance under stated trading costs and distinguish repricing from changing the execution path.",
      lab: "Build net candidate and baseline arrays before paired(a, b). Hold positions fixed for one cost change, then delay execution by a session and recalculate the returns the new holdings actually earn.",
      questions: [
        {
          q: "A portfolio trades 30% of its value in total absolute notional. Trading costs 8 bp per unit of notional traded. What is the cost in basis points of portfolio value?",
          answer: 2.4, unit: "bp",
          hint: "What fraction of a full-portfolio trade incurs the 8 bp charge?",
          why: "Total traded notional already includes every trade. The portfolio cost is 0.30 × 8 = 2.4 bp, with no extra doubling."
        },
        {
          q: "The candidate earns 13 bp gross and costs 4 bp. The baseline earns 10 bp gross and costs 0.5 bp. What is the candidate's net return minus the baseline's net return?",
          answer: -0.5, unit: "bp",
          hint: "What remains for each strategy after its own costs?",
          why: "Net returns are 9 bp and 9.5 bp. The candidate trails by 0.5 bp despite a 3 bp gross lead."
        },
        {
          q: "On fixed positions the candidate's gross lead is 3 bp. Its traded notional is 80% of portfolio value against 20% for the baseline. At what common cost rate per unit traded does the net lead reach zero?",
          answer: 5, unit: "bp",
          hint: "How much more notional does the candidate trade per unit of portfolio value?",
          why: "Incremental notional is 0.80 − 0.20 = 0.60. A rate c erases the lead when 0.60 × c = 3, so c = 5 bp per unit traded."
        },
        {
          q: "A position is entered one session later than in the original run. Which experiment isolates the effect of that delay?",
          choices: ["Deduct a fixed extra 1 bp from original returns", "Use the delayed price but retain all original exposures", "Drop the first return and annualise the rest", "Rebuild the executable holdings, fills and costs, then compare on common dates"], answer: 3,
          hint: "During the extra waiting session, which holdings actually earn the return?",
          why: "A delay can change exposure, the fill sequence and later decisions. Replaying the new path accounts for those changes. A fixed fee models only an added cost."
        }
      ]
    },
    {
      title: "Paired block uncertainty",
      goal: "Preserve common dates and short-range dependence when estimating uncertainty in mean net differences.",
      lab: "Trace paired(a, b) and a single block_mean(values, length, starts) draw by hand. Compare 2,000 development draws for block lengths 1, 5, 10 and 20.",
      questions: [
        {
          q: "Candidate and baseline each contain 100 rows, but one has a missing Tuesday and an extra Friday. What must happen before subtracting the two series?",
          choices: ["Join on the intended common dates and verify their order", "Zip by position because lengths agree", "Sort each series by return", "Bootstrap each series separately first"], answer: 0,
          hint: "Would the two values at position 42 necessarily describe the same market shock?",
          why: "Equal lengths alone cannot establish pairing. Match the intended dates, audit dropped rows and check order before computing candidate minus baseline."
        },
        {
          q: "Paired daily differences in bp are [2, −3, 5, 4, 1]. A moving-block draw uses length 2 and zero-based starts [1, 3, 0]. Concatenate the blocks and trim to five values. What is the mean?",
          answer: 1.8, unit: "bp",
          hint: "Which of the six drawn values falls beyond the original sample length?",
          why: "The blocks are [−3, 5], [4, 1] and [2, −3]. The first five sum to 9. The trimmed mean is 9 / 5 = 1.8 bp."
        },
        {
          q: "A non-circular moving-block bootstrap uses 19 paired differences and blocks of length 6. How many distinct zero-based starting indices allow a complete block?",
          answer: 14, unit: "starts",
          hint: "Where does the last six-row block start if its final index is 18?",
          why: "The last start is 19 − 6 = 13. Counting 0 through 13 inclusively gives 14 possible starts."
        },
        {
          q: "A row bootstrap gives a much narrower mean interval than a block bootstrap for persistent paired differences. Which interpretation is justified?",
          choices: ["Use whichever method produces a positive lower bound", "Positive serial dependence always makes the sample mean larger", "Independent row draws can understate uncertainty by breaking runs of similar differences", "One long block guarantees valid coverage"], answer: 2,
          hint: "What happens to runs of adjacent positive differences when every row is redrawn independently?",
          why: "Positive autocovariances can increase the variance of a mean. Independent row sampling loses that dependence. Check sensitivity to several plausible block lengths before interpreting the interval."
        }
      ]
    },
    {
      title: "Selection and trial records",
      goal: "Distinguish discovery from confirmation, preserve failed trials and apply the chosen multiple-testing criterion.",
      lab: "Add one ledger row per candidate, baseline, cost and delay choice in the development run. Compare Holm and Benjamini–Hochberg decisions on a fixed family, keeping the final block sealed.",
      questions: [
        {
          q: "An analyst tries 24 model configurations, discards 19 after seeing their scores and presents five. How many evaluated configurations belong in the trial ledger?",
          answer: 24, unit: "trials",
          hint: "Which scores could have influenced the choice of finalists?",
          why: "Every one of the 24 evaluated configurations helped define the search. Removing the 19 discarded results hides the selection process."
        },
        {
          q: "Apply Holm's procedure at 5% to sorted p-values [0.009, 0.018, 0.022, 0.047]. How many hypotheses are rejected?",
          answer: 1, unit: "rejections",
          hint: "Compare the first two p-values to 0.05 / 4 and 0.05 / 3 in turn. What is the stopping rule?",
          why: "The first clears 0.0125. The second exceeds 0.0167, so Holm stops after one rejection. Later values cannot restart the procedure."
        },
        {
          q: "For four independent tests with sorted p-values [0.009, 0.018, 0.022, 0.047], how many does the Benjamini–Hochberg step-up procedure reject at a 5% false discovery rate?",
          answer: 4, unit: "rejections",
          hint: "Counting ranks from 1, what is the largest rank k satisfying p[k] ≤ k × 0.05 / 4?",
          why: "Rank 4 qualifies because 0.047 ≤ 0.05. The step-up procedure rejects through rank 4. Its error criterion differs from Holm's family-wise guarantee."
        },
        {
          q: "A developer inspects the sealed block, changes a threshold and runs the block again. What now constitutes a credible future confirmation?",
          choices: ["Keep the better of the two results", "Record the breach, freeze the revised rule and reserve fresh unseen observations", "Call the second run independent because its threshold changed", "Restore the old file and forget the first result"], answer: 1,
          hint: "Can anyone unlearn which change the first inspection suggested?",
          why: "The inspected block influenced the new threshold and is now development evidence. Log both runs and predeclare a test on fresh observations."
        }
      ]
    }
  ],
  final: {
    q: "A candidate chosen from 18 development trials leads by 4 bp gross per session. It trades 50% more portfolio value per session than the baseline, measured as an additional 0.50 of absolute notional. Both pay 6 bp per unit traded. The paired block interval for the net lead is [−2, 4] bp. Which conclusion is defensible?",
    choices: ["A 4 bp net gain is confirmed", "The candidate loses 2 bp on average", "The estimated net lead is 1 bp, the interval includes zero and selection still needs a fresh test", "The best of 18 is ready for confirmation by retuning on the sealed block"], answer: 2,
    hint: "How much of the gross lead survives incremental costs, and which direction of effect is still compatible with the interval?",
    why: "Incremental cost is 0.50 × 6 = 3 bp, leaving 1 bp. The interval spans both signs. A development interval for the selected rule does not by itself account for the search across 18 trials."
  },
  defend: "Defend or reject a claim of an edge using your development-only folds, paired differences and moving-block results. Trace one trade from signal to eligible return, show a cost or delay that changes the conclusion, then explain what the full trial ledger requires you to freeze before opening any holdout."
};
