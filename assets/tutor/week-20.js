(window.QuantTutorWeeks ||= {})[20] = {
  skills: [
    {
      title: "Event alignment",
      goal: "Reconstruct the quote available before a message, preserving feed order and price units.",
      lab: "Before calling quote(row), label the four fields in book. Take two adjacent rows from the paired sample and mark which row is safe for a pre-event prediction.",
      questions: [
        {
          q: "Message 37 removes shares. Book row k shows the state immediately after message k. Which row shows the queue just before message 37?",
          choices: ["Row 35", "Row 36", "Row 37", "Row 38"], answer: 1,
          hint: "Which event had just finished when message 37 arrived?",
          why: "Row 36 includes the previous event. Row 37 already reflects the removal, so using it would reveal the outcome."
        },
        {
          q: "A raw ask of 1,274,500 uses 10,000 integer units per dollar. What price in dollars should you report?",
          answer: 127.45, unit: "USD",
          hint: "How many whole dollars fit into the raw price, and what fraction remains?",
          why: "Divide once by the feed scale. 1,274,500 / 10,000 = 127.45 dollars. Queue sizes stay in shares."
        },
        {
          q: "Messages 42 and 43 have identical timestamps. In file order, 42 adds 12 shares at the bid and 43 removes 7. Row 41 shows 30 shares. How many were displayed immediately before 43?",
          answer: 42, unit: "shares",
          hint: "Which of the two tied messages is already reflected in row 42?",
          why: "The file sequence resolves the tie. Only the addition has happened, so the pre-event depth is 30 + 12 = 42 shares."
        },
        {
          q: "Your extract starts at message 900. Its post-event row is available, but there is no earlier snapshot or reconstruction history. What is safe for the pre-event quote?",
          choices: ["Use row 900", "Use the last row of the extract", "Assume an empty book", "Mark it unknown and skip that transition"], answer: 3,
          hint: "Could more than one earlier state be consistent with what the extract shows?",
          why: "The first transition has no verified starting state. Mark it unknown. Indexing one row before the start can silently select the final row in Python."
        }
      ]
    },
    {
      title: "Midpoint and spread",
      goal: "Express a two-sided spread in basis points and reject invalid top-of-book quotes.",
      lab: "Run quote(row) with a valid quote, a locked quote and a zero-size queue. Reconstruct the quoted spread from the returned midpoint and basis points.",
      questions: [
        {
          q: "The best bid is 74.90 and the best ask is 75.30. What is the arithmetic midpoint?",
          answer: 75.10, unit: "price",
          hint: "Which price is the same distance from both quotes?",
          why: "The midpoint is (74.90 + 75.30) / 2 = 75.10. Neither queue size enters this average."
        },
        {
          q: "A bid of 49.97 and an ask of 50.03 have midpoint 50. What is the full quoted spread in basis points of midpoint?",
          answer: 12, unit: "bp",
          hint: "What fraction of 50 does the full distance from bid to ask represent?",
          why: "The spread is 0.06. Divide by 50 and multiply by 10,000 to get 12 bp. The one-sided distance to midpoint would be 6 bp."
        },
        {
          q: "Two books have the same 0.04 full spread. Book A has midpoint 20 and B has midpoint 80. What is the ratio of A's relative spread to B's?",
          answer: 4, unit: "times",
          hint: "What happens to a fixed spread measured as a fraction when the denominator quadruples?",
          why: "A costs 20 bp across the spread, while B costs 5 bp. The ratio is 20 / 5 = 4."
        },
        {
          q: "A raw bid of 802,000 exceeds a raw ask of 801,000. Both queues have positive size. Under the notebook's ordinary-quote rule, how should quote(row) treat it?",
          choices: ["Flag it as crossed and return invalid", "Swap the bid and ask", "Return a zero spread", "Take the absolute spread"], answer: 0,
          hint: "Can a positive price scaling factor reverse the ordering of the two quotes?",
          why: "Scaling gives bid 80.20 and ask 80.10. This is crossed. Reordering the fields would manufacture a quote and erase evidence of the anomaly."
        }
      ]
    },
    {
      title: "Visible execution depth",
      goal: "Compute volume-weighted fills and separate unfilled size from executed shares.",
      lab: "Trace take, spend and remaining inside walk(asks, units). Add a test where the order exceeds displayed depth and check both return values.",
      questions: [
        {
          q: "A buy order requests 95 shares. The only displayed asks are 40 at 60.00 and 35 at 60.10. How many shares remain unfilled?",
          answer: 20, unit: "shares",
          hint: "What is the largest fill the visible queues can support?",
          why: "The visible book supplies 40 + 35 = 75 shares. The unfilled quantity is 95 − 75 = 20."
        },
        {
          q: "Buy 60 shares against asks of 20 at 50.00 and 65 at 50.30. What is the volume-weighted fill price?",
          answer: 50.20, unit: "price",
          hint: "After consuming the cheaper ask, how many shares are still needed from the second queue?",
          why: "Only 40 shares trade at 50.30. Total spend is 20 × 50 + 40 × 50.30 = 3,012. Dividing by 60 gives 50.20."
        },
        {
          q: "An order for 100 shares fills 30 at 21 and 50 at 23. No more depth is visible. What average fill price should walk report?",
          answer: 22.25, unit: "price",
          hint: "Which shares actually changed hands and contributed to spend?",
          why: "Spend is 630 + 1,150 = 1,780 for 80 fills, so the average is 22.25. The other 20 shares have no execution price."
        },
        {
          q: "There are no displayed asks. Which result preserves the meaning of walk([], 14)?",
          choices: ["(0, 14)", "(0, 0)", "('unpriced', 14)", "('unpriced', 0)"], answer: 2,
          hint: "What would be the denominator of the volume-weighted price?",
          why: "Zero shares fill, so no weighted average exists. All 14 remain. A zero price would imply an actual free execution."
        }
      ]
    },
    {
      title: "Imbalance and microprice",
      goal: "Use signed queue depth to explain the direction and size of the microprice adjustment.",
      lab: "In quote(row), swap only the two sizes. Check that the midpoint stays fixed, the imbalance reverses and the two microprices average to the midpoint.",
      questions: [
        {
          q: "The best bid displays 30 shares and the best ask displays 90. What is signed bid-minus-ask imbalance divided by total depth? Enter a decimal.",
          answer: -0.5,
          hint: "Which side dominates, and what sign should that give the numerator?",
          why: "The signed difference is −60 shares and total depth is 120. Their ratio is −0.5."
        },
        {
          q: "A bid of 49 displays 90 shares and an ask of 51 displays 10. What is the opposite-size-weighted microprice?",
          answer: 50.8, unit: "price",
          hint: "Which price receives the weight of the 90-share bid queue?",
          why: "The ask receives the bid size as its weight. (51 × 90 + 49 × 10) / 100 = 50.8, inside the spread and above the midpoint."
        },
        {
          q: "The midpoint is 80, the full spread is 0.40 and the signed queue imbalance is −0.25. What is the opposite-size-weighted microprice?",
          answer: 79.95, unit: "price",
          hint: "At imbalance +1 the microprice would reach the ask. How far is the ask from midpoint?",
          why: "Expanding the two weighted prices gives midpoint + half-spread × imbalance. Here 80 + 0.20 × (−0.25) = 79.95."
        },
        {
          q: "Both queue sizes triple while prices stay fixed. Which pair of measurements must remain unchanged?",
          choices: ["Total depth and microprice", "Imbalance and microprice", "Total depth and signed size difference", "Size at the ask and midpoint"], answer: 1,
          hint: "Which formulas divide a weighted sum or difference by total size?",
          why: "Both ratios have numerators and denominators multiplied by three. The larger depth could still affect the price of a large order."
        }
      ]
    },
    {
      title: "Flow and forecast timing",
      goal: "Distinguish event flow from queue depth and test future midpoint changes without look-ahead.",
      lab: "Compare align(flow, moves, 0) and align(flow, moves, 1). Label the last usable signal in each output and compare errors on the final third in time.",
      questions: [
        {
          q: "Ten-second order flow is known only when a bin closes. Which target tests a one-bin-ahead forecast made at that close?",
          choices: ["The current bin's opening spread", "The current bin's midpoint change", "The previous bin's midpoint change", "The next bin's midpoint change"], answer: 3,
          hint: "Which outcome is still unobserved when the complete signal becomes available?",
          why: "Flow in bin t can be paired with the change in t + 1 for a forecast. A same-bin fit measures a relationship within an already completed interval."
        },
        {
          q: "Best prices stay fixed. Bid depth rises from 55 to 61 and ask depth falls from 44 to 35. What is the signed order-flow imbalance contribution in shares?",
          answer: 15, unit: "shares",
          hint: "Does removing shares from the ask reinforce or offset adding shares to the bid?",
          why: "With unchanged quotes, use change in bid size minus change in ask size. That gives 6 − (−9) = +15 shares."
        },
        {
          q: "The best bid improves from 30.00 with size 70 to 30.01 with size 18. The ask is unchanged. Under the best-quote event rule, what is the signed flow contribution?",
          answer: 18, unit: "shares",
          hint: "Did 52 shares leave one price level, or did a different level become the best bid?",
          why: "A better bid contributes the entire new best size, +18. The old 70 may still be resting at the lower price."
        },
        {
          q: "A tape has 90 consecutive bins. The final 30 are held out. Using lag 1, how many signal–target pairs have both bins entirely within the held-out segment?",
          answer: 29, unit: "pairs",
          hint: "Which signal at the end of the held-out segment has no following bin?",
          why: "Only the first 29 held-out signals have a next-bin target. The final one has no successor. A pair beginning before the split also fails the stated rule."
        }
      ]
    }
  ],
  final: {
    q: "At a bin close, bid 99.98 has size 60 and ask 100.02 has size 20. The next ask is 100.06 for 40 shares. A simulated immediate buy of 50 consumes this book. With no fees, how many basis points above the arrival microprice is its average fill? Enter four decimals.",
    answer: 3.3997, unit: "bp", tol: 0.00005,
    hint: "Which sizes weight the two best quotes, and which actual fills determine your cash outlay?",
    why: "Imbalance is 0.5 and the midpoint is 100, giving microprice 100.01. The fill average is (20 × 100.02 + 30 × 100.06) / 50 = 100.044. The premium is 10,000 × 0.034 / 100.01 = 3.3997 bp."
  },
  defend: "Use quote, walk and align to defend a simulated decision at a ten-second boundary. Show the exact feed rows available then, reconcile cash paid with visible size and explain how a strong same-bin fit can coexist with a poor forecast. What evidence from another day could change your conclusion?"
};
