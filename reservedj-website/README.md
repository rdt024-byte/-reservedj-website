# Reserve D&J Transportation Website

Production-ready starter website for **reservedj.com**.

## Included

- Home, Fleet, Services, Quote, Booking and Contact pages
- Responsive black-and-gold design
- Uploaded logo and fleet photos
- Quote and booking forms
- Luggage details: total, checked and carry-on bags
- Meet & Greet add-on: $95
- Extra stops: $20 each
- No-car-seat policy
- Full-payment booking policy
- SEO metadata
- Vercel-ready Next.js structure

## Run locally

1. Install Node.js 18.17 or newer.
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Visit `http://localhost:3000`.

## Deploy to Vercel

1. Upload this project to a GitHub repository.
2. In Vercel, select **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**.
5. Click **Deploy**.

## Connect reservedj.com from GoDaddy

After deployment:

1. In Vercel, open the project.
2. Go to **Settings → Domains**.
3. Add `reservedj.com` and `www.reservedj.com`.
4. Vercel will display the required DNS records.
5. In GoDaddy, open **Domains → reservedj.com → DNS**.
6. Replace or add the records exactly as Vercel provides.
7. DNS changes can take time to propagate.

## Forms and email delivery

The current `/api/inquiry` route validates submissions and logs them on the server. Before launch, connect it to an email service such as Resend, Postmark, SendGrid or another provider so requests are delivered to `rdt024@gmail.com`.

Never place private email-provider or Stax API credentials in client-side code or commit them to GitHub.

## Stax payment setup

Because the base fare must be reviewed before payment, the safe launch workflow is:

1. Customer submits a booking request.
2. Reserve D&J reviews the trip and confirms the full fare.
3. The customer receives a secure Stax payment link or hosted invoice.
4. The booking is confirmed after full payment.

A future automated integration can be added after obtaining Stax's approved integration credentials and confirming the exact API or hosted-payment workflow available on the merchant account.

## Confirmed business rules

- Available 24/7
- Customers may book months in advance
- Full payment is required to confirm a reservation
- Meet & Greet: $95
- Extra stop: $20 each
- Child car seats are not provided
- Service areas: Los Angeles, Beverly Hills, Santa Monica, Malibu, Pasadena and Orange County
- Airports served: LAX, Hollywood Burbank Airport and Van Nuys Airport
- Airports not served: John Wayne, Long Beach and Ontario
