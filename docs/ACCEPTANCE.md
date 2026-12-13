# Acceptance checks

1. When I create this trip: trip "Goa", friends Asha, Ravi, Meera. Asha pays 3000 for the hotel and Ravi pays 600 for dinner, both split between all three. I should see: Meera pays Asha 1200, Ravi pays Asha 600.
2. When I create a trip with friends but no expenses, I should see the empty-trip message and a clear button to add the first expense.
3. When I add an expense shared by only some friends, I should see the selected friends’ balances change and the others remain settled for that expense.
4. When I split 10 rupees equally between three friends, I should see only whole-rupee shares that add up to 10, with the leftover rupee assigned fairly.
5. When I mark a suggested payment as paid, I should see that payment disappear and the balances update; when all payments are recorded, I should see the all-settled message.
6. When I reload the trip in the same browser, I should see the trip, friends, and expenses I saved before reload.
7. When I try to save an amount with paise, I should see that only whole rupees are accepted and no invalid expense is added.
