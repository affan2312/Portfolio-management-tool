# Portfolio reporting for venture funds

**Every fund owes its LPs a report every quarter. This tool turns founder updates into that report without retyping a number, and catches the mistakes before an LP does.**

## [Try the live demo](https://affan2312.github.io/Portfolio-management-tool/)

It's live and free to test in your browser, with nothing to install and no sign-up. All the data is invented, and your changes disappear when you refresh. Best on a laptop or desktop.

**Three things to try:**

1. Open **Inbox**, choose **Harvestgrid** and click **Add update now**. Enter burn 45, cash 2 and new round valuation 105, and watch the warnings appear.
2. Click the chat button and type `Set disbursed for Toyshelf to 1.2 Cr`, then `undo`.
3. Open **Settings & branding** and drop in your fund's logo.

![Overview showing fund totals and the issues found this quarter](screenshots/overview.png)

## The problem

Quarter end at a small fund looks like this:

1. An associate chases every founder for numbers.
2. The numbers arrive as PDFs, spreadsheets, emails and WhatsApp messages.
3. Someone types them into a tracker, then again into the LP deck.
4. A partner reads the deck the night before it goes out and finds two figures that don't match.

It can't be skipped, and it comes back every three months.

**The hours are the small cost. The mistakes are the big one:**

| What goes wrong | What it costs the fund |
| --- | --- |
| A company with four months of cash looks fine in last quarter's tracker | The partner finds out when the founder calls, too late to help |
| A signed but unpaid cheque is counted as value | Returns look better than they are |
| Two funds hold the same company and report different numbers | An LP in both funds notices |
| A round closes below the current mark and nobody updates it | The fund has to correct a report it already sent |

LPs decide whether to back the next fund partly on whether they trust the numbers from this one.

## How it works

One company's quarter, from missing update to LP page. All the data shown is invented.

### 1. See who hasn't reported

The inbox lists every company whose numbers are missing, what is needed from each, and a reminder ready to send.

![Inbox listing three companies that have not sent their numbers](screenshots/1-chase.png)

### 2. Enter the update once, and see the problems straight away

Five numbers go in. Before anything is published, the tool says this company has 4.4 months of cash left, and that its new round cuts the fund's position from ₹6.00 Cr to ₹5.25 Cr.

![Update form warning about a short runway and a markdown](screenshots/2-update.png)

### 3. The fund's returns move with it

TVPI drops from 1.50x to 1.44x and IRR is recalculated. Reserves and money still to be paid out sit on the same page.

![Fund page showing TVPI, DPI, RVPI, IRR, reserves and terms](screenshots/3-fund.png)

### 4. The partner sees what needs a decision

The company page opens with the warning, not with a table to search through.

![Company page with the runway warning at the top](screenshots/4-company.png)

### 5. The LP page is already updated

The report uses the same numbers, so the holding value and status have changed here too. Every slide can be edited before it goes out.

![LP report page showing the new holding value](screenshots/5-lp-report.png)

### Or just type the change

"Change the invested amount for Linenloop in Fund 1 to 2 Cr." The tool makes the change, shows the old and new value, and undoes it if you type "undo".

![Assistant showing two typed changes with old and new values](screenshots/assistant.png)

## Who it's for

Small funds with no dedicated operations person, where an associate does the reporting between deals.

- **Partners** see what needs a decision.
- **Associates** enter each number once.
- **LPs** get a report whose numbers agree with each other.

It works in lakh and crore and Indian financial-year quarters, and takes on the fund's own logo and colours.

## Decisions behind it

- **Unpaid money is worth zero.** Returns are based on what was actually paid in. The reported total is shown beside it, so the gap is visible.
- **Edits never overwrite the source numbers.** They sit on top, so changes made through the assistant can be undone.
- **Clear instructions follow fixed rules, not AI.** The same sentence always gives the same result, which matters when it changes a fund's numbers.

## Where it is today

This is a working prototype.

| Works now | Not built yet |
| --- | --- |
| Update form with live checks | Reading numbers from PDF and Excel files |
| TVPI, DPI, RVPI and IRR, before fees and carry | Pulling updates in from Gmail |
| Reserves, terms and cap tables | Sending reminders by email |
| LP report with editable slides | Exporting to PDF or PowerPoint |
| Typed changes with undo | Saved data and logins (refreshing resets it) |
| Logo and colour branding | AI answers to open questions |

The issues on the overview page are part of the sample data. The checks in the update form and on fund totals are calculated.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer, and a screen at least 1440 pixels wide.

```bash
npm install
npm run dev      # open the address it prints
npm test         # checks the return calculations and sample data
npm run build    # rebuilds the live version in docs/
```

<details>
<summary>What's in each folder</summary>

| Path | What is in it |
| --- | --- |
| `src/data/portfolio.js` | Funds, companies and issues. Edit this to load a different portfolio. |
| `src/lib/` | Return calculations, total checks, formatting and the AI connection point |
| `src/viewModel.js` | Works out what each screen shows, and handles typed changes |
| `src/App.jsx` | Holds the app's state and picks the page |
| `src/views/` | One file per page or dialog |
| `tests/` | Automated tests |
| `docs/` | Built site for GitHub Pages. Generated, so don't edit it by hand. |

</details>

---

By Affan Ahmed, early-stage investor.
