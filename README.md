# e2e-casebook

[![CI](https://github.com/bartech-lab/e2e-casebook/actions/workflows/ci.yml/badge.svg)](https://github.com/bartech-lab/e2e-casebook/actions/workflows/ci.yml)

A small, realistic web app built to be tested end to end. Each case is a feature that is hard to
test well, with a list of requirements. Write automated tests that check every requirement. Each
case hides a detail that makes the obvious test miss a broken requirement.

Bring your own framework: Playwright, Cypress, WebdriverIO, or anything that drives a browser.

[![The e2e-casebook landing page](docs/landing.png)](https://e2e-casebook.onrender.com)

**Live demo:** <https://e2e-casebook.onrender.com> (free tier: if it has been idle, it takes
about a minute to wake, and it starts empty after every wake).

**Worked solutions:** [`solutions/`](solutions/README.md) has Playwright approaches to 12 cases,
each scored against bugs planted in the app, plus a [benchmark](solutions/benchmark/README.md) of
AI agents writing tests for the same cases. The other cases stay unsolved.

## Start here

200+ cases is a lot. These twelve show the range:

| Case | Why it is hard to test |
|---|---|
| [1. Two-user realtime chat](cases/01-two-user-realtime-chat.md) | Two browsers, a dropped socket, and messages that must arrive once and in order. |
| [3. Optimistic moves](cases/03-optimistic-moves.md) | The screen changes before the server answers, and has to change back when it says no. |
| [6. Due dates, time zones, and DST](cases/06-due-dates-time-zones-and-dst.md) | The bug only shows in some zones, on some dates. |
| [24. Draft](cases/24-draft.md) | Autosave with retries, and a race you have to make happen. |
| [38. Search](cases/38-search.md) | Answers that arrive out of order. |
| [72. Upload](cases/72-upload.md) | Progress, cancel, and a server that must keep nothing from a broken upload. |
| [95. Local notes](cases/95-local-notes.md) | An IndexedDB upgrade while another tab holds the old version open. |
| [104. Concert tickets](cases/104-concert-tickets.md) | A page restored from the back/forward cache, which fires no `load`. |
| [111. Bus stop](cases/111-bus-stop.md) | A service worker that has to work offline. |
| [166. Kitchen timer](cases/166-kitchen-timer.md) | One alarm, however many tabs are open. |
| [172. Help desk](cases/172-help-desk.md) | A strict Content Security Policy that nothing may break. |
| [194. Meeting rooms](cases/194-meeting-rooms.md) | Three requests in a row, where each can fail on its own. |

For a guided route, the [learning path](docs/learning-path.md) takes you through the twelve themes in order, with the
[QA Interview Bank](https://github.com/bartech-lab/qa-interview-bank) questions that explain each technique.

## Cases

| # | Case | What it is |
|---|---|---|
| 1 | [Two-user realtime chat](cases/01-two-user-realtime-chat.md) | Open a sandbox, join with a name, and send messages. |
| 2 | [Concurrent edit](cases/02-concurrent-edit.md) | Two people open the same card on the board and both edit it. |
| 3 | [Optimistic moves](cases/03-optimistic-moves.md) | Cards move between columns at once, before the server answers. |
| 4 | [Export job](cases/04-export-job.md) | **Export board as CSV** starts a background job with progress. |
| 5 | [Feature flag](cases/05-feature-flag.md) | New cards are created with one of two variants: an inline form or a dialog. |
| 6 | [Due dates, time zones, and DST](cases/06-due-dates-time-zones-and-dst.md) | Cards can have a due date. |
| 7 | [A shared environment](cases/07-a-shared-environment.md) | Card titles are unique within a sandbox, and the board shows how many cards it has. |
| 8 | [Magic-link sign-in](cases/08-magic-link-sign-in.md) | The Account page signs you in with a link sent by email. |
| 9 | [A virtualized list](cases/09-a-virtualized-list.md) | The Activity page lists 10,000 entries, rendering only the rows in view and loading them in pages. |
| 10 | [A toast and a page that is never idle](cases/10-a-toast-and-a-page-that-is-never-idle.md) | Saving Settings shows "Settings saved" for 2 seconds. |
| 11 | [Checkout total](cases/11-checkout-total.md) | The Shop page sells three products. |
| 12 | [Shipping insurance](cases/12-shipping-insurance.md) | Checkout offers shipping insurance for 4.99 PLN, with no VAT on it. |
| 13 | [Product reviews](cases/13-product-reviews.md) | Each product has a reviews page, linked from the Shop. |
| 14 | [Editing a review](cases/14-editing-a-review.md) | The browser that posted a review can edit it. |
| 15 | [Splitting an order](cases/15-splitting-an-order.md) | Under your orders, "Split order" opens a page that divides the order total between 2 and 8 people. |
| 16 | [The People picker](cases/16-the-people-picker.md) | The split page chooses the number of people with a list built from ARIA roles, not a native select. |
| 17 | [Cookie consent](cases/17-cookie-consent.md) | The Deals page asks for cookie consent before it shows deals picked for you. |
| 18 | [Gift cards](cases/18-gift-cards.md) | The Gift cards page sells gift cards. |
| 19 | [Notes](cases/19-notes.md) | The Notes page lists notes you can star, archive, or delete. |
| 20 | [Budget](cases/20-budget.md) | The Budget page keeps a list of expenses and charts them. |
| 21 | [Your plan](cases/21-your-plan.md) | The Plan page shows your Pro plan, 49.00 PLN a month, with the next payment on 1 December 2026. |
| 22 | [Playlist](cases/22-playlist.md) | The Playlist page lists five songs in an order you can change. |
| 23 | [Top up](cases/23-top-up.md) | The Top up page adds money to a wallet. |
| 24 | [Draft](cases/24-draft.md) | The Draft page holds one letter that saves itself. |
| 25 | [Calendar](cases/25-calendar.md) | The Calendar page connects a calendar from Example Calendar, a separate sign-in service. |
| 26 | [Contacts](cases/26-contacts.md) | The Contacts page imports contacts from a CSV file. |
| 27 | [Stores](cases/27-stores.md) | The Stores page finds the three stores nearest to you. |
| 28 | [Quote](cases/28-quote.md) | The Quote page multiplies a unit price by a quantity. |
| 29 | [Booking](cases/29-booking.md) | The Booking page books a room in three steps: Dates, Guests, and Review. |
| 30 | [Feed](cases/30-feed.md) | The Feed page lists posts, newest first. |
| 31 | [Checklist](cases/31-checklist.md) | The Checklist page keeps a list of items and keeps working when the connection drops. |
| 32 | [Vault](cases/32-vault.md) | The Vault page keeps notes behind two-step verification with an authenticator app. |
| 33 | [Basket](cases/33-basket.md) | The Basket page keeps a basket in the browser, without the server. |
| 34 | [Support](cases/34-support.md) | The Support page sends a message to support. |
| 35 | [Receipt](cases/35-receipt.md) | The Receipt page shows a shop receipt with an order number and the time it was printed (24-hour clock). |
| 36 | [Sign up](cases/36-sign-up.md) | The Sign up page creates an account (nothing is stored). |
| 37 | [Bio](cases/37-bio.md) | The Bio page has a small rich-text editor with **Bold** and **Italic** buttons (Ctrl+B and Ctrl+I work too) and **Save**. |
| 38 | [Search](cases/38-search.md) | The Search page finds products as you type. |
| 39 | [Invoices](cases/39-invoices.md) | The Invoices page lists two invoices with a **Download PDF** link each. |
| 40 | [Price filter](cases/40-price-filter.md) | The Price filter page shows products between a lowest and a highest price, chosen with a slider that has two handles. |
| 41 | [Reminders](cases/41-reminders.md) | The Reminders page reminds you about something in 1, 5, 15 or 60 minutes. |
| 42 | [Address](cases/42-address.md) | The Address page edits your street, city and postcode. |
| 43 | [Feedback](cases/43-feedback.md) | The Feedback page sends a star rating and an optional comment. |
| 44 | [Share](cases/44-share.md) | The Share page shows an invite link with **Copy link** and **New link** buttons. |
| 45 | [Updates](cases/45-updates.md) | The Updates page tells you when a new version of the app has been released while the page was open. |
| 46 | [Inbox](cases/46-inbox.md) | The Inbox page lists eight messages with a checkbox each. |
| 47 | [Orders](cases/47-orders.md) | The Orders page shows orders ten at a time, sorted on the server. |
| 48 | [Files](cases/48-files.md) | The Files page lists five files. |
| 49 | [Tasks](cases/49-tasks.md) | The Tasks page is a small to-do list with keyboard shortcuts. |
| 50 | [Itinerary](cases/50-itinerary.md) | The Itinerary page shows a three-day trip with a **Print itinerary** button. |
| 51 | [Verify phone](cases/51-verify-phone.md) | The Verify phone page texts a code (nothing is really sent). |
| 52 | [Order summary](cases/52-order-summary.md) | The Order summary page can be shown in English or Arabic. |
| 53 | [Shipping address](cases/53-shipping-address.md) | The Shipping address page saves a country and a postcode, and a state for the United States. |
| 54 | [Gallery](cases/54-gallery.md) | The Gallery page shows 24 photos in two columns. |
| 55 | [Holiday request](cases/55-holiday-request.md) | The Holiday request page picks a first and a last day, on a calendar or in the **From** and **To** fields. |
| 56 | [Stay signed in](cases/56-stay-signed-in.md) | The Stay signed in page signs in `ann@example.test` with the password `correct horse`. |
| 57 | [Podcast](cases/57-podcast.md) | The Podcast page plays a 30-second episode (a quiet tone) with its own controls. |
| 58 | [Bakery](cases/58-bakery.md) | The Bakery page has a site header with four links. |
| 59 | [Session](cases/59-session.md) | The Session page signs you out after 90 seconds without activity. |
| 60 | [Team](cases/60-team.md) | The Team page shows a Roadmap document and its members. |
| 61 | [Meetings](cases/61-meetings.md) | The Meetings page adds a meeting at a date and time, once or every week for 4 weeks. |
| 62 | [Directory](cases/62-directory.md) | The Directory page lists 10,000 customers. |
| 63 | [Confirm email](cases/63-confirm-email.md) | The Confirm email page asks for a 6-digit code, one box per digit. |
| 64 | [Messages](cases/64-messages.md) | The Messages page counts new messages in English or Polish. |
| 65 | [Passkeys](cases/65-passkeys.md) | The Passkeys page creates passkeys for ann and signs in with them. |
| 66 | [Delivery](cases/66-delivery.md) | The Delivery page asks you to sign for a parcel. |
| 67 | [Import](cases/67-import.md) | The Import page imports 100 customers and shows the progress as it happens. |
| 68 | [Packing list](cases/68-packing-list.md) | The Packing list page edits a list of things to pack. |
| 69 | [Help centre](cases/69-help-centre.md) | The Help centre opens articles without reloading the page. |
| 70 | [Order review](cases/70-order-review.md) | The Order review page lists 12 items under a header that stays at the top, with a pay bar that stays at the bottom. |
| 71 | [Sales report](cases/71-sales-report.md) | The Sales report page adds up 20,000,000 sales by region. |
| 72 | [Upload](cases/72-upload.md) | The Upload page sends a file of up to 20 MB to the server. |
| 73 | [Support ticket](cases/73-support-ticket.md) | The Support ticket page takes a description and pasted screenshots. |
| 74 | [Timesheet](cases/74-timesheet.md) | The Timesheet page is a grid of hours per day and project. |
| 75 | [Shop reviews](cases/75-shop-reviews.md) | The Shop reviews page shows a reviews widget in a sandboxed frame. |
| 76 | [Country](cases/76-country.md) | The Country page is a list of 30 countries you can pick from with the keyboard. |
| 77 | [Appearance](cases/77-appearance.md) | The Appearance page lets you pick a theme and how much motion you see. |
| 78 | [Statement](cases/78-statement.md) | The Statement page lists a month of transactions and downloads them as a CSV file. |
| 79 | [Plans](cases/79-plans.md) | The Plans page compares three plans, each with an info button that shows a tooltip. |
| 80 | [Price alerts](cases/80-price-alerts.md) | The Price alerts page sends a browser notification when a product gets cheaper. |
| 81 | [Live score](cases/81-live-score.md) | The Live score page follows a match and stops asking the server while the tab is hidden. |
| 82 | [Mobile inbox](cases/82-mobile-inbox.md) | The Mobile inbox page deletes a message when you swipe it to the left, with an undo. |
| 83 | [Change password](cases/83-change-password.md) | The Change password page changes the account password and works with password managers. |
| 84 | [Flash sale](cases/84-flash-sale.md) | The Flash sale page counts down to the end of a sale by the shop's clock. |
| 85 | [Class list](cases/85-class-list.md) | The Class list page sorts and searches 15 pupils with Polish names. |
| 86 | [Newsletter](cases/86-newsletter.md) | The Newsletter page marks an article as read once it has been on screen for 2 seconds. |
| 87 | [Post editor](cases/87-post-editor.md) | The Post editor page writes and publishes a blog post in a panel that scrolls. |
| 88 | [Announcements](cases/88-announcements.md) | The Announcements page shows three banners you can dismiss. |
| 89 | [Voice note](cases/89-voice-note.md) | The Voice note page records a voice note with the microphone and saves it. |
| 90 | [Price list](cases/90-price-list.md) | The Price list page checks for new prices and downloads the list only when it changed. |
| 91 | [Contributors](cases/91-contributors.md) | The Contributors page shows names on small cards, cutting the ones that do not fit. |
| 92 | [Product details](cases/92-product-details.md) | The Product details page shows four tabs of details about a hand grinder. |
| 93 | [Files tree](cases/93-files-tree.md) | The Files tree page shows folders and files in a tree you can open and close. |
| 94 | [Promotions](cases/94-promotions.md) | The Promotions page shows a carousel of four offers that changes every 5 seconds. |
| 95 | [Local notes](cases/95-local-notes.md) | The Local notes page keeps notes in the browser's database and updates it safely across tabs. |
| 96 | [Letter](cases/96-letter.md) | The Letter page is a text box with its own Undo and Redo that work a word at a time. |
| 97 | [Recipe](cases/97-recipe.md) | The Recipe page shares a recipe with the device's share sheet, or copies its link. |
| 98 | [Photos](cases/98-photos.md) | The Photos page shows five photos in a viewer that can go full screen. |
| 99 | [Delivery details](cases/99-delivery-details.md) | The Delivery details page is a form that reflows on narrow screens and with large text. |
| 100 | [Hotels](cases/100-hotels.md) | The Hotels page filters a hotel list in a sheet that covers the whole window. |
| 101 | [Lamps](cases/101-lamps.md) | The Lamps page shows product cards with Save and Compare buttons for mouse, keyboard and touch. |
| 102 | [Mailing list](cases/102-mailing-list.md) | The Mailing list page embeds a sign-up form that a separate script wires up after the page loads. |
| 103 | [Trip tags](cases/103-trip-tags.md) | The Trip tags page turns typed text into tags, also when the text comes from an input method. |
| 104 | [Concert tickets](cases/104-concert-tickets.md) | The Concert tickets page sells tickets and must be up to date when the user returns with Back. |
| 105 | [Privacy settings](cases/105-privacy-settings.md) | The Privacy settings page has a pop-up hint for each option and a confirmation after saving. |
| 106 | [Train ticket](cases/106-train-ticket.md) | The Train ticket page sells a ticket with optional extras over three steps. |
| 107 | [Pancakes](cases/107-pancakes.md) | The Pancakes page scales a recipe by servings and works out how many servings your flour makes. |
| 108 | [Photo album](cases/108-photo-album.md) | The Photo album page uploads a whole folder of photos, keeping its subfolders. |
| 109 | [Floor plan](cases/109-floor-plan.md) | The Floor plan page zooms a plan with a pinch, Ctrl and the mouse wheel, or buttons. |
| 110 | [Reading list](cases/110-reading-list.md) | The Reading list page keeps the user signed in with a session stored in IndexedDB. |
| 111 | [Bus stop](cases/111-bus-stop.md) | The Bus stop page links to a departures board that keeps working offline. |
| 112 | [Workspace](cases/112-workspace.md) | The Workspace page opens on Setup or on the Dashboard, depending on the workspace's settings. |
| 113 | [Saved searches](cases/113-saved-searches.md) | The Saved searches page lists saved searches and shows an empty state when there are none. |
| 114 | [Groceries](cases/114-groceries.md) | The Groceries page adds products to a basket and announces each change to screen readers. |
| 115 | [Event feedback](cases/115-event-feedback.md) | The Event feedback page has a form whose star rating is a custom element. |
| 116 | [Shop dashboard](cases/116-shop-dashboard.md) | The Shop dashboard page has an orders widget that switches layout with its own width. |
| 117 | [Highlights](cases/117-highlights.md) | The Highlights page lets the reader save selected text from an article. |
| 118 | [Sell your bike](cases/118-sell-your-bike.md) | The Sell your bike page explains, to every user, why Publish is not available yet. |
| 119 | [Expense claims](cases/119-expense-claims.md) | The Expense claims page submits claims after you sign in, and lets you sign in again without losing a claim when the session ends. |
| 120 | [Flats](cases/120-flats.md) | The Flats page lists flats to rent as cards that open the flat, with Save and Compare on each card. |
| 121 | [Parking permit](cases/121-parking-permit.md) | The Parking permit page takes payment through card fields in an embedded frame. |
| 122 | [Shared drive](cases/122-shared-drive.md) | The Shared drive page lists files with a custom right-click menu: Open, Duplicate and Delete. |
| 123 | [Village hall](cases/123-village-hall.md) | The Village hall page lists questions whose answers open and close, and can still be found while closed. |
| 124 | [Assistant](cases/124-assistant.md) | The Assistant page has three conversations; answers arrive word by word, also while you read another conversation. |
| 125 | [Comments](cases/125-comments.md) | The Comments page has a comment box that grows with its text, up to six lines. |
| 126 | [Alert settings](cases/126-alert-settings.md) | The Alert settings page has three on/off switches and a choice of summary email. |
| 127 | [Choir sign-up](cases/127-choir-sign-up.md) | The Choir sign-up page shows its form step by step on narrow screens and all at once on wide ones. |
| 128 | [Shared photos](cases/128-shared-photos.md) | The Shared photos page opens a photo on a tap and starts selecting photos when one is pressed and held. |
| 129 | [Mail reader](cases/129-mail-reader.md) | The Mail reader page shows a message list and a message side by side, divided by a bar you can drag. |
| 130 | [Receipts](cases/130-receipts.md) | The Receipts page attaches receipt files dragged from the computer onto it, or chosen with a button. |
| 131 | [Guestbook](cases/131-guestbook.md) | The Guestbook is a plain HTML page with a form, served by the server and usable without JavaScript. |
| 132 | [Concert poster](cases/132-concert-poster.md) | The Concert poster page sizes the poster's headline so it fits on one line at any width. |
| 133 | [Field notes](cases/133-field-notes.md) | The Field notes page keeps notes in the browser's storage as you type. |
| 134 | [Club activity](cases/134-club-activity.md) | The Club activity page lists what happened in the club, with times such as "3 minutes ago". |
| 135 | [Notice board](cases/135-notice-board.md) | The Notice board page lists office notices and counts the ones you have not read yet. |
| 136 | [Prints](cases/136-prints.md) | The Prints page connects your CloudPix photo account through a pop-up window. |
| 137 | [Study group](cases/137-study-group.md) | The Study group page is a group chat that shows who is typing. |
| 138 | [Billing details](cases/138-billing-details.md) | The Billing details page saves who invoices are made out to: a private person or a company. |
| 139 | [Flight search](cases/139-flight-search.md) | The Flight search page finds flights, and copes when the search is slow. |
| 140 | [Bank transfer](cases/140-bank-transfer.md) | The Bank transfer page sends money to an account number that is formatted as you type. |
| 141 | [Library card](cases/141-library-card.md) | The Library card page takes a date of birth typed by hand and works out your age. |
| 142 | [Village fête](cases/142-village-fete.md) | The Village fête page links to a reply form that the server builds and a script improves. |
| 143 | [Rooms](cases/143-rooms.md) | The Rooms page shows a guest house's three rooms with photos sized for each screen. |
| 144 | [Radio favourites](cases/144-radio-favourites.md) | The Radio favourites page lets you like songs, and keeps the saved likes in step with the screen. |
| 145 | [Shift handover](cases/145-shift-handover.md) | The Shift handover page sends a note for the next shift, where @ mentions people. |
| 146 | [Ticket contact](cases/146-ticket-contact.md) | The Ticket contact page asks where to send tickets, and works with the browser's autofill. |
| 147 | [Handbook](cases/147-handbook.md) | The Handbook page has a menu of sections that open and close, usable with a keyboard and a screen reader. |
| 148 | [Barber](cases/148-barber.md) | The Barber page books a haircut and holds the chosen time for 5 minutes. |
| 149 | [Running order](cases/149-running-order.md) | The Running order page lists 30 acts of a village show, in an order you change by dragging. |
| 150 | [Site photos](cases/150-site-photos.md) | The Site photos page lists folders and photos in a table you sort by name, size or date. |
| 151 | [Staff](cases/151-staff.md) | The Staff page opens an edit dialog that loads a person's details while you move around it. |
| 152 | [Support answers](cases/152-support-answers.md) | The Support answers page filters help articles as you type and highlights the matches. |
| 153 | [Tile order](cases/153-tile-order.md) | The Tile order page builds an order that belongs to one browser tab and survives a reload. |
| 154 | [Shoe size](cases/154-shoe-size.md) | The Shoe size page picks a size from a custom list that opens over its button. |
| 155 | [Saved cards](cases/155-saved-cards.md) | The Saved cards page asks before removing a card, in a question that fades out. |
| 156 | [Stock take](cases/156-stock-take.md) | The Stock take page is a grid of counts you can fill by pasting cells from a spreadsheet. |
| 157 | [Cookbook](cases/157-cookbook.md) | The Cookbook page opens dialogs over a long list that must stay put behind them. |
| 158 | [Trail map](cases/158-trail-map.md) | The Trail map page opens from a service worker's saved copy and must update to a new version cleanly. |
| 159 | [Phrasebook](cases/159-phrasebook.md) | The Phrasebook page adds phrases with Enter, including ones typed with an input method (IME). |
| 160 | [Replies](cases/160-replies.md) | The Replies page keeps an unsent reply per conversation in the browser, up to the last letter typed. |
| 161 | [Payslips](cases/161-payslips.md) | On the Payslips site, the browser's Back and Forward buttons must never show payslips to someone who signed out. |
| 162 | [Newsroom](cases/162-newsroom.md) | The Newsroom page pages through stories with Load more, without repeats or gaps, and keeps your place when you come back from a story. |
| 163 | [Members](cases/163-members.md) | The Members area sends you to the page you asked for after signing in, but never off the site. |
| 164 | [Prime counter](cases/164-prime-counter.md) | The Prime counter page runs a count of several seconds that must not freeze the page, and can be cancelled or replaced. |
| 165 | [Pay by bank](cases/165-pay-by-bank.md) | The Pay by bank page sends you to a bank on another site, which sends you back with the result. |
| 166 | [Kitchen timer](cases/166-kitchen-timer.md) | The Kitchen timer is shared by all open tabs of the page and must ring exactly once when it ends. |
| 167 | [Transcript](cases/167-transcript.md) | The Transcript page has a link for every line, and each link must land on its line, under the page's sticky header. |
| 168 | [Team chat](cases/168-team-chat.md) | The Team chat keeps you at the newest message as messages and photos arrive, unless you scrolled up to read. |
| 169 | [Cinema](cases/169-cinema.md) | The Cinema page reserves seats, and its buttons must work from the moment they appear, on any connection. |
| 170 | [Parts search](cases/170-parts-search.md) | A search box that waits as long as the server asks after `429 Too Many Requests`. |
| 171 | [Staff guide](cases/171-staff-guide.md) | A contents bar that marks the section you are reading and jumps to a section on click. |
| 172 | [Help desk](cases/172-help-desk.md) | A page under a strict Content-Security-Policy with a chat whose code loads on the first click. |
| 173 | [Video upload](cases/173-video-upload.md) | An upload in 1 MB parts that carries on where the server stopped, after a lost connection or a reload. |
| 174 | [Chat history](cases/174-chat-history.md) | A conversation that loads older messages above when you scroll up, without moving what you read. |
| 175 | [Close account](cases/175-close-account.md) | A page that closes the account, shown in this app's own preview frame but never in another site's. |
| 176 | [Shipments](cases/176-shipments.md) | Parcels with long tracking numbers that must stay exact from the server to the screen and back. |
| 177 | [Metronome](cases/177-metronome.md) | A metronome with page-wide keys that keeps working the same however often you leave and come back. |
| 178 | [Loyalty points](cases/178-loyalty-points.md) | Points read and spent through a partner API on another origin, straight from the browser. |
| 179 | [Café dashboard](cases/179-cafe-dashboard.md) | Three tiles that fail one at a time: a broken tile says so, reports it, and leaves the others working. |
| 180 | [Printer status](cases/180-printer-status.md) | A status that checks less and less often while the printer cannot be reached, and normally again once it can. |
| 181 | [Holiday homes](cases/181-holiday-homes.md) | Cards that load a home's details as soon as the pointer or keyboard reaches them, counting a view only when it is opened. |
| 182 | [Profile photo](cases/182-profile-photo.md) | A photo turned and cut to a 256 × 256 square in the browser, then sent as a PNG. |
| 183 | [Travel article](cases/183-travel-article.md) | An article whose photos and newsletter box arrive after the text, without moving it. |
| 184 | [Paper boat](cases/184-paper-boat.md) | A 12-second video with captions in English or Polish and a transcript that follows it. |
| 185 | [Quick invoice](cases/185-quick-invoice.md) | An invoice form with many buttons, where Enter saves and no other button ever does. |
| 186 | [Library catalogue](cases/186-library-catalogue.md) | A search kept in the page's address, so it survives a reload, a shared link and Back, whatever the text. |
| 187 | [Team overview](cases/187-team-overview.md) | Three panels loaded at once with a short-lived token that is renewed once, quietly, when it runs out. |
| 188 | [Region packs](cases/188-region-packs.md) | Map downloads with a progress bar that follows the bytes as they arrive, and a Cancel button. |
| 189 | [Gym membership](cases/189-gym-membership.md) | Renewal dates for a membership that starts late in the month, in any time zone. |
| 190 | [Courier pickup](cases/190-courier-pickup.md) | A two-column booking form where the keyboard has to move in the order a person reads. |
| 191 | [Recipe box](cases/191-recipe-box.md) | A list and an editor side by side, with answers kept in a cache that has to forget the right things. |
| 192 | [Travel wallet](cases/192-travel-wallet.md) | Balances in złoty, yen and Bahraini dinar, which have 2, 0 and 3 decimal places. |
| 193 | [Weather](cases/193-weather.md) | A weather widget that asks the server once per change and once every ten minutes, and no more. |
| 194 | [Meeting rooms](cases/194-meeting-rooms.md) | Booking a room in three steps (book, send the invite, refresh the list) where a later step can fail on its own. |
| 195 | [Shopping list](cases/195-shopping-list.md) | A list where a new item can be ticked or removed before the server has given it an id. |
| 196 | [Class timetable](cases/196-class-timetable.md) | A month grid whose first weekday and weekend follow the visitor's language and region. |
| 197 | [Guest invites](cases/197-guest-invites.md) | A box for many email addresses at once, where real but unusual addresses must get through. |
| 198 | [Shared files](cases/198-shared-files.md) | A list of shared file names, some of which use direction marks to hide what they are. |
| 199 | [Exhibition](cases/199-exhibition.md) | Paintings that open in a dialog with its own address, where Back closes the dialog instead of leaving. |
| 200 | [Appointment reminders](cases/200-appointment-reminders.md) | An SMS reminder box that counts characters and messages the way phone networks do. |
| 201 | [Parcel lockers](cases/201-parcel-lockers.md) | Choosing a parcel locker from a list sorted by distance, where full lockers cannot be chosen. |
| 202 | [Ferry tickets](cases/202-ferry-tickets.md) | Ferry fares for adults and children with a family discount and a passenger limit. |

## Run it

```sh
docker compose up --build
```

Open <http://localhost:3000> to browse the cases by topic, then start a sandbox. A sandbox is a
private copy of the app; open its URL in a second window to be the second user.

### In GitHub Codespaces

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/bartech-lab/e2e-casebook?quickstart=1)

The dev container has Node and Playwright's browsers ready. In its terminal, start the app with test hooks, then run tests
against it, for example one solved case:

```sh
yarn build && TEST_HOOKS=1 yarn start &
cd solutions && yarn playwright test cases/search-race   # BASE_URL defaults to http://localhost:3000
```

## Test hooks and API

[Test hooks](docs/test-hooks.md) reset, seed and break a sandbox from a test. [API](docs/api.md) lists the endpoints the pages use.

## Stack

Node 24 or newer runs TypeScript directly; CI uses Node 26. Fastify serves the API, the WebSocket, and the React build from
one process; data lives in an in-memory SQLite database, so a restart is a full reset. The client
is React 19 with Vite and TanStack Query.

## Develop

The packages come from [Yarn 6](https://v6.yarnpkg.com/getting-started.html); `npm install` refuses. Install Yarn once, then
open a new terminal:

```sh
curl -sS https://repo.yarnpkg.com/install | bash                     # Linux, and macOS on Apple silicon
powershell -c "irm https://repo.yarnpkg.com/install.ps1 | iex"       # Windows
```

There is no Yarn 6 for a Mac with an Intel processor: use Docker or Codespaces there.

```sh
yarn install
yarn dev:server   # API on :3000 with test hooks
yarn dev:web      # Vite on :5173, proxies /api and /__test__
yarn typecheck
yarn lint         # rules for the app, the tests and the scripts; needs yarn install in solutions/ too
yarn test:unit
yarn build && yarn test:smoke   # opens every page in Chromium; axe scan of the shell
```

## License

Apache 2.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE). Made by [bartech-lab](https://github.com/bartech-lab).
