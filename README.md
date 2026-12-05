# OCEANS 4 Library Management System

Course project for Software Development and Systems Technology (SDST).
Team OCEANS 4: Tuuche Akmanoglu, Ece İlayda Kırcalı, Şeymanur Polat, İrem Acar.

A web-based system for a university library. Staff manage books, physical copies, members,
loans, returns and reservations. Members search the catalogue, see where a book is on the shelf,
reserve books that are not available and follow their own loans.

## How to run

No installation is needed.

1. Unzip the folder.
2. Open `index.html` in Google Chrome or Mozilla Firefox (double-click).
3. Log in with one of the demo accounts below.

To put it online for free, upload the folder to GitHub and turn on GitHub Pages
(Settings → Pages → Deploy from branch). The site will open at `https://<username>.github.io/<repository>/`.

**Note:** data is saved in the browser (localStorage). Every computer and browser has its own copy of the data.
Use *Settings → Reset sample data* to start again from the original data.

## Demo accounts

| Username | Password | Who |
| --- | --- | --- |
| staff | admin123 | Library staff (Nadia Koleva) |
| 273500101 | 1234 | Elif Demir, student |
| 273500102 | 1234 | Martin Petrov, student, has an overdue book |
| 273500103 | 1234 | Ayse Kaya, student |
| AC-4401 | 1234 | Dr. Maria Stoyanova, academic staff |
| 273500104 | – | Georgi Ivanov, not activated yet (staff must activate) |
| 273500105 | – | Deniz Arslan, university status inactive |

All people, numbers and contact details are fictitious (Lab 3 BR-08).

## Project structure

The application follows the modular monolith from Lab 6 (ADR-001): one web application with separate modules
and one data store.

| File | Module | Requirements |
| --- | --- | --- |
| `js/storage.js` | Data access: load/save, lookups, IDs, activity log, business rules | all |
| `js/sampledata.js` | Fictitious sample data (core records used in the tests) | BR-08 |
| `js/sampledata_extra.js` | More fictitious data: 120 books (incl. 20 novels in English, Turkish and Bulgarian), ~188 copies, 200 members, loans and reservations | BR-08 |
| `js/auth.js` | Login and permission checks | NFR-05, NFR-06 |
| `js/import.js` | Bulk CSV import with validation | FR-01 – FR-04 |
| `js/members.js` | Member lookup, registration, activation, member record | FR-05 – FR-07, FR-13, FR-14, FR-22 |
| `js/catalogue.js` | Books, copies, search, availability | FR-08 – FR-12, FR-23 |
| `js/circulation.js` | Loans, returns, shelving, overdue list | FR-15 – FR-17 |
| `js/reservations.js` | Reservation queue, holds, expiry | FR-18 – FR-21 |
| `js/staff.js` | Staff accounts, member password reset | – |
| `js/i18n.js` | Language switch: English, Turkish, Bulgarian | – |
| `js/ui.js` | HTML for all pages | – |
| `js/app.js` | Page navigation, forms and buttons | – |
| `tests/tests.html` | Automated tests (TC-01 – TC-07 and more) | Lab 5 |
| `data/*.csv` | Example import files (contain some wrong rows on purpose) | FR-01 – FR-04 |

Every function that changes data or shows personal data receives the logged-in user and checks the role first.
For members, the member ID is always taken from the login session, never from the page address.

## Everyday use (staff)

- **Add a student or academic:** Members → *Register a new member*, then open the member, check the ID card, set a first password and click *Activate account*.
- **Add a staff member:** Staff → *Add a staff member* (username + password, at least 6 characters).
- **ID card check on/off:** Settings → *ID card check*. When it is off, staff can activate accounts and issue loans without ticking the ID box.
- **Change passwords:** Staff → *Change a password*; a member's password can be reset on the member page.
- **Add books:** Books → *Add a new book*, then add the physical copies on the book page.
- **See what a student borrowed:** Members → *Find a member* → faculty number.

## Business rules used in the prototype

These values are still open decisions in Lab 3 (OD-01, OD-02), so we used proposed values. They are in `LMS.RULES` in `js/storage.js`.

- Students: 14 days, maximum 5 books. Academic staff: 28 days, maximum 10 books.
- A returned copy is held for the first member in the reservation queue for 3 days.
- A reservation is only possible when no copy is on the shelf.
- One member cannot reserve the same book twice or reserve a book they already have.

## Testing

Open `tests/tests.html`. The tests use their own copy of the sample data with the date fixed to 2026-11-10,
so they do not change the data in the app. To test overdue books and expired holds by hand,
set a different date in *Settings → Test date*.
