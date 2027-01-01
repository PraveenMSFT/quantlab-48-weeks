(window.QuantTutorWeeks ||= {})[24] = {
  skills: [
    {
      title: "Valid and recorded time",
      goal: "Separate the economic period a claim describes from the date the system could use it.",
      lab: "Label v0, v1, r0 and r1 in the eps fixture. Keep the economic day fixed and use visible(bounds, economic, known) to trace successive knowledge dates.",
      questions: [
        {
          q: "A March sales report first enters your database on 12 April. You replay a decision on 8 April about 15 March. With no earlier source, what sales value was available?",
          choices: ["The value reported on 12 April", "Zero", "Unknown", "The latest corrected value"], answer: 2,
          hint: "When could the decision process first read this report?",
          why: "The report describes March, but 8 April precedes its first recorded version. Missing evidence cannot establish that sales were zero."
        },
        {
          q: "A record is economically valid on days [10, 40) and known on [50, 80). For economic day 20, what is the earliest integer knowledge day on which it can be used?",
          answer: 50, unit: "day",
          hint: "After checking economic day 20, which of the two remaining endpoints opens the record interval?",
          why: "Day 20 lies inside the valid interval. Knowledge starts at day 50, included by the opening bracket. The earlier end of the economic period is allowed."
        },
        {
          q: "For the same past quarter, the database first recorded EPS of 3.20 on day 105 and explicitly replaced it with 2.90 on day 142. Which two answers should a replay return at cutoffs 130 and 155 respectively?",
          choices: ["3.20 then 2.90", "2.90 then 2.90", "Unknown then 3.20", "3.20 then 3.20"], answer: 0,
          hint: "Which version had already entered the database at each cutoff?",
          why: "At 130 the first report was the only known version. At 155 the revision was known. The economic quarter remained the same."
        },
        {
          q: "A disclosure is public at 09:03, downloaded at 09:07 and first available to the model at 09:11. You are replaying the model as deployed. How many minutes after publication can it first use this disclosure?",
          answer: 8, unit: "minutes",
          hint: "Which timestamp controls the actual model input rather than public availability?",
          why: "The model can first read it at 09:11, eight minutes after 09:03. Preserve all three timestamps to distinguish publication, acquisition and processing."
        }
      ]
    },
    {
      title: "Revision boundaries",
      goal: "Apply half-open intervals to both clocks without losing or duplicating the correction instant.",
      lab: "Run as_known(conn, economic, known) on the day before, the day of and the day after each record boundary. Compare with the independent visible predicate.",
      questions: [
        {
          q: "For a single economic period, old record A is known on [70, 93) and replacement B on [93, 160). Which record is visible at cutoff 93?",
          choices: ["A only", "A and B", "Neither", "B only"], answer: 3,
          hint: "At the shared endpoint, which bracket includes equality?",
          why: "A excludes its end and B includes its start. Exactly B is visible at 93, avoiding both a gap and a duplicate."
        },
        {
          q: "A fact is valid on [8, 12) and recorded on [19, 25). At known day 21, how many integer economic days return this fact?",
          answer: 4, unit: "days",
          hint: "Which is the first included economic day, and which is the first excluded day?",
          why: "The known day is eligible. The economic dates are 8, 9, 10 and 11, giving 12 − 8 = 4 days."
        },
        {
          q: "A value of 6.40 for economic days [1, 31) is replaced by 6.10 at recorded day 60 for that entire period. What must the update do to preserve exact historical replay?",
          choices: ["Overwrite 6.40 in place", "Close its recorded interval at 60 and open a new one at 60 for the same economic period", "Move the economic start to 60", "Backdate the new record's knowledge start to 1"], answer: 1,
          hint: "Which clock changed when evidence arrived, and which dates did the evidence describe?",
          why: "The correction changes the recorded history. The earlier version remains available for earlier cutoffs, and both versions describe the same economic interval."
        },
        {
          q: "For one issuer and economic period, version A is known on [35, 58) and B on [60, 90). How many integer cutoffs from 55 through 62 inclusive have no version?",
          answer: 2, unit: "cutoffs",
          hint: "Is the end of A covered? When does B first appear?",
          why: "A stops before 58. B begins at 60. The replay must return unknown at 58 and 59 even if A is the nearest earlier row."
        }
      ]
    },
    {
      title: "Disputed evidence",
      goal: "Distinguish explicit supersession from disagreement and retain a traceable source path.",
      lab: "In a separate in-memory copy, add two eligible EPS rows from independent sources. Check that as_known requires a unique match and inspect both source IDs before adjudicating.",
      questions: [
        {
          q: "Two independent sources assert different EPS values for one period. Both pass the time filters, and neither revises the other. What should a query requiring a unique source return?",
          choices: ["Unknown, retaining both claims for review", "Whichever arrived later", "The larger amount", "The arithmetic mean"], answer: 0,
          hint: "What evidence would show that one source is entitled to replace the other?",
          why: "Two eligible claims fail the unique-source requirement. Keep both versions and mark the amount disputed until an explicit rule resolves it."
        },
        {
          q: "Source A published version A1. It later issues A2, explicitly withdrawing A1. Independent source B1 remains active. How many active assertions remain after the revision?",
          answer: 2, unit: "assertions",
          hint: "Which specific claim does the withdrawal name?",
          why: "A2 replaces A1 only. The active claims are A2 and B1. Archiving A1 preserves the history of earlier decisions."
        },
        {
          q: "A and B both report 4.75 for the same period and pass both clock filters. The notebook must return one (amount, source ID) pair or unknown. What does agreement on the amount justify here?",
          choices: ["Choose A alphabetically", "Return the first database row", "Return unknown because the source is ambiguous", "Make a new source called average"], answer: 2,
          hint: "Does counting distinct amounts also count distinct evidence paths?",
          why: "The amount agrees, but two source IDs qualify. The notebook requires exactly one row. A production design could represent corroboration explicitly."
        },
        {
          q: "Two sources disagree on day 40. A reviewer chooses A on day 51 and records that decision immediately. Under a policy requiring adjudication, what is the earliest knowledge day for a resolved answer?",
          answer: 51, unit: "day",
          hint: "At what point did the reviewer’s ruling become part of the record?",
          why: "Resolution becomes available on day 51. A replay at day 40 must preserve the earlier disagreement even when today's preferred source is known."
        }
      ]
    },
    {
      title: "Point-in-time joins",
      goal: "Preserve unmatched decisions and reject expired or mispartitioned facts in a historical lookup.",
      lab: "In starter.sql, replace the guard in the LEFT JOIN. Compare the number of decision IDs before and after moving eligibility checks into WHERE. Explain any vanished rows.",
      questions: [
        {
          q: "A record is valid for the requested quarter and known on [12, 30). At cutoff 32 a nearest-prior lookup returns the row that started on day 12. No replacement exists. What should an interval-aware query return?",
          choices: ["The previous amount", "Unknown", "A zero amount", "The amount with a new start of 32"], answer: 1,
          hint: "Which boundary does a lookup of the latest start at or before 32 ignore?",
          why: "The record expired at day 30. Its start alone cannot establish that it remained usable at 32."
        },
        {
          q: "Four decision rows each have at most one eligible fact. Exactly one has a match. If all fact filters are in LEFT JOIN ... ON and there is no WHERE filter, how many result rows remain?",
          answer: 4, unit: "rows",
          hint: "What does a left join produce for a decision whose right-hand side is empty?",
          why: "One decision matches and three remain with NULL fact fields. All four decisions survive, preserving the denominator for a coverage audit."
        },
        {
          q: "For a decision on issuer A at day 70, eligible start dates are A at 55, A at 61 and B at 69. These are successive observations with a latest-eligible policy. In which order should you perform the lookup?",
          choices: ["Take day 69, then check issuer", "Choose the nearest timestamp on either side", "Sort by amount, then check time", "Restrict to A and eligible intervals, then select day 61"], answer: 3,
          hint: "If the nearest overall row belongs to B, could discarding it also hide a valid row for A?",
          why: "Partition by issuer and apply the cutoffs before taking the latest eligible observation. This retains A's day 61 record even though B has a newer one."
        },
        {
          q: "A decision has no eligible match. After a LEFT JOIN, an analyst adds WHERE f.known_at <= d.cutoff with no NULL exception. How many rows remain for that decision?",
          answer: 0, unit: "rows",
          hint: "Does comparing a NULL timestamp with a cutoff evaluate to true in SQL?",
          why: "The predicate evaluates to unknown for the NULL-extended row. WHERE keeps only true rows, so the decision disappears. Put eligibility tests in ON to preserve it."
        }
      ]
    },
    {
      title: "Multi-hop replay",
      goal: "Apply the same pair of cutoffs to every fact and edge used to derive an answer.",
      lab: "Use snapshot(conn, economic, known) to trace an EPS source and a sector together. In starter.cypher, identify the missing record-end information needed to exclude superseded filings.",
      questions: [
        {
          q: "EPS became available on day 43 and its required sector classification on day 47. Both are valid for the same period. What is the earliest day the combined snapshot is available?",
          answer: 47, unit: "day",
          hint: "When do both facts first exist together in the recorded history?",
          why: "The later start controls the earliest complete answer. Before day 47 the EPS can be known while the sector remains missing."
        },
        {
          q: "EPS source X is known on [50, 80), then Y from 80. The sector is Water on [40, 65), then Energy from 65. All versions cover economic day 15. Which pair is visible at cutoff 70?",
          choices: ["X and Energy", "X and Water", "Y and Water", "Y and Energy"], answer: 0,
          hint: "Which of the two revisions has already occurred by day 70?",
          why: "At day 70, the sector changed five days earlier. The EPS replacement is still ten days away. The eligible pair is X and Energy."
        },
        {
          q: "For a fixed economic day, three required edges are known on [10, 30), [15, 22) and [20, 27). How many integer cutoffs allow a full path?",
          answer: 2, unit: "cutoffs",
          hint: "Which edge opens last, and which closes first?",
          why: "Intersect the windows by taking the maximum start and minimum end. The path exists on [20, 22), so only days 20 and 21 qualify."
        },
        {
          q: "An issuer's sector is corrected on day 90, backdated to the same economic period. A fixed replay at cutoff 72 returns the same ratio but now cites the revised sector filing. Does the replay pass?",
          choices: ["Yes, the number agrees", "Yes, the revised filing is more accurate", "No, the evidence path contains a future record", "Only if the new filing is shorter"], answer: 2,
          hint: "Could an analyst at day 72 have cited a filing first recorded on day 90?",
          why: "Historical consistency covers both the value and its supporting records. A later citation proves a leak even if the arithmetic happens to be unchanged."
        }
      ]
    }
  ],
  final: {
    q: "For economic day 30, issuer profit is 72 on recorded days [50, 75) and corrected to 60 from 75. Recorded share count is 12 on [45, 65) and 15 from 65. Every row is economically valid on [1, 61). What profit per share was knowable exactly at cutoff 65?",
    answer: 4.8, unit: "per share",
    hint: "At this exact cutoff, which interval includes the numerator and which includes the denominator?",
    why: "Day 30 is valid for both facts. At cutoff 65 profit is still 72, while the share count has just changed to 15. The ratio is 72 / 15 = 4.8. Using 60 would import a future correction."
  },
  defend: "Teach back the difference between correcting the past and rewriting what a system knew. Use a row from the twelve-case as_known matrix, then trace both aliases in snapshot. Show a counterexample where a nearest-prior join or an unfiltered graph edge leaks information while the final number stays unchanged."
};
