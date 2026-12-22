---
title: Kyogo Dock overview
description: What's in the Kyogo Dock folder and what each part does.
sidebar:
  label: Overview
---

Kyogo Dock is a portable local server for Windows, in the style of Laragon. It runs web projects and your own FiveM or RedM servers from one folder, with as few clicks as possible.

Kyogo Dock is in beta, so screens and steps can still change between versions.

## One folder holds everything

The **Kyogo Root** is the folder Kyogo Dock lives in. It holds the app, the server programs, their settings, your web projects, your databases and the logs. Nothing is installed into Windows, so you can move or copy the folder. `C:\Kyogo Dock` is the recommended place.

Don't put it in `Program Files`: Kyogo Dock needs to write to its own folder, and warns you if it can't.

## Services

A **Service** is a server you start and stop from the Dock:

- **Apache**, the web server, with **PHP** as its language.
- **MySQL**, running MariaDB, the database.
- **FXServer**, the FiveM and RedM game server, with txAdmin.

The Dashboard shows each Service with its CPU and memory use. If a Service stops by itself, Windows shows a notification, and Kyogo Dock can restart it for you.

## Versions

Each Service comes in versions. Kyogo Dock calls one downloaded version a **Build**, such as PHP 8.4 or an FXServer artifact. Download more Builds in **Settings** and switch between them. Node.js and Python download the same way, and Composer comes included.

## Sites

A **Site** is a web project: any folder directly inside `www`. Apache serves each one at its own address, `<folder>.test`. For example `www\shop` opens at `http://shop.test`. If the folder has a `public` subfolder, that is what's served.

phpMyAdmin is at `http://localhost/phpmyadmin`.

## FX Servers

An **FX Server** is a FiveM or RedM server you develop: its resources and `server.cfg`. You can:

- Create one from a txAdmin template, with its own database and a simple game version choice.
- Add a server folder you already have, without moving it.
- Keep several, and **swap** which one txAdmin runs in one click.

See [Run a local FiveM server](../local-fivem-server/).

## Backups

A **Backup** is a copy of one or more databases that you can restore later. Kyogo Dock takes one by itself before it deletes, overwrites or upgrades a database, and keeps the latest few. Backups you make yourself are never removed.

## Other Kyogo apps

Other Kyogo apps can control Kyogo Dock after you allow them: see your Services, Sites and FX Servers, start and stop Services, and swap the running FX Server. Kyogo Dock asks you before each app is allowed. You can remove an app at any time in **Settings > Kyogo apps**.

## Updates

When a new version is out, Kyogo Dock shows what's new and an **Update** button. An update replaces only the app itself: your Builds, settings, Sites, databases and FX Servers stay as they are.
