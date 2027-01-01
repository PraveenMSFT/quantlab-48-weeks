# Week 39 · When does an effect have a causal meaning?

Estimate a known effect under controlled conditions. State what has to be true before an observed relationship can be treated as the result of an intervention.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-39) · [Main guide](../../guide/QuantLab.pdf#page=49)

## Weekly lab

**Recover a known effect under confounding**

A shock Z drives both the treatment X and the response Y. The data generator lets you compare observational association with a known intervention. Derive the omitted-variable bias on paper. Then estimate the slope before and after controlling for Z. Deliver the estimates, a causal diagram and an explanation of why a hidden shock would undermine the result.

## Five two-hour sessions

### Monday · Define the intervention

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · §4.2, paths and identification](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Define how changing an order’s participation rate could affect shortfall. Specify the unit, intervention, comparison, horizon and eligible orders. Name one way orders interfere with each other.

### Tuesday · Find a valid adjustment set

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · §§4.2–4.3, backdoor paths and colliders](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Use Lab 12 to draw X ← Z → Y and X → Y. Fit adjusted and raw slopes. Add a fill indicator F = 1[X+Y+noise > 0]. Check how selecting F = 1 distorts the result.

### Thursday · Use cross-fitted residuals

[DoubleML / Python basics, partialling out and sample splitting · Orthogonalisation and sample splitting](https://docs.doubleml.org/stable/examples/py_double_ml_basics.html)

On the independent toy sample, fit nuisance functions on other folds. Regress residualised Y on residualised X. Repeat after hiding Z. Explain what cross-fitting can and cannot repair.

### Friday · Test an event story

[Federal Reserve Bank of St. Louis / Real-time periods · Real-time periods and historical values](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Create 30 synthetic releases with timestamps, surprise signs and delayed receipt. Freeze an event window. Compare with placebo dates and flag overlaps. Repeat with a deliberately leaked calendar join.

### Saturday · State the limit of the claim

[DoubleML / Python basics, partialling out and sample splitting · Partialling-out estimator](https://docs.doubleml.org/stable/examples/py_double_ml_basics.html)

Vary the strength of an unobserved common shock. Plot bias against that strength. Classify the causal, predictive and unidentified results separately and state the data needed to resolve the ambiguity.

## Weekly evidence

A causal diagram, assumptions table and simulation. Recover the planted coefficient to within 0.06 with 20,000 rows. Withhold the causal claim when a common cause is hidden.

## Extension

Select only observations where X + Y + independent noise exceeds zero. Compare the adjusted effect with the full sample. Which selection assumption failed?

[Worked example in the main guide](../../guide/QuantLab.pdf#page=70)

[All weeks](../../README.md) · [Previous week](../week-38/) · [Next week](../week-40/)
