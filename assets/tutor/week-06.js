(window.QuantTutorWeeks ||= {})[6] = {
  skills: [
    {
      title: "Likelihood and prior beliefs",
      goal: "Derive the Bernoulli maximum likelihood estimate and distinguish it from a posterior mean.",
      lab: "Differentiate log_likelihood on paper. Use estimates to compare two priors on the same sample, then try all hits. Record which output changes with the prior.",
      questions: [
        {
          q: "A fixed rule succeeds on 9 of 12 independent trials with a common probability p. Which expression gives the log likelihood up to an additive constant?",
          choices: [
            "12 log(p)",
            "9 log(p) + 3 log(1 − p)",
            "3 log(p) + 9 log(1 − p)",
            "log(9p + 3(1 − p))"
          ],
          answer: 1,
          hint: "How many factors of p and 1 − p occur in the probability of the observed sequence?",
          why: "The sequence probability is p⁹(1 − p)³. A logarithm turns the product into 9 log(p) + 3 log(1 − p). Counting all orders adds a constant independent of p."
        },
        {
          q: "The score, or derivative of a log likelihood, is 8/p − 12/(1 − p). At what value of p does the likelihood peak? Enter a decimal between 0 and 1.",
          answer: 0.4,
          hint: "After multiplying both sides of the score equation by p(1 − p), what linear equation remains?",
          why: "Setting the score to zero gives 8(1 − p) = 12p, hence p = 8/20 = 0.4. The second derivative is negative throughout the interior, confirming a maximum."
        },
        {
          q: "A prior Beta(2, 6) meets 8 successes and 4 failures from independent Bernoulli trials. What is the posterior mean of the success probability, in percent?",
          answer: 50,
          unit: "%",
          hint: "Which prior parameter receives the successes, and which receives the failures?",
          why: "Updating gives Beta(2 + 8, 6 + 4) = Beta(10, 10). Its mean is 10/20 = 50%. The sample hit rate alone is 8/12, about 66.7%."
        },
        {
          q: "All six Bernoulli trials succeed. The parameter space includes both endpoints. With a Beta(1, 1) prior, which pair gives the maximum likelihood estimate and the posterior mean, in that order?",
          choices: ["6/7 and 6/7", "1 and 1", "7/8 and 1", "1 and 7/8"],
          answer: 3,
          hint: "Where is p⁶ largest, and what becomes of the prior's second parameter when there are zero failures?",
          why: "The likelihood p⁶ increases up to the boundary p = 1. The posterior is Beta(7, 1), with mean 7/8. A grid limited to interior values would miss the exact maximum."
        }
      ]
    },
    {
      title: "Evidence for a mean",
      goal: "Calculate a t statistic and interval, then distinguish statistical evidence from practical relevance.",
      lab: "Use t_summary to compare the statistic against the supplied critical value and check whether the same interval contains zero. State the sampling assumptions and a minimum useful effect in the same units.",
      questions: [
        {
          q: "A sample of 36 independent returns has sample standard deviation 1.8 percentage points. What is the estimated standard error of its mean in percentage points?",
          answer: 0.3,
          unit: "percentage points",
          hint: "If the variance of an average falls by a factor of 36, by what factor does its standard deviation fall?",
          why: "With independent, identically distributed returns the estimated standard error is s/√n. Here it is 1.8/6 = 0.3 percentage points."
        },
        {
          q: "A sample mean is 0.50 basis points, its standard error is 0.25 basis points, and the two-sided 95% critical t value is 2.04. What is the lower endpoint of the interval in basis points?",
          answer: -0.01,
          unit: "bp",
          hint: "How far below the sample mean is the lower endpoint in units of standard error?",
          why: "The half-width is 2.04 × 0.25 = 0.51 bp. The lower endpoint is 0.50 − 0.51 = −0.01 bp. The interval includes zero."
        },
        {
          q: "A predeclared test yields a valid two-sided 95% interval of [0.10, 0.70] basis points for the mean gross gain. A gain above 0.40 bp is needed to cover costs. Which conclusion follows at this confidence level?",
          choices: [
            "The interval excludes zero but still allows gains too small to cover costs.",
            "Every plausible gross gain clears the cost threshold.",
            "The probability that the true gain exceeds costs is 95%.",
            "The interval shows that exactly half of all trades lose money."
          ],
          answer: 0,
          hint: "Where do zero and the break-even threshold each lie relative to the interval?",
          why: "Zero is below the lower endpoint, while 0.40 bp lies inside the interval. Subtracting fixed costs leaves the net interval [−0.30, 0.30] bp."
        },
        {
          q: "You duplicate every one of 30 independent daily observations once and pass all 60 rows to an ordinary one-sample t test. What happens to the evidence?",
          choices: [
            "The sample mean doubles.",
            "The effective sample size doubles.",
            "The ordinary test understates uncertainty because only 30 independent draws exist.",
            "The duplicated sample makes a normality assumption unnecessary."
          ],
          answer: 2,
          hint: "If you know the first copy of a row, how much new information can its duplicate supply?",
          why: "Each duplicate is perfectly dependent on its original. The average is unchanged. Dividing the new sample standard deviation by √60 makes the reported error too small. Use the original 30 observations."
        }
      ]
    },
    {
      title: "Ridge regression and holdouts",
      goal: "Derive one-feature ridge shrinkage, recover an unpenalised intercept and compare errors on untouched observations.",
      lab: "Add the fixed-penalty ridge comparison in the notebook extension. Save training means, fit both slopes on centred training rows and compare squared errors on identical held-out rows.",
      questions: [
        {
          q: "You fit a one-feature ridge model on January through June and evaluate on July. Which feature mean should you subtract from a July observation?",
          choices: [
            "July's mean",
            "The January through July mean",
            "The mean of all future evaluation months",
            "The mean fitted on January through June"
          ],
          answer: 3,
          hint: "Which mean would already be available when the first July row arrives?",
          why: "Fit preprocessing on the training window and carry those parameters forward. Using a full July mean would let the first prediction depend on later July rows."
        },
        {
          q: "For centred training data, Σx² = 12 and Σxy = 18. Minimise the sum of squared residuals plus 6β² for a single slope β. What is the ridge slope?",
          answer: 1,
          hint: "What coefficient of β appears in the derivative after you include the penalty and divide through by two?",
          why: "The derivative is 2(12β − 18) + 12β. Setting it to zero gives β = 18/(12 + 6) = 1. Least squares alone would give 1.5."
        },
        {
          q: "A ridge fit on centred data gives slope 0.6. The uncentred training means are 5 for x and 2 for y. What intercept gives the equivalent prediction on the original scale with an unpenalised intercept?",
          answer: -1,
          hint: "What prediction must the fitted line give when x equals its training mean?",
          why: "The fitted line passes through the training means. Solving 2 = intercept + 0.6 × 5 gives an intercept of −1."
        },
        {
          q: "A researcher checks 40 penalties on July, selects the one with the smallest July error and quotes that same error as an independent estimate. Which repair best tests the selected model?",
          choices: [
            "Report July's smallest error with extra decimal places.",
            "Freeze the selected procedure and evaluate it once on an untouched later block.",
            "Standardise all rows again using July and repeat the search.",
            "Use the in-sample squared error of the winning penalty."
          ],
          answer: 1,
          hint: "Which observations have had no influence on the choice of penalty?",
          why: "July now serves as a validation period because its outcomes selected the penalty. A later block kept out of selection can provide a fresh evaluation under the frozen procedure."
        }
      ]
    },
    {
      title: "Probability forecasts and Brier loss",
      goal: "Score binary probability forecasts, compare a training-only baseline and recognise features unavailable at prediction time.",
      lab: "Add the notebook's two-forecast Brier calculation, then compare the Smarket holdout score with a constant training-prevalence forecast. Inspect the largest individual squared error.",
      questions: [
        {
          q: "A model predicts probability 0.9 for an up day. The day finishes down, coded 0. What is its single-observation binary Brier loss, using (p − y)²?",
          answer: 0.81,
          hint: "How far apart are the forecast and the realised binary label before squaring?",
          why: "The forecast error is 0.9 − 0 = 0.9. Squaring gives 0.81, a large penalty for a confident miss."
        },
        {
          q: "A model forecasts 0.7, 0.2 and 0.6 for three binary events. Their labels are 1, 0 and 0. What is the mean binary Brier loss, rounded to four decimals?",
          answer: 0.1633,
          tol: 0.00005,
          hint: "Which three individual squared errors must you average?",
          why: "The losses are 0.09, 0.04 and 0.36. Their mean is 0.49/3 = 0.1633 rounded. The last error accounts for most of the loss."
        },
        {
          q: "The training prevalence is 0.4. On two future cases with labels 1 and 0, a model predicts 0.6 and 0.2. By how much does the model lower mean Brier loss compared with the constant training baseline? Enter baseline loss minus model loss.",
          answer: 0.16,
          hint: "What loss does a 0.4 forecast incur on each of the two labels?",
          why: "The baseline scores (0.36 + 0.16)/2 = 0.26. The model scores (0.16 + 0.04)/2 = 0.10. The observed reduction is 0.16. Two cases alone provide little evidence about future performance."
        },
        {
          q: "A model predicts the sign of today's close-to-close return before trading starts. Adding Smarket's Today column sharply improves the score. What should you do?",
          choices: [
            "Keep Today because the score improved on held-out rows.",
            "Keep Today after subtracting its training mean.",
            "Exclude Today and rerun with inputs known at the prediction cutoff.",
            "Use the future year's prevalence to offset the improvement."
          ],
          answer: 2,
          hint: "At what time does the quantity that determines today's final direction become known?",
          why: "Today contains the return whose sign defines the label. It is unavailable at the forecast cutoff. A chronological split cannot repair that within-row leakage."
        }
      ]
    },
    {
      title: "Multiple testing and selection",
      goal: "Calculate a family-wise false alarm probability and choose a threshold that covers the full search.",
      lab: "Implement family and compare its predictions with the seeded simulation. Then reuse one uniform p-value across every member of each simulated family to test the independence assumption.",
      questions: [
        {
          q: "You test five independent true nulls. Each test rejects with probability 10%. What is the probability of at least one false rejection, in percent to two decimal places?",
          answer: 40.95,
          unit: "%",
          tol: 0.005,
          hint: "What is the probability that all five tests avoid rejection?",
          why: "All five avoid rejection with probability 0.9⁵ = 0.59049. Its complement is 0.40951, or 40.95% rounded."
        },
        {
          q: "You plan 25 tests and want family-wise error at most 5% using Bonferroni. What is the per-test cutoff, expressed as a percentage?",
          answer: 0.2,
          unit: "%",
          hint: "If each test consumes an equal share, what must the sum of the 25 individual error budgets be?",
          why: "Dividing 5% by 25 gives 0.2%, or 0.002 as a probability. The union bound controls the family even under dependence when each null p-value is valid."
        },
        {
          q: "An analyst evaluates 40 planned variants and reports just the smallest valid unadjusted p-value, 0.003. What is its Bonferroni-adjusted p-value as a decimal between 0 and 1?",
          answer: 0.12,
          hint: "How many variants could have supplied the reported minimum?",
          why: "The adjusted value is min(1, 40 × 0.003) = 0.12. Keeping only the winner in the report does not shrink the original search."
        },
        {
          q: "You copy one uniformly distributed null p-value into all 20 slots of a family. Each slot uses the same 5% cutoff. What is the chance of any false rejection?",
          choices: ["5%", "0.25%", "About 64%", "100%"],
          answer: 0,
          hint: "Can one slot reject while any other slot accepts when all p-values are copies?",
          why: "The 20 rejection events coincide, so the chance of at least one is exactly 5%. The calculation 1 − 0.95²⁰ assumes independence and is inapplicable to copies."
        }
      ]
    }
  ],
  final: {
    q: "On one development block, a team compares 12 models. The best model beats the training-prevalence baseline on Brier loss. Its valid single-model p-value for zero mean improvement is 0.008. The team declared a 5% Bonferroni family budget. Which statement is justified?",
    choices: [
      "The lower Brier loss alone establishes a repeatable advantage.",
      "The team can use 0.05 because only one model will be deployed.",
      "No improvement exists because the adjusted test fails.",
      "The observed score improved, but the selected result misses the family threshold. Freeze the model for a fresh evaluation."
    ],
    answer: 3,
    hint: "What is the per-model cutoff when all 12 comparisons share the declared error budget?",
    why: "The per-model cutoff is 0.05/12 ≈ 0.00417. The adjusted p-value is 12 × 0.008 = 0.096. The measured reduction in loss remains descriptive, and a fresh evaluation can test the frozen model."
  },
  defend: "Use your five notebook cells to defend a claim about a new forecast. Derive the hit-rate estimate and posterior mean, interpret the t interval, justify the ridge split and compare Brier losses against a fixed baseline. Explain how searching several variants changes your evidence and which calculation would break first with overlapping returns."
};
