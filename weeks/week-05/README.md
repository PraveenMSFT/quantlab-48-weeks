# Week 05 · Linear algebra for risk and prediction

**Step 7 of 64** · Probability and statistical evidence · 15 Feb 2027 – 20 Feb 2027 · 10 hours

Move from a portfolio of two assets to a factor model. Explain how rank, scaling and constraints affect the fitted answer.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Study tracker](https://praveenmsft.github.io/quantlab-48-weeks/#week-05) · [Source index](https://praveenmsft.github.io/quantlab-48-weeks/guide/sources.html#W05) · [Main guide, p. 35](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=35)

[Download the PDF](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-05/week.pdf) · [Download the notebook](https://praveenmsft.github.io/quantlab-48-weeks/weeks/week-05/lab.ipynb) · [Open in Colab](https://colab.research.google.com/github/PraveenMSFT/quantlab-48-weeks/blob/main/weeks/week-05/lab.ipynb)

## Weekly lab

**Fit a line and constrain an allocation**

Fit an intercept and a slope to three points without a matrix library. Inspect the residuals and explain what changes when the penalty grows or a feature is duplicated. Then reuse your quadratic reasoning to allocate between two uncorrelated assets with unequal risk. Deliver a table comparing unpenalised and penalised slopes, an orthogonality check, and a small allocation grid. In your notes, distinguish non-unique parameters from non-unique fitted values. Identify which portfolio constraint binds and why independently clipping the weights can break the budget.

## Assigned resources

Start with the first resource. Use the others to check a derivation, compare implementations or inspect a dataset. Keep the exercises within the five sessions.

1. [L3 · Linear algebra](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/03-linear-algebra/README.md) · Lesson · Quant Trading Math
2. [L4 · Optimization](https://github.com/51bodila/quant-trading-math/blob/19e52378e8ac499bd833d51c35bb6efbadf4315c/levels/04-calculus-optimization/README.md) · Lesson · Quant Trading Math
3. [MIT lecture 2](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/resources/lecture-2-linear-algebra/) · Video · Quant Trading Math
4. [2e · Regression](https://github.com/stefan-jansen/machine-learning-for-trading/blob/f652d79ab2f137d75d554af2cc437a5512b16069/07_linear_models/01_linear_regression_intro.ipynb) · Notebook · ML4T 2e · linear regression intro

## Applied exercise

Solve least squares by QR or SVD. Duplicate a column, standardize within training data and trace changes to rank, conditioning, coefficients and predictions.

In the notebook, implement **a rank-deficient projection**. Move one unit of slope from the first coefficient to the second. Compare the residual sum of squares and coefficient norm. Repeat on standardized training columns with a rank-revealing solver and document the tolerance used.

**Check your result**
The fitted vector survives exact duplication within tolerance. Explain why an inverse may fail.

## Five two-hour sessions

### Monday · 15 Feb 2027 · Track dimensions and units

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 2, vectors and matrices](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Construct a 6×3 return matrix. Centre columns and calculate XᵀX/5. Check symmetry and test three portfolios for nonnegative variance. Label every unit.

### Tuesday · 16 Feb 2027 · Project onto a line

[MIT 18.06SC / Least squares, determinants and eigenvalues · Projection matrices and least squares](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/)

Fit an intercept and slope on x = (0,1,2), y = (1,2,4). Derive the normal equations. Solve using least squares, then check both residual sums against zero.

### Thursday · 18 Feb 2027 · Diagnose rank failure

[MIT 18.06SC / Least squares, determinants and eigenvalues · Eigenvalues and eigenvectors](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/)

Append a duplicate column, inspect singular values and compute numerical rank. Compare least squares with explicit inversion. Explain why tiny singular values amplify noise.

### Friday · 19 Feb 2027 · Recover a latent factor

[ISLP / Python lab notebooks by chapter · Ch. 12, lab §12.5.1, PCA](https://islp.readthedocs.io/en/latest/labs.html)

Generate three columns from one common shock plus noise. Fit principal components on training rows only. Rescale one column by 100. Compare centred and standardised results.

### Saturday · 20 Feb 2027 · Constrain a portfolio

[CVXPY / Quadratic program example · Quadratic program, objective and constraints](https://www.cvxpy.org/examples/basic/quadratic_program.html)

Minimise variance for two uncorrelated assets with variances 1 and 4. Check the unconstrained split, then cap each weight at 60%. Explain which constraint binds.

## Weekly evidence

A numerical notebook and tests. Duplicating a feature leaves least-squares fitted values unchanged within tolerance, even when coefficients cease to be unique.

## Extension

Duplicate x and find two coefficient pairs that reproduce exactly the same fitted values. Explain how a tiny perturbation could separate the two columns.

[Worked example in the main guide](https://praveenmsft.github.io/quantlab-48-weeks/guide/QuantLab.pdf#page=255)

Run `python tools/check_course.py --week 05 --run` from the repository root. Review every pending check and record your evidence before marking the lab complete.

[All weeks](../../README.md#weekly-directory) · [← W04A](../week-04A/) · [W05A →](../week-05A/) · [Record progress](https://praveenmsft.github.io/quantlab-48-weeks/#week-05)
