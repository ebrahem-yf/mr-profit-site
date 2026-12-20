---
slug: google-merchant-feed-errors
title: "Google Merchant Center product feed: common disapproval errors and how to fix them"
seo_title: "Google Merchant Center Feed Errors: Common Disapprovals and Fixes"
description: "A guide to the Google Merchant Center product feed: required attributes, the most common disapproval errors such as price mismatch and small images, and the 500×500 pixel requirement in 2027. Fix your feed now."
keywords: "Google Merchant Center feed errors, product feed errors, Merchant Center disapproved products, mismatched product price, Merchant Center product data specification"
category_label: "Merchant Center"
image: /assets/img/uploads/google-merchant-feed-errors-cover.webp
image_alt: "A Google Merchant Center product feed table showing a product disapproved because its price doesn't match the product page"
last_modified_at: 2026-12-20
ref: post-gmc-feed-errors
date: 2026-12-17 10:00:00 +0300
faq:
  - q: "What is a product feed in Google Merchant Center?"
    a: "It's the data you send to Merchant Center about each product: ID, title, description, link, image, price, availability and more. Google reads this data to decide where and how to show your product, and compares it with the product page in your store."
  - q: "What is the minimum product image size in Google Merchant Center?"
    a: "Google announced that the minimum for product images will become 500×500 pixels for all categories and marketing methods starting January 31, 2027, and warnings began on April 14, 2026 with the message \"Image too small for upcoming enforcement\"."
  - q: "How many characters are allowed in a product title?"
    a: "According to Google's product data specification, the maximum is 150 characters for the title, 5,000 for the description and 50 for the product ID."
  - q: "When does a product come back after fixing a price mismatch?"
    a: "Google says Googlebot recrawls disapproved products within the following hours or days, and if the prices match, the product is approved again. If you request a website recrawl, the review can take up to 12 hours."
  - q: "Should I submit a GTIN if I'm not sure it's correct?"
    a: "No. Google advises not to submit this attribute when in doubt, because the code must pass GS1 validation. If the product has no manufacturer-assigned GTIN, use MPN together with the brand."
---

**The Google Merchant Center product feed** is the data you send about each product: name, price, image, availability, link and more. Most product disapprovals are caused by an error in this data, not a policy violation: a feed price that doesn't match the product page, an image smaller than required, an incorrect GTIN, or a link that doesn't work.

The good news is that feed errors are the easiest thing to fix in Merchant Center, because Google tells you exactly where the problem is. But there's an important change coming on January 31, 2027 for images, and if you don't prepare for it, products that work fine today may be disapproved.

## What is a Google Merchant Center product feed, and why do products get disapproved?

When someone searches for a product, Google doesn't visit your store to read it at that moment. It relies first on the data you sent in the feed, then its crawler checks the product pages to confirm what you said is true.

That's where most disapprovals happen. The data says one thing and the page says another. Or the data is incomplete, so Google can't understand the product. Or it breaks a format the specification requires, such as the price format or title length.

### Product disapproval vs. account suspension

A product disapproved because of a feed error affects that product alone, and the rest show normally. An account suspension affects the whole store, and we explained the causes in [why Google Merchant Center suspends accounts](/en/blog/merchant-center-suspension/). But be careful: piled-up feed errors, especially price mismatches, can be a sign of a bigger problem in how the store is managed.

## The core attributes in a Merchant Center product feed

According to the [official product data specification](https://support.google.com/merchants/answer/7052112?hl=en){:target="_blank" rel="noopener"}, these are the most important attributes and their limits:

| Attribute | Requirement | Practical note |
|---|---|---|
| id | Up to 50 characters | Stable, doesn't change with updates |
| title | Up to 150 characters | Words shoppers actually search with |
| description | Up to 5,000 characters | An honest description of the product, not of offers |
| link | Starts with http or https and is on your verified domain | The product page itself |
| image_link | 500×500 pixels minimum from January 31, 2027 | No promotional text, watermarks or borders |
| price | A number with a currency code, e.g. 15.00 SAR | Matches the price on the product page |
| availability | in_stock, out_of_stock, preorder or backorder | Pre-orders need an availability date |
| brand | Up to 70 characters | Don't write "Generic" or "None" |
| gtin | Up to 14 digits and passes GS1 validation | When in doubt, don't submit it |
| condition | new, refurbished or used | Required for used and refurbished |

### Brand and identifiers

Google requires a brand for new products, except movies, books and music recordings. If your product has no brand, leave the field empty instead of writing "Generic" or "No brand", values Google explicitly says not to use.

A **GTIN** must pass GS1 validation, meaning the check digit must be correct and it must not start with restricted prefixes such as 02, 04 or 2. Google's advice here is clear: if you're unsure about the code, don't submit it. If the product has no manufacturer GTIN, submit an **MPN**, or set identifier_exists to no only if the product truly has no identifiers.

<img src="/assets/img/uploads/google-merchant-feed-errors-attributes.webp" alt="The core attributes in a Google Merchant Center product feed and their limits, such as a 150-character title and a 5,000-character description" width="1200" height="675" loading="lazy" decoding="async">

## The most common disapproval errors in product feeds

### 1. Mismatched product price

The single most common Merchant Center error. Googlebot compares the price attribute in the feed with the price on the product page or in its structured data, and if they differ, the product is disapproved. [Google's page on fixing this error](https://support.google.com/merchants/answer/12159029?hl=en){:target="_blank" rel="noopener"} lists common causes:

- The website and the feed updating at different times.
- Incorrect structured data on the product page.
- A price or currency visitors see that differs from the structured data, as in multi-currency stores.
- Wrong dates or time zone for a sale price.
- A minimum quantity or wholesale pricing not reflected in the submitted price.

### 2. Mismatched availability

A product out of stock in the store but "in stock" in the feed, or the other way round. This is very common in peak seasons when stock runs out fast and the feed only updates once a day.

### 3. Unacceptable images

An image with the store's logo, "30% off" text or a colored border, or an image enlarged from a small version until it's blurry. The specification prohibits promotional text, watermarks and borders, and prohibits upscaling small images.

### 4. Wrong or missing identifiers

A GTIN copied from another product, a brand written as "Generic", or identifier_exists set to no for a product that actually has a code. All lead to warnings or disapprovals.

### 5. Broken links

The product link leads to a deleted page, redirects to the homepage, or is on a domain other than the one you verified in the account. Google requires the link to be on your verified domain.

### 6. Weak titles and descriptions

A two-word title that doesn't describe the product, a title stuffed with repeated words, or a description copied from the supplier with offers or links in it. These may not always get the product disapproved, but they weaken its visibility significantly.

## The new image requirement: 500×500 pixels in 2027

This is the most important thing to know right now. In the [2026 product data specification update](https://support.google.com/merchants/answer/16989427?hl=en){:target="_blank" rel="noopener"}, Google announced that the minimum resolution for product images will become **500×500 pixels** for all product categories and all marketing methods, starting **January 31, 2027**.

Warnings began on April 14, 2026, under the message "Image too small for upcoming enforcement". So if you open the "Needs attention" tab now, you may find a list of products that will be affected.

Google says some small images will be enhanced automatically to meet the requirement, and will show with a warning in the same tab rather than being disapproved. But the permanent fix it recommends is uploading a new image larger than 500×500.

> Stores that upload supplier images as they are, or use downscaled images to speed up pages, are the most exposed to this change. Start reviewing now rather than finding out in February.

### Other updates in 2026

In the same update, Google added new attributes starting April 14, 2026, including:

- **handling_cutoff_time:** a daily cutoff time for processing online orders.
- **minimum_order_value:** the minimum order value required to buy and ship.
- **video_link:** an optional product video link. Videos started becoming eligible to show on June 30, 2026.

<img src="/assets/img/uploads/google-merchant-feed-errors-images.webp" alt="Comparison of a product image smaller than 500×500 pixels and an acceptable image in a Google Merchant Center feed before the January 31, 2027 deadline" width="1200" height="675" loading="lazy" decoding="async">

## How do you fix Merchant Center product feed errors?

### Fixing product by product

According to Google, you start inside Merchant Center: open **Products**, then the **Needs attention** tab, filter the affected products, choose the product and **Edit product**, correct the value and save. This works well if only a few products are disapproved.

### Fixing in bulk

If the error repeats across dozens of products, download a CSV of the affected products, compare the values with your website, then re-upload the corrected data. Better still, fix the cause at the source, meaning in your store platform or the spreadsheet that generates the feed, not only in Merchant Center. Otherwise the error comes back with the next update.

### After fixing

Request a **website recrawl**, or wait for Googlebot to recrawl the product, which Google says happens within the following hours or days. If you request the recrawl manually, the website review can take up to 12 hours, and you can't submit a new request during that time. If you're sure the data is correct, choose "I disagree with the issue". We explained when an appeal is the right decision in [reinstating a Google Merchant Center account and requesting a review](/en/blog/merchant-center-reinstatement/).

## Choose the right data source for your store

Many Merchant Center feed errors are caused by how the data is sent, not the data itself. Google offers several methods, and each has a weak point:

| Method | Suits | Weak point |
|---|---|---|
| Platform app (Salla, Shopify) | Most hosted stores | Depends on the store's own data being correct |
| Google Sheets | Small stores with few products | Manual updates lag behind the store |
| Product file or scheduled upload | Stores with a system that generates files | Lags between scheduled runs |
| Automatic import from the website | Stores with correct structured data | Google crawls the site at least once every 24 hours |
| Merchant API | Large stores with a technical team | Needs development and maintenance |

The rule: the bigger the time gap between a store update and a feed update, the more likely price and availability mismatches become. If you're starting from scratch, review the connection options in [creating a Google Merchant Center account and connecting your store](/en/blog/google-merchant-center-setup/).

## Notes on Merchant Center feeds for Gulf stores

### Currency and price format

The specification requires the price to be a number with an ISO 4217 currency code, such as SAR for the Saudi riyal or AED for the UAE dirham, using a dot as the decimal separator. It's safest to write feed numbers in Western digits (249) rather than Eastern Arabic digits (٢٤٩), even if your store shows Eastern Arabic digits to visitors, because all the specification's examples use that format.

### Title and description language

If your store is in Arabic, write your Merchant Center feed titles and descriptions in Arabic too, because Google requires the language to match between the website and the product data. You can include the brand name in Latin letters inside the Arabic title, because many shoppers search with it.

### Bilingual stores

Each language version of the store needs data in its own language with its own link. Don't send an English title with a link that opens an Arabic page. That's a mismatch the reviewer sees immediately.

## A weekly routine for a healthy Merchant Center feed

A product feed doesn't need hours of monitoring, just a steady habit. Here's a simple twenty-minute weekly routine:

1. Open the "Needs attention" tab and sort issues by the number of affected products.
2. Handle what's disapproving products first, then warnings that will turn into disapprovals, such as the small image warning.
3. Pick five random products and compare their feed price and availability with their pages in the store.
4. Review new products added during the week: title, image, brand and identifier.
5. Note any error that repeated, and look for its cause at the source, not in the product.

A store that sticks to this routine sees feed errors while they're small, before they become hundreds of disapproved products on an important day.

## The other side: a correct Merchant Center feed that doesn't sell

Here the equation flips. You can reach a feed with no disapprovals at all, every product "approved", and still get no clicks. The reason is that approval is a condition for showing, not a guarantee of it.

A feed that sells goes beyond the minimum:

- **A title that starts with what people search for:** product type, then brand, then the key feature, then size or volume. "Men's oud perfume 100 ml" is stronger than "New luxury edition".
- **Additional images:** Google allows extra images through additional_image_link, so use them to show the product from different angles.
- **A description that answers questions:** material, size, use and contents, in the store's own language.
- **Completed optional attributes:** color, size and material help Google match your product with more specific searches.

## Illustrative example: 300 products disapproved overnight

*An illustrative composite scenario to explain the idea, not the story of a specific real client. The details are hypothetical; the steps are based on the Google guidelines cited in this article.*

A home goods store launches its White Friday sale at midnight. The owner changes the prices in the store and goes to bed satisfied. In the morning, hundreds of products are "not approved" for price mismatch, on the most important sales day of the year.

The reason is simple and painful: the feed updates once a day at a fixed time, while the prices changed at midnight. For hours Google saw two different prices for each product, so it disapproved them.

The fix wasn't in Merchant Center, it was in how the store worked. The next season, the owner scheduled a feed update right after changing prices, and used the sale price attribute with start and end dates instead of editing the base price by hand. The season passed with hardly any disapprovals, and discounted products showed with their new price at the right time.

## When do you need help with your product feed?

If your store has thousands of products, runs in several currencies, or keeps getting price errors despite fixes, the problem is usually in the structure of the feed itself rather than any single product. See our [Merchant Center problem-solving service](/en/merchant-center/), and if the issue is in your product pages' structured data, that's part of our [SEO services](/en/seo/) too.

Before any step, it helps to know where your website stands in general: **Mr Profit offers a free Domain Authority check with a clear explanation of your website's problems**. Domain Authority is a Moz metric that estimates a domain's strength in search engines. It isn't an official Google metric, but it's a useful practical indicator. [Fill in the free audit form](/en/#audit) and we'll send you the result.

## Conclusion

The Google Merchant Center product feed is how Google sees your store before it sees it for itself. Most of its errors are simple: a price that didn't update, a small image or a wrong identifier. But when they pile up, products disappear exactly when you need them most.

Check the "Needs attention" tab now, start with the image warnings before January 31, 2027, and make feed updates follow store changes, not the other way round. And if you're new to the tool, start with [the complete guide to Google Merchant Center](/en/blog/google-merchant-center-guide/).
