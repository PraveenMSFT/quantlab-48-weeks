# Week 39 · When does an effect have a causal meaning?

**Step 54 of 64** · Independent review and capstone · 10 Jan 2028 – 15 Jan 2028 · 10 hours

Estimate a known effect under controlled conditions. State what has to be true before an observed relationship can be treated as the result of an intervention.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-39) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W39) · [Main guide, p. 210](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=210)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-39/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-39/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-39/lab.ipynb)

## Weekly lab

**Recover a known effect under confounding**

A shock Z drives both the treatment X and the response Y. The data generator lets you compare observational association with a known intervention. Derive the omitted-variable bias on paper. Then estimate the slope before and after controlling for Z. Deliver the estimates, a causal diagram and an explanation of why a hidden shock would undermine the result.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [15.02 Graph](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/15_causal_estimation/02_dowhy_causal_graph.ipynb) · Notebook · ML4T 3e · dowhy causal graph
2. [15.03 DML](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/15_causal_estimation/03_econml_dml.ipynb) · Notebook · ML4T 3e · econml dml
3. [07.08 Causality](https://github.com/stefan-jansen/machine-learning-for-trading/blob/b3e064ab2d8bbd830fe438340201740c8919b2d4/07_defining_the_learning_task/08_causal_sanity_checks.ipynb) · Notebook · ML4T 3e · causal sanity checks

## Applied exercise

Use the causal graph example to choose an adjustment set before simulating the original effect. Add a collider or hidden common cause and compare estimates.

In the notebook, implement **a confounding adjustment by strata**. Compute the pooled difference by hand. Explain why adjustment works only under the stated identification assumptions. Follow the ML4T causal graph example to add a collider, then return to the original 20,000-row continuous simulation.

**Check your result**
Retain 20,000 rows and the 0.06 tolerance in the identified case. Withhold the claim when identification fails.

## Five two-hour sessions

### Monday · 10 Jan 2028 · Define the intervention

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · §4.2, paths and identification](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Define how changing an order’s participation rate could affect shortfall. Specify the unit, intervention, comparison, horizon and eligible orders. Name one way orders interfere with each other.

### Tuesday · 11 Jan 2028 · Find a valid adjustment set

[Cunningham / Causal Inference, ch. 4, directed acyclic graphs · §§4.2–4.3, backdoor paths and colliders](https://mixtape.scunning.com/04-directed_acyclical_graphs)

Use Lab 12 to draw X ← Z → Y and X → Y. Fit adjusted and raw slopes. Add a fill indicator F = 1[X+Y+noise > 0]. Check how selecting F = 1 distorts the result.

### Thursday · 13 Jan 2028 · Use cross-fitted residuals

[DoubleML / Python basics, partialling out and sample splitting · Orthogonalisation and sample splitting](https://docs.doubleml.org/stable/examples/py_double_ml_basics.html)

On the independent toy sample, fit nuisance functions on other folds. Regress residualised Y on residualised X. Repeat after hiding Z. Explain what cross-fitting can and cannot repair.

### Friday · 14 Jan 2028 · Test an event story

[Federal Reserve Bank of St. Louis / Real-time periods · Real-time periods and historical values](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html)

Create 30 synthetic releases with timestamps, surprise signs and delayed receipt. Freeze an event window. Compare with placebo dates and flag overlaps. Repeat with a deliberately leaked calendar join.

### Saturday · 15 Jan 2028 · State the limit of the claim

[DoubleML / Python basics, partialling out and sample splitting · Partialling-out estimator](https://docs.doubleml.org/stable/examples/py_double_ml_basics.html)

Vary the strength of an unobserved common shock. Plot bias against that strength. Classify the causal, predictive and unidentified results separately and state the data needed to resolve the ambiguity.

## Weekly evidence

A causal diagram, assumptions table and simulation. Recover the planted coefficient to within 0.06 with 20,000 rows. Withhold the causal claim when a common cause is hidden.

## Extension

Select only observations where X + Y + independent noise exceeds zero. Compare the adjusted effect with the full sample. Which selection assumption failed?

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=264)

Run `python tools/check_course.py --week 39 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W38](../week-38/) · [W40 →](../week-40/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-39)
