# Week 05 · Linear algebra for risk and prediction

Move from a portfolio of two assets to a factor model. Explain how rank, scaling and constraints affect the fitted answer.

[Weekly PDF](week.pdf) · [Starter notebook](lab.ipynb) · [Tracker](../../index.html#week-05) · [Main guide](../../guide/QuantLab.pdf#page=15)

## Weekly lab

**Fit a line and constrain an allocation**

Fit an intercept and a slope to three points without a matrix library. Inspect the residuals and explain what changes when the penalty grows or a feature is duplicated. Then reuse your quadratic reasoning to allocate between two uncorrelated assets with unequal risk. Deliver a table comparing unpenalised and penalised slopes, an orthogonality check, and a small allocation grid. In your notes, distinguish non-unique parameters from non-unique fitted values. Identify which portfolio constraint binds and why independently clipping the weights can break the budget.

## Five two-hour sessions

### Monday · Track dimensions and units

[MIT 18.S096 / Mathematics in finance, lecture notes · Lecture 2, vectors and matrices](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/lecture-notes/)

Construct a 6×3 return matrix. Centre columns and calculate XᵀX/5. Check symmetry and test three portfolios for nonnegative variance. Label every unit.

### Tuesday · Project onto a line

[MIT 18.06SC / Least squares, determinants and eigenvalues · Projection matrices and least squares](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/)

Fit an intercept and slope on x = (0,1,2), y = (1,2,4). Derive the normal equations. Solve using least squares, then check both residual sums against zero.

### Thursday · Diagnose rank failure

[MIT 18.06SC / Least squares, determinants and eigenvalues · Eigenvalues and eigenvectors](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/)

Append a duplicate column, inspect singular values and compute numerical rank. Compare least squares with explicit inversion. Explain why tiny singular values amplify noise.

### Friday · Recover a latent factor

[ISLP / Python lab notebooks by chapter · Ch. 12, lab §12.5.1, PCA](https://islp.readthedocs.io/en/latest/labs.html)

Generate three columns from one common shock plus noise. Fit principal components on training rows only. Rescale one column by 100. Compare centred and standardised results.

### Saturday · Constrain a portfolio

[CVXPY / Quadratic program example · Quadratic program, objective and constraints](https://www.cvxpy.org/examples/basic/quadratic_program.html)

Minimise variance for two uncorrelated assets with variances 1 and 4. Check the unconstrained split, then cap each weight at 60%. Explain which constraint binds.

## Weekly evidence

A numerical notebook and tests. Duplicating a feature leaves least-squares fitted values unchanged within tolerance, even when coefficients cease to be unique.

## Extension

Duplicate x and find two coefficient pairs that reproduce exactly the same fitted values. Explain how a tiny perturbation could separate the two columns.

[Worked example in the main guide](../../guide/QuantLab.pdf#page=61)

[All weeks](../../README.md) · [Previous week](../week-04/) · [Next week](../week-06/)
