# Week 40 · Forecast distributions and transfer uncertainty

**Step 55 of 64** · Independent review and capstone · 17 Jan 2028 – 22 Jan 2028 · 10 hours

Check predictive probabilities, intervals and regime estimates before converting them into a bounded policy input. Test behaviour when the data distribution changes.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-40) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W40) · [Main guide, p. 214](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=214)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-40/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-40/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-40/lab.ipynb)

## Weekly lab

**Score probabilities and calibrate intervals**

A candidate predicts two event probabilities, then issues a continuous forecast. Determine which scoring rule penalises a confident mistake most heavily and how calibration uncertainty changes the prediction interval. Finish by translating an independent noisy return view into a scalar posterior. Submit scores, interval endpoints and a sensitivity table with consistent units.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [11.06 Conformal](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/11_ml_pipeline/06_conformal_prediction.ipynb) · Notebook · ML4T 3e · conformal prediction
2. [09.11 HMM](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/09_model_based_features/11_hmm_regimes.ipynb) · Notebook · ML4T 3e · hmm regimes
3. [L10 · functions](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/qtmath/level10_research_ml.py) · Code · Quant Trading Math

## Applied exercise

Compare probability calibration, prediction-interval coverage and filtered regime probabilities. Change only future observations and test earlier filtered probabilities.

In the notebook, implement **a regime-specific interval score**. Compare marginal and regime-level coverage. In the HMM example, edit only future observations and verify that earlier filtered probabilities remain unchanged. Use reliability-bin counts to draft an abstention rule before assessing the next block.

**Check your result**
Report interval width and coverage by regime, reliability bin counts and an abstention rule under distribution shift.

## Five two-hour sessions

### Monday · 17 Jan 2028 · Compare proper scores

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §5.9, distributional accuracy](https://otexts.com/fpppy/05-toolbox.html)

Calculate Brier and log loss on the two-event fixture. Compare training prevalence with a probabilistic candidate. For a continuous target, score the 0.9 quantile using asymmetric absolute loss.

### Tuesday · 18 Jan 2028 · Filter the state

[statsmodels / Markov switching autoregression · Filtered and smoothed regime probabilities](https://www.statsmodels.org/stable/examples/notebooks/generated/markov_autoregression.html)

Simulate two volatility states. Fit parameters on prior data and filter forward. Add a future shock. Compare the earlier filtered estimate with the smoothed estimate that can use future information.

### Thursday · 20 Jan 2028 · Calibrate on earlier predictions

[scikit-learn / Probability calibration · §§1.16.1–1.16.3, reliability and calibration](https://scikit-learn.org/stable/modules/calibration.html)

Split training, calibration and test periods in order. Draw five reliability bins and compare sigmoid calibration with uncalibrated forecasts. Report empty bins and Brier loss separately.

### Friday · 21 Jan 2028 · Test prediction intervals

[Angelopoulos & Bates / A gentle introduction to conformal prediction · §§1.1 and 2.2, conformal prediction](https://arxiv.org/pdf/2107.07511)

Sort 99 absolute calibration residuals. Use the finite-sample rank for 90% coverage. Measure width and coverage on stable and shifted future residuals. Explain the exchangeability assumption.

### Saturday · 22 Jan 2028 · Convert a view into a decision

[PyPortfolioOpt / Black-Litterman allocation · Priors, views, Ω and τ](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

Blend one return view with a prior at three uncertainty levels. Use return-variance units. Compare expected gain after costs with a fixed hurdle and abstain when evidence is too weak.

## Weekly evidence

A reliability plot with bin counts, an interval coverage table and a decision rule that can abstain. A less precise view must have less influence with the prior held fixed.

## Extension

Re-evaluate the interval after doubling future residuals. Explain why coverage can fall when the calibration and test observations cease to be exchangeable.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=265)

Run `python tools/check_course.py --week 40 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W39](../week-39/) · [W41 →](../week-41/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-40)
