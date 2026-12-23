---
title: "Walnut"
date: 2026-12-22
description: "A fast, offline music player for Android. No account, no streaming, no tracking, and instant song switching."
type: "app"
role: "Developer"
---

Walnut is a music player for Android that plays the music already on your phone. It has no account, no streaming and no tracking. Above all, it is built so that switching songs feels instant.

The code is open source under the GPL-3.0 license: [github.com/johnchque/walnut](https://github.com/johnchque/walnut).

## What it does

- Your library sorted by artist or by song, with artist and album pages in disc and track order.
- A mini-player that slides up into a Now Playing screen whose background is made from the album cover's colors.
- A queue you can reorder by dragging. Shuffle reorders the queue itself, so it always shows exactly what plays next.
- Background playback with notification, lock screen, headphone and Bluetooth controls.
- It picks up where you left off, even after Android closes the app.
- A home-screen widget that adapts its text color to your wallpaper.

## How it's built

Walnut is written in Kotlin with Jetpack Compose and Media3, for Android 12 and newer. It reads your music from Android's MediaStore and caches it in Room, so the app opens straight to your library.

A few rules shaped the code:

- **Fast song switching:** tapping a song in a new list starts that song first and loads the rest of the queue once it's playing.
- **Stable APIs only:** no experimental AndroidX or Media3 APIs, with two documented exceptions.
- **Small and light:** no third-party libraries beyond AndroidX, Media3 and Kotlin's own.

I started it in October 2026 and published it on December 22, 2026.
