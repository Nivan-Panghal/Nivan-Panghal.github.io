---
title: Vibe code. Then verify.
date: 2026-12-08
summary: Using AI to write code doesn’t tell you whether someone can engineer. Look at how they understand, test, and secure what they ship.
category: Engineering
tags: [AI, testing, Playwright, software engineering]
---

People argue about vibe coding like the label tells you everything about the person using it. It doesn’t.

I’ve spent about two years building SaaS products with AI coding tools. I use Claude to move faster, explore an implementation, and get unstuck. I still need to understand the code I ship. If something breaks, I need to trace it, explain it, and fix it.

## Fast is useful when the work holds up

My process includes unit tests for small pieces of logic, integration tests for the boundaries between services, and Playwright for end-to-end flows. I think about edge cases too: empty data, invalid input, failed requests, retries, and users who should not have access.

Security belongs in that same conversation. In Supabase, table policies, permissions, and data access matter just as much as whether the page renders. A feature that works while exposing someone else’s data is not finished.

## The label hides a big difference

Some new builders accept whatever the model gives them and ship code they can’t explain. That happens. It doesn’t describe every person who uses AI to write code.

An engineer with SaaS experience can use AI and still make the technical decisions, understand the tradeoffs, test the system, and own what happens in production. After two years of building, debugging, and shipping with these tools, I’m faster and I’ve learned a lot. The learning came from doing the work: following bugs through the stack, testing assumptions, and fixing the parts that didn’t hold up.

So when someone says vibe coders can’t be software engineers, I think they’re mixing up a tool with the person using it. Judge the work and the engineering habits behind it. If someone can explain what they built, test it properly, handle edge cases, and protect the data, AI assistance doesn’t make their engineering less real.
