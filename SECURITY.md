# Security policy

[Wersja polska](SECURITY.pl.md)

## Supported versions

Only the [latest release](https://github.com/AstraSoftLabs/AstraHub/releases/latest) gets security fixes. If you use an older version, including those with a date as the number (2026.12.29.1 and earlier), please update first and check if the problem is still there.

## Reporting a vulnerability

**Please do not describe a vulnerability in a public issue.** Send it privately:

1. Open the [private report form](https://github.com/AstraSoftLabs/AstraHub/security/advisories/new). You need a GitHub account. The same form is under **Security and quality** → **Report a vulnerability**.
2. Describe the problem in English or Polish:
   - the Astra Hub version (at the bottom of Settings) and your Windows version,
   - the steps to reproduce it,
   - what an attacker could do with it,
   - a suggested fix, if you have one.
3. Send the report. Only you and the maintainers can see it.

If you cannot use the form, open a [public issue](https://github.com/AstraSoftLabs/AstraHub/issues/new) that only asks for a private contact, without any details of the problem.

**Do not attach private data.** Leave out your telemetry passphrase, the `centrum-lokalne/dane/` folder and screenshots that show your account. Use made-up data in examples.

## What happens next

Astra Hub is a free project made after hours, so these are goals, not guarantees:

- we reply within 7 days,
- we tell you whether we can confirm the problem and what we plan to do,
- we publish the fix as a new release and describe the problem in a [security advisory](https://github.com/AstraSoftLabs/AstraHub/security/advisories),
- we credit you in the advisory, unless you prefer to stay anonymous.

Please keep the details private until the fix is released. There are no paid rewards.

## What to report here

Examples of problems we want to know about:

- another program, website or computer can read data from the hub or control it,
- the telemetry passphrase, balance, journal or screenshots leave your computer,
- the hub installs an update that does not come from this repository, or one that was changed on the way,
- data from the game or from an online service can run code in the hub,
- a problem in the installer or in the way releases are built on GitHub.

Please report these elsewhere:

- **ordinary bugs and ideas:** a [public issue](https://github.com/AstraSoftLabs/AstraHub/issues),
- **the game, its telemetry or your RSI account:** Cloud Imperium Games,
- **UEX, SC Trade Tools and the Star Citizen Wiki:** the owners of those services,
- **Electron itself:** the [Electron project](https://github.com/electron/electron/security/policy). Do tell us if the hub needs a newer Electron.

## Known limits

- Releases are not signed yet, so Windows may warn you before installation. Download Astra Hub only from this repository. The release page shows the SHA-256 checksum of each file.
- The telemetry passphrase is saved as plain text in the `centrum-lokalne/dane/` folder. Anyone with access to your Windows account can read it.
- The hub runs a local server that only your computer can reach (address 127.0.0.1).

What the hub reads, saves and sends is described in the [privacy policy](PRIVACY.md).
