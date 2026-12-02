---
layout: page
title: TeamFloApp
eyebrow: Featured project · Flutter · Firebase · Cloud Functions
permalink: /projects/team-flo.html
---

<p class="btn-row" style="margin-bottom: 32px;"><a class="btn btn-light" href="{{ site.teamflo_app_store }}">App Store</a> <a class="btn btn-light" href="{{ site.teamflo_google_play }}">Google Play</a></p>

<div class="gallery" tabindex="0" aria-label="TeamFloApp screenshots (scroll sideways)">
  <img src="{{ '/assets/img/teamflo/ss1.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Home: gym news, your streak and mat hours">
  <img src="{{ '/assets/img/teamflo/ss2.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Join class in one tap: see what's next and sign up">
  <img src="{{ '/assets/img/teamflo/ss3.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Log every session: classes, photos, energy and sleep">
  <img src="{{ '/assets/img/teamflo/ss4.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Know your game: wins and losses by method and belt">
  <img src="{{ '/assets/img/teamflo/ss5.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Track your rolls: rounds, submissions and techniques">
  <img src="{{ '/assets/img/teamflo/ss6.jpg' | relative_url }}" width="603" height="1311" loading="lazy" alt="Your belt journey: profile, belt history and privacy controls">
</div>

A mobile app I designed and built on my own for a Brazilian Jiu-Jitsu gym. Members use it to track their training, follow the class schedule and connect with their teammates, and staff use it to run attendance, invites, announcements and analytics. It's live on the Apple App Store and Google Play, used by real members of Team Flo BJJ.

---

## Overview

Team Flo gives members one place to manage their training and stay connected with their gym: profiles with belt history, the class schedule, a training journal, a community feed and personal stats. Staff get their own tools for attendance, invites, moderation, gym announcements and business analytics.

The app has grown from a single-gym app into a **multi-gym platform**, built so other BJJ gyms can run their own branded version with their own data kept separate.

- **Status:** Live on the App Store and Google Play (version 1.4.0)
- **Platforms:** iOS and Android
- **Role:** Sole developer
- **CI/CD:** Codemagic

---

## Key Features

### 🥋 Training and Progress
- Profiles with belt rank history, competition record and goals
- Training journal: techniques (with autocomplete from a gym-wide list), submissions, and energy, sleep, water and food ratings, shown on a calendar
- Stats: classes per month, mat hours, weekly streaks, milestones, top techniques and competition win/loss breakdowns

### 📅 Classes and Attendance
- Live class schedule with sign-ups
- Staff confirm attendance, add walk-ins and mark no-shows from the Staff Portal
- A push notification after each class reminds members to log their workout and opens that day's journal entry

### 👥 Community
- Feed with posts of up to 4 photos or videos, comments, likes and @mentions
- Member profiles and training stats
- Report and block tools for posts and comments
- Gym Updates: news and upcoming events from staff, with photos or videos and optional push notifications
- The gym's latest Instagram post, synced automatically every hour

### 📊 Staff Analytics
- Total and active members, plus a retention watch list of members who haven't trained in 2+ weeks
- New members per month and belt rank breakdown
- Weekly check-ins, busiest days, and per-class attendance, fill rate and no-show rate
- Every number can be tapped to see the members behind it

### 🔐 Security and Access
- Invite-only: a gym must invite a member's email, and the email must be verified before the invite is claimed
- Five roles (owner, manager, instructor, front desk, member), enforced in Firestore and Storage security rules
- Roles and gym membership can only be changed on the server
- Full account deletion, an in-app privacy policy and community rules

---

## Technical Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Flutter (Dart) |
| **State Management** | Provider |
| **Backend** | Firebase Authentication, Cloud Firestore, Cloud Storage |
| **Server Logic** | Cloud Functions for Firebase (TypeScript), scheduled jobs, Firebase secrets |
| **Notifications** | Firebase Cloud Messaging, Apple Push Notification service |
| **Integrations** | Meta Graph API (Instagram), Firebase Trigger Email extension |
| **Testing** | Dart unit tests (`flutter_test`), `flutter analyze`, device testing |
| **Deployment** | Codemagic → TestFlight → App Store; Google Play Console |
| **Development Environment** | Windows + VS Code + Android emulator and Android device |

---

## Architecture & Design

### Multi-Gym Data Model
- Each gym's posts, classes and attendance live under `gyms/{gymId}/`, so gyms' data never mixes
- Each gym has a plan that turns feature modules on or off, plus its own logo and brand color
- Team Flo's live data was migrated to this structure in a staged rollout, after confirming every tester was on a compatible app version

### Server-Side Logic (Cloud Functions)
- Push notifications for tags, workout reminders and gym announcements, sent only to members of the right gym
- Invite emails, invite claiming on sign-up, and role changes synced into secure login claims
- An hourly Instagram sync that copies each new post's image into Cloud Storage, because Instagram's image links expire
- Cleanup when a post is deleted (media files and comments), and full account deletion

### Security
- Every Firestore and Storage rule checks both the user's role and that they belong to the gym whose data they're accessing
- API tokens are stored as Firebase secrets, never in the code or the database
- Hiding a button in the app is only for tidiness; the real protection is in the rules and Cloud Functions

---

## Problems I Solved

- **Grey-screen freeze for 3 users:** traced to a date stored in an unexpected format, which crashed the code that reads user data. Fixing the date parsing ended the freeze.
- **Live updates that silently stopped:** a 5-second timeout closed the user-data stream whenever nothing changed. Creating the stream once and removing the timeout made updates near-instant.
- **iOS push notifications failing** with "Invalid APNs credential": a bundle ID mismatch and a missing production key, both fixed in Firebase.
- **A notification shortcut that only worked sometimes:** it ran before the gym's settings loaded when the app was opened from a closed state. It now waits for the data first.

---

## Development Workflow

1. **Local Development**
   - Flutter development on Windows with VS Code
   - Testing on an Android emulator and a physical Android device

2. **Version Control**
   - Untested work lives on Git feature branches and is merged into `main` only after testing
   - Bugs are tracked on a checklist and fixed one at a time

3. **Quality Checks**
   - Unit tests for business rules (for example, the validators for setting up a new gym)
   - `flutter analyze` before each commit

4. **Deployment Pipeline**
   - **iOS:** Codemagic builds in the cloud → TestFlight → App Store review
   - **Android:** signed release bundles → Google Play internal and closed testing → production
   - **Backend:** security rules and Cloud Functions deploy separately with the Firebase CLI, so server fixes go live without an app update

---

## What I Learned

- **Shipping is its own skill.** App store review meant learning code signing, privacy manifests, age ratings, export compliance and store policies on user content.
- **Security belongs on the server,** not in the app's interface.
- **Data design is expensive to change.** Moving to per-gym data needed a careful migration on live data.
- **Asynchronous code needs care.** Several of my hardest bugs came from streams and futures: when data loads, when a stream closes, and what to show while waiting.
- **Work in small, testable steps.** Feature branches, one bug at a time, unit tests and the analyzer made changes safer and easier to undo.

---

## What's Next

- **Gym onboarding (in progress):** a Platform Admin screen and a `createGym` Cloud Function to set up a new gym (branding, plan and the owner's invite) in one step
- **Bringing the app to other BJJ gyms,** with Team Flo as the flagship example
- **More staff tools,** including Instagram controls and a submission counter in journal entries
