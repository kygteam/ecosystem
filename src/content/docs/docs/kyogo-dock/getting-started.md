---
title: Getting started with Kyogo Dock
description: Unzip Kyogo Dock, start the services, and open your first site.
sidebar:
  label: Getting started
---

## What you need

- Windows 10 or 11, 64-bit.
- Enough free space for the unzipped folder, plus your databases and game servers.
- Membership of the [Kyogo Island Discord](https://discord.gg/bfdmZCNmMp), where Kyogo Dock is shared.

## 1. Download it

Kyogo Dock comes as one zip file, the **Package**, named `Kyogo-Dock-<version>.zip`. It's shared only on the Kyogo Island Discord, because it's too big for this site.

1. Join the [Kyogo Island Discord](https://discord.gg/bfdmZCNmMp) if you haven't yet.
2. Find the Kyogo Dock post and download the latest Package.

## 2. Unzip it

Unzip the Package to `C:\Kyogo Dock`. Unzipping is the whole installation.

You can pick another folder, but not one inside `Program Files`: Kyogo Dock writes its settings, databases and logs into its own folder, and Windows protects `Program Files`.

## 3. Open it

Open `Kyogo Dock.exe` in that folder.

The first time, Kyogo Dock checks that Windows has what it needs:

- **WebView2**, which draws the app's window. Windows 11 already has it. If it's missing, a message tells you where to get it.
- **Microsoft Visual C++ Redistributable** 2015–2022, version 14.30 or newer, which Apache, PHP and MariaDB need. If it's missing or too old, a banner links to the download.

## 4. Start the services

On the Dashboard, start **Apache** and **MySQL**.

If another program already uses the port a Service needs (for example Laragon or XAMPP on port 80 or 3306), Kyogo Dock tells you which program it is and asks whether to stop it.

Open `http://localhost`. You'll see the Kyogo Dock welcome page.

## 5. Add your first site

1. Make a folder inside `C:\Kyogo Dock\www`, for example `www\shop`.
2. Put an `index.php` or `index.html` in it.
3. Restart Apache.
4. Open `http://shop.test`.

The first time a new site is added, Windows asks for administrator permission: Kyogo Dock adds the `.test` addresses to your Windows `hosts` file. It changes only its own lines in that file.

If your project serves from a `public` folder, as Laravel does, Kyogo Dock serves that folder.

## Databases

MariaDB runs with the user `root` and no password, for local development only. Manage databases in phpMyAdmin at `http://localhost/phpmyadmin`.

## Keeping it up to date

When a new version is out, Kyogo Dock shows what's new and an **Update** button. The update replaces only the app. Your Builds, settings, sites, databases and FX Servers stay as they are.

New versions of PHP, MariaDB and the other programs download separately, from **Settings**.

## Next

- [Run a local FiveM server](../local-fivem-server/) with txAdmin.
- [Kyogo Dock overview](../overview/): everything the app does.
