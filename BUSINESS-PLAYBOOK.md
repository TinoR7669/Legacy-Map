# Quadrant Labs business playbook

How the business fits together, how you get paid, and what to do before launch.
Keep this file up to date as decisions change.

---

## 1. How everything connects

```
                    ┌──────────────────────────────┐
                    │  Quadrant Labs  (index.html)  │  ← main site, your company
                    │  AI setup for law, wealth,    │
                    │  accounting firms             │
                    └──────┬───────────────┬────────┘
                           │               │
           "Legacy Map" section,        "Book a free audit"
            nav and footer links           contact form
                           │               │
        ┌──────────────────▼───┐     ┌─────▼──────────────────┐
        │ Legacy Map           │     │ Your email inbox        │
        │ legacy-map/          │     │ (or Formspree, see §4)  │
        │ ├ index.html (sales) │     └─────────────────────────┘
        │ └ map.html (free app)│
        └──────────┬───────────┘
                   │ "Subscribe" / "Make a payment"
        ┌──────────▼───────────┐      ┌────────────────────────┐
        │ pay.html             │ ───► │ Stripe Checkout         │ ──► Stripe balance ──► your business bank account
        │ all payment buttons  │      │ (hosted by Stripe)      │      (paid out automatically, ~2 business days)
        └──────────────────────┘      └───────────┬────────────┘
                                                  │ after payment
                                       ┌──────────▼───────────┐
                                       │ thanks.html          │
                                       └──────────────────────┘
```

**Site map**

| Page | What it's for |
|---|---|
| `index.html` | Quadrant Labs home: services, savings calculator, Legacy Map, pricing, security, team, contact |
| `legacy-map/index.html` | Legacy Map sales page for families, advisors and estate attorneys |
| `legacy-map/map.html` | The free Legacy Map tool. Nothing typed is stored or sent. |
| `pay.html` | Every payment button in one place (deposits, support, Legacy Map plans, billing portal) |
| `thanks.html` | Where Stripe sends people after they pay |
| `privacy.html`, `terms.html` | Required by Stripe and expected by firms. **Have an attorney review them.** |
| `assets/site-config.js` | **The one file you edit**: email, phone, payment links, form endpoint |
| `map.html`, `quadrant-labs/` | Redirects, so old links keep working |

---

## 2. Payments: step by step

Recommended: **Stripe**. It handles card and bank (ACH) payments and subscriptions, sends receipts and pays out to your bank. There's no monthly fee: cards cost 2.9% + 30¢, and ACH bank debits cost 0.8% (capped at $5), which matters on $1,750+ deposits.

### Step 0: Before Stripe (one-time)
1. **Form an LLC** for Quadrant Labs with the Utah Division of Corporations (about $59 online at corporations.utah.gov). Decide with your brothers how ownership is split, and write it in an operating agreement.
2. **Get an EIN** (free, about 10 minutes at irs.gov). It's your business tax ID.
3. **Open a business bank account** in the LLC's name. Mercury, Relay or a local credit union are all fine. Don't mix business money with a personal account.
4. **Register for Utah taxes if needed.** Ask an accountant whether your services or software subscriptions are taxable in Utah. Stripe Tax can calculate it automatically if they are.

### Step 1: Create your Stripe account
1. Sign up at stripe.com with the business email.
2. Activate the account with the LLC name, EIN, bank account and website URL. Stripe checks that your site has contact info, a refund policy and terms. Those pages are already built.
3. Turn on **two-factor authentication**.
4. Settings → Payment methods: turn on **Cards** and **ACH Direct Debit** (tell firms paying deposits to use ACH).
5. Settings → Branding: upload your logo and set the color to `#1d4ed8`.
6. Settings → Customer emails: turn on receipts for successful payments.

### Step 2: Create the products and Payment Links
In Stripe go to **Product catalog → Add product**, then for each one click **Create payment link**. On every link, under **After payment**, choose **Don't show confirmation page → Redirect to your website** and enter your `thanks.html` URL. Also turn on **Collect customer's business name**.

| Config key | Product name | Price | Type | Extra settings |
|---|---|---|---|---|
| `starterDeposit` | Starter setup deposit | $750 | One-time | |
| `practiceDeposit` | Practice setup deposit | $1,750 | One-time | |
| `fullDeposit` | Full firm setup deposit | $3,000 | One-time | |
| `starterSupport` | Starter monthly support | $250 | Recurring monthly | |
| `practiceSupport` | Practice monthly support | $450 | Recurring monthly | |
| `fullSupport` | Full firm monthly support | $750 | Recurring monthly | |
| `lmAdvisor` | Legacy Map Advisor | $79 | Recurring monthly | **Free trial: 60 days** |
| `lmEstate` | Legacy Map Estate practice | $1,500 | Recurring yearly | |

Then **Settings → Billing → Customer portal**: turn it on, allow card updates, invoice history and cancellation, and copy the portal link into `portal`.

### Step 3: Put the links on the site
Open `assets/site-config.js` and paste each `https://buy.stripe.com/...` URL into its slot. Commit and push. Every "Request an invoice" button on `pay.html` becomes a real checkout button, and buttons without a link stay as invoice requests.

> **Test first:** in Stripe test mode, make the same links and pay with card `4242 4242 4242 4242` (any future date, any CVC). Check that you land on `thanks.html` and get the email. Then switch to live mode and swap in the live links.

### Step 4: Final payments and custom prices
The second 50% of a setup fee, founding-client discounts and custom quotes vary by client, so **send a Stripe Invoice** for them (Invoices → Create). The client gets an email with a pay button, and Stripe sends reminders automatically.

### How you get paid
- Money lands in your **Stripe balance**, then pays out **automatically to your business bank account** (about 2 business days in the US once your account is established; the first payout takes about 7 days).
- Every payment and refund is in Stripe's dashboard and the Stripe app on your phone. Turn on notifications so you know the moment someone pays.
- Refunds: Payments → select the payment → Refund. The policy is in `terms.html#refunds`.

**What a Practice client is worth in year one:** $3,500 setup + $450 × 11 months support = **$8,450**. If they add Legacy Map Advisor, that's +$79/month.

---

## 3. Contracts: what to sign with each AI client
Before taking a deposit, every client should sign:
1. **Mutual NDA / confidentiality agreement.** The site promises one before you see any data.
2. **One-page plan and quote** (the site's "Week 1" step): tools, accounts, who approves what, price, timeline.
3. **Services agreement**: payment terms (50/50), support terms (30-day cancellation), refund policy matching `terms.html`, a limitation of liability, and confirmation that you don't give legal, tax or investment advice.

Use a free e-signature tool (Dropbox Sign or DocuSign's free tier). Have a Utah attorney draft the services agreement once and reuse it.

> Wealth management clients: their compliance officer may ask about the SEC Marketing Rule, recordkeeping (books and records rules), and Reg S-P (privacy). Your "built in their accounts, people approve every draft" model is the right answer. Have a one-page security summary ready.

---

## 4. Contact form
Right now the form opens the visitor's email app with the message ready to send to your address. That works with no setup, but some people won't finish sending. To get submissions delivered automatically:
1. Make a free account at **formspree.io**, create a form and copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it into `formEndpoint` in `assets/site-config.js`.
3. Submit a test from the site and confirm the email arrives.

---

## 5. Hosting and your domain
- The repo is set up for **GitHub Pages**. When this branch is merged to `main`, the whole business (Quadrant Labs, Legacy Map and payments) lives at one address.
- Your freebuff.site copy only has the old Quadrant Labs page. Either upload the **whole repo folder** there (the pages link to each other with relative paths, so it must stay together), or point people to the GitHub Pages site instead.
- **Buy a domain** (for example quadrantlabs.co or similar, about $12/year), add it under GitHub Pages → Custom domain, and enable HTTPS. A real domain matters to law and wealth firms. Use the same domain for your email (Google Workspace, about $7/user/month) instead of Gmail.

---

## 6. Launch checklist
- [ ] LLC formed, EIN, business bank account
- [ ] Stripe activated, 2FA on, ACH enabled
- [ ] 8 Payment Links + customer portal created and pasted into `assets/site-config.js`
- [ ] Test purchase in test mode lands on `thanks.html`
- [ ] Attorney reviewed `privacy.html`, `terms.html` and your services agreement
- [ ] NDA + services agreement templates ready to send for signing
- [ ] Formspree connected and tested
- [ ] Domain bought, connected to GitHub Pages, HTTPS on
- [ ] Business email on your domain; update `email` in `site-config.js`
- [ ] Google Business Profile for "Quadrant Labs, Salt Lake City" (free, helps local search)
- [ ] Replace founder initials with real photos and one-line bios (builds trust)
- [ ] First 3 founding clients: offer the discounted setup in exchange for a testimonial

---

## 7. Onboarding a Legacy Map firm (branded version)
1. Open `assets/site-config.js` and copy the `demo` entry under `firms`.
2. Change the key to a short, lowercase name (e.g. `summit`) and fill in the firm's name, the advisor's name, the phone number and the brand color.
3. Commit and push. Send the firm its link: `https://YOUR-SITE/legacy-map/map.html?firm=summit`.
4. Their clients see "provided by" the firm, with the firm already filled in as their advisor, and the firm's name on the downloaded map.

**Sales tip:** open `legacy-map/map.html?firm=demo` on a call to show prospects exactly what their clients will see.

---

## 8. What to build next (in order of payoff)
1. ~~Branded Legacy Map for firms~~ **Done.** See "Onboarding a Legacy Map firm" below.
2. **Client review reminders** for Legacy Map Advisor: an annual email reminder. This needs a small backend or a tool like Zapier with Stripe subscriber data.
3. **Case study page** after your first client: hours saved, before and after, a quote.
4. **Security one-pager PDF** for compliance officers at wealth firms.
5. **Booking link** (Calendly or Google Calendar appointment page) next to "Book a free audit".
