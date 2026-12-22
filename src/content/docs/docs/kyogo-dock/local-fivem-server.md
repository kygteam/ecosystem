---
title: Run a local FiveM server
description: Create a FiveM server in Kyogo Dock with txAdmin and join it from your own PC.
sidebar:
  label: Run a local FiveM server
---

This guide sets up a FiveM server on your own PC with Kyogo Dock, for building and testing resources before they go live. It replaces our older Laragon guide.

## Before you start

- Kyogo Dock is set up. See [Getting started](../getting-started/).
- You have a **Cfx.re license key**. Get one free from the [Cfx.re portal](https://portal.cfx.re/servers/registration-keys), signed in with your Cfx.re account. txAdmin asks for it.
- FiveM is installed on the same PC, to join the server.

## 1. Download FXServer

The Package doesn't include FXServer, the program that runs FiveM servers, because it's large and updated often.

1. Open **Settings** and go to **FXServer**.
2. Download a Build. Pick the recommended one unless your server needs a specific version.

## 2. Start MySQL

Most server templates need a database. Start **MySQL** on the Dashboard before you create the server.

## 3. Create the server

1. Open **FX Servers** and choose **New server**.
2. Give it a name and pick a txAdmin template, for example a QBCore or ESX base.
3. Choose the game version, or keep **Let the template decide**.
4. Choose **Create server**.

Kyogo Dock creates the server's folder and its own database.

Already have a server folder? Add it instead of creating one. Kyogo Dock uses it where it is, without moving it.

## 4. Start it and finish setup in txAdmin

1. On the Dashboard, start **FX Server**.
2. The FX Server card shows a **txAdmin PIN**. Copy it.
3. Open txAdmin at `http://localhost:40120` and enter the PIN.
4. Create your txAdmin admin account, then follow txAdmin's steps and paste your license key when asked.

When txAdmin says the server is online, it's ready.

## 5. Join it

In FiveM, press **F8** and type:

```
connect localhost:30120
```

If you use [KyoFive Tools](../../kyofive-tools/overview/), your local server also shows up in its Servers list under local servers, so you can join it with **Play**.

## Working on more than one server

You can keep several FX Servers, for FiveM and RedM. txAdmin runs one at a time: open **FX Servers** and choose **Swap to this server** to switch. The same FXServer Builds run all of them.

In each server's settings you can change its txAdmin name, OneSync and admins, and turn resources on or off.

## Troubleshooting

- **txAdmin doesn't open.** Check that FX Server is running on the Dashboard, and open its console to see what it says.
- **The server can't reach its database.** Start MySQL, then restart FX Server.
- **Port 30120 is in use.** Another FXServer is running. Stop it, or let Kyogo Dock stop it when it asks.
