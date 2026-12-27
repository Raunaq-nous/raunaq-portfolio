// Written by build_data.py from library/example-builds. Do not edit by hand.
export const BUILDS = [
{
"id": "saint-brigid-overtime",
"tool": "overtime",
"colour": "#e5432d",
"shape": "cube",
"name": "Saint Brigid overtime",
"team": "Payroll (healthcare)",
"does": "Federal weekly overtime from clock punches: a fixed Sunday-midnight workweek, shifts split across it, no averaging across weeks, and a blended regular rate when a nurse works at two rates; per the US Department of Labor.",
"evidence": "12 acceptance tests; 116 of 116 lines verified; sealed holdout 20 of 20 after the fix below; 300 fresh exports, 5,585 employee-weeks, 0 pay mismatches; a fortnight for 400 nurses in 0.1 seconds; all 934 weeks pass the rule check without the reference.",
"caught": "The sealed holdout stopped the release: two punches for one nurse starting at the same minute with different rates had no defined winner, and the tool and reference picked differently. Such punches now go to payroll unpaid, and the same punch typed in two time formats counts once.",
"req": {
"Purpose": [
[
"Give Saint Brigid's payroll team each nurse's weekly hours, overtime and pay from clock punches, and list every punch that cannot be paid as recorded",
"you",
"you"
]
],
"Users and access": [
[
"Payroll administrators, non-technical, on a laptop",
"you",
"you"
]
],
"Inputs": [
[
"A punch export of employee, clock-in, clock-out and hourly rate, with 24-hour and AM/PM times",
"seen",
"S1"
]
],
"Outputs": [
[
"weekly.csv per employee and workweek, exceptions.csv and report.html",
"you",
"you"
]
],
"Rules and methods": [
[
"Overtime is due for hours worked over 40 in a workweek, at not less than one and one-half times the regular rate",
"inferred",
"S1"
],
[
"The workweek is fixed: Sunday 00:00 to the next Sunday 00:00; a shift crossing that boundary is split between the two weeks; weeks are never averaged",
"you",
"you, decided in the ambiguity pass"
],
[
"With more than one rate in a week, the regular rate is total straight-time pay divided by total hours, and overtime adds half the regular rate for each overtime hour",
"you",
"you, decided in the ambiguity pass"
],
[
"A punch with no clock-out, an unreadable time, or a clock-out at or before the clock-in is reported and not paid; punches for the same employee starting at the same minute conflict and are not paid, unless they agree on end and rate, when they count once, whatever the time format; a shift starting before the employee's previous kept shift ends is reported as overlapping and not paid",
"you",
"you, tie rule decided after the sealed holdout found same-minute punches on 27 Dec 2026"
],
[
"Hours are counted in whole minutes; pay is rounded to the cent, half up, per week",
"you",
"you"
]
],
"What good looks like": [
[
"Given five 8-hour days and a 5-hour day at $20, it should pay 5 overtime hours, a $50.00 premium and $950.00 in total",
"you",
"you"
],
[
"Given a Saturday 22:00 to Sunday 06:00 shift, it should put 2 hours in one week and 6 in the next",
"you",
"you"
],
[
"Given the messy export, every week should match an independent reference",
"you",
"you"
]
],
"Data, AI and security": [
[
"Invented test data; no AI; nothing leaves the laptop",
"you",
"you"
]
],
"Deployment and support": [
[
"Runs on a laptop from the command line",
"you",
"you"
]
],
"Boundaries": [],
"Anything else": [],
"Open questions": [],
"Sources not used": [],
"Simplify": [
[
"Left out state daily-overtime rules, bonuses in the regular rate and meal-break deductions: federal weekly overtime only in this release",
"you",
"you"
]
]
},
"research": [
[
"C1",
"Covered nonexempt employees must receive overtime for hours worked over 40 in a workweek at not less than one and one-half times the regular rate",
"https://webapps.dol.gov/elaws/whd/flsa/otcalc/i2.asp",
"High",
"The overtime rule"
],
[
"C2",
"A workweek is a fixed, regularly recurring period of 168 hours that may begin on any day and hour; each workweek stands alone, with no averaging",
"https://www.dol.gov/agencies/whd/overtime",
"High",
"Workweek boundary and no averaging"
],
[
"C3",
"The regular rate is total pay for the workweek divided by total hours actually worked",
"https://www.dol.gov/whd/regs/compliance/whdfs23.htm",
"High",
"Two rates in one week"
]
],
"stories": [
[
"Weekly overtime",
"As a payroll administrator, I want each nurse's hours, overtime and pay per workweek.",
"Overtime is hours over 40 per workweek; two rates use the blended regular rate; no averaging across weeks."
],
[
"The workweek boundary",
"As a payroll administrator, I want shifts crossing Sunday midnight split correctly.",
"A Saturday 22:00 to Sunday 06:00 shift gives 2 hours and 6 hours."
],
[
"Bad punches",
"As a payroll administrator, I want unpayable punches listed, not guessed.",
"Missing and backwards clock-outs, unreadable times, overlaps and same-minute conflicts are reported; the same punch typed two ways counts once."
],
[
"Outputs",
"As the payroll lead, I want CSV and report outputs, and a rejected punch never changes another week.",
"weekly.csv, exceptions.csv and report.html are written; adding a rejected punch changes no figure."
]
],
"tests": [
"dol rule",
"week boundary",
"no averaging",
"two rates",
"messy matches reference",
"bad punches reported",
"pay adds up",
"rejected punches change nothing",
"outputs",
"same start"
],
"reviews": [
[
"challenge",
"improvement: state daily overtime (such as California's) is not covered"
],
[
"code",
"note: minutes are whole numbers and pay is Decimal, so rounding is exact and half up"
],
[
"design",
"note: the report shows overtime weeks only"
],
[
"engineering",
"note: reading, week splitting and pay are separate modules"
],
[
"product",
"note: unpayable punches are listed, never guessed"
],
[
"qa",
"note: nine acceptance tests, a sealed 20-export holdout, every line verified"
],
[
"security",
"note: reads one local file, writes one folder"
]
],
"ready": [
[
"All tests pass",
"unit and browser tests"
],
[
"All acceptance tests pass",
"release check"
],
[
"Every specification item is traced to a task and a test",
"traceability complete"
],
[
"Evals meet their thresholds, or the tool has no AI features",
"N/A: no AI features"
],
[
"The security scan is clean",
"release check"
],
[
"Static analysis (bandit) shows no medium or high findings",
"release check"
],
[
"Dependency audit (pip-audit) shows no known vulnerabilities",
"standard library only"
],
[
"Secrets are only in .env, and deploy/.env.example lists every setting",
"N/A: no secrets"
],
[
"Every run writes run records, with redaction",
"counts printed per run"
],
[
"Bad inputs give plain messages and are recorded",
"exceptions file"
],
[
"External calls have timeouts and retries",
"N/A: no external calls"
],
[
"Tested on the largest realistic input, with the time recorded",
"holdout and volume test"
],
[
"Stored data can be backed up and restored, or nothing is stored",
"N/A: nothing is stored"
],
[
"RUNBOOK.md and the product README are complete",
"README"
],
[
"The deployment package was started and checked on its target",
"run from a fresh folder after release"
],
[
"A support owner is named",
"the test owner"
],
[
"Data and AI approvals are recorded",
"N/A: invented data, no AI"
]
],
"replies": {
"G1": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision",
"G2": "Approved automatically (express mode): every condition held",
"G3": "Approved automatically (express mode): every condition held",
"G4": "Approved automatically (express mode): every condition held",
"G5": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision"
},
"files": {
"punches": "employee,clock_in,clock_out,rate\nN08201,2026-11-14 12:00,11/14/2026 08:00 PM,38.50\nN08204,11/07/2026 03:30 AM,2026-11-07 16:00,45.00\nN08206,11/05/2026 09:30 AM,11/05/2026 10:00 PM,52.75\nN08205,2026-11-12 22:00,2026-11-13 08:00,52.75\nN08202,2026-11-07 05:00,2026-11-07 09:00,41.25\nN08202,11/21/2026 04:00 AM,11/21/2026 05:00 AM,38.50\nN08208,11/03/2026 09:00 PM,11/04/2026 01:00 AM,52.75\nN08207,11/04/2026 05:00 PM,11/05/2026 05:00 AM,38.50\nN08208,11/06/2026 07:30 PM,2026-11-07 08:00,45.00\nN08202,2026-11-21 04:00,2026-11-21 05:00,38.50\nN08206,11/02/2026 09:30 AM,11/02/2026 09:30 PM,52.75\nN08204,11/02/2026 07:00 AM,11/02/2026 03:00 PM,41.25\nN08204,11/01/2026 07:00 AM,11/01/2026 05:00 PM,41.25\nN08207,11/12/2026 05:00 PM,2026-11-13 05:00,38.50\nN08203,2026-11-09 11:30,11/09/2026 11:30 PM,52.75\nN08208,2026-11-07 22:00,11/08/2026 10:30 AM,52.75\nN08201,2026-11-09 15:30,2026-11-10 04:00,38.50\nN08204,2026-11-10 04:00,11/10/2026 12:00 PM,41.25\nN08208,2026-11-01 19:00,,45.00\nN08203,11/14/2026 05:30 AM,2026-11-14 13:30,52.75\nN08201,2026-11-03 15:00,2026-11-04 03:00,38.50\nN08206,2026-11-06 12:00,11/06/2026 10:00 PM,41.25\nN08203,2026-11-03 15:00,2026-11-04 01:00,52.75\nN08203,11/05/2026 01:00 PM,,52.75\nN08202,11/08/2026 05:30 AM,2026-11-08 15:30,45.00\nN08207,2026-11-13 17:00,11/13/2026 04:00 PM,38.50\nN08204,11/13/2026 02:00 AM,11/13/2026 12:00 PM,41.25\nN08204,11/13/2026 02:00 AM,11/13/2026 12:00 PM,41.25\nN08208,2026-11-13 22:30,2026-11-14 10:30,45.00\nN08202,11/04/2026 05:00 AM,11/04/2026 05:00 PM,45.00\nN08202,2026-11-20 05:00,2026-11-20 06:00,52.75\nN08205,2026-11-11 02:00,2026-11-11 10:00,52.75\nN08203,2026-11-04 13:00,11/05/2026 01:00 AM,38.50\nN08202,2026-11-06 05:00,11/06/2026 01:00 PM,45.00\nN08203,2026-11-01 19:00,11/02/2026 03:00 AM,52.75\nN08207,11/01/2026 07:00 PM,2026-11-02 05:00,38.50\nN08207,2026-11-09 17:00,11/10/2026 05:00 AM,38.50\nN08206,2026-11-12 10:30,2026-11-12 22:30,52.75\nN08204,11/04/2026 03:00 AM,2026-11-04 15:30,41.25\nN08201,11/12/2026 04:00 PM,11/13/2026 12:00 AM,38.50\nN08205,11/03/2026 03:00 AM,11/03/2026 03:30 PM,52.75\nN08204,2026-11-08 04:00,,41.25\nN08201,2026-11-07 22:00,2026-11-08 06:00,41.25\nN08202,2026-11-20 05:00,2026-11-20 06:00,38.50\nN08205,2026-11-07 04:00,11/07/2026 04:00 PM,52.75\nN08206,2026-11-12 10:30,2026-11-12 22:30,52.75\nN08201,11/01/2026 07:00 PM,2026-11-02 03:00,38.50\nN08205,2026-11-14 20:00,2026-11-15 04:00,52.75\nN08205,2026-11-05 03:30,11/05/2026 04:00 PM,52.75\nN08206,11/09/2026 10:00 AM,2026-11-09 22:30,41.25\nN08201,2026-11-06 15:00,2026-11-07 03:30,41.25\nN08205,11/01/2026 07:00 AM,2026-11-01 15:00,52.75\nN08202,11/07/2026 03:00 AM,2026-11-07 15:30,41.25\nN08208,2026-11-03 19:00,2026-11-04 07:30,52.75\nN08203,2026-11-07 11:00,2026-11-07 23:30,38.50\nN08206,11/04/2026 09:30 AM,2026-11-04 21:30,41.25\nN08203,2026-11-11 11:30,11/11/2026 09:30 PM,52.75\nN08206,11/10/2026 12:30 PM,2026-11-10 22:30,52.75\nN08207,11/07/2026 05:00 PM,11/08/2026 05:00 AM,38.50\nN08204,11/12/2026 12:00 AM,2026-11-12 12:00,41.25\nN08204,11/06/2026 03:30 AM,2026-11-06 15:30,45.00\nN08206,11/01/2026 07:00 AM,2026-11-01 19:30,52.75\nN08202,11/09/2026 05:30 AM,2026-11-09 04:30,45.00\nN08202,2026-11-12 06:00,11/12/2026 06:30 PM,41.25\nN08202,2026-11-02 07:00,11/02/2026 05:00 PM,41.25\nN08204,11/06/2026 03:30 AM,2026-11-06 15:30,45.00\nN08208,2026-11-12 22:30,2026-11-13 10:30,52.75\nN08207,11/10/2026 05:00 PM,11/11/2026 05:00 AM,38.50\nN08208,2026-11-11 20:30,2026-11-12 08:30,45.00\nN08205,11/09/2026 04:00 AM,11/09/2026 02:00 PM,41.25\nN08202,2026-11-01 07:00,2026-11-01 19:00,45.00\nN08204,2026-11-14 00:00,2026-11-14 12:00,41.25\nN08203,2026-11-12 09:30,2026-11-12 17:30,38.50\nN08208,2026-11-10 22:30,2026-11-11 06:30,52.75\n"
}
},
{
"id": "kestrel-three-way-match",
"tool": "match",
"colour": "#ffc21a",
"shape": "cone",
"name": "Kestrel three-way match",
"team": "Accounts payable (manufacturing)",
"does": "Each invoice line checked against its purchase order line and goods receipt: price within 2 percent (inclusive, exact decimals), billed quantity held to the receipt across invoices, duplicates caught whatever their spacing, case or leading zeros, every reason listed.",
"evidence": "10 acceptance tests; 84 of 84 lines verified; sealed holdout 20 of 20; 300 fresh exports, 10,260 invoice lines, 0 mismatches; a month of 13,835 invoice lines in 0.2 seconds.",
"caught": "The report page's exception count was never tested; now it is.",
"req": {
"Purpose": [
[
"Approve supplier invoice lines that match their purchase order and goods receipt, and flag every exception with its reason, for Kestrel's accounts payable team",
"you",
"you"
]
],
"Users and access": [
[
"AP clerks and the AP lead, non-technical, on a laptop",
"you",
"you"
]
],
"Inputs": [
[
"pos.csv, receipts.csv and invoices.csv exported from the purchasing and AP systems, with amounts typed with dollar signs and commas",
"seen",
"S1, S2, S3"
]
],
"Outputs": [
[
"invoice_lines.csv with a status per invoice line, summary.csv with counts and the touchless rate, and report.html",
"you",
"you"
]
],
"Rules and methods": [
[
"Match each invoice line to its purchase order line and receipt, line by line, never on totals",
"inferred",
"S1"
],
[
"A unit price within 2 percent of the purchase order price, inclusive, passes; the check uses exact decimals",
"you",
"you, decided in the ambiguity pass"
],
[
"Billed quantity accumulates across invoices for a purchase order line; the line that takes billed quantity above the received quantity is flagged; only approved lines count as billed",
"you",
"you, decided in the ambiguity pass"
],
[
"An invoice line with the same vendor, invoice number, purchase order and line as an earlier one is a duplicate and is never paid; vendor names ignore case and spacing, and invoice numbers ignore punctuation, case and leading zeros",
"you",
"you, decided in the ambiguity pass"
],
[
"A line can fail for several reasons, and every reason is listed",
"you",
"you, decided in the ambiguity pass"
],
[
"A rejected invoice line never changes another line's status",
"you",
"you"
]
],
"What good looks like": [
[
"Given an invoice at exactly 2 percent above the purchase order price, it should approve it; at 2.01 percent it should flag a price variance",
"you",
"you"
],
[
"Given two invoices that each fit the receipt but together exceed it, it should flag the second",
"you",
"you"
],
[
"Given the messy exports, every status should match an independent reference",
"you",
"you"
]
],
"Data, AI and security": [
[
"Invented test data; no AI; nothing leaves the laptop",
"you",
"you"
]
],
"Deployment and support": [
[
"Runs on a laptop from the command line",
"you",
"you"
]
],
"Boundaries": [],
"Anything else": [],
"Open questions": [],
"Sources not used": [],
"Simplify": [
[
"Left out four-way matching with inspection results and currency conversion: Kestrel's exports are single-currency with no inspection data",
"you",
"you"
]
]
},
"research": [
[
"C1",
"Three-way matching compares invoice net unit price with the purchase order line within a tolerance, and flags a quantity matching error when invoice quantity differs from the product receipt",
"https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching",
"High",
"Line-level price and quantity checks"
],
[
"C2",
"Match line by line, not on the total, or two errors can cancel each other out",
"https://www.jaggaer.com/blog/invoice-matching-software",
"Medium",
"No total-level matching"
],
[
"C3",
"Most organisations accept a variance threshold such as plus or minus 2 percent",
"https://www.procurify.com/?p=5589",
"Medium",
"The 2 percent tolerance"
],
[
"C4",
"APQC: touchless processing under 40 percent for manual performers, 60 to 80 percent for automated; invoice error rate about 2 percent manual, under 0.5 percent automated",
"https://business.amazon.com/en/blog/accounts-payable-process",
"Medium",
"The value case"
]
],
"stories": [
[
"Line matching",
"As an AP clerk, I want each invoice line checked against its purchase order line and receipt.",
"Prices within 2 percent pass, inclusive; unknown lines and missing receipts are flagged; every reason is listed."
],
[
"Duplicates",
"As the AP lead, I want the same invoice entered twice never paid twice.",
"Variants of the same invoice number from the same vendor are caught."
],
[
"Cumulative quantity",
"As an AP clerk, I want billing across several invoices held to what was received.",
"The invoice line that takes billed quantity above the receipt is flagged."
],
[
"Outputs",
"As the AP lead, I want statuses, a summary with the touchless rate, and a report page.",
"invoice_lines.csv, summary.csv and report.html are written; a rejected line changes no other status."
]
],
"tests": [
"clean match",
"two percent boundary",
"cumulative quantity",
"duplicates",
"messy matches reference",
"unknown and unreceived",
"every reason listed",
"rejected lines change nothing",
"outputs"
],
"reviews": [
[
"challenge",
"improvement: vendor-specific tolerances are common in practice and not yet supported"
],
[
"code",
"note: money is Decimal throughout, so the 2 percent boundary is exact"
],
[
"design",
"note: the report lists exceptions only"
],
[
"engineering",
"note: matching logic is separate from file reading and output"
],
[
"product",
"note: every exception names its reason"
],
[
"qa",
"note: nine acceptance tests, a sealed 20-export holdout, every line verified"
],
[
"security",
"note: reads three local files, writes one folder"
]
],
"ready": [
[
"All tests pass",
"unit and browser tests"
],
[
"All acceptance tests pass",
"release check"
],
[
"Every specification item is traced to a task and a test",
"traceability complete"
],
[
"Evals meet their thresholds, or the tool has no AI features",
"N/A: no AI features"
],
[
"The security scan is clean",
"release check"
],
[
"Static analysis (bandit) shows no medium or high findings",
"release check"
],
[
"Dependency audit (pip-audit) shows no known vulnerabilities",
"standard library only"
],
[
"Secrets are only in .env, and deploy/.env.example lists every setting",
"N/A: no secrets"
],
[
"Every run writes run records, with redaction",
"counts printed per run"
],
[
"Bad inputs give plain messages and are recorded",
"exceptions file"
],
[
"External calls have timeouts and retries",
"N/A: no external calls"
],
[
"Tested on the largest realistic input, with the time recorded",
"holdout and volume test"
],
[
"Stored data can be backed up and restored, or nothing is stored",
"N/A: nothing is stored"
],
[
"RUNBOOK.md and the product README are complete",
"README"
],
[
"The deployment package was started and checked on its target",
"run from a fresh folder after release"
],
[
"A support owner is named",
"the test owner"
],
[
"Data and AI approvals are recorded",
"N/A: invented data, no AI"
]
],
"replies": {
"G1": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision",
"G2": "Approved automatically (express mode): every condition held",
"G3": "Approved automatically (express mode): every condition held",
"G4": "Approved automatically (express mode): every condition held",
"G5": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision"
},
"files": {
"invoices": "vendor,invoice_no,po,line,qty,unit_price\nBolt & Nut Co,INV-0052,PO-02805,2,50,12.00\nAcme Steel,INV-0122,PO-02812,2,250,$12.00\nCobalt Supply,INV-0091,PO-02809,1,10,12.00\nAcme Steel,INV-0123A,PO-02812,3,30,99.99\nBolt & Nut Co,INV-0031,PO-02803,1,10,1250.00\nAcme Steel,INV-0012,PO-02801,2,100,101.99\nBolt & Nut Co,INV-0032,PO-02803,2,250,99.99\nAcme Steel,INV-0081B,PO-02808,1,30,1250.00\nAcme Steel,INV-9998,PO-02801,99,5,10.00\nAcme Steel,INV-0121,PO-02812,1,250,\"$1,250.00\"\nCobalt Supply,INV-0112A,PO-02811,2,150,\"$1,250.00\"\nCobalt Supply,INV-0112B,PO-02811,2,150,\"$1,250.00\"\nAcme Steel,INV-0082,PO-02808,2,125,1250.00\nBolt & Nut Co,INV-0101,PO-02810,1,250,$12.00\nBolt & Nut Co,INV-0051,PO-02805,1,50,$99.99\nCOBALT SUPPLY ,inv 00071,PO-02807,1,50,$4.50\nCobalt Supply,INV-0111,PO-02811,1,100,4.50\nACME STEEL ,inv 00122,PO-02812,2,250,12.00\nBolt & Nut Co,INV-0041B,PO-02804,1,60,$99.99\nCobalt Supply,INV-0071,PO-02807,1,50,$4.50\nAcme Steel,INV-0011,PO-02801,1,100,4.73\nBolt & Nut Co,INV-0042,PO-02804,2,5,99.99\nBolt & Nut Co,INV-0043,PO-02804,3,250,$4.50\nAcme Steel,INV-0123B,PO-02812,3,30,99.99\nAcme Steel,INV-0061,PO-02806,1,10,104.99\nBolt & Nut Co,INV-0041A,PO-02804,1,60,$99.99\nCobalt Supply,INV-0021,PO-02802,1,250,12.00\nCobalt Supply,INV-0022,PO-02802,2,50,1275.00\nAcme Steel,INV-0081A,PO-02808,1,30,1250.00\nAcme Steel,INV-9999,PO-NOPE,1,5,10.00\n",
"pos": "po,line,vendor,qty,unit_price\nPO-02801,1,Acme Steel,100,$4.50\nPO-02801,2,Acme Steel,100,$99.99\nPO-02802,1,Cobalt Supply,250,12.00\nPO-02802,2,Cobalt Supply,50,\"$1,250.00\"\nPO-02803,1,Bolt & Nut Co,10,1250.00\nPO-02803,2,Bolt & Nut Co,250,99.99\nPO-02804,1,Bolt & Nut Co,100,$99.99\nPO-02804,2,Bolt & Nut Co,10,$99.99\nPO-02804,3,Bolt & Nut Co,250,4.50\nPO-02805,1,Bolt & Nut Co,50,99.99\nPO-02805,2,Bolt & Nut Co,50,$12.00\nPO-02806,1,Acme Steel,10,$99.99\nPO-02807,1,Cobalt Supply,50,4.50\nPO-02808,1,Acme Steel,50,\"$1,250.00\"\nPO-02808,2,Acme Steel,250,1250.00\nPO-02809,1,Cobalt Supply,10,$12.00\nPO-02810,1,Bolt & Nut Co,250,$12.00\nPO-02811,1,Cobalt Supply,100,4.50\nPO-02811,2,Cobalt Supply,250,1250.00\nPO-02812,1,Acme Steel,250,\"$1,250.00\"\nPO-02812,2,Acme Steel,250,12.00\nPO-02812,3,Acme Steel,50,$99.99\n",
"receipts": "po,line,qty_received\nPO-02801,1,100\nPO-02802,1,250\nPO-02802,2,50\nPO-02803,1,10\nPO-02803,2,250\nPO-02804,1,100\nPO-02804,2,5\nPO-02804,3,250\nPO-02805,1,50\nPO-02806,1,10\nPO-02807,1,50\nPO-02808,1,50\nPO-02808,2,125\nPO-02809,1,10\nPO-02810,1,250\nPO-02811,1,100\nPO-02811,2,250\nPO-02812,1,250\nPO-02812,2,250\nPO-02812,3,50\n"
}
},
{
"id": "northline-response-sla",
"tool": "sla",
"colour": "#12924f",
"shape": "tube",
"name": "Northline response SLA",
"team": "Customer service (telecoms)",
"does": "First-response time in business hours (Monday to Friday, 9 to 5, holidays skipped) against each priority's target, with breach rates by priority; the reference counts minute by minute, a different method from the tool's day segments.",
"evidence": "11 acceptance tests; 97 of 97 lines verified; sealed holdout 20 of 20; 100 fresh exports, 3,746 tickets, 0 mismatches; a month of 18,842 tickets in 0.6 seconds, 300 of them re-counted minute by minute with 0 differences.",
"caught": "Gate 2 refused research resting only on hand-checked cases, so the business-hours rule is now sourced from Atlassian's documentation; a holiday missing from the holiday file would have gone unnoticed by the unit tests.",
"req": {
"Purpose": [
[
"Give Northline's customer service leads each ticket's first-response time in business hours and whether it met its target, with breach rates by priority",
"you",
"you"
]
],
"Users and access": [
[
"Service desk team leads, non-technical, on a laptop",
"you",
"you"
]
],
"Inputs": [
[
"A ticket export of ticket, priority, created and first response times, with two timestamp formats, and a holiday list",
"seen",
"S1, S2"
]
],
"Outputs": [
[
"tickets_out.csv per ticket, summary.csv per priority, exceptions.csv and report.html",
"you",
"you"
]
],
"Rules and methods": [
[
"Business hours are Monday to Friday, 09:00 to 17:00, excluding listed holidays; response time counts only business minutes",
"you",
"you, decided in the ambiguity pass"
],
[
"Targets are 60 business minutes for P1, 240 for P2 and 480 for P3; exactly on target is met",
"you",
"you, decided in the ambiguity pass"
],
[
"A ticket raised outside business hours starts counting at the next opening; an unanswered ticket is measured to the as-of time given when the tool runs",
"you",
"you, decided in the ambiguity pass"
],
[
"Priorities ignore case and spaces; an unknown priority, an unreadable time or a response before creation is reported; the same ticket with different details is a conflict and all its rows are reported; identical rows count once",
"you",
"you, decided in the ambiguity pass"
]
],
"What good looks like": [
[
"Given a P1 raised Friday 16:30 and answered Monday 09:30, it should give 60 business minutes, met",
"you",
"you"
],
[
"Given a P2 answered 241 business minutes after creation, it should report a breach",
"you",
"you"
],
[
"Given the messy export, every ticket should match an independent minute-by-minute reference",
"you",
"you"
]
],
"Data, AI and security": [
[
"Invented test data; no AI; nothing leaves the laptop",
"you",
"you"
]
],
"Deployment and support": [
[
"Runs on a laptop from the command line",
"you",
"you"
]
],
"Boundaries": [],
"Anything else": [],
"Open questions": [],
"Sources not used": [],
"Simplify": [
[
"Left out time zones, resolution targets and paused clocks while waiting on the customer: first response in one time zone only",
"you",
"you"
]
]
},
"research": [
[
"C1",
"Hand-checked business-minute cases: Friday 16:30 to Monday 09:30 is 60; Wednesday 15:00 to Friday 10:00 over a holiday is 180; Saturday 11:00 to Monday 09:15 is 15",
"internal: hand-checked cases",
"High",
"Frozen acceptance tests"
],
[
"C2",
"Jira Service Management: an SLA linked to a calendar measures time only when the team is available; calendars hold working hours and holidays, and a sample calendar tracks 9 a.m. to 5 p.m., Monday to Friday",
"https://confluence.atlassian.com/servicemanagementserver102/create-and-edit-sla-calendars-1473874082.html",
"High",
"Business-hours clock with holidays"
]
],
"stories": [
[
"Business minutes",
"As a service desk lead, I want response times counted only in business hours.",
"Nights, weekends and holidays are skipped; tickets raised outside hours start at the next opening."
],
[
"Targets and breaches",
"As a service desk lead, I want each ticket marked met or breached against its priority's target.",
"Exactly on target is met; one minute over is breached; unanswered tickets are measured to the as-of time."
],
[
"Bad rows",
"As a service desk lead, I want unusable rows listed, not guessed.",
"Unknown priorities, unreadable times, responses before creation and conflicting tickets are reported; identical rows count once."
],
[
"Outputs",
"As the service manager, I want ticket, summary and report outputs, and a rejected row never changes another ticket.",
"tickets_out.csv, summary.csv, exceptions.csv and report.html are written; adding a rejected row changes nothing."
]
],
"tests": [
"weekend",
"holiday",
"outside hours",
"target boundary",
"messy matches reference",
"bad rows reported",
"open tickets",
"rejected rows change nothing",
"summary adds up"
],
"reviews": [
[
"challenge",
"improvement: paused clocks while waiting on the customer are common in service desks and not yet supported"
],
[
"code",
"note: day-segment counting is checked against a minute-by-minute reference built differently"
],
[
"design",
"note: the report is a one-table summary"
],
[
"engineering",
"note: the business clock is separate from judging and output"
],
[
"product",
"note: breach rates per priority, with the as-of time stated"
],
[
"qa",
"note: nine acceptance tests, a sealed 20-export holdout, every line verified"
],
[
"security",
"note: reads two local files, writes one folder"
]
],
"ready": [
[
"All tests pass",
"unit and browser tests"
],
[
"All acceptance tests pass",
"release check"
],
[
"Every specification item is traced to a task and a test",
"traceability complete"
],
[
"Evals meet their thresholds, or the tool has no AI features",
"N/A: no AI features"
],
[
"The security scan is clean",
"release check"
],
[
"Static analysis (bandit) shows no medium or high findings",
"release check"
],
[
"Dependency audit (pip-audit) shows no known vulnerabilities",
"standard library only"
],
[
"Secrets are only in .env, and deploy/.env.example lists every setting",
"N/A: no secrets"
],
[
"Every run writes run records, with redaction",
"counts printed per run"
],
[
"Bad inputs give plain messages and are recorded",
"exceptions file"
],
[
"External calls have timeouts and retries",
"N/A: no external calls"
],
[
"Tested on the largest realistic input, with the time recorded",
"holdout and volume test"
],
[
"Stored data can be backed up and restored, or nothing is stored",
"N/A: nothing is stored"
],
[
"RUNBOOK.md and the product README are complete",
"README"
],
[
"The deployment package was started and checked on its target",
"run from a fresh folder after release"
],
[
"A support owner is named",
"the test owner"
],
[
"Data and AI approvals are recorded",
"N/A: invented data, no AI"
]
],
"replies": {
"G1": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision",
"G2": "Approved automatically (express mode): every condition held",
"G3": "Approved automatically (express mode): every condition held",
"G4": "Approved automatically (express mode): every condition held",
"G5": "TEST APPROVAL by Claude for the enterprise-tools round; not the owner's decision"
},
"files": {
"holidays": "date\n2026-11-26\n2026-12-25\n",
"tickets": "ticket,priority,created,first_response\nT154023,P2,2026-11-16T14:33,2026-11-16 15:33\nT154902,P2,2026-11-25 15:00,2026-11-27 10:00\nT154022,P3,2026-11-24 06:22,2026-11-24 07:07\nT154007,p2 ,2026-11-16 03:01,2026-11-16 03:06\nT154030,P1,2026-11-20T14:32,2026-11-22T16:32\nT154032,P2,2026-11-22 05:00,2026-11-22T06:30\nT154009,P3,2026-11-22T13:08,2026-11-24 15:08\nT154005,p2 ,2026-11-24 22:07,2026-11-24 23:07\nT154036,p2 ,2026-11-28 11:29,2026-11-28 12:14\nT154027,P9,2026-11-22 02:25,2026-11-22 02:55\nT154038,P9,2026-11-22 17:26,2026-11-22 17:56\nT154006,p2 ,2026-11-18T19:58,2026-11-18T21:28\nT154032,P2,2026-11-22 05:00,2026-11-22T06:30\nT154011,p2 ,2026-11-20 08:40,2026-11-22 10:40\nT154010,P1,2026-11-25 20:01,2026-11-26 06:01\nT154037,P3,2026-11-18 21:58,2026-11-20 23:58\nT154040,p2 ,2026-11-29T00:50,2026-11-29T01:50\nT154026,P3,2026-11-26 12:34,\nT154020,P2,2026-11-29 22:04,2026-11-30T02:05\nT154033,P1,2026-11-16T14:19,\nT154017,P2,2026-11-23 14:45,2026-11-23 18:46\nT154901,P1,2026-11-20 16:30,2026-11-23 09:30\nT154019,P3,2026-11-18 06:09,2026-11-20 08:09\nT154024,p2 ,2026-11-23T21:48,2026-11-23 23:18\nT154031,P3,2026-11-28T10:20,2026-11-28 11:21\nT154016,P1,2026-11-18T07:37,2026-11-18 17:37\nT154002,P3,2026-11-22T03:11,2026-11-22 07:11\nT154028,P1,2026-11-17 09:53,2026-11-17 09:23\nT154001,P3,2026-11-16 20:15,2026-11-18 22:15\nT154035,p2 ,2026-11-25 14:29,2026-11-25T18:19\nT154025,P3,2026-11-28 18:37,2026-11-28 19:38\nT154039,P3,2026-11-28T23:51,2026-11-29 00:36\nT154003,P3,2026-11-29 09:27,2026-11-29T10:28\nT154015,P2,2026-11-26 22:14,2026-11-26 22:19\nT154006,p2 ,2026-11-18T19:58,2026-11-18 21:33\nT154004,P2,2026-11-24T22:05,2026-11-25 01:55\nT154029,P1,2026-11-25 01:48,2026-11-25T05:49\nT154034,P3,2026-11-25 20:14,2026-11-26 00:15\nT154008,P1,2026-11-23T22:40,2026-11-23 23:41\nT154012,P3,2026-11-24T02:03,2026-11-24T05:53\nT154014,p2 ,2026-11-19 20:38,2026-11-19 22:13\nT154018,P3,2026-11-21T11:41,2026-11-21 15:42\nT154013,P3,2026-11-18 20:28,2026-11-19 00:29\nT154024,p2 ,2026-11-23 21:48,2026-11-23 23:23\nT154014,p2 ,2026-11-19 20:38,2026-11-19T22:08\nT154021,P1,2026-11-26 20:40,2026-11-27 00:41\n"
}
},
{
"id": "harbour-lane-loans",
"tool": "loans",
"colour": "#ff7a1a",
"shape": "ball",
"name": "Harbour Lane loan calculator",
"team": "Finance (lending)",
"does": "Monthly payments and amortisation schedules from a lender's export, with optional extra monthly payments; independent reference numpy-financial 1.0.0, which reproduces 1,854.02 a month for 200,000 at 7.5 percent over 15 years.",
"evidence": "17 acceptance tests; 107 of 107 lines verified; 200 fresh exports with extra payments (8,800 figures) and 200 without, 0 mismatches; 100 injected bad rows changed no figure.",
"caught": "An unquoted comma in an amount crashed the reader (now reported as malformed); a unit test that could not fail; a false claim about one-month terms; and a flaw in the verifier itself, where one written reason could hide a real gap (fixed in engine 3.9.1). The extra-payments change went through drift and a fresh Gate 3.",
"req": {
"Purpose": [
[
"Give Harbour Lane's lending team each loan's monthly payment, full schedule, final payment and total interest from a messy loan export",
"you",
"you"
]
],
"Users and access": [
[
"Lending analysts, non-technical, on a laptop",
"you",
"you"
]
],
"Inputs": [
[
"A loan export with loan id, principal, annual rate and years, typed by hand: dollar signs, commas, rates with and without percent signs",
"seen",
"S1"
]
],
"Outputs": [
[
"summary.csv per loan (monthly payment, number of payments, final payment, total interest), schedule.csv month by month, exceptions.csv and report.html",
"you",
"you"
]
],
"Rules and methods": [
[
"The monthly payment is the standard annuity payment, rounded to cents; at zero interest it is principal divided by months",
"inferred",
"S1"
],
[
"Each month's interest is the balance times the monthly rate, rounded to cents; the final payment absorbs rounding so the balance ends at exactly zero",
"you",
"you"
],
[
"Rates need a percent sign or a value of 1 or more; a value under 1 without a percent sign is ambiguous, reported and skipped; rates over 100 percent are reported as implausible",
"you",
"you, decided in the ambiguity pass"
],
[
"The term in years must come to whole months; principal and term must be positive; text that is not a number is reported",
"you",
"you, decided in the ambiguity pass"
],
[
"Exact duplicate rows count once; the same loan id with different values is a conflict, and every row of that id is reported and skipped",
"you",
"you, decided in the ambiguity pass"
],
[
"A rejected row never changes any other loan's figures",
"you",
"you"
],
[
"An optional extra_monthly column adds that amount to the principal each month, shortening the loan; blank or 0 means none; a negative or unreadable extra is reported and the loan skipped",
"you",
"you, change request after release 1 on 27 Dec 2026"
],
[
"A row with the wrong number of fields, such as an amount with an unquoted comma, is reported as malformed and skipped, never guessed",
"you",
"you, found by the first test run on 27 Dec 2026"
]
],
"What good looks like": [
[
"Given the published example of 200,000 at 7.5 percent over 15 years, it should give a monthly payment of 1,854.02",
"inferred",
"S1"
],
[
"Given 12,000 at 0 percent over 1 year, it should give 1,000.00 a month and no interest",
"you",
"you"
],
[
"Given the messy export, every loan's figures should match an independent reference built on numpy-financial",
"you",
"you"
]
],
"Data, AI and security": [
[
"Invented test data; no AI; nothing leaves the laptop",
"you",
"you"
]
],
"Deployment and support": [
[
"Runs on a laptop from the command line",
"you",
"you"
]
],
"Boundaries": [],
"Anything else": [],
"Open questions": [],
"Sources not used": [],
"Simplify": [
[
"Left out variable rates and fees: Harbour Lane's export has fixed-rate loans only",
"you",
"you"
]
]
},
"research": [
[
"C1",
"numpy-financial's pmt solves the annuity equation, with principal divided by periods at zero rate; 200,000 at 7.5 percent over 15 years gives 1,854.02 a month",
"https://numpy.org/numpy-financial/latest/pmt.html",
"High",
"The payment formula and the first acceptance test"
],
[
"C2",
"A 1-year 2,500 loan at 8.24 percent: the first month's interest is 17.17 and its principal 200.58",
"https://numpy.org/numpy-financial/latest/ipmt.html",
"High",
"The schedule's first-month test"
]
],
"stories": [
[
"Payments and schedules",
"As a lending analyst, I want each loan's payment, schedule, final payment and total interest.",
"The published examples match; zero-interest loans pay principal over months; every schedule ends at exactly zero."
],
[
"Reading messy exports",
"As a lending analyst, I want amounts and rates read the way people type them.",
"Dollar signs, commas and percent signs are read; ambiguous, implausible and invalid values are reported, not guessed; a row split by an unquoted comma is reported as malformed."
],
[
"Exceptions",
"As a lending analyst, I want every rejected row named, and no rejected row to change another loan.",
"Every planted problem appears in exceptions.csv, and adding a rejected row changes no figure."
],
[
"Outputs",
"As a lending analyst, I want CSV files and a report page.",
"summary.csv, schedule.csv, exceptions.csv and report.html are written."
],
[
"Extra monthly payments",
"As a lending analyst, I want optional extra monthly payments to shorten a loan.",
"With 200 extra a month, a 250,000 loan at 6.5 percent over 30 years matches the reference's payments, final payment and total interest; loans without extras are unchanged."
]
],
"tests": [
"published example",
"final payment",
"zero interest",
"first month",
"messy matches reference",
"every problem reported",
"schedules end at zero",
"rejected rows change nothing",
"outputs",
"unquoted comma",
"extra payments"
],
"reviews": [
[
"challenge",
"improvement: extra monthly payments are a common request and are not yet supported"
],
[
"code",
"defect: an unquoted comma crashed the reader; fixed and covered by a frozen test"
],
[
"design",
"note: the report is a plain static page"
],
[
"engineering",
"note: reading, calculation and output are separate modules"
],
[
"product",
"note: every figure matches numpy-financial and the published examples"
],
[
"qa",
"note: 14 acceptance tests, a sealed 20-export holdout, every line verified"
],
[
"security",
"note: reads one local file, writes one folder"
]
],
"ready": [
[
"All tests pass",
"unit and browser tests"
],
[
"All acceptance tests pass",
"14 of 14"
],
[
"Every specification item is traced to a task and a test",
"traceability complete"
],
[
"Evals meet their thresholds, or the tool has no AI features",
"N/A: no AI features"
],
[
"The security scan is clean",
"release check"
],
[
"Static analysis (bandit) shows no medium or high findings",
"release check"
],
[
"Dependency audit (pip-audit) shows no known vulnerabilities",
"standard library only"
],
[
"Secrets are only in .env, and deploy/.env.example lists every setting",
"N/A: no secrets"
],
[
"Every run writes run records, with redaction",
"counts printed per run"
],
[
"Bad inputs give plain messages and are recorded",
"exceptions.csv"
],
[
"External calls have timeouts and retries",
"N/A: no external calls"
],
[
"Tested on the largest realistic input, with the time recorded",
"holdout of 20 exports"
],
[
"Stored data can be backed up and restored, or nothing is stored",
"N/A: nothing is stored"
],
[
"RUNBOOK.md and the product README are complete",
"README"
],
[
"The deployment package was started and checked on its target",
"run from a fresh folder after release"
],
[
"A support owner is named",
"the test owner"
],
[
"Data and AI approvals are recorded",
"N/A: invented data, no AI"
]
],
"replies": {
"G1": "TEST APPROVAL by Claude for the finance build; not the owner's decision",
"G2": "Approved automatically (express mode): every condition held",
"G3": "Approved automatically (express mode): every condition held",
"G4": "Approved automatically (express mode): every condition held",
"G5": "TEST APPROVAL by Claude for release 2 with extra payments; not the owner's decision"
},
"files": {
"loans": "loan_id,principal,annual_rate,years\nBAD-AMB,10000,0.065,5\nHL9001-01,5000,6.5,15\nBAD-HIGH,10000,120%,5\nHL9001-04,\"12,000.00\",9.99,30\nBAD-TXT,ten thousand,5%,5\nHL9001-06,\"250,000.00\",7.5,2.5\nBAD-NEG,-5000,5%,5\nHL9001-08,\"12,000.00\",0%,30\nBAD-YRS,10000,5%,0\nHL9001-07,\"250,000.00\",0,30\nHL9001-02,\"640,000.00\",9.99,1\nHL9001-05,12000,3.25,30\nHL9001-03,\"640,000.00\",6.5%,15\nHL9001-01,99999,6.5,15\nBAD-MON,10000,5%,2.33\nHL9001-09,\"640,000.00\",6.5%,1\nHL9001-08,\"12,000.00\",0%,30\nHL9001-12,12000,7.5%,1\nHL9001-10,85000,6.5,15\nHL9001-11,\"$250,000\",0%,15\n"
}
},
{
"id": "ridgeline-earned-value",
"tool": "evm",
"colour": "#ffffff",
"shape": "arch",
"name": "Ridgeline earned value",
"team": "Capital projects (project controls)",
"does": "Each work package's cost and schedule variances, CPI and SPI, estimate at completion and TCPI, plus a project row from summed values, never averaged indices; formulas from the DOE EVMS Gold Card and PMI's worked example (CPI 0.800, SPI 0.900, EAC 125,000).",
"evidence": "14 acceptance tests; 108 of 108 lines verified; sealed holdout 20 of 20; 300 fresh exports, 24,000 figures, 0 mismatches; the project cost index recomputed from package rows without the reference, 0 of 300 inconsistent; 300 injected rejected rows changed nothing.",
"caught": "The tool and the reference both compared periods as typed text, so 2026-03 and 03/2026 for the same package hid a conflict; a frozen test's expected value worked out by hand was wrong (0.501 against 0.500); test data too symmetric to catch a swapped total; a requirement with a misplaced source label stopped Gate 1.",
"req": {
"Purpose": [
[
"Give Ridgeline Transmission each work package's earned-value status and forecast, and the project roll-up, from a messy monthly export",
"you",
"you"
]
],
"Users and access": [
[
"Project controls analysts, non-technical, on a laptop",
"you",
"you"
]
],
"Inputs": [
[
"An export of package, period, budget at completion, planned value, earned value and actual cost, cumulative, with a unit column; typed by hand",
"seen",
"S1"
]
],
"Outputs": [
[
"metrics.csv per package and a PROJECT roll-up row, exceptions.csv and report.html",
"you",
"you"
]
],
"Rules and methods": [
[
"CV = EV - AC; SV = EV - PV; CPI = EV / AC; SPI = EV / PV; EAC = BAC / CPI; ETC = EAC - AC; VAC = BAC - EAC; TCPI = (BAC - EV) / (BAC - AC)",
"inferred",
"S1"
],
[
"With no actual cost, CPI, EAC, ETC and VAC are reported as n/a, never infinity; with no planned value, SPI is n/a; with BAC equal to AC, TCPI is n/a",
"you",
"you, decided in the ambiguity pass"
],
[
"Each package uses its latest period; periods are read as YYYY-MM or MM/YYYY, anything else is reported",
"you",
"you, decided in the ambiguity pass"
],
[
"A unit of k multiplies amounts by 1,000; accounting negatives like (1,200) are read as negative; any negative amount, a budget of zero or less, or earned value above budget is reported and the row skipped",
"you",
"you, decided in the ambiguity pass"
],
[
"Periods are compared as months whatever their format, so 2026-03 and 03/2026 are the same period; the same package and month with different values is a conflict, and all its rows are skipped; with the same values it counts once",
"you",
"you, clarified after the verifier exposed format-split conflicts on 27 Dec 2026"
],
[
"An amount with an unmatched bracket is reported as invalid",
"you",
"you"
],
[
"The PROJECT row sums budget, planned value, earned value and actual cost across packages, then applies the formulas: it never averages the packages' indices",
"you",
"you"
],
[
"A package or the project is at risk when CPI or SPI is below 0.90; money is shown to 2 decimals and indices to 3",
"you",
"you"
]
],
"What good looks like": [
[
"Given PMI's worked example (BAC 100,000, PV 40,000, EV 36,000, AC 45,000), it should give CV -9,000, SV -4,000, CPI 0.800, SPI 0.900 and EAC 125,000",
"inferred",
"S1"
],
[
"Given a package with no cost yet, it should report CPI and EAC as n/a",
"you",
"you"
],
[
"Given the messy export, every figure should match an independent reference",
"you",
"you"
]
],
"Data, AI and security": [
[
"Invented test data; no AI; nothing leaves the laptop",
"you",
"you"
]
],
"Deployment and support": [
[
"Runs on a laptop from the command line",
"you",
"you"
]
],
"Boundaries": [],
"Anything else": [],
"Open questions": [],
"Sources not used": [],
"Simplify": [
[
"Left out other EAC methods (composite, bottom-up): one method, stated, is clearer for a first release",
"you",
"you"
]
]
},
"research": [
[
"C1",
"DOE EVMS Gold Card: CV = EV - AC, SV = EV - PV, CPI = EV / AC, SPI = EV / PV, EAC by CPI = ACcum + work remaining / CPIcum, VAC = BAC - EAC",
"https://www.energy.gov/sites/default/files/2019/03/f60/DOE%20EVMS%20Gold%20Card%2020190308.pdf",
"High",
"The formulas"
],
[
"C2",
"PMI worked example: SV -4,000, CV -9,000, SPI 0.90, CPI 0.80, EAC = 100,000 / 0.80 = 125,000; TCPI = (BAC - EV) / (BAC - AC)",
"https://www.pmi.org/blog/earned-value-management",
"Medium",
"The first acceptance test"
]
],
"stories": [
[
"Package metrics",
"As a controls analyst, I want each package's variances, indices and forecasts.",
"PMI's worked example matches; packages with no cost show n/a, never infinity."
],
[
"Reading messy exports",
"As a controls analyst, I want amounts, units and periods read as people type them.",
"Dollar signs, commas, thousands and accounting negatives are read; the latest period is used; the same month typed two ways is one period, a conflict if its values differ; bad values are reported."
],
[
"The project roll-up",
"As a controls analyst, I want the project's position from summed values, not averaged indices.",
"The PROJECT row's CPI equals total EV divided by total AC."
],
[
"Exceptions and outputs",
"As a controls analyst, I want every rejected row named, no rejected row to change a figure, and CSV and report outputs.",
"Every planted problem is reported; adding a rejected row changes nothing; metrics.csv, exceptions.csv and report.html are written."
]
],
"tests": [
"pmi example",
"no cost yet",
"units and formats",
"rollup by sums",
"messy matches reference",
"every problem reported",
"variances add up",
"rejected rows change nothing",
"outputs",
"same month two formats"
],
"reviews": [
[
"challenge",
"improvement: only the CPI-based EAC is offered; composite and bottom-up EACs are common alternatives"
],
[
"code",
"defect: periods were compared as typed text, hiding conflicts between 2026-03 and 03/2026; fixed in tool and reference"
],
[
"design",
"note: the report is a plain static page"
],
[
"engineering",
"note: reading, formulas and output are separate modules"
],
[
"product",
"note: PMI's worked example reproduced exactly"
],
[
"qa",
"note: 14 acceptance tests, a sealed 20-export holdout, every line verified"
],
[
"security",
"note: reads one local file, writes one folder"
]
],
"ready": [
[
"All tests pass",
"unit and browser tests"
],
[
"All acceptance tests pass",
"14 of 14"
],
[
"Every specification item is traced to a task and a test",
"traceability complete"
],
[
"Evals meet their thresholds, or the tool has no AI features",
"N/A: no AI features"
],
[
"The security scan is clean",
"release check"
],
[
"Static analysis (bandit) shows no medium or high findings",
"release check"
],
[
"Dependency audit (pip-audit) shows no known vulnerabilities",
"standard library only"
],
[
"Secrets are only in .env, and deploy/.env.example lists every setting",
"N/A: no secrets"
],
[
"Every run writes run records, with redaction",
"counts printed per run"
],
[
"Bad inputs give plain messages and are recorded",
"exceptions.csv in file order"
],
[
"External calls have timeouts and retries",
"N/A: no external calls"
],
[
"Tested on the largest realistic input, with the time recorded",
"holdout of 20 exports"
],
[
"Stored data can be backed up and restored, or nothing is stored",
"N/A: nothing is stored"
],
[
"RUNBOOK.md and the product README are complete",
"README"
],
[
"The deployment package was started and checked on its target",
"run from a fresh folder after release"
],
[
"A support owner is named",
"the test owner"
],
[
"Data and AI approvals are recorded",
"N/A: invented data, no AI"
]
],
"replies": {
"G1": "TEST APPROVAL by Claude for the capital projects build; not the owner's decision",
"G2": "Approved automatically (express mode): every condition held",
"G3": "Approved automatically (express mode): every condition held",
"G4": "Approved automatically (express mode): every condition held",
"G5": "TEST APPROVAL by Claude for the capital projects build; not the owner's decision"
},
"files": {
"evm": "package,period,bac,pv,ev,ac,unit\nBAD-NEG,2026-05,1000,500,400,\"(1,200)\",\nWP03,01/2026,2000000.00,\"$159,493.38\",165239.23,0.00,\nWP06,2026-05,120000.00,\"$40,266.52\",41080.49,\"$35,236.40\",\nWP01,2026-10,\"$120,000.00\",\"$85,017.79\",\"$85,853.15\",119330.81,\nWP08,2026-01,85000.00,6053.17,\"$6,591.18\",\"$6,363.83\",\nWP02,2026-10,450000.00,\"$337,547.39\",\"$209,859.00\",\"$227,908.27\",\nWP07,2026-08,120000.00,67886.65,\"$66,788.89\",50179.57,\nWP05,04/2026,2000000.00,\"$628,085.21\",\"$533,626.14\",639557.48,\nWP08,2026-05,\"$85,000.00\",31253.80,22286.45,27595.65,\nWP02,2026-04,450000.00,123734.21,98754.43,\"$113,041.22\",\nBAD-PER,May 2026,1000,500,400,300,\nWP02,2026-07,\"$450,000.00\",\"$235,807.05\",156304.16,\"$133,620.20\",\nWP03,2026-05,2000000.00,\"$679,806.41\",632043.86,\"$799,378.55\",\nWP90,2026-06,1000,500,450,300,\nWP91,07/2026,1000,500,450,300,\nBAD-TXT,2026-05,lots,500,400,300,\nBAD-OVER,2026-05,1000,900,1500,1000,\nWP92,07/2026,1000,500,400,300,\nWP06,03/2026,\"$120,000.00\",\"$27,753.51\",16972.81,16196.53,\nWP90,2026-06,1000,500,400,300,\nWP92,2026-07,1000,500,400,300,\nWP91,2026-07,1000,500,400,300,\nWP04,2026-11,85000.00,72345.75,48886.82,\"$61,444.56\",\nWP07,2026-08,120000.00,67886.65,\"$66,788.89\",50179.57,\nWP04,2026-03,85000.00,19041.16,\"$17,707.25\",\"$14,128.33\",\nWP07,2026-10,120000.00,96463.63,\"$62,085.63\",\"$59,679.58\",\nWP05,2026-08,2000000.00,\"$1,138,280.99\",\"$1,017,631.81\",1081635.63,\n"
}
},
{
"id": "northwind-replenishment",
"tool": "replenish",
"colour": "#0a4fe0",
"shape": "slab",
"name": "Northwind replenishment",
"team": "Retail planning",
"does": "Reorder points and order quantities per product from a messy sales export, using published inventory formulas; the published worked example (reorder point 205) is the first acceptance test.",
"evidence": "8 acceptance tests plus an invariance test; a sealed 20-dataset holdout; 200 fresh datasets, 4,800 figures, 0 mismatches with an independent reference; 116 of 116 lines verified.",
"caught": "After the first release, one row from a store not yet configured, dated early, stretched the demand window and changed all 8 products. Rule now: only rows used as demand define the window, with an invariance test.",
"files": {
"sales": "store,sku,date,qty,unit\nN1,789,07/10/2026,15,\nN2,123,2026-09-14,13,case\nn1,789,2026-09-26,19,\nn2,A10,28/09/2026,7,each\n N2,0456,2026-09-16,17,\nN2,A10,23/09/2026,6,each\n N2,123,2026-09-21,23,each\nN1,789,06/10/2026,1,case\nn2,123,2026-09-12,5,case\nn2,0456,02/09/2026,1,each\nN1,0456,2026-09-14,8,each\nn2,789,09/10/2026,21,each\nN2,456,01/09/2026,7,each\n N2,123,23/09/2026,23,each\nN2,789,2026-09-17,5,each\nn2,456,30/09/2026,10,case\nn1,0456,10/09/2026,20,case\nN1,A10,2026-09-02,18,case\nn1,00123,2026-09-18,6,each\n N1,0456,03/09/2026,13,\nN1,789,2026-09-04,-3,each\n N2,0456,2026-09-16,17,\nn2,A10,07/09/2026,18,each\nn1,123,2026-09-01,8,each\nN2,456,2026-10-08,11,\nN2,0456,2026-09-08,16,case\nn2,A10,2026-09-24,1,\nN2,789,2026-09-20,25,each\nN2,789,15/09/2026,29,case\nN1,A10,06/09/2026,17,each\nN2,789,21/09/2026,2,case\nn1,456,2026-09-02,22,each\nn1,789,08/09/2026,24,case\n N2,789,2026-09-27,5,\nn1,456,2026-09-26,3,\nn2,456,27/09/2026,11,\nn1,789,2026-09-01,15,each\nN2,00123,2026-09-04,13,each\n N1,A10,12/09/2026,24,case\nN1,456,2026-09-27,12,case\nN2,00123,16/09/2026,2,\n N1,123,04/09/2026,12,each\nN2,456,2026-09-22,30,each\nn2,A10,2026-09-06,30,case\nn1,789,17/09/2026,8,case\nn2,0456,2026-10-05,27,case\nN1,789,18/09/2026,8,each\nN1,456,22/09/2026,28,\nn1,789,2026-10-02,8,each\n N1,456,2026-09-23,6,\nN2,789,2026-09-04,29,\nn1,A10,2026-09-24,15,case\nn1,789,06/09/2026,22,\nn1,A10,13/09/2026,27,each\n N2,00123,2026-09-10,16,case\n N1,0456,16/09/2026,3,each\nN1,123,2026-09-07,3,\nN2,A10,10/09/2026,17,\nn1,789,2026-09-07,25,\n N1,789,2026-09-29,15,each\n N1,123,2026-09-17,20,each\n N1,456,25/09/2026,28,\n N1,123,02/09/2026,17,case\n N1,789,19/09/2026,6,each\nN2,789,2026-09-09,6,\nn1,A10,2026-09-15,18,each\nn1,789,2026-10-04,3,case\n N2,00123,2026-09-26,25,case\nN2,A10,2026-09-01,7,case\nn1,0456,2026-09-12,22,case\nN2,789,28/09/2026,25,each\n N2,123,2026-09-13,17,each\n N2,789,2026-09-26,27,each\nN1,123,05/09/2026,9,each\n N2,A10,2026-09-04,15,case\nN2,A10,2026-09-22,1,each\nn2,456,06/09/2026,1,\nn2,A10,16/09/2026,3,each\n N1,A10,2026-09-09,30,each\n N2,456,25/09/2026,0,each\nn2,0456,13/09/2026,5,\nN1,A10,2026-09-27,9,each\nN1,00123,13/09/2026,15,each\n N1,00123,2026-09-20,25,each\n N1,00123,08/09/2026,6,each\n N1,A10,2026-09-22,10,each\nN2,789,18/09/2026,24,\n N2,A10,2026-09-04,15,case\nn1,A10,2026-09-07,18,each\nN1,123,06/09/2026,16,case\nn2,00123,02/09/2026,5,each\nN2,789,2026-09-08,13,each\n N1,789,2026-09-27,23,each\nn2,A10,2026-09-21,9,case\nN2,456,2026-09-12,13,case\nn2,0456,07/09/2026,17,each\nn1,123,2026-09-15,16,case\n N1,0456,2026-09-28,1,\nN1,00123,21/09/2026,16,each\nn2,A10,2026-09-08,18,case\nn2,789,14/09/2026,23,\nn1,123,2026-09-09,17,case\nN1,A10,2026-09-23,20,case\n N2,123,19/09/2026,24,case\n N2,123,05/09/2026,13,case\n N1,789,2026-09-12,3,\nN1,789,11/09/2026,11,case\nn1,789,2026-09-01,15,each\nn2,0456,04/10/2026,12,each\nn2,A10,2026-09-02,24,each\n N2,789,2026-09-16,0,case\n N2,456,29/09/2026,9,each\nN2,00123,2026-09-08,17,each\nN2,789,2026-10-06,5,each\nN2,A10,2026-09-11,1,each\n N2,789,2026-09-10,9,\nN2,A10,2026-09-18,24,\nN2,456,03/10/2026,13,\n N2,789,2026-09-03,15,\nN1,456,17/09/2026,9,case\n N1,456,02/10/2026,6,case\nn1,789,2026-09-03,7,each\nN2,00123,2026-09-06,17,each\n N1,A10,20/09/2026,19,each\nN2,789,06/09/2026,15,case\n N2,456,2026-10-06,4,case\n N1,789,15/09/2026,24,each\nn2,123,2026-09-15,19,each\nn2,456,2026-10-10,8,case\n N1,A10,2026-09-18,22,\nn1,0456,08/09/2026,5,each\nN1,0456,2026-09-05,16,each\nn2,789,2026-09-12,26,each\nn1,789,20/09/2026,19,each\nn2,789,2026-10-04,27,case\nN2,789,2026-10-10,25,case\n N1,A10,19/09/2026,22,each\nN2,789,2026-09-05,9,each\n N1,789,2026-09-04,19,each\n N1,0456,2026-09-09,29,each\n N1,789,23/09/2026,6,\nN1,456,18/09/2026,27,each\n N2,789,07/10/2026,21,case\nN1,00123,2026-09-14,25,case\nN2,789,2026-10-03,23,each\nN1,0456,29/09/2026,20,case\n N1,456,15/09/2026,28,each\nn1,A10,30/09/2026,0,case\nn1,789,02/09/2026,6,case\n N1,A10,01/09/2026,5,\nN1,456,2026-09-04,7,each\nN2,123,2026-09-14,13,case\n N1,A10,2026-09-10,24,each\nN2,A10,27/09/2026,20,case\nN2,123,2026-09-20,26,\nN2,789,2026-09-01,14,\nn2,789,22/09/2026,4,each\nn2,A10,13/09/2026,22,each\n N2,456,18/09/2026,18,each\nN1,A10,29/09/2026,3,each\nN1,00123,2026-09-19,6,case\nN1,00123,last week,4,each\n N1,A10,2026-09-08,24,case\nN2,123,2026-09-22,11,each\nN1,456,2026-09-24,20,case\nn1,789,2026-09-14,25,case\nN1,789,2026-09-04,,each\n N2,123,2026-09-01,25,each\nN1,0456,2026-10-04,6,case\nN2,789,2026-10-02,19,\nN9,789,2026-01-04,3,each\nN2,0456,2026-09-11,24,each\nn1,00123,2026-09-03,23,each\nN2,789,2026-09-24,8,\nn2,0456,2026-09-17,10,each\n N1,A10,2026-09-25,9,each\n N2,123,25/09/2026,14,each\nn1,0456,11/09/2026,12,\n N1,456,01/09/2026,10,each\n N1,789,16/09/2026,23,\nN1,0456,03/10/2026,4,\n N2,123,03/09/2026,9,each\nN2,A10,2026-09-26,6,case\n N1,0456,01/10/2026,11,each\nn2,A10,2026-09-09,14,case\nN1,00123,2026-09-10,22,case\nn2,A10,2026-09-14,30,each\nn2,A10,2026-09-06,30,case\nn1,A10,2026-09-17,14,each\nN2,A10,03/09/2026,19,each\n N2,0456,19/09/2026,17,each\n N2,789,01/10/2026,9,\n N1,A10,03/09/2026,10,each\nN1,789,2026-09-28,7,\n N2,A10,2026-09-12,29,each\nn2,789,2026-09-07,27,case\nN2,00123,2026-09-18,26,case\nn1,A10,2026-09-14,30,each\nn1,456,2026-09-07,11,\nn1,00123,2026-09-12,13,\nn1,789,05/10/2026,25,case\nN2,A10,03/09/2026,19,each\nN1,A10,2026-09-28,10,\nn2,A10,29/09/2026,14,\n N1,0456,2026-09-30,18,\n N2,0456,2026-09-05,1,each\nn2,789,2026-09-29,20,case\nN1,789,2026-09-21,13,each\nN1,789,2026-09-13,9,\nn2,00123,2026-09-24,3,each\nN2,A10,2026-09-11,1,each\n N2,456,01/10/2026,8,each\nn1,0456,2026-09-13,14,case\n N2,456,2026-09-14,27,\nn2,456,20/09/2026,20,case\nn1,789,2026-09-24,5,case\nn2,789,11/09/2026,25,\nn1,0456,2026-09-06,13,each\nN1,456,21/09/2026,7,each\nN2,789,23/09/2026,27,\nn1,0456,2026-09-06,13,each\nn2,A10,15/09/2026,27,\nn1,789,2026-09-25,17,case\nn2,A10,2026-09-19,11,\nn1,789,03/10/2026,28,each\nn2,A10,05/09/2026,0,each\n N2,00123,2026-09-27,29,each\n N1,A10,2026-09-16,21,each\nn2,A10,25/09/2026,6,case\nN2,A10,17/09/2026,18,\nN2,456,2026-09-28,4,\nn2,00123,2026-09-09,14,\nN2,0456,2026-09-03,20,case\n N2,456,2026-09-24,16,case\nN2,0456,2026-09-08,16,case\nn1,789,08/10/2026,10,case\nN1,999,2026-09-04,4,each\nN1,456,19/09/2026,12,each\nN1,789,2026-09-09,18,each\nn1,789,01/10/2026,11,case\nN2,789,13/09/2026,19,each\nN1,A10,21/09/2026,28,\nn2,456,15/09/2026,25,case\nN1,0456,2026-10-05,16,\n N2,123,17/09/2026,25,\n N2,456,04/09/2026,7,each\nn1,A10,2026-09-04,7,\nn2,789,08/10/2026,19,each\nN1,789,22/09/2026,20,\n N1,A10,2026-09-05,19,\nN2,456,21/09/2026,16,case\nn1,789,2026-09-10,14,each\nn2,0456,2026-09-10,9,\n N1,00123,2026-09-16,13,\nn1,123,2026-09-11,23,case\nN2,0456,02/10/2026,9,each\nn2,789,2026-09-19,0,each\nn2,0456,2026-10-09,18,each\n N2,123,07/09/2026,30,each\nn2,789,2026-09-30,7,case\nn2,456,26/09/2026,12,case\nN2,789,05/10/2026,10,each\nn2,789,2026-09-02,8,each\n N1,0456,20/09/2026,6,case\n N1,0456,20/09/2026,6,case\nN2,0456,2026-09-09,16,\nN1,789,2026-09-05,19,case\n N2,0456,23/09/2026,21,each\nn2,0456,07/10/2026,10,each\nN1,A10,11/09/2026,19,each\n N2,123,2026-09-11,11,each\nN2,789,2026-09-08,13,each\n N1,A10,2026-09-26,24,each\nn2,A10,2026-09-20,17,each\n N2,456,2026-10-06,4,case\nn2,789,2026-09-25,2,\n N1,789,30/09/2026,29,\n",
"settings": "store,sku,lead_time_days,service_level,case_pack,on_hand\nN1,00123,9,0.98,12,102\nN1,0456,9,99,6,97\nN1,789,14,99,12,87\nN1,A10,6,95%,1,59\nN2,00123,13,95%,12,61\nN2,0456,6,0.5,1,164\nN2,789,7,0.98,1,62\nN2,A10,3,99,12,52\n"
}
}
];
