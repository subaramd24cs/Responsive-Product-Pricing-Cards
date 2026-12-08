# Responsive Product Pricing Cards — PriceFlex

## Project Overview

PriceFlex is a responsive, beginner-friendly SaaS pricing page built as an internship project. It presents three fictional plans with clear monthly and yearly prices, a working billing switch, plan comparisons, FAQs, and a mobile-friendly navigation menu.

## Features

- Responsive pricing cards with Starter, Pro, and Team plans
- Monthly/yearly switch updates each price and billing label
- Pro plan receives the featured visual treatment
- Popular and Best Value ribbon badges
- Features comparison table, benefits section, and expandable FAQs
- Responsive mobile navigation with keyboard support
- CTA feedback message, visible focus indicators, and reduced-motion support
- Semantic HTML and accessible toggle state (`aria-pressed`)
- No frameworks, payment integrations, or paid APIs

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Folder Structure

```text
Responsive-Product-Pricing-Cards/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run with VS Code Live Server

1. Open the `Responsive-Product-Pricing-Cards` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.html`.
4. Right-click in the editor and select **Open with Live Server**.
5. The page will open in your browser. Save file changes to see them refresh.

The page also works by opening `index.html` directly in a modern browser.

## Test the Project

1. Select **Monthly** and **Yearly** and confirm all three prices, billing periods, and `aria-pressed` states update.
2. Click each plan CTA and confirm the feedback message names the selected plan.
3. Open and close FAQ answers using the mouse and keyboard.
4. Resize the browser to desktop, tablet, and a 360px mobile viewport. Confirm cards stack below 800px, Pro appears first on mobile, and no horizontal page scrolling occurs.
5. At mobile width, use the menu button, follow a navigation link, and test the Escape key.
6. In browser developer tools, check the Console for errors and the Accessibility panel for focus and button labels.
7. Turn on the operating system's reduced-motion preference and confirm animations are minimized.

## Upload to GitHub

1. Sign in to GitHub and create a new public repository, for example `Responsive-Product-Pricing-Cards`.
2. Keep the project files together in the folder shown above.
3. In a terminal opened in the project folder, run:

   ```bash
   git init
   git add index.html style.css script.js README.md
   git commit -m "Build responsive PriceFlex pricing page"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/Responsive-Product-Pricing-Cards.git
   git push -u origin main
   ```

4. Replace `YOUR-USERNAME` with your GitHub username. Do not upload passwords, API keys, or other private information.

## Deploy with GitHub Pages

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder, then click **Save**.
4. Wait for the deployment to finish. GitHub will show the published site URL in the Pages section.
5. Open that URL and repeat the responsive and interaction checks.

## Beginner-friendly Code Notes

- `index.html` provides the page content and the plan prices in `data-monthly` and `data-yearly` attributes.
- `style.css` controls the colors, card layout, responsive breakpoints, focus styles, and reduced-motion behavior.
- `script.js` reads the prices from those HTML attributes, updates the billing controls, and manages the small interactive details.
