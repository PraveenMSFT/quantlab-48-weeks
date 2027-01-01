# Week 40 · Forecast distributions and transfer uncertainty

Check predictive probabilities, intervals and regime estimates before converting them into a bounded policy input. Test behaviour when the data distribution changes.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-40) · [Main guide](../../guide/QuantLab.pdf#page=50)

## Weekly lab

**Score probabilities and calibrate intervals**

A candidate predicts two event probabilities, then issues a continuous forecast. Determine which scoring rule penalises a confident mistake most heavily and how calibration uncertainty changes the prediction interval. Finish by translating an independent noisy return view into a scalar posterior. Submit scores, interval endpoints and a sensitivity table with consistent units.

## Five two-hour sessions

### Monday · Compare proper scores

[Forecasting, Python ed. / Ch. 5, the forecaster’s toolbox · §5.9, distributional accuracy](https://otexts.com/fpppy/05-toolbox.html)

Calculate Brier and log loss on the two-event fixture. Compare training prevalence with a probabilistic candidate. For a continuous target, score the 0.9 quantile using asymmetric absolute loss.

### Tuesday · Filter the state

[statsmodels / Markov switching autoregression · Filtered and smoothed regime probabilities](https://www.statsmodels.org/stable/examples/notebooks/generated/markov_autoregression.html)

Simulate two volatility states. Fit parameters on prior data and filter forward. Add a future shock. Compare the earlier filtered estimate with the smoothed estimate that can use future information.

### Thursday · Calibrate on earlier predictions

[scikit-learn / Probability calibration · §§1.16.1–1.16.3, reliability and calibration](https://scikit-learn.org/stable/modules/calibration.html)

Split training, calibration and test periods in order. Draw five reliability bins and compare sigmoid calibration with uncalibrated forecasts. Report empty bins and Brier loss separately.

### Friday · Test prediction intervals

[Angelopoulos & Bates / A gentle introduction to conformal prediction · §§1.1 and 2.2, conformal prediction](https://arxiv.org/pdf/2107.07511)

Sort 99 absolute calibration residuals. Use the finite-sample rank for 90% coverage. Measure width and coverage on stable and shifted future residuals. Explain the exchangeability assumption.

### Saturday · Convert a view into a decision

[PyPortfolioOpt / Black-Litterman allocation · Priors, views, Ω and τ](https://pyportfolioopt.readthedocs.io/en/stable/BlackLitterman.html)

Blend one return view with a prior at three uncertainty levels. Use return-variance units. Compare expected gain after costs with a fixed hurdle and abstain when evidence is too weak.

## Weekly evidence

A reliability plot with bin counts, an interval coverage table and a decision rule that can abstain. A less precise view must have less influence with the prior held fixed.

## Extension

Re-evaluate the interval after doubling future residuals. Explain why coverage can fall when the calibration and test observations cease to be exchangeable.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=71)

[All weeks](../../README.md) · [Previous week](../week-39/) · [Next week](../week-41/)
