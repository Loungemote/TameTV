---
layout: page
title: Privacy Policy
seo_title: "Privacy Policy: Local Wi-Fi TV Remote App · TameTV"
permalink: /privacy/
dated: true
last_modified_at: 2026-12-18
lead: TameTV is a Wi-Fi TV remote for iPhone, iPad, and Android. This policy explains what data each version uses and the controls you have.
description: How TameTV handles local TV control, camera and microphone features, show search, iCloud Keychain, casting, purchases, diagnostics, and attribution.
---

## Summary

<div class="summary" markdown="1">

- TameTV has no app accounts and shows no in-app advertising.
- Remote commands go directly from your phone to the selected TV on your local network. We do not relay them through our servers. When family helps you over FaceTime on iPhone or iPad, their key presses reach your phone through Apple's SharePlay.
- TameTV can use the camera to read your TV's screen and the microphone for voice features or Quiet Ads. TameTV does not save camera images or audio, and does not send them to us.
- In Apps, show search queries go to Wikidata. In Reminders, show schedule lookups go to TVmaze.
- **Share Usage Data** controls Firebase Analytics, Firebase Crashlytics, and Sentry troubleshooting logs. It is on by default, and you can turn it off in the app at any time. On Android versions before 1.6.2 it was off by default. Firebase Remote Config also fetches non-personal app configuration (such as update notices and daily free key allowance) on iOS and Android.
- iOS App Store builds include a purchase management SDK (BearKit) to load plans and verify purchases, plus Adjust and the Facebook SDK for install and purchase attribution. Advertising identifier (IDFA) collection is gated by Apple's App Tracking Transparency (ATT) prompt; if you decline, TameTV keeps working normally without IDFA.
- Android Google Play Release builds include a purchase management SDK (`rc1-max-base`) to create checkout orders and verify Play receipts, plus Adjust and the Facebook SDK for install and purchase attribution. Release builds retain Google's Advertising ID permission (`AD_ID`), and you can reset or delete your Advertising ID in Android **Settings > Privacy > Ads**.
- When iCloud sync is enabled for TameTV Pro on Apple devices, Apple's iCloud Keychain syncs saved TVs and pairing records across your devices.
- Google Cast, and on Android Google's ML Kit text recognition, collect their own SDK diagnostics that Share Usage Data does not control.
- Apple processes iOS payments. Google Play processes Android payments.

</div>

This policy covers TameTV on iOS and Android. The Android package is `com.pesafy.loungemote`, distributed through the Google Play developer account Saleslify Technologies. In this policy, "we" means the developer of TameTV.

## Camera and microphone {#camera-and-microphone}

TameTV can use your phone's camera and microphone on Android, iPhone, and iPad. It asks for each permission the first time a feature needs it. If you decline, the rest of the app keeps working.

### Camera

The camera reads your TV's screen or label:

- to scan a pairing code shown on the TV so you do not have to type it,
- in Camera Assist, to read TV settings menus and guide or press the next key,
- in TV Photo ID, to identify a TV brand or model from a photo of its label.

Text recognition runs on your device: Apple's Vision framework on iPhone and iPad, and Google's ML Kit text recognition (part of Google Play services) on Android. TameTV does not save camera images or recognized text and does not send them to us. ML Kit does not send images or recognized text to Google, but it sends Google its own performance and usage metrics (including device model and Android version). Share Usage Data does not control ML Kit diagnostics. See [Google's ML Kit terms](https://developers.google.com/ml-kit/terms).

### Microphone

- **Camera Assist.** While TameTV presses keys for you, it listens on-device for the word "Stop". If on-device speech recognition is unavailable, it does not listen.
- **Quiet Ads** (TameTV Pro). Measures ambient TV loudness on your phone to turn down loud commercials. It measures volume level only and does not recognize words or record audio.
- **Voice search** (TameTV Pro). Your phone's speech recognition converts speech into text, and TameTV sends the resulting text to your TV.
- **Voice typing.** On the keyboard screen, the microphone opens your system's dictation service. TameTV receives only the resulting text and sends it to the TV.

TameTV does not save audio and does not send audio to our servers. For voice search and voice typing, system speech recognition is provided by Apple on iPhone and iPad or your device's speech service on Android, under that provider's own privacy policy, such as [Apple's](https://www.apple.com/legal/privacy/) or [Google's](https://policies.google.com/privacy).

You can revoke camera or microphone permissions at any time in your phone's system settings.

## Show search and reminders {#show-search}

When you search for a film or series in **Apps**, TameTV sends the search words and your language to Wikidata, operated by the Wikimedia Foundation. When you use **Reminders** to look up show schedules, TameTV sends the show query to TVmaze. Those services can log the request, including the search terms and your public IP address, under their own privacy policies. We do not receive those queries on our servers or include search words in our analytics or Sentry logs. Text entered on the remote keyboard goes directly to your TV. Turning off **Share Usage Data** does not change how Apps search or Reminders lookups work. See the [Wikimedia Foundation privacy policy](https://foundation.wikimedia.org/wiki/Policy:Privacy_policy), its [request log documentation](https://wikitech.wikimedia.org/wiki/Data_Platform/Data_Lake/Traffic/Webrequest), and the [TVmaze privacy policy](https://www.tvmaze.com/site/privacy).

## Android privacy

### Local data, background services, and TV control

The Android app is `com.pesafy.loungemote` (with companion TV app `com.pesafy.loungemote.tv`), distributed through the Google Play account of Saleslify Technologies. It stores saved TV names, local network addresses, models, settings, recent cast links, and playlists on your device. Pairing records use AES-GCM with a non-exportable key in Android Keystore; for an Apple TV they include the keys exchanged when pairing, and Android TV client keys stay in Android Keystore. Device-scoped pairing credentials, commercial SDK install identity/invite state, and commerce journal state are excluded from Android cloud backups and device transfers (`allowBackup` is off and data-extraction rules exclude them).

Remove a TV in the app to delete its saved pairing records. Clear recent links and playlists in the app to remove those entries. Android's app-data controls remove all local app records.

Remote keys and typed text go directly to the selected TV over your local Wi-Fi (or over local Bluetooth HID if you use **Bluetooth Backup** on Android 9.0+; TameTV does not scan for nearby Bluetooth devices). When you use **Reminders**, matching followed sports teams against device Calendar entries (`READ_CALENDAR`) runs strictly on your phone without uploading calendar events.

Two foreground playback services (`mediaPlayback`) run only while active:

- **Local media casting (`CastService`):** When you cast photos, videos, or audio from your Android device, the receiver loads the chosen file from a temporary token-protected local HTTP server on your Wi-Fi IP while TameTV keeps playback running in the background or when the screen is off.
- **Listen on Phone (`TVSoundService`):** On compatible Roku TVs, TameTV receives the TV's local Wi-Fi RTP audio stream on UDP port 6970 and plays it to your phone or headphones in the background or with the screen off until stopped.

Some local TV protocols, local media routes, and user-entered `http://` media links use unencrypted transport on your home network or playback target, whereas off-device analytics, remote configuration, show lookup, and purchase/attribution SDK endpoints use HTTPS/TLS.

If you save a Tune-up share card, the app saves that single image to your photos.

### Google Cast

Google Cast can send anonymous discovery, session, mobile-device, and app information to Google for SDK analytics and performance improvement. Google states that these logs use encrypted transport and that apps and users cannot disable or delete this SDK data. The Share Usage Data switch does not control it. See [Google's Cast SDK disclosure](https://developers.google.com/cast/docs/android_sender/data_disclosure) and [Google's privacy policy](https://policies.google.com/privacy).

### Usage data, crash reports, troubleshooting logs, and remote configuration {#android-usage-data-and-crash-reports}

On Android, **Settings > Privacy > Share Usage Data** is on by default starting with version 1.6.2, and you can turn it off at any time. Earlier versions had it off by default; if your app has already saved this setting, updating keeps it. One switch controls Firebase Analytics, Firebase Crashlytics, and Sentry troubleshooting logs. Automatic screen reporting, `AD_ID` collection by Firebase Analytics, and Google ad personalization signals stay disabled either way.

When it is on, the Android app sends:

- usage events to Firebase Analytics, such as which screen opens, whether a TV connection succeeds or fails, session press totals (not specific keys), whether a cast starts, and Tune-up or cleanup check outcomes,
- the TV platform (such as Google TV or Fire TV) and brand selected in setup guides,
- crash reports to Firebase Crashlytics: crash stack traces, app and Android versions, device model, and recent app events before the crash,
- structured troubleshooting logs to Sentry (with Sentry crash reporting disabled on Android): app actions, TV platform, button categories, timings, error categories, Listen on Phone audio quality telemetry (`tv_sound_quality`), and deduplicated purchase/entitlement funnel states grouped under a random diagnostic session ID,
- SDK metadata added by Firebase: a random installation identifier, device model, Android version, and coarse country or region derived from IP address.

Android analytics and Sentry reports exclude TV names or model numbers, IP or MAC addresses, Wi-Fi network names, serial numbers, typed or spoken text, TV messages, launched TV app names, camera images or OCR text, cast file names or links, pairing codes or keys, Google Account details, email addresses, and purchase tokens.

**Firebase Remote Config** starts automatically in Android Release builds over HTTPS using a Firebase Installations ID solely to fetch non-personal app configuration (daily free allowance, retention offer availability, and app update policy).

Firebase Analytics keeps Google's advertising features and `AD_ID` collection turned off; Google retains event-level data for up to 14 months and crash reports for 90 days. Turning off **Share Usage Data** stops further Analytics, Crashlytics, and Sentry reporting and deletes unsent Crashlytics reports. Commercial purchase and attribution SDKs included in Google Play Release builds are described below. See [Google's privacy policy](https://policies.google.com/privacy) and [how Google uses data from apps that use its services](https://policies.google.com/technologies/partner-sites).

### Google Play purchases, install attribution, and support

Google Play processes Android payments. The app verifies purchase signatures locally, acknowledges completed purchases, and restores Pro access using your Google Play purchase history. We never receive your payment-card details. Active Weekly and Yearly subscribers can also upgrade plans inside the app (**Settings > TameTV Pro > Upgrade Plan** — Weekly to Yearly via Google Play prorated billing, or Weekly/Yearly to one-time Lifetime). Upgrading to Lifetime does not automatically cancel an existing subscription; cancel it in Google Play (**Manage Subscription**).

In Google Play Release builds (physically excluded from non-production test and TV builds), TameTV includes a commercial purchase and attribution SDK (`rc1-max-base`) alongside transitive **Adjust** and **Meta/Facebook Android SDK** (`AdvertiserIDCollectionEnabled=false`, `AutoLogAppEventsEnabled=true`). Independently of **Share Usage Data**, this SDK coordinates Play checkout order creation, receipt verification, vendor install invite code binding, and paywall/purchase funnel events (`paywall_viewed`, `paywall_sub_click`, `paywall_dismissed`, `sub_purchased_c`), while Adjust and the Meta SDK perform install/campaign attribution and automatic app/purchase event logging. Release builds retain the Android Advertising ID permission (`com.google.android.gms.permission.AD_ID`) for attribution, analytics, and fraud prevention; TameTV displays no in-app ads and removes AdMob metadata. You can reset or delete Google's Advertising ID at any time in Android **Settings > Privacy > Ads**.

Google Play In-App Updates and In-App Review communicate with Google Play (`com.android.vending`) when installed from Play to check for updates or show the review prompt.

The support address is [{{ site.email }}](mailto:{{ site.email }}). You can review a support message before sending it. The app can attach a diagnostics file with private TV identifiers removed. We use support email only to reply, and you can ask us to delete it. Anonymous SDK records from Google Cast, ML Kit, or third-party attribution SDKs cannot be deleted per user.

## iPhone and iPad privacy

The iPhone and iPad app is distributed on the App Store. The sections below describe iOS and iPadOS specifics. Camera and microphone, show search and reminders, website, children, and contact sections apply to both platforms.

## iOS: local network access {#local-network-access}

The app requests Local Network permission to:

- discover TVs and streaming devices on your Wi-Fi network,
- send remote control commands to the TV you select,
- wake a compatible TV with Wake-on-LAN,
- serve photos, videos, and links that you choose to cast.

Remote control commands stay on your local network between your Apple device and your TV, except when helping family over FaceTime.

## iOS: casting {#casting}

When you cast a local photo or video from iPhone or iPad, TameTV serves that selected file over your local Wi-Fi while it plays without uploading it to our servers. When you cast a web link or open a video link in the TV's own app, the TV loads the URL directly from the host site.

Recent links and playlists are stored only on your device and can be cleared in the app.

Casting to Chromecast and Google Cast devices uses Google's Cast SDK, which starts only when you cast. It sends Google diagnostic and cast-session data, a device identifier, and a coarse location derived from IP address. See [Google's privacy policy](https://policies.google.com/privacy).

## iOS: usage data, crash reports, and remote configuration {#usage-data-and-crash-reports}

The iOS app uses Google Analytics for Firebase and Firebase Crashlytics to understand feature usage, connection reliability, and crashes, and Firebase Remote Config to fetch non-personal app configuration (such as update notices and daily free key allowance). **Share Usage Data** is on by default on iPhone and iPad, and you can turn it off at any time in **Settings > Privacy > Share Usage Data**. The same switch controls Sentry troubleshooting logs.

When **Share Usage Data** is on, the app sends to Firebase:

- app usage events, such as screens opened, connection success or error codes, session key press counts (totals, not specific keys), cast starts, Tune-up or cleanup outcomes, setup guide brand selections, and FaceTime help session duration and press counts,
- the TV platform (such as Roku or Samsung) and model identifier reported by the TV,
- app settings (such as layout and language) and Pro plan status,
- purchase events (product identifier, price, and currency),
- crash reports (stack trace, app and iOS versions, device model, and pre-crash breadcrumbs),
- Firebase SDK metadata (random app instance ID, device model, iOS version, and coarse country or region from IP address).

iOS Firebase reports exclude TV names, IP or MAC addresses, Wi-Fi names, serial numbers, typed or spoken words, TV messages, launched TV app names, Apple TV Now Playing titles, camera frames or OCR text, cast media filenames or links, pairing keys, Apple Account details, email addresses, and transaction IDs.

Google retains event-level data for up to 14 months and crash reports for 90 days. Turning off **Share Usage Data** stops Firebase Analytics and Crashlytics immediately and clears unsent crash reports. See [Google's privacy policy](https://policies.google.com/privacy) and [how Google uses data from apps that use its services](https://policies.google.com/technologies/partner-sites).

## iOS: troubleshooting logs {#troubleshooting-logs}

When **Share Usage Data** is on, TameTV sends diagnostic logs to Sentry so we can troubleshoot connection failures, slow commands, or purchase errors. Logs can include app actions, TV platform, button categories, timings, error categories, and purchase outcomes grouped under a random diagnostic session ID.

Sentry logs exclude TV names and model numbers, local network addresses, pairing credentials, typed or spoken words, show search terms, media filenames and links, email addresses, and Apple Account details. Turning off **Settings > Privacy > Share Usage Data** stops Sentry log transmission and clears the local unsent log cache. If you include a diagnostic session ID in a support email, we can locate or delete logs associated with that ID on request.

## iOS: purchases and install attribution {#purchases}

Apple processes all iOS payments through the App Store. We do not receive your payment card details, Apple Account, or email address.

App Store builds link a purchase management SDK (BearKit) to load available Pro plans, verify StoreKit orders, and record purchase outcomes so Pro access stays reliable across launches and restores. This purchase infrastructure runs independently of the Share Usage Data toggle.

App Store builds also include Adjust and the Facebook SDK to measure install sources and purchase conversions from marketing campaigns. On first launch, iOS asks for your permission through Apple's App Tracking Transparency (ATT) prompt before allowing access to Apple's advertising identifier (IDFA). If you choose **Ask App Not to Track**, IDFA collection stays off and TameTV continues working normally. You can change this choice at any time in **Settings > Privacy & Security > Tracking** on your iPhone or iPad.

## iOS: help over FaceTime {#help-over-facetime}

On a FaceTime call, a family member using TameTV can press keys and type on your TV after you approve the request. This runs over Apple's SharePlay:

- your device shares the allowed TV's display name, platform, connection status, and supported keys, never its IP address or pairing keys,
- key presses and typed text travel through Apple's SharePlay to your device, which relays them to your TV over local Wi-Fi.

These messages pass through Apple's FaceTime and SharePlay service, not our servers, and TameTV does not store them. Either participant can stop help at any time, and it ends automatically when the call ends. See [Apple's privacy policy](https://www.apple.com/legal/privacy/).

## iOS: saved TVs, HomeKit, Calendars, and iCloud Keychain {#data-stored-on-your-device}

To reconnect quickly, the app stores on your device:

- the name, model, platform, IP address, and MAC address of each saved TV,
- pairing credentials (such as access tokens, certificate fingerprints, Android TV client keys, or Apple TV pairing keys) stored in the iOS Keychain.

With TameTV Pro and **Use on iPad and Mac** enabled, Apple's end-to-end encrypted iCloud Keychain syncs saved TVs and pairing records across devices signed into your Apple Account. TameTV does not send those records to our servers. See [Apple's iCloud data security overview](https://support.apple.com/en-us/102651).

Optional iOS integrations request permission only when you enable them:

- **HomeKit:** lets optional TameTV Scenes trigger your Home app lighting scenes alongside TV power. HomeKit data stays on your device.
- **Calendars:** lets optional Game & Show Reminders schedule on-device alerts.
- **Photos (Add Only):** saves a Tune-up summary card only when you tap Save. Casting accesses only the specific photos or videos you pick.

To remove a TV's pairing data, open **Settings > TVs > Forget This TV** in the app.

## iOS: support emails {#support-emails}

If you choose **Contact Support** or **Report Problem** in the app, it drafts an email to [{{ site.email }}](mailto:{{ site.email }}) and can attach a diagnostics file (app version, iOS version, TV platforms, recent connection errors, and optional diagnostic session ID). IP addresses, MAC addresses, TV names, and serial numbers are stripped before attaching, and you can inspect the email before sending. We use support correspondence only to respond and will delete it on request.

## iOS: diagnostics from Apple {#diagnostics-from-apple}

If you enable **Share With App Developers** in iOS **Settings > Privacy & Security > Analytics & Improvements**, Apple may share anonymized crash logs and usage metrics with us.

## This website

This website uses no cookies, no analytics, and no advertising, and loads no third-party scripts or fonts. It is hosted on GitHub Pages. Like any web host, GitHub receives standard request logs such as your IP address. See the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Your choices and rights {#your-ios-choices-and-rights}

TameTV has no app accounts. You can:

- turn off **Settings > Privacy > Share Usage Data** in the app to stop Firebase Analytics, Firebase Crashlytics, and Sentry troubleshooting logs,
- decline or revoke tracking permission in iOS **Settings > Privacy & Security > Tracking** to block IDFA collection, or reset or delete your Google Advertising ID in Android **Settings > Privacy > Ads**,
- turn off **Use on iPad and Mac** (or **Use on iPhone and Mac**) in TameTV settings to stop iCloud Keychain sync,
- forget a TV in the app to delete its saved pairing data, or clear recent links and playlists,
- revoke Local Network, Camera, Microphone, Speech Recognition, HomeKit, Calendar, or Bluetooth permissions in your device's system settings,
- delete the app to remove its local data.

If you have emailed us, you can ask for a copy of your messages or ask us to delete them. Depending on where you live (including the EEA, UK, and California), you may have additional rights under local privacy law. Email us to make a request.

## Children

The app is not directed to children under 13, and we do not knowingly collect personal data from children.

## Changes to this policy

If we change how TameTV handles data, we will update this page and revise the effective date above.

## Contact

If you have questions about this policy, email [{{ site.email }}](mailto:{{ site.email }}).
