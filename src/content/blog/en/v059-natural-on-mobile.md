---
title: "TomaNote 0.5.9: Your Notes, Finally at Home on Mobile"
description: "TomaNote 0.5.9 brings a better mobile experience with a new list view, top search bar, and full-screen editor. Your notes, easier to access wherever you are."
publishDate: "2026-11-30"
author: "camiicode"
tags: ["updates", "mobile", "responsive-design", "development-diary", "productivity"]
featured: true
draft: false
ogImage: "/images/blog/v059-natural-on-mobile/hero.webp"
i18nSlug: v059-natural-on-mobile
---

<br/>

<div style="margin: auto;">
    <img src="/images/blog/v059-natural-on-mobile/hero.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

# TomaNote 0.5.9: Your Notes, Finally at Home on Mobile

For a long time, TomaNote was an app designed primarily for desktop use. You could open it on your phone, browse your notes, and even write new ones, but something never quite felt right: the experience wasn't as comfortable as it should have been.

And that makes sense. A desktop screen and a phone screen are two very different worlds. What works perfectly with a mouse and a large monitor doesn't necessarily work when you have just a few inches of screen space and only your fingers to interact with.

That's why, with version **0.5.9, we decided to rethink the mobile experience**.

We didn't just want TomaNote to fit on a smaller screen. We wanted using it on your phone to feel natural.

The result is a new way to browse your notes, a more accessible search experience, and a writing space that makes much better use of every inch of your screen.

Let's take a look at what's changed.

## Your Notes, Now in a More Comfortable List

Until now, TomaNote used a tab-based system to organize notes. It's a practical way to work on a desktop: you can keep several notes open and switch between them quickly.

However, on a phone, those same tabs ended up taking up too much space. Once you had several notes, finding a particular one could turn into a little adventure involving endless horizontal scrolling.

With version 0.5.9, we changed that experience.

Now, when you use TomaNote on a smaller screen, your notes appear in a **vertical list**, with full titles and more comfortable touch targets.

No more swiping from side to side to find a note. Simply browse the list and select the one you need.

We also paid special attention to pinned notes. Instead of turning them into tiny icons that could easily go unnoticed, they now keep their full titles and appear highlighted in a separate section.

That way, you can spot your most important notes at a glance without losing sight of what they're called.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-01.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## Finding a Note Should Take Seconds

Let's be honest: when you start collecting lots of notes, scrolling through all of them just to find one isn't exactly the best experience.

That's why another change in this release was bringing search closer to where you actually need it.

On mobile devices, you'll now find a **search bar at the top of your notes list**.

Type a word, a phrase, or part of a note's title, and TomaNote will show matching results as you type.

And you don't need to remember the exact title. You can also find notes by searching for words that appear in their content.

Found what you were looking for? Press Enter to open the best match and get straight back to writing.

We also wanted to get one thing right: searching shouldn't disrupt your notes or make you lose your place in the app. Results appear without rebuilding the list or changing your original content.

And when you return to TomaNote on your desktop, the experience remains exactly as it should be. Mobile search and layout changes won't interfere with it.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-02.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## A Space to Write Without Distractions

Finding a note is only half the experience. The other half, of course, is being able to write in it.

In previous versions, the space available for editing on a phone was limited by the different elements of the interface. Between sidebars, controls, and navigation, the writing area could feel a little too cramped.

With version 0.5.9, we decided to give the editor the space it deserves.

Now, when you open a note on your phone, **the editor takes up practically the entire screen**.

The notes list temporarily moves into the background, allowing your content to take center stage.

We also added a back button in the upper-left corner of the writing area.

Its behavior is simple: when you're done writing, tap it and TomaNote saves your changes before taking you back to your notes list.

And there's a small detail that makes a real difference: when you return, your search and scroll position are preserved.

You don't have to start over, reload the app, or search again for the place where you left off.

It's a simple interaction, but these are exactly the kinds of details that make an app feel comfortable to use.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-03.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## Simplicity Takes Work, Too

There's something interesting about software development: the simpler we want an experience to feel for the people using an app, the more attention we need to pay to everything happening behind the scenes.

TomaNote has one important characteristic: **your notes are stored locally in your browser**. We don't rely on a server to store your information, and you don't need a permanent internet connection to work.

That means we need to pay close attention to how changes are saved, how the editor behaves, and how the app responds in different situations.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-04.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

That's why, during the development of version 0.5.9, we strengthened our automated testing process.

Here are the results:

- **813 unit tests:** checking that the different parts of the application work as expected.
- **181 end-to-end (E2E) tests:** checking that features also work when used the way a real person would use them.

That's **994 automated tests in total**.

One of the most important checks simulates an everyday situation: opening TomaNote on a phone, creating a note, writing some content, returning to the list, and verifying that everything is still saved.

Because a beautiful interface isn't much use if your notes disappear when you try to go back to them.

This doesn't mean an app will never have bugs, but it does mean we're working to catch problems before they reach the people who use TomaNote.

## An App That Still Belongs to You

Improving the mobile experience doesn't mean changing what makes TomaNote special.

From the beginning, we've had a fairly simple idea: taking notes shouldn't require creating an account, paying for a subscription, or depending on external services.

That's why TomaNote remains a **local-first application**.

What does that actually mean?

Your notes are stored directly in your browser using local storage. You don't need an account, you don't depend on cloud synchronization, and your information isn't sent to a TomaNote server.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-05.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

TomaNote is also a Progressive Web App (PWA). You can install it through your browser and access it from your device's home screen, with an experience similar to a traditional app.

And yes, you can continue using it offline after it has been properly loaded.

When you're offline, TomaNote lets you know that you're working without an internet connection while keeping its local features available. When your connection comes back, it lets you know that too.

No accounts to manage. No complicated setup.

Just your notes.

This philosophy also shapes our design decisions. We don't want to add features simply because other apps have them. We'd rather ask ourselves whether they actually improve the experience for the people using TomaNote.

Sometimes, making an app better isn't about adding more things. It's about making the things you already have work better.

## What's Next for TomaNote?

Although this release represents an important step forward for the mobile experience, there's still more to come.

Our next stop is **version 0.5.10**, with two important goals:

- **Grid view:** we want to offer another way to browse and visually organize your notes, complementing the existing list view.
- **Editor history improvements:** we'll continue reviewing how undo and redo work to make sure changes to your notes behave as expected.

We've also established a 15-day quality assurance (QA) period for version 0.5.9. During this time, our priority is to monitor its behavior, identify potential issues, and fix any problems before moving on to new features.

We'd rather take the time to get things right.

## A New Way to Take Your Notes Everywhere

If you've already been using TomaNote on your phone, we'd love for you to give it another try.

And if you haven't discovered it yet, this might be a good opportunity.

Version 0.5.9 represents more than just a visual update. It's another step toward an app that we want you to feel comfortable using, no matter which device is in front of you.

Because taking a note should be simple.

An idea you want to remember, a shopping list, something you need to do tomorrow, or simply a thought you don't want to lose.

You don't need much more than that to get started.

## Try TomaNote 0.5.9

TomaNote 0.5.9 is now available at [tomanote.app](https://tomanote.app).

It's free, open source, and you can use it without creating an account.

If you're reading this on your phone, open TomaNote, add it to your home screen, and try the new list view, search bar, and full-screen editor.

We'd love for you to give it a try and, most importantly, tell us about your experience.

---

**Explore TomaNote:** [tomanote.app](https://tomanote.app)

**Explore the project and its source code:** [GitHub - TomaNote/TomaNote](https://github.com/Tomanote/TomaNote)
