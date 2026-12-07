# Dirham Exchange

A dark, responsive currency information and exchange-enquiry starter built with Next.js App Router and Tailwind CSS.

## Included
- AED-based indicative rates for INR, USD, EUR and GBP (plus AED).
- Currency converter with swap control.
- Refreshable rate cards and provider update timestamp.
- WhatsApp exchange enquiry form (no payment or transfer processing).
- Responsive dark fintech design.

## Run locally
1. Install Node.js 20.9 or newer.
2. Extract this project and open the folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your WhatsApp number in international format, digits only (example: `9715XXXXXXXX`).
5. Run `npm run dev` and open http://localhost:3000.

## Push to your GitHub repository
If the GitHub repository `Dirham Exchange` is already created, open a terminal in this folder and run:

```bash
git init
git add .
git commit -m "Initial Dirham Exchange website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPOSITORY` with the exact values from your GitHub repository. If Git says the remote already exists, use `git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git`.

## Deploy on Vercel
1. Sign in at https://vercel.com using GitHub.
2. Choose **Add New → Project**, then import the Dirham Exchange repository.
3. Keep the detected framework as **Next.js** and the root directory as `./`.
4. Under **Environment Variables**, add `NEXT_PUBLIC_WHATSAPP_NUMBER` with your WhatsApp number (digits only).
5. Click **Deploy**. Vercel will build and publish the site.
6. Future pushes to `main` automatically trigger a new deployment.

## Live rate feed
The API route at `/api/rates` fetches `https://open.er-api.com/v6/latest/AED`, a no-key reference feed, and caches it for five minutes. Provider availability and terms can change. The converter displays fallback sample values if the provider is unavailable; the UI explicitly labels these as samples. Never treat reference mid-market values as guaranteed customer dealing rates.

## Important production notes
This is a front-end starter, not a licensed money exchange or payment system. It does not accept deposits, execute trades, store customer data, or process remittances. Actual exchange services in the UAE may require appropriate licensing, AML/CFT controls, KYC, consumer disclosures and approved banking/payment arrangements. Obtain qualified UAE regulatory advice before offering or advertising actual exchange execution.

The WhatsApp form opens a prefilled message. It does not send automatically. Configure the number before publishing.
