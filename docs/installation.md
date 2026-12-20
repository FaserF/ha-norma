---
title: Installation
description: Install Norma Offers & Coupons in Home Assistant via HACS / Marketplace or manually.
---

## Requirements

- Home Assistant **2026.12.0** or newer (`hacs.json`).
- Network access to NORMA web endpoints (`cloud_polling`).
- Supported store regions: `AT`, `CZ`, `DE`, `FR`.

## Home Assistant Marketplace / HACS (Recommended)

1. Open **Home Assistant Marketplace** (formerly **HACS**) in Home Assistant.
2. Open the menu and select **Custom repositories**.
3. Add `https://github.com/FaserF/ha-norma` with category **Integration**.
4. Search for **Norma Offers & Coupons** and install it.
5. Restart Home Assistant.

## Manual Installation

1. Download the latest `norma.zip` release asset from [GitHub Releases](https://github.com/FaserF/ha-norma/releases).
2. Extract `custom_components/norma` into your Home Assistant `config/custom_components/` directory.
3. Restart Home Assistant.

## Adding the Integration

1. Go to **Settings > Devices & Services**.
2. Click **Add Integration** and search for **Norma Offers & Coupons**.
3. Enter your ZIP code (`zip_code`) to search nearby NORMA stores.
4. Optionally provide your NORMA email and password to enable digital coupon tracking and loyalty QR generation.
5. Select your preferred store from the results and confirm the privacy notice.
