# Split with friends — Product requirements

## Problem statement
On group trips, people pay for shared things at different times. Tracking who paid, who benefited, and who owes what in chat or notes is tedious and can cause awkward follow-ups. Split with friends helps a group record shared expenses and see a simple, fair way to settle up.

## Target users
Friends travelling together who need to share trip costs without creating accounts or installing an app. The first version is for one person using one phone or browser; shared access across phones comes later.

## User personas
- **Trip creator:** starts a trip, adds the group, and wants a clear record everyone can understand.
- **Expense payer:** records a purchase quickly and chooses the people who shared it.
- **Trip member:** checks their balance and wants to know exactly whom to pay, or who should pay them.

## User journey
1. A person creates a trip and gives it a name.
2. They add friends by name and share the trip link. In version 1, the link opens the app but does not sync its data to other phones.
3. A member records an expense: what it was for, who paid, the rupee amount, and who shares it. The amount is divided equally among selected people.
4. The app updates balances and shows a short settlement list, combining payments where possible.
5. After someone pays, a member marks that settlement as paid. The app updates balances and shows a friendly thank-you message.

## Key pain points
- Remembering who paid and who was included in each expense.
- Doing repeated calculations and explaining the result to the group.
- Making follow-ups feel awkward or personal.
- Expecting a shared link to sync when version 1 stores data only in one browser.

## Success metrics
- A new trip and first expense can be entered on a phone in under 2 minutes.
- Every saved expense produces correct equal shares and updated balances.
- The settlement list clears all balances when its suggested payments are applied.
- In usability checks, trip members can find what they owe and whom to pay without help.

## MVP scope
Build a phone-friendly, no-install website using plain HTML, CSS, and JavaScript. Version 1 stores trip data in the current browser only. It supports creating a trip, adding people and expenses, equal splits, balances, a simplified settle-up list, marking a payment as settled, and considerate reminder/thank-you messages. Make the local-only storage limitation clear. Moving data online and syncing across phones is a later phase.

## Assumptions
- Anyone using the same browser can edit the trip; no login or individual identity checks are required in version 1.
- Names distinguish people in the trip. Amounts are in Indian rupees, entered to two decimal places.
- Each expense is split equally only among the people selected for it; the payer may be included or excluded.
- A settlement is recorded when a member manually marks it paid; the app does not move money or verify transfers.
- Reminders and thank-yous are in-app messages in version 1. Browser-only storage cannot reliably notify other people or send scheduled messages when the app is closed. Online reminders need a later shared-data and notification design.
- Reminder copy can be playful about the situation, never insulting or shaming a person. Keep frequency low and provide a way to mute reminders.

## Features
**Must-have**
- Create and name a trip; add, rename, and remove members.
- Add, edit, and remove an expense with description, payer, rupee amount, and selected participants.
- Split each expense equally, handling paise so shares add up exactly to the total.
- Show each member's net balance and a simplified list of suggested payments.
- Mark a suggested payment settled and update balances; show a warm thank-you gesture.
- Show gentle, funny reminders for outstanding balances while the trip is open; allow muting them.
- Save and reopen the trip in the same browser; clearly explain that other phones do not yet share its data.
- Use readable, touch-friendly layouts on phone screens.

**Nice-to-have**
- Export or import a trip backup file.
- Copy a shareable trip link with a clear local-only warning.
- Edit reminder tone and frequency; add optional due dates.
- Online shared trips, live updates, and scheduled notifications across phones (later phase).
