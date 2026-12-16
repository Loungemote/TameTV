---
layout: page
title: Support
seo_title: "TameTV Support: TV Remote Setup, Pairing & Troubleshooting"
permalink: /support/
schema_type: ContactPage
last_modified_at: 2026-12-16
lead: Answers to common questions about TameTV, setup fixes for supported TVs, and how to reach us by email.
description: Get help with TameTV. Supported TVs, fixes for discovery, pairing, and power-on issues, purchases, and support contact.
faq:
  - q: Which TVs and streaming devices work with TameTV?
    a: TameTV supports 13 smart TV platforms over Wi-Fi, including Roku, Samsung (Tizen 2016+ and 2010 to 2013 models), LG webOS, Android TV and Google TV, Amazon Fire TV, Vizio SmartCast, Sony Bravia, Panasonic VIERA (2011+), Xiaomi PatchWall, Hisense VIDAA, Philips (Titan OS and Saphi), Vestel (Toshiba, Hitachi, JVC, Bush, Finlux, Telefunken, Medion), and Apple TV (HD and 4K). Roku TV, Google TV, and Fire TV models from TCL, Sharp, Insignia, onn, Philco, and AOC also work. TameTV requires iOS 17.0 / iPadOS 17.0 or later, or Android 8.0 or later.
  - q: Why can't TameTV find my TV?
    a: Make sure the TV is turned on and connected to the same Wi-Fi network as your phone, not a guest network. Allow Nearby devices on Android or Local Network access for TameTV in iOS Settings. On Roku, set Control by mobile apps to Default or Permissive; on Vestel TVs, enable Virtual Remote or SmartCenter; on Sony or Panasonic, enable Remote Start / IP Control or TV Remote. You can also choose Add by IP address in the app.
  - q: Why does my TV ask me to allow the connection or enter a pairing code?
    a: The first time you connect, Samsung and LG TVs ask you to select Allow on the TV screen. Android TV, Google TV, Fire TV, Vizio, Sony, Hisense, Philips Titan OS, Apple TV, and newer Panasonic TVs display a one-time pairing code to enter or scan in TameTV. Roku, Xiaomi, Vestel, Philips Saphi, and older Panasonic TVs connect without a pairing code.
  - q: Why can't TameTV turn on my TV over Wi-Fi?
    a: Enable network wake in your TV's settings, such as Power On with Mobile on Samsung (2010 to 2013 Samsung models cannot wake over Wi-Fi), Turn on via Wi-Fi or Mobile TV On on LG, Fast TV start on Roku TV, or Powered On by Apps in TV Remote App Settings on Panasonic.
  - q: What is included in the free tier and TameTV Pro?
    a: TameTV is free to download with no ads and no account. Setup, Demo TV, the Simple layout, TV switching, Privacy Tune-up guides, Clean Up This TV, Home Network Privacy check, TV Photo ID, Night Volume Limit, Wake-on-LAN, receiving FaceTime help, and 10 free basic remote presses per day are free. TameTV Pro (Weekly, Yearly, or one-time Lifetime; with Apple Family Sharing for up to 6 people on iOS) unlocks unlimited presses, keyboard, voice search, apps, touchpad, casting, Quiet Ads, Family & Home tools, Lock Screen remote, Siri, and Shortcuts.
  - q: How do I restore purchases or cancel a TameTV Pro subscription?
    a: To restore a purchase, open Settings in TameTV and tap Restore Purchases with the same Apple Account or Google Account (purchases do not transfer between iOS and Android). To cancel on iOS, open Settings, tap your name, then Subscriptions and cancel TameTV at least 24 hours before renewal. On Android, open Google Play, tap Profile, Payments & subscriptions, Subscriptions, and cancel TameTV before renewal. Deleting the app does not cancel a subscription.
  - q: How do I request a refund for TameTV Pro?
    a: Request refunds directly through the store that handled your payment, using reportaproblem.apple.com for iOS App Store purchases or Google Play refund help for Android purchases.
---

<div class="contact-card">
  <div>
    <h2 id="contact">Contact us</h2>
    <p>Include your TV brand and model, plus your iOS or Android version. We reply by email.</p>
  </div>
  <a class="button button--ghost" href="mailto:{{ site.email }}">{% include icon.html name="mail" %}{{ site.email }}</a>
</div>

In the app, **Contact Support** starts an email to {{ site.email }} and can attach a diagnostics file with private TV details removed.

## Supported devices

<ul class="device-table">
  {%- for p in site.data.platforms %}
  <li><strong><a href="{{ p.page | relative_url }}">{{ p.name }}</a></strong><span>{{ p.detail }}</span></li>
  {%- endfor %}
</ul>

Roku TV, Google TV, and Fire TV models from brands like TCL, Sharp, Insignia, onn, Philco, and AOC connect through that platform. Philips and Panasonic TVs running Google TV or Fire TV connect as those platforms.

Casting works with compatible Chromecast, Google Cast, Roku, LG, and DLNA receivers; supported formats depend on the receiver. Casting to Fire TV is not supported, and Apple TV receives photos and videos over AirPlay.

Your phone or tablet and your TV must be on the same Wi-Fi network (Android 9.0+ also supports Bluetooth Backup). TameTV requires **iOS 17.0 / iPadOS 17.0 or later** on Apple devices, or **Android 8.0 or later** on Android phones and tablets.
{% include store-badge.html lazy=true %}

## The app cannot find my TV

1. Make sure the TV is turned on.
2. Connect your phone or tablet and your TV to the same Wi-Fi network. Guest Wi-Fi networks often block communication between devices.
3. **Android:** allow **Nearby devices** when prompted. **iOS:** open **Settings > Privacy & Security > Local Network** and turn on **TameTV**.
4. **Roku:** open **Settings > System > Advanced system settings > Control by mobile apps** and set **Network access** to **Default** or **Permissive**.
5. **Vestel smart TVs (Toshiba, Hitachi, JVC, Bush, Finlux, Telefunken, Medion):** turn on **Virtual Remote** or **SmartCenter** in the TV's network or more settings.
6. **Sony and Panasonic:** enable **Remote Start / IP Control** (or **Control remotely** on some Sony models) or **TV Remote** (Panasonic) in the TV's network settings.
7. Close and reopen TameTV. If the TV still does not appear, restart the TV and your router, or choose **Add by IP address** in the app and enter the IP from the TV's network settings.

If you recently used CleanYourTV or another ADB cleanup tool on Google TV, Android TV, or Fire TV and the remote or casting stopped working, run the [after-a-tv-cleanup check]({{ '/after-a-tv-cleanup/' | relative_url }}) to see which settings to restore and verify network debugging is off.

## The TV asks me to allow the connection

The first time you connect, Samsung and LG TVs show an on-screen prompt. Select **Allow** using the TV's remote or the buttons on the TV.

Android TV, Google TV, Fire TV, Vizio, Sony, Hisense, Philips Titan OS, Apple TV, and newer Panasonic TVs display a pairing code. Enter that code in TameTV (or scan it with the camera). Roku, Xiaomi, Vestel, Philips Saphi, and older Panasonic TVs connect without a pairing code.

## The app cannot turn on my TV

Enable network wake on your TV:

- **Samsung:** Power On with Mobile (2010 to 2013 Samsung models cannot wake over Wi-Fi)
- **LG:** Turn on via Wi-Fi or Mobile TV On
- **Roku TV:** Fast TV start
- **Panasonic:** Powered On by Apps, in TV Remote App Settings

Menu names vary by TV model and software version.

## Casting stops when I close the app

Local photos and videos play from a temporary HTTP server on your phone or tablet. Keep TameTV open in the foreground during local playback. Internet links load directly on the receiver, so those can continue playing after you switch apps.

## Screen mirroring

Media casting sends chosen photos, videos, audio, or links to the TV. Full screen mirroring uses Android's built-in Cast settings or Apple AirPlay, depending on phone and TV compatibility. TameTV includes a setup guide rather than its own mirroring protocol.

## Free tier and TameTV Pro

TameTV is free to download with no ads and no account. Setup, Demo TV, the Simple layout, TV switching, Privacy Tune-up guides, Clean Up This TV, Home Network Privacy check, TV Photo ID, Night Volume Limit, Wake-on-LAN, receiving FaceTime help, and **10 free basic remote presses per day** are free.

TameTV Pro unlocks unlimited remote presses and all Pro tools (keyboard, voice search, apps, touchpad, casting, Quiet Ads, Family & Home tools, Lock Screen remote, Siri, and Shortcuts). Plans are Weekly, Yearly, or a one-time Lifetime purchase. On iOS, all TameTV Pro plans include Apple Family Sharing for up to 6 people.

## Restore purchases

Open **Settings** in TameTV and tap **Restore Purchases**. Sign in with the same Apple Account (iOS) or Google Account (Android) used for the purchase. App Store and Google Play purchases are separate and do not transfer between platforms.

## Cancel a subscription

**iOS:** open **Settings > [your name] > Subscriptions**, select **TameTV**, and cancel. See [Apple's instructions](https://support.apple.com/en-us/118428).

**Android:** open **Google Play > Profile > Payments & subscriptions > Subscriptions**, select **TameTV**, and cancel. See [Google Play's instructions](https://support.google.com/googleplay/answer/7018481?hl=en).

Deleting the app does not cancel a subscription. Cancel at least 24 hours before the current billing period renews on iOS, or before renewal on Google Play.

## Refunds

Request refunds through the store that handled payment: [reportaproblem.apple.com](https://reportaproblem.apple.com) for iOS or [Google Play refund help](https://support.google.com/googleplay/answer/2479637?hl=en) for Android.

## Privacy and terms

TameTV has no accounts and shows no in-app ads. Remote commands travel directly over your local Wi-Fi, except during FaceTime help on iOS. Firebase Analytics, Crashlytics, and Sentry troubleshooting logs are controlled by **Settings > Privacy > Share Usage Data** (on by default on iOS, off by default on Android). App Store builds also include purchase management and attribution gated by Apple's tracking prompt (Adjust and Facebook SDK). Google Cast and Android ML Kit collect their own SDK diagnostics. Read our [Privacy Policy]({{ '/privacy/' | relative_url }}) and [Terms of Use]({{ '/terms/' | relative_url }}).

---

<small>{% include trademarks.html %}</small>
