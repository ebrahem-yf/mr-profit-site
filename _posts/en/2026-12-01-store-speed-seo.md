---
slug: store-speed-seo
title: "Ecommerce site speed: how to make your store faster and sell more"
seo_title: "Ecommerce Site Speed: How to Fix a Slow Store (2026)"
description: "Ecommerce site speed affects rankings, ad costs and orders. Learn how to test your store, find what slows it, and fix it on Shopify, Salla and Zid."
keywords: "ecommerce site speed, ecommerce website speed, online store speed, page speed SEO, does page speed affect SEO, Core Web Vitals, Shopify speed, Salla store speed"
category_label: "SEO"
image: /assets/img/uploads/store-speed-seo-en-cover.webp
image_alt: "A fast product page with image, price and add to cart button next to a slow page that is still loading"
ref: post-store-speed
last_modified_at: 2027-01-02
date: 2026-12-01 10:00:00 +0300
faq:
  - q: "What is a good speed for an ecommerce site?"
    a: "Aim for Google's Core Web Vitals targets on mobile: the main element visible within 2.5 seconds (LCP), a response to taps in under 200 milliseconds (INP), and a layout shift score under 0.1 (CLS). Measure them on product pages with real visitor data, not only on the homepage."
  - q: "Does page speed affect SEO?"
    a: "Yes, but it isn't a shortcut to the top. Google recommends good Core Web Vitals for success in Search and says they align with what its core ranking systems seek to reward. A fast page with weak content still won't outrank a better answer."
  - q: "Why is my store slow on mobile but fast on my computer?"
    a: "Phones have slower processors and less stable connections, so heavy images and scripts hurt them more. Your own computer has also saved most of the store's files from earlier visits. Test on a mid-range phone with mobile data in a private window."
  - q: "Do I need a 100 score in PageSpeed Insights?"
    a: "No. The score comes from a simulated test and moves between runs. What matters is the real-user data at the top of the report and whether your main product pages meet the three targets."
  - q: "Do apps slow down a Shopify store?"
    a: "They can. Shopify lists installed apps among the biggest factors you control, and recommends removing the ones that aren't essential. It also notes that uninstalling an app doesn't remove code it left in your theme, so check that too."
  - q: "How long until I see the effect of speed improvements?"
    a: "A lab test shows the change right away. Real-user data in PageSpeed Insights and Search Console covers a rolling 28 days, so it improves gradually over about four weeks."
---

**Ecommerce site speed** is how quickly a shopper can see a product, tap a button and move to checkout. It affects three things you pay for: your visibility in Google, the clicks you buy from ads, and the share of visitors who finish an order.

Most advice on the subject was written for developers who control their own server. Store owners on Shopify, Salla or Zid don't, and half of the usual tips don't apply to them. This guide sticks to what you can change. You'll learn how to test the right pages, find the one thing slowing them down, and fix it in an order that makes sense.

## The short version

If you only have an hour, do this:

1. Test your three best-selling **product pages** in PageSpeed Insights, on mobile.
2. Note which of the three numbers fails: LCP, INP or CLS.
3. LCP failing? Start with the main product image.
4. INP failing? Start with apps and tracking scripts.
5. CLS failing? Start with banners and images that have no fixed size.
6. Test the same three pages again after each change.

The rest of the article explains each step, and the mistakes that waste your time along the way.

## Why ecommerce site speed matters

### It changes how many visitors buy

The best evidence comes from tests in which two versions of the same page ran side by side. Rakuten 24, an online store in Japan, split traffic evenly on one landing page for about a month. The only difference was that one version was optimized for Core Web Vitals. [The published results](https://web.dev/case-studies/rakuten){:target="_blank" rel="noopener noreferrer"} show that the optimized version had a 33.13% higher conversion rate and 53.37% more revenue per visitor.

Treat that as proof of direction, not as a forecast. It was one page in one store, and the study doesn't publish the sample size. Your gain depends on how slow you are today. A store that goes from painful to normal will feel it, and a store that goes from fast to slightly faster probably won't.

### It decides what your ad clicks are worth

You pay for a Shopping click when it happens, not when the page finishes loading. If the shopper gives up at a white screen, you've paid the full price for nothing.

That's why speed work often pays back through ads first. You don't need more budget or better bids. The same clicks simply reach a page that's ready. If your campaigns bring traffic without orders, check speed along with the other steps in our guide to [Google Shopping ads](/en/blog/google-shopping-ads-merchant-center/).

### It affects how Google reads your store

Google's crawler visits your pages too. If a server error or a very slow response keeps your product page from loading, Google can't confirm the price and availability, and Merchant Center can disapprove the product. If your products are already affected, see [common feed errors](/en/blog/google-merchant-feed-errors/).

## Does page speed affect SEO?

Yes, within limits. Google's [documentation on Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals){:target="_blank" rel="noopener noreferrer"} highly recommends good scores "for success with Search", and says they align with what its core ranking systems seek to reward.

It doesn't say that faster pages win. It gives no weight or number, and a quick page with a thin description won't pass a useful one. Think of speed as the thing that stops you from losing a race you'd otherwise win: when two stores sell the same product with equally good pages, the better experience has the edge.

There's also an indirect effect. A faster store lets visitors see more products per visit and come back with less irritation. That's good for business whether or not it moves a ranking.

So fix speed if it's failing, then put your energy into content and site structure. Our [complete SEO guide](/en/blog/seo-guide/) covers that side.

## The three numbers Google looks at

Google measures experience with three metrics called Core Web Vitals. Each answers a question a shopper would ask.

| Metric | The shopper's question | Good | Poor |
|---|---|---|---|
| LCP (Largest Contentful Paint) | Can I see the product yet? | 2.5 seconds or less | Over 4 seconds |
| INP (Interaction to Next Paint) | Did my tap work? | 200 milliseconds or less | Over 500 milliseconds |
| CLS (Cumulative Layout Shift) | Why did the page jump? | 0.1 or less | Over 0.25 |

Anything between the two columns needs improvement. The same limits apply to mobile and desktop.

One detail changes how you should read these numbers. Google uses the **75th percentile** of page views. In plain words, three out of four visits have to be at least that good. An average would hide the quarter of your customers with older phones and weak connections. This method counts them.

If you read an older article that mentions FID, it's out of date. INP replaced it.

<img src="/assets/img/uploads/store-speed-seo-en-vitals.webp" alt="The three Core Web Vitals for an online store, LCP, INP and CLS, with the good value for each and the first thing to check" width="1200" height="675" loading="lazy" decoding="async">

## How to test your store's speed

### Choose the right pages

The homepage is the page owners test and the page ad visitors rarely see. People arriving from Shopping results land directly on a product. So test:

- Your three best-selling product pages.
- Your largest category or collection page.
- The landing page of your most expensive campaign.
- The cart.

Pages built on the same template usually share the same problem. Fix one product page properly and you've often fixed them all.

### Real visitors or a simulated test?

Speed tools give you two kinds of data, and mixing them up causes most of the confusion.

| | Field data | Lab data |
|---|---|---|
| Comes from | Real Chrome visitors over 28 days | One simulated visit, right now |
| Good for | Knowing whether you have a problem | Finding the cause and checking a fix |
| Where | Top of PageSpeed Insights, Search Console | Lower part of PageSpeed Insights, Lighthouse |
| Weakness | Slow to change, needs enough traffic | Changes from run to run |

Use field data to decide and lab data to investigate. A small store may have no field data at all, and the report will say so. In that case, run the lab test three times and take the middle result.

### The free tools worth opening

- **PageSpeed Insights.** Paste a URL and choose the mobile tab. The first section shows real users, and below it you'll find the diagnosis.
- **Search Console, Core Web Vitals report.** This groups similar pages, so you can see whether all product pages fail or only some.
- **Your platform's own report.** In Shopify, a performance summary sits on the Themes page in the Online Store section, with fuller reports under Analytics.
- **Your phone.** Open a private window on mobile data and count how long it takes to see the price. It isn't scientific, but it's what your customer does.

### Write down a starting point

Before you touch anything, record LCP, INP, CLS and the date for each test page. Add your mobile conversion rate. Without this, in a month you'll have a feeling instead of an answer.

## What slows an online store down

Here are the usual suspects, with the number each one tends to hurt.

| Cause | Hurts most | How to recognize it |
|---|---|---|
| Large product images | LCP | The image appears last, or from top to bottom |
| Sliders and autoplay video at the top | LCP | The first screen moves before you can read it |
| Too many apps and widgets | INP | Taps feel delayed, pop-ups arrive late |
| Tracking tags nobody uses | INP | Your tag manager is full of old campaigns |
| Banners without a fixed height | CLS | The page jumps as you're about to tap |
| Fonts that load late | CLS, LCP | Text changes shape after a second |
| Heavy theme with many sections | All three | Even an empty product page is slow |

Most slow stores don't have one dramatic fault. They've collected ten small ones over two years, each added for a good reason.

## How to improve your ecommerce site speed: 10 fixes

These are ordered by what usually gives the most for the least effort. Make one change, test it, then move on. If you change five things on the same afternoon and something breaks, you won't know which one did it.

### 1. Shrink the main product image

On most product pages, the largest element is the product photo, so its file size decides your LCP.

- Don't upload the original from the camera. A width of about 1600 pixels is enough for zooming on most product pages.
- Use WebP if your platform accepts it. Some platforms, including Shopify, convert and compress images for you, but a smaller original still helps.
- Keep photos as photos. A product picture saved as PNG is often several times heavier than it needs to be.

Don't push compression so far that the fabric or finish becomes blurry. The image also sells the product, and it's the same one that shows in Google Shopping.

### 2. Load the first image first, and the rest later

Lazy loading delays images until the visitor scrolls to them. That's right for the tenth photo in a gallery and wrong for the first.

A common mistake is to switch on lazy loading for everything. The main image then waits its turn, and LCP gets worse, not better. Ask your developer to load the first product image immediately, with high priority, and delay the others.

On category pages the same logic applies: load the first row right away, then the others as the visitor scrolls.

### 3. Remove apps you don't need

Every chat bubble, countdown, spin-the-wheel and review widget can add scripts to your pages, often including pages where it isn't shown.

Make a list of every installed app and answer three questions for each one:

1. What does it do for sales, and how do we know?
2. Which pages really need it?
3. What would happen if we removed it for two weeks?

If nobody can answer the first question, you have your answer. Keep in mind that deleting an app may not delete its code. Shopify says this directly in its [guide to online store performance](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance){:target="_blank" rel="noopener noreferrer"}: uninstalling doesn't remove code the app added to your theme, and you may need to contact the app's developer.

### 4. Clean out your tracking tags

Ask anyone who has run ads for a few years how many pixels are on the store, and you'll get a guess. Open the tag manager and look. You'll often find tags from an agency that left, a platform you tried once, and two copies of the same pixel.

Remove what isn't used. It makes pages respond faster, and it cleans your data, because duplicate tags count the same order twice.

Be careful with this one. Before you delete anything, confirm which tag records your purchases, and place a test order afterwards to check that it still arrives.

### 5. Replace the homepage slider

A slider asks the phone to load four large images so the visitor can see one. Most people scroll before the second slide appears.

Use one strong image with one clear message and a button. If the team insists on several offers, put them in a simple row of cards under the first screen.

### 6. Give every element a fixed space

When a banner loads late and has no reserved height, it pushes everything down. That's layout shift, and it's the reason people tap "remove" when they meant "add to cart".

- Set width and height for images and videos.
- Reserve space for announcement bars, review stars and installment messages.
- Never insert a banner above content that's already visible.

This is often the quickest of the three numbers to fix, and customers feel it immediately.

### 7. Put the sale on the first screen

Speed is also about how soon the visitor can act. On a phone, the first screen of a product page should show the image, the name, the price and the add-to-cart button. Size guides, long descriptions and related products can follow.

Look at what sits above the price today. It's often a breadcrumb, a badge, a promo bar, a second promo bar and a cookie notice. Each one pushes the button further away.

### 8. Use fewer fonts

Every font family and weight is a separate file. Arabic fonts can be larger than Latin ones because they contain more letter shapes, and a bilingual store may load both.

Two weights, regular and bold, are enough for most stores. Set the text to show in a system font until yours arrives, so shoppers can read while they wait.

### 9. Replace heavy apps with a little CSS

Stores often install an app to change a button color, hide a field or style a badge. A few lines of CSS do the same thing with almost no cost.

On Salla and Zid, where you can't edit everything in the theme, small and deliberate CSS changes are usually the cleanest way to improve the look. Keep them in one place, with a comment that says what each part does. Otherwise, a year from now nobody will dare to delete them.

### 10. Treat video with respect

Video helps people decide, especially for clothing, tools and anything that moves. But a video that starts by itself at the top of the page competes with the product image for the same connection.

Show a light preview image and load the video only when someone presses play. For background clips, ask whether a good photo would do the job.

## Fix by platform: what you control and what you don't

Choosing where to spend effort is easier when you know what's out of your hands. "Woo" in the table is WooCommerce.

| Platform | Handled for you | Up to you | Look here first |
|---|---|---|---|
| Shopify | Hosting, CDN, image formats | Theme, apps, added code | Apps and theme sections |
| Salla, Zid | Hosting, CDN | Images, widgets, CSS | Images and widgets |
| Woo | Very little | Everything, hosting included | Hosting, caching, plugins |

### Shopify

Shopify already includes fast hosting, a CDN, compression and browser caching. If a scanner tells you to "add a CDN" or "enable compression", you can ignore it. Shopify's own advice points to the three things you control: your theme, your apps, and code you've added by hand, including tag managers.

Check how many sections each template uses. Large pages built from twenty sections are slow however good the theme is. Also look at animations. Shopify notes that they can slow pages down.

### Salla and Zid

You can't touch the server, so don't spend money on anyone who promises to "optimize your hosting". Your gains come from prepared images, fewer widgets, and a product page that isn't crowded.

Before you add a third-party script, ask the provider which pages it loads on. A tool needed only at checkout shouldn't run on every product.

### WooCommerce

Here everything is yours, including the problems. Start with hosting quality and page caching, because no image fix can rescue a server that takes three seconds to answer. Then review plugins exactly as you'd review Shopify apps, and keep WordPress, your theme and your plugins updated.

Make sure the cart and checkout pages are excluded from caching. Otherwise, customers may see an empty cart, or the wrong one.

## Speed on the pages people forget

### Category pages

A category with 200 products on one page is heavy for the phone and tiring for the shopper. Use pages or a "load more" button, and keep the product cards simple: photo, name, price. Hover effects that load a second image for each product double the work, and phones don't hover.

Filters deserve a test of their own. If every filter tap reloads the whole page, shoppers stop filtering.

### Cart and checkout

The closer someone is to paying, the more each delay costs. Shipping calculators, coupon checks and upsell widgets all run here. Test the whole purchase on a phone and remove anything that makes the customer wait for information they didn't ask for.

Trust plays a role too. A payment page that hangs for five seconds makes people wonder whether their card was charged.

### Blog and landing pages

Marketing teams build these quickly, often with huge images and embedded videos. If you send paid traffic to a landing page, hold it to the same standard as your product pages.

## Prepare your store's speed before peak season

Stores are slowest in the weeks that matter most. Before White Friday or Ramadan come new banners, a countdown app, a gift pop-up, campaign pixels and a theme update. Each is small. Together they can turn a fast store into a slow one in the most expensive advertising week of the year.

A simple routine prevents it:

- **Four weeks before:** test your main pages and fix what's failing now.
- **Two weeks before:** prepare campaign images in the right size. Agree on which apps are allowed.
- **One week before:** add the campaign elements, then test again. Stop making changes to the theme.
- **During the season:** look at the numbers every couple of days, and place a test order.
- **The day after:** remove every campaign element. This is the step everyone forgets, and it's how stores get slower every year.

## When making a store faster makes it worse

Speed is a means to an end. Some stores chase the score and hurt themselves:

- They remove reviews to save a script, and conversion drops, because reviews were convincing buyers.
- They compress product photos until the color looks wrong, and returns go up.
- They delay the price or stock status with a script, and Google sees a product page with no price.
- They delete footer links to shipping and return policies to make the page lighter, and then face a [Merchant Center misrepresentation](/en/blog/merchant-center-misrepresentation/) issue.
- They block all tracking, and then can't tell which ads work.

A good rule: cut decoration, protect information. The product image, price, availability, delivery time and return policy are information. Almost everything else is open to discussion.

## Set a speed budget so the problem doesn't return

Speed isn't a project you finish. Someone will install a new app next month. A budget turns "please keep it fast" into a rule people can follow. For example:

- No product image above 200 KB without a reason.
- No more than one pop-up, and never in the first seconds.
- To add an app, remove one, or show what it will earn.
- Every new tag has an owner and an end date.
- LCP on best sellers stays under 2.5 seconds on mobile. If it doesn't, the next change waits.

These numbers are a starting point that we suggest, not official limits. Adjust them to your products. Jewelry needs sharper photos than phone cases.

Then check monthly. It takes fifteen minutes to open the Search Console report, test your three product pages, and compare them with last month.

## What to ask your developer for

"Make the store faster" gives you an invoice and a screenshot. A precise request gives you a result:

- **Name the pages:** "These five product pages and this category."
- **Name the metric:** "LCP under 2.5 seconds on mobile", not "a better score".
- **Set limits:** "Don't remove reviews, policy links or tracking, and don't delay the price."
- **Ask for the cause first:** a short note on what's slow and why, before any work starts.
- **Ask for before and after:** the same tool, the same pages, the mobile tab, three runs each.
- **Ask for a way back:** work on a copy of the theme, so you can undo it in a minute.

Be wary of anyone who sells a plugin that promises a perfect score. Some tools improve the test result by hiding scripts from it, while customers see the same slow page.

## Illustrative example: more clicks, same sales

*This is a made-up example to explain the process, not a real client's story.*

A kitchenware store runs Shopping ads. Clicks climb every week, and orders don't move. The owner raises the budget twice, then blames the ads, then the products.

Someone finally opens a best seller on a mid-range phone. The screen stays white, then a promo bar appears, then a second one. The photo arrives last. Just as they reach for the button, a banner loads and the page jumps.

PageSpeed Insights agrees with what they saw: LCP and CLS both fail on mobile. The product photo is a huge PNG, straight from the photographer. Three apps load on every page, and nobody remembers what one of them does.

They replace the photo, reserve space for a single promo bar, and remove two apps. They test after each step, and place a test order to make sure purchases are still tracked. It takes them two days, and the ad budget stays exactly the same.

Over the following weeks they compare the mobile conversion rate with the number they wrote down at the start. That comparison, not the score, tells them whether the work paid off.

## Your 30-day plan

| Week | What to do | You're done when |
|---|---|---|
| 1 | Test six pages, record the numbers, list apps and tags | You know which metric fails and where |
| 2 | Fix main images and loading order, replace the slider | LCP improves in the lab test |
| 3 | Remove apps and old tags, reserve space for banners | Taps respond quickly and nothing jumps |
| 4 | Test cart and checkout, write your speed budget | Someone owns the monthly check |

Real-user data needs about 28 days to reflect your changes fully, so the Search Console report will still be catching up when you finish. That's normal. Trust the lab test for the technical check, and wait for the field data before you judge the result.

## When to get help

You can handle images, apps and tags yourself. Bring in a specialist when your product pages are still slow after that, when the cause is inside the theme's code, or when a speed change might break tracking or the design. It's also worth it if you're about to spend a serious ad budget on pages that fail on mobile.

## The bottom line

Ecommerce site speed comes down to a few questions: can the shopper see the product, does the button respond, and does the page stay still? Test your product pages with real-user data, fix the one number that fails, and protect the result with a simple budget.

If you'd like us to find what's slowing your store down, take a look at our [ecommerce SEO services](/en/seo/), which include storefront speed, or [request a free audit](/en/#audit).
