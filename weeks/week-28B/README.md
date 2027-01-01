# Week 28B · Compare prediction models fairly

**Step 41 of 64** · Forecasting and strategy validation · 11 Oct 2027 – 16 Oct 2027 · 10 hours

Compare a historical baseline, ridge and a shallow tree ensemble on identical dated rows while preserving the final holdout.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-28B) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W28B) · [Main guide, p. 161](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=161)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28B/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-28B/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-28B/lab.ipynb)

Build on [W28](../week-28/). Bring your earlier calculation and notes into a fresh notebook session. Record this week separately in the tracker.

## Weekly lab

**Compare ridge and a tree ensemble on frozen folds**

Freeze instrument eligibility, the feature clock, training cutoffs and the trial budget first. Ridge shrinks slopes by adding a penalty to the diagonal of the centered normal equations. Leave the intercept unpenalized. A depth-one tree divides a feature at a threshold and predicts the average target in each region. Fit a small ensemble to successive residuals. Compare losses on the same observations and rank correlations across each decision date. A constant cross-sectional forecast has an undefined rank correlation. Disclose these dates and all attempted configurations.

### Worked example

For centered features with cross-products 4, 0 and 9, target cross-products 8 and 9, and penalty 1, the ridge slopes are 8/5 and 9/10. Without the penalty they are 2 and 1. If a second feature almost duplicates the first, compare forecast errors after dropping it rather than interpreting the two coefficients as separate effects.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [ETF 03 · financial](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/03_financial_features.ipynb) · Notebook · ML4T 3e · financial features
2. [ETF 06 · linear](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/06_linear.ipynb) · Notebook · ML4T 3e · linear
3. [ETF 07 · gbm](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/07_gbm.ipynb) · Notebook · ML4T 3e · gbm
4. [12.09 XAI limits](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/12_gradient_boosting/09_xai_limitations.ipynb) · Notebook · ML4T 3e · xai limitations

## Five two-hour sessions

### Monday · 11 Oct 2027 · Freeze ETF eligibility, features, folds and trial budget

[ETF 03 · financial](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/03_financial_features.ipynb)

Freeze five ETF aliases, two correlated features and four development trials. Keep final observations outside every training and validation function.

### Tuesday · 12 Oct 2027 · Fit a historical-mean baseline and ridge

[ETF 06 · linear](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/06_linear.ipynb)

Estimate an expanding mean and a centered two-feature ridge model. Verify the slopes on an orthogonal design by hand.

### Thursday · 14 Oct 2027 · Train one shallow tree ensemble on the same rows

[ETF 07 · gbm](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/07_gbm.ipynb)

Fit three residual stumps with fixed shrinkage. Select thresholds on training rows only and save every prediction with its decision date.

### Friday · 15 Oct 2027 · Compare rank correlation and stability by fold

[12.09 XAI limits](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/12_gradient_boosting/09_xai_limitations.ipynb)

Compare fold mean squared errors and daily rank correlations using average ranks for ties. Report dates with constant predictions.

### Saturday · 16 Oct 2027 · Remove one correlated feature and defend the simpler choice

[ETF 03 · financial](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/03_financial_features.ipynb) · Compare with [ETF 07 · gbm](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/case_studies/etfs/07_gbm.ipynb)

Remove the correlated feature. State which difference in loss and runtime would justify retaining the larger model.

## Weekly evidence

Publish all development scores and prediction dates. A complex model must justify its incremental cost. Leave final data sealed.

## Check your assumptions

The five synthetic histories provide a model comparison exercise only. Retrospective ETF selection can exclude failed funds. Training on labels still in progress, reusing a tuning score as an independent evaluation or dropping ties can change the result.

Run `python tools/check_course.py --week 28B --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W28A](../week-28A/) · [W29 →](../week-29/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-28B)
