---
layout: ../layouts/Legal.astro
title: Privacy Policy — OctaGrid
description: How the OctaGrid desktop app for Windows handles your information.
---

# OctaGrid Privacy Policy

Last updated: December 4, 2026

This policy explains how the OctaGrid desktop application for Windows ("OctaGrid") handles information. OctaGrid is published by OctaGrid ("we", "us"). It applies to the version from the Microsoft Store and the version downloaded from [GitHub Releases](https://github.com/OctaGrid-apps/OctaGrid/releases).

## 1. Summary

- OctaGrid works on your computer and talks to the printers you add.
- The app sends us no personal information. It has no account sign-up, advertising, analytics or usage telemetry.
- We do not sell or rent data.
- The app does connect to the internet to check for updates, and extensions you install can do more. Both are described below.

## 2. Information stored on your computer

OctaGrid stores the following on your computer so that it can work:

- **Printer settings:** names, IP addresses or host names, ports and serial numbers.
- **Printer credentials:** access codes and API keys. They are encrypted in the local database, and the encryption key is kept in Windows Credential Manager.
- **App data:** workspaces, dashboards, printer status, a local user record and your app settings.
- **Print history:** the file name, start time, end time and outcome of print jobs.
- **File data:** details and thumbnails of files on your printers, and temporary copies of files while they are read or uploaded.
- **Log files:** diagnostic messages that can include printer names and addresses, serial numbers, file names, and the names you gave to workspaces, agents and dashboards. OctaGrid keeps up to 30 log files.
- **Extensions:** the extensions you install and whether you trust them.

We have no access to this data. Names and file names that you choose may contain personal information.

## 3. Network connections

### Printers

OctaGrid connects to the printers and print servers at the addresses you enter. It sends them your credentials, your commands and the files you upload. The built-in connectors support Bambu Lab printers and Klipper printers through Moonraker. If you enter an address outside your local network, the connection goes over the internet.

### Update checks

OctaGrid checks for new versions when it starts and when you ask it to.

- **Microsoft Store version:** it asks Microsoft's Store services. If that check fails, it queries the Microsoft Store product catalog (`displaycatalog.mp.microsoft.com`). See the [Microsoft Privacy Statement](https://privacy.microsoft.com/en-us/privacystatement).
- **GitHub version:** it asks GitHub for releases and downloads updates from there. See the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

These services receive standard connection information, such as your IP address.

### Links

Links that you open from OctaGrid, such as the project page or an extension's web page, open in other applications. The privacy terms of the destination apply.

## 4. Extensions

Extensions add support for more printers. An extension you install and trust runs inside OctaGrid with the same permissions as OctaGrid. It is not sandboxed: it can read data on your computer and send it elsewhere. The permissions shown for an extension are the publisher's own declaration and are not enforced.

We do not control third-party extensions. Their publishers are responsible for how they handle information. Install only extensions you trust.

## 5. Security

- Printer credentials are encrypted when stored. The rest of the data listed in section 2, including addresses, serial numbers and logs, is not encrypted by OctaGrid.
- **Moonraker:** connections are unencrypted unless the printer address starts with `https://`. Without it, an API key can be read by others on the network.
- **Bambu Lab:** connections are encrypted, but OctaGrid does not verify the printer's certificate, so they are not protected against interception.

Use OctaGrid on a network you trust, and use `https://` for any Moonraker server reached over the internet.

## 6. Diagnostics from Windows

Depending on your Windows diagnostic data settings, Windows may send crash and usage information to Microsoft, and Microsoft may make reports about OctaGrid available to us. We use such reports only to find and fix problems. Microsoft's handling of this data is described in the [Microsoft Privacy Statement](https://privacy.microsoft.com/en-us/privacystatement). You can change these settings in Windows under **Privacy & security > Diagnostics & feedback**.

## 7. Information you send us

If you contact us or open a [GitHub issue](https://github.com/OctaGrid-apps/OctaGrid/issues), we receive what you choose to send, and use it to answer you and fix problems. GitHub issues are public. Check logs and screenshots for addresses, serial numbers, file names and other details before attaching them.

## 8. Windows capabilities

The Microsoft Store version declares these capabilities:

- **Full trust (`runFullTrust`):** it runs as a regular desktop application, with the access your Windows account has.
- **Private networks:** to connect to printers on your local network.
- **Internet:** to check for updates and to reach printers or servers outside your network.

## 9. Your choices and deleting your data

Your data is on your computer, so you control it. You can remove printers and extensions in the app.

To delete all OctaGrid data, close the app and remove:

1. The folder `%AppData%\OctaGrid` (database, settings, logs and extensions).
2. The folder `%LocalAppData%\OctaGrid.Data` (cached file data).
3. The entries `OctaGrid` and `OctaGrid/secrets-key` under **Windows Credential Manager > Windows Credentials > Generic Credentials**.

Temporary files can also remain in `%TEMP%\OctaGrid`. Uninstalling OctaGrid may not remove all of these. If your organization uses roaming Windows profiles, `%AppData%` may be copied to other computers or servers by your organization.

To ask about or delete information you sent to us, use the contact below.

## 10. Children

OctaGrid is not directed to children under 13, and we do not knowingly collect personal information from them.

## 11. Changes to this policy

We may update this policy. The new version will be published with a new "Last updated" date.

## 12. Contact

OctaGrid\
support@octagrid.org
