---
title: KyoFive Tools overview
description: What each part of KyoFive Tools does.
sidebar:
  label: Overview
---

KyoFive Tools is a desktop companion for FiveM players in the Kyogo Island community. It runs next to FiveM on Windows and helps you with three things: finding a server, joining it quickly, and keeping your game and connection healthy.

## Access

KyoFive Tools is for members of the Kyogo Island Discord. When you open it, it checks that you're a member while the Discord desktop app is running. Until the check succeeds, only the FiveM and RedM pages are locked. System Overview, PC Tools and Settings always work.

If the check keeps failing, you can sign in with Discord in **Settings > Discord login**. A sign-in lasts 14 days, and KyoFive renews it in the background.

## System Overview

The home page shows your PC as an island: how strong your PC is, how it's connected (Wi-Fi or Ethernet), and how healthy your internet looks right now. Point at anything to see what it means. Your last game sessions are listed here too.

## Playing

**Servers** is the Kyogo server list. Each server shows its players, its peak, and whether a ready-made cache is available. Mark servers as favorites to keep them at the top. Your own local servers (for example one you run with [Kyogo Dock](../../kyogo-dock/local-fivem-server/)) appear in their own group.

**Play** joins a server. Before FiveM starts, KyoFive swaps in that server's own cache, sets the game build it needs and applies your player name for that server. Switching between servers doesn't download everything again.

**Scheduled join** joins one server for you at a time you pick. KyoFive reminds you 5 minutes before, with **Join now** and **Cancel**. If your PC is asleep or KyoFive is closed at that time, the join is missed rather than made late.

**Player name** is the name FiveM shows for you. Set one default name, and a different name for any server if you like.

## Caches

Every server you play keeps its own cache: the game files FiveM downloaded for it. The **Caches** page shows each one and its size, and lets you:

- **Swap** to another server's cache.
- **Export** a cache as one ZIP file to share.
- **Download** a ready-made cache, so your first join on a server is much faster.
- Move stored caches to another drive with **Cache folder** (public beta).

## Connection

**Connection check** tests every address of a server and recommends the one that gives you the best connection. It also tells you when your internet provider's DNS is blocking the server.

**DNS Manager** tests public DNS services against yours and switches to a faster one. Windows asks for administrator permission once.

**Speed Test** (in PC Tools) measures download, upload, ping, jitter and lag under load, and tells you how well that suits FiveM.

## Fixing problems

**Repair** checks what commonly breaks FiveM: a page file that's too small, the wrong GPU on a laptop, microphone permissions and more, with a fix for each. **Game Boost** switches Windows to performance mode while you play and puts everything back afterwards.

**Game Sessions** shows how each session went after you play: CPU, memory, GPU temperature, Wi-Fi signal, ping and crashes. Problems are explained with what to do about them.

**Storage Cleaner** frees space from FiveM, RedM and Windows without touching your caches or your player name.

## Game settings

**Game Settings** changes GTA's graphics and display options without starting the game. **Graphics presets** (Performance, Balanced, Quality, Ultra) set them in one click. **Client Config** holds FiveM's own options and keybinds.

## Updates

When a new version is out, KyoFive shows what's new and an **Update** button. Updating takes one click and keeps your settings and caches.
