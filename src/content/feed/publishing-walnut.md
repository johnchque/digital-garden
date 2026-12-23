---
title: "Publishing Walnut"
date: 2026-12-22
---
Today I published [[walnut|Walnut]], a music player for Android that I have been building since October.

I built it for my own music library. There is no account, no streaming and no tracking. It just plays the songs already on your phone.

Before Walnut, I used [BlackPlayer EX](https://play.google.com/store/apps/details?id=com.kodarkooperativet.blackplayerex), but it has not been updated in a while. What I loved most about it was how smooth it felt, so that became the focus of Walnut. A lot of the work went into making song switching feel instant: the song you tap starts first, and the rest of the queue loads once it is playing. It was also inspired by [Petrichor](https://github.com/kushalpandya/Petrichor), a native music player for the Mac.

Walnut is written in Kotlin with Jetpack Compose and Media3, and it uses no third-party libraries beyond AndroidX, Media3 and Kotlin's own. The code is open source under the GPL-3.0 license on [GitHub](https://github.com/johnchque/walnut).

So far I have only tested it on Android 16. If you try it on an older version, I would love to hear how it goes.
