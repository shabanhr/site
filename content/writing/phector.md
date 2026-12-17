---
title: The story of Phector
description: I spent months building a platform to run every online store from one place.
date: "2026-12-17"
---

Imagine one dashboard that connects to Shopify, WooCommerce, Amazon, Etsy, eBay and 50+ other platforms. Inventory, orders, listings, billing, cashflow, all managed in one place, with an interface that actually feels good to use.

That was Phector. I built it, and it never launched. This is the story.

## How it started

In 2025, right around the time I was leaving my design engineer role at [Multi-Techno](https://www.multi-techno.com/), my boss Muhammad asked if I was down to start something together. He had a plan, and more importantly, he had a client.

His client was using an ERP system to manage multiple projects across multiple platforms. Muhammad told him we were going to build something new and asked if he'd be our first customer. He said yes.

So before we had a product, we already had one customer.

## The deal

Muhammad was already running a company, so the deal was simple on paper. We'd split the company 50/50. I would build the product, and he would invest after it was built. Nobody ever said how much. No number, no timeline.

I said yes anyway. I was excited to build something new, and I didn't think to ask.

## What I built

I had never built a full platform before, and I didn't really know how. So I learned as I went, one thing after another.

I used [Turborepo](https://turborepo.dev) because there would be two apps, one for marketing and one for the platform itself. [Drizzle ORM](https://orm.drizzle.team) handled the database, [Better Auth](https://www.better-auth.com) handled auth, and [Neon](https://neon.com) gave me Postgres. [Resend](https://resend.com) sent the emails, and [Cloudflare R2](https://www.cloudflare.com/products/r2/) stored the files. For the interface, [shadcn/ui](https://ui.shadcn.com), of course.

It took me about three to four months. By the end, it had the Shopify integration, the API integration, and a proper workflow for other platforms to plug into. We also planned really good pricing, the best in the market.

![The Phector product page](https://storage.shabanhaider.com/phector-product-page.png)

## Where I went wrong

Before writing real code, I designed the logo myself. Yes, the same one you saw in my projects section. I was inspired by how [Vercel](https://vercel.com) designs things, and I wanted Phector to feel that polished from day one.

That's where the trouble started. I was obsessed with the design. I kept polishing when I should have been shipping. And here's the thing: it wasn't necessary. At that stage, our client didn't need something beautiful. He needed something that should just work.

## The client left

By the time I was close to a first version, I heard from Muhammad that he had already started working with another provider and wasn't interested anymore. I never got the full details.

I can't blame him. I was too slow, and he didn't wait.

So what was I supposed to do next? I stopped working on it.

## What I took from it

Ship an ugly version first. A working product with a plain interface would have kept our client around. Polish can come after someone is actually using it.

And get the terms before building. Ask for the number, the date, and what each person is putting in.

Still, I'm happy I did it. Not for the money, because there wasn't any, but for the learning. I went from never having built a full platform to building one end to end. Every part of it taught me something I still use today.
