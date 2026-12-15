# Meal deals: what is proposed and the selling rules behind them

Live on `main` since 14 December 2026. Restore point before this work: branch `checkpoint/pre-offers`.

## The three deals

Worked out from the menu prices and **put on sale by the owner on 14 December 2026** at these prices, with the
thali deal running 10 am to 2 pm hotel time. They went live with the website the same day.

| Deal | What is in it | Bought separately | Deal price | Saving |
|---|---|---|---|---|
| Thali and a cold drink (10 am to 2 pm) | Chicken thali + cola, Fanta or Sprite | Rs 530 | Rs 499 | Rs 31 (5%) |
| | Mutton thali + cold drink | Rs 630 | Rs 599 | Rs 31 (4%) |
| | Veg thali + cold drink | Rs 380 | Rs 349 | Rs 31 (8%) |
| Momo and a cold drink | Chicken momo + cold drink | Rs 200 | Rs 179 | Rs 21 (10%) |
| | Veg momo + cold drink | Rs 190 | Rs 169 | Rs 21 (11%) |
| Plates to share, for two | Fried chicken + french fries + two cold drinks | Rs 730 | Rs 649 | Rs 81 (11%) |

The savings were chosen to land on prices ending in 9, the way a UK meal deal is priced. They were chosen without
knowing what each dish costs the kitchen to make, so the owner should check each one still leaves a margin.
To change a deal, edit `savingNpr` or the options in `packages/core/src/data/offers.ts`; to put it on sale, set
its `status` to `confirmed`. The dashboard's Menu page lists every combination with its figures.

## Selling rules built in

These follow how prices and offers are expected to be shown in the UK and the EU. They are enforced by the code,
not left to whoever edits a page.

1. **The comparison price is always real.** "Bought separately" is added up from the current menu prices each
   time the page is shown. Nobody types it in, so it cannot be inflated to make a saving look bigger.
2. **The true total is crossed out beside the deal price**, with the saving as a percentage (rounded down, never up)
   and in rupees, for exactly what the guest picked.
3. **Only confirmed prices.** A deal cannot include an item whose price is still marked as a sample. That is why
   chiya and the beers are not in any deal yet.
4. **Nothing hurries the guest.** No countdown, no "only 3 left". Hours appear only where the owner set them: the
   thali deal runs 10 am to 2 pm, hotel time, and the card says whether it is on at that moment.
5. **How to get it is stated**: tell the staff the name of the deal. There is no hidden condition.
6. **Unagreed deals say so.** A proposed deal is labelled wherever it appears.
7. **Alcohol is left out** of the proposed deals. That is a choice for the owner, not a rule.

A test checks that every deal is cheaper than its parts and uses only confirmed prices.

## What is not decided

- **Is the menu price the whole price?** In the UK the price shown must already include every mandatory charge.
  If VAT or a service charge is added to the bill at the hotel, the site should either show all-in prices or say
  so beside every price. This has to come from the owner.
- Whether the 10 am to 2 pm hours also apply to the momo and sharing deals (today only the thali deal has them).
- Whether the deals count as a visit for the membership card.
- Allergen information: still "ask our staff" everywhere.

## Menu changes made with this update

- Momo is now two confirmed items: veg Rs 110, chicken Rs 120. Both use one generated picture.
- Ramen is three items: with meat and egg Rs 180, with meat Rs 140, with egg Rs 120; each in soup or dry.
  **The Rs 180 line is an assumption** (that the earlier price was for meat and egg together). All three use one
  generated picture, which shows neither meat nor egg.
