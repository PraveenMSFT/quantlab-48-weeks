(window.QuantTutorWeeks ||= {})[3] = {
  skills: [
    {
      title: "Paths and independence",
      goal: "Count distinct paths and decide when each path deserves equal weight.",
      lab: "Use product to enumerate four moves. Compare your counts with the three-move paths in the setup cell, then build a second list in which each pair moves together.",
      questions: [
        {
          q: "Four days can each end up or down. How many distinct ordered paths contain exactly two up days?",
          answer: 6,
          unit: "paths",
          hint: "Which two of the four positions could contain the up days?",
          why: "There are 4 × 3 ways to pick the two positions in sequence. Each pair appears twice, so there are 4 × 3 / 2 = 6 paths."
        },
        {
          q: "Five independent moves each have a 50% chance of a gain. What percentage of paths have at least four gains?",
          answer: 18.75,
          unit: "%",
          hint: "How many paths contain exactly one loss, and what other path qualifies?",
          why: "Five paths have one loss and one has no losses. All 32 paths have equal probability, so 6/32 = 18.75%."
        },
        {
          q: "The first two days copy one fair coin flip. The last two copy a second independent fair flip. What is the probability of exactly two gains, in percent?",
          answer: 50,
          unit: "%",
          hint: "How many independent flips actually determine this four-day path?",
          why: "The four equally likely outcomes are UUUU, UUDD, DDUU and DDDD. Two have exactly two gains, so the probability is 50%."
        },
        {
          q: "Every day has a 50% marginal chance of an up move. A colleague assigns probability 1/8 to each three-day path. Which extra assumption justifies this?",
          choices: [
            "The expected number of gains is 1.5.",
            "Every pair of days is uncorrelated.",
            "All three moves are mutually independent.",
            "The chance of a gain is the same on all three days."
          ],
          answer: 2,
          hint: "Could two fair coin flips determine a third move while every pair still looks independent?",
          why: "Mutual independence lets you multiply all three marginal probabilities. As a counterexample to pairwise reasoning, make day three up only when two independent fair flips differ. Every pair is independent, yet just four paths occur."
        }
      ]
    },
    {
      title: "Conditional alert rates",
      goal: "Build a two-by-two table and choose the correct denominator for a conditional probability.",
      lab: "Implement confusion and check the two row totals against n × base and n × (1 − base). Compare the sum of the two alert cells with the denominator used in posterior.",
      questions: [
        {
          q: "Among 200 alerts, 30 correspond to real events. The system detected 30 of the 40 events in the population. What percentage of alerts correspond to real events?",
          answer: 15,
          unit: "%",
          hint: "Which group are you sampling from when you open the alert queue?",
          why: "The queue contains 200 alerts, of which 30 are true. The requested proportion is 30/200 = 15%. The separate ratio 30/40 = 75% measures sensitivity."
        },
        {
          q: "In 1,000 cases, 8% have an event. The detector catches 75% of events and flags 5% of non-events. How many total alerts do you expect?",
          answer: 106,
          unit: "alerts",
          hint: "How many cases can supply a false alarm, and how many can supply a true alert?",
          why: "There are 80 events and 920 non-events. Expected alerts total 80 × 0.75 + 920 × 0.05 = 60 + 46 = 106."
        },
        {
          q: "An audit records 36 true alerts, 54 false alerts, 10 missed events and 190 correct rejections. What percentage of unflagged cases contain a missed event?",
          answer: 5,
          unit: "%",
          hint: "Which two cells remain after you remove all flagged cases?",
          why: "There are 10 + 190 = 200 unflagged cases. The missed events account for 10/200 = 5% of that group."
        },
        {
          q: "At fixed sensitivity of 80% and false-positive rate of 5%, event prevalence falls from 10% to 1%. What happens to the share of alerts that are false?",
          choices: [
            "It rises because non-events become more numerous relative to events.",
            "It remains fixed at 5% because the detector is unchanged.",
            "It falls because there are fewer true events.",
            "It stays fixed at 20% because sensitivity is unchanged."
          ],
          answer: 0,
          hint: "In two populations of 10,000, how many true and false alerts reach each queue?",
          why: "At 10% prevalence the false share is 450/(800 + 450) = 36%. At 1% it is 495/(80 + 495), about 86%. The detector's 5% rate conditions on non-events."
        }
      ]
    },
    {
      title: "Bayesian evidence updates",
      goal: "Convert probabilities to odds, update with likelihood ratios and identify duplicate evidence.",
      lab: "Compare posterior with combine for one alert. Repeat the same family ID, then replace the duplicate with a distinct family. Explain the conditional independence assumption behind the second update.",
      questions: [
        {
          q: "An event has prior odds of 1 to 9 in favour. A report is three times as likely under the event as under its absence. What is the posterior probability in percent?",
          answer: 25,
          unit: "%",
          hint: "After multiplying the odds by three, how many parts out of the combined total favour the event?",
          why: "The updated odds are 3 to 9. Converting odds to probability gives 3/(3 + 9) = 25%."
        },
        {
          q: "A report appears with probability 0.60 when an event occurs and 0.15 otherwise. What multiplier should you apply to the prior odds after seeing the report?",
          answer: 4,
          unit: "×",
          hint: "How much more often would you see this report in the event group than in the non-event group?",
          why: "The positive likelihood ratio is 0.60/0.15 = 4. Multiplying the prior odds by 4 preserves the role of the base rate."
        },
        {
          q: "Prior odds are 1 to 24. Two separate sensors each yield a positive likelihood ratio of 4. Their outputs are independent conditional on either event state. Both fire. What is the posterior probability in percent?",
          answer: 40,
          unit: "%",
          hint: "Which two conditional joint probabilities factor when the event state is fixed?",
          why: "The joint likelihood ratio is 4 × 4 = 16. The new odds are 16 to 24, so the posterior probability is 16/40 = 40%."
        },
        {
          q: "A second feed republishes a report verbatim every time the first feed publishes it, regardless of the event. Having used the first report, what additional likelihood ratio should the copy contribute?",
          choices: ["0", "The original likelihood ratio", "The square root of the original ratio", "1"],
          answer: 3,
          hint: "Given that the first report appeared, how often is the copy produced under each possible event state?",
          why: "Conditional on the first report, the copy appears with probability 1 under both states. Its incremental likelihood ratio is 1/1 = 1, leaving the odds unchanged."
        }
      ]
    },
    {
      title: "Discrete count models",
      goal: "Choose a count model from the sampling process and calculate the probability of a tail event.",
      lab: "Extend the scorecard with comb and verify that the probabilities of zero, one and at least two hits sum to one. Compare with seeded independent trials.",
      questions: [
        {
          q: "A simulated detector runs on exactly 12 independent cases with the same hit probability. Which model describes the total number of hits exactly?",
          choices: ["A single Bernoulli trial", "A binomial count", "A Poisson arrival count", "A continuous uniform draw"],
          answer: 1,
          hint: "Which distribution explicitly limits the count to the fixed number of trials?",
          why: "The total is the sum of 12 independent Bernoulli indicators with a common probability. That sum has a binomial distribution and cannot exceed 12."
        },
        {
          q: "Each of four independent checks has a 25% chance of a hit. What is the probability of zero hits as a percentage, rounded to two decimal places?",
          answer: 31.64,
          unit: "%",
          tol: 0.005,
          hint: "What outcome must occur in every check for the total to stay at zero?",
          why: "All four checks must miss. Independence gives 0.75⁴ = 0.31640625, or 31.64% rounded."
        },
        {
          q: "A batch has five independent trials, each with hit probability 0.20. What is the probability of at least two hits as a percentage, rounded to two decimals?",
          answer: 26.27,
          unit: "%",
          tol: 0.005,
          hint: "Which two counts are excluded, and how many positions can a single hit occupy?",
          why: "Zero hits has probability 0.8⁵. One hit has probability 5 × 0.2 × 0.8⁴. Subtracting both from 1 gives 0.26272, or 26.27% rounded."
        },
        {
          q: "Reports arrive as a homogeneous Poisson process averaging two per hour. What is the probability of no arrivals during the next 15 minutes, in percent to two decimal places?",
          answer: 60.65,
          unit: "%",
          tol: 0.005,
          hint: "What expected count belongs to a quarter-hour window?",
          why: "The mean count is 2 × 15/60 = 0.5. The zero-count probability is exp(−0.5) = 0.60653, or 60.65%."
        }
      ]
    },
    {
      title: "Densities and tails",
      goal: "Translate density and cumulative probability into event probabilities and compare tails at equal variance.",
      lab: "Use statistics.NormalDist().cdf for the scorecard tail. Add a narrow uniform interval and verify its mass by integration. Rescale any Student t comparison to the same variance first.",
      questions: [
        {
          q: "A continuous variable is uniform from 0 to 0.25. Its density at 0.10 is 4. What is the probability that it equals exactly 0.10, in percent?",
          answer: 0,
          unit: "%",
          hint: "What width would you integrate over for an exact point?",
          why: "The area of a single point is zero. A density of 4 per unit integrates to 1 across the entire interval of width 0.25."
        },
        {
          q: "Latency is uniform from 2 to 10 milliseconds. What percentage of responses lie between 4 and 7 milliseconds?",
          answer: 37.5,
          unit: "%",
          hint: "What fraction of the full support does the requested interval occupy?",
          why: "The interval spans 3 ms out of a total 8 ms. Its mass is 3 × (1/8) = 37.5%."
        },
        {
          q: "For a standard normal variable Z, the cumulative probability at 1.645 is approximately 0.95. What percentage of observations have |Z| greater than 1.645? Use the supplied approximation.",
          answer: 10,
          unit: "%",
          hint: "Which two disjoint regions are included by the absolute value?",
          why: "The right tail is 1 − 0.95 = 0.05. Symmetry gives the left tail the same mass, for a total of 10%."
        },
        {
          q: "A Student t variable with five degrees of freedom has variance 5/3. How should you scale it to compare its tails with a standard normal at equal variance?",
          choices: ["Multiply by 3/5", "Multiply by √(5/3)", "Multiply by √(3/5)", "Keep the raw draws"],
          answer: 2,
          hint: "How does multiplying a variable by a constant change its variance?",
          why: "Variance scales with the square of the multiplier. Taking √(3/5) makes the variance (3/5) × (5/3) = 1. Differences in tail frequency can then reveal differences in shape."
        }
      ]
    }
  ],
  final: {
    q: "In a population with 4% prevalence, a detector catches 60% of events and flags 10% of non-events. Every alert is mirrored to another feed. An independent audit, conditional on either event state, then gives a positive likelihood ratio of 4. Given both copies and the audit, what is the event probability in percent?",
    answer: 50,
    unit: "%",
    hint: "How many distinct observations contribute evidence, and what odds do the detector's two alert rates imply after its first report?",
    why: "Prior odds of 4 to 96 reduce to 1 to 24. The detector contributes 0.60/0.10 = 6, its copy contributes 1, and the audit contributes 4. The final odds are 24 to 24, giving 50%."
  },
  defend: "Walk a colleague through the two prevalence settings in confusion and posterior using expected counts. Explain why the false-positive rate can stay fixed while the alert queue changes. Show how combine behaves on duplicate and independent families. What additional conditional probabilities would you need if the two sources shared evidence?"
};
