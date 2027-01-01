# Week 05A · Conditioning and constrained risk

**Step 8 of 64** · Probability and statistical evidence · 22 Feb 2027 – 27 Feb 2027 · 10 hours

Diagnose an unstable investment allocation using singular values, covariance shrinkage and a forward risk check.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-05A) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W05A) · [Main guide, p. 39](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=39)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-05A/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-05A/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-05A/lab.ipynb)

Build on [W05](../week-05/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Stress-test a nearly singular covariance matrix**

A pair of nearly identical return columns has one well-observed direction and one weakly observed difference. Center the training matrix. Its squared singular values divided by n minus one are the eigenvalues of the sample covariance. The ratio of the largest to the smallest singular value diagnoses conditioning. Shrinking covariance toward a scaled identity lifts the small eigenvalue and may stabilize estimated weights. Substitute one minus the first weight for the second in the portfolio variance. Differentiate the resulting quadratic to solve the fully invested problem without matrix inversion. Use untouched future observations to evaluate the decision.

### Worked example

For variances 4 and 9 and covariance 1, portfolio variance is 4w² + 2w(1−w) + 9(1−w)². Its derivative is 22w − 16. The first weight is 8/11, the second is 3/11 and the minimum variance is 35/11. If both assets are exact copies, every fully invested mix has the same variance.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L3 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level03_linear_algebra.py) · Code · Quant Trading Math
2. [L4 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level04_calculus_optimization.py) · Code · Quant Trading Math
3. [Risk models](https://pyportfolioopt.readthedocs.io/en/latest/RiskModels.html) · Library · Awesome Quant
4. [PCA in finance](https://paperswithbacktest.com/videos/CechARGinR4) · Video · Papers With Backtest

## Five two-hour sessions

### Monday · 22 Feb 2027 · Build a nearly collinear return matrix

[L3 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level03_linear_algebra.py)

Simulate a common market component and tiny reporting noise. Split the first 80 observations before estimating any means or covariances.

### Tuesday · 23 Feb 2027 · Inspect singular values and principal directions

[L4 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level04_calculus_optimization.py) · Compare with [PCA in finance](https://paperswithbacktest.com/videos/CechARGinR4)

Derive the two eigenvalues from the trace and determinant. Interpret the nearly flat direction in terms of asset exposures.

### Thursday · 25 Feb 2027 · Compare sample and shrinkage covariance on training data

[Risk models](https://pyportfolioopt.readthedocs.io/en/latest/RiskModels.html)

Apply a fixed 10% shrinkage toward equal diagonal variance. Check that trace stays fixed and the condition number falls.

### Friday · 26 Feb 2027 · Solve minimum variance with a budget constraint

[PCA in finance](https://paperswithbacktest.com/videos/CechARGinR4) · Compare with [L4 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level04_calculus_optimization.py)

Derive unconstrained and long-only weights. Construct an exact duplicate and explicitly define how to handle a non-unique solution.

### Saturday · 27 Feb 2027 · Perturb inputs and compare forward risk

[L3 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level03_linear_algebra.py) · Compare with [Risk models](https://pyportfolioopt.readthedocs.io/en/latest/RiskModels.html)

Perturb one training observation. Keep the future sample fixed. Compare weight movement, gross leverage and the standard deviation of forward returns.

## Weekly evidence

Weights sum to one. Report sensitivity, risk and turnover. Show why a stable fit can hide unstable weights.

## Check your assumptions

Large opposite positions can sum to one and still be risky. Report gross exposure and any short position separately. Near-zero differences can lose precision in subtraction. Never choose a shrinkage strength after viewing forward performance.

Run `python tools/check_course.py --week 05A --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W05](../week-05/) · [W06 →](../week-06/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-05A)
