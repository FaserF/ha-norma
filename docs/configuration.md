---
title: Configuration
description: Config flow steps, options flow parameters, and privacy settings for Norma Offers & Coupons.
---

## Initial Setup Flow

Setup runs through Home Assistant's UI config flow (`config_flow: true`):

1. **ZIP Code & Optional Account (`user`)**
   - `zip_code` (required): ZIP code / PLZ used to search for nearby NORMA stores.
   - `username` (optional): NORMA account email for coupon and loyalty card features.
   - `password` (optional): NORMA account password.
2. **Store Selection (`select_store`)**
   - Choose one store (`store_id`) from the returned search results. Each store creates a unique config entry.
3. **Data Processing & Privacy (`privacy`)**
   - Review the transparency summary and confirm `privacy_accepted` to complete setup.

## Options Flow

Open **Settings > Devices & Services > Norma Offers & Coupons > Configure** to adjust runtime settings:

- **`update_interval`**: Polling interval in hours (default: `24`, minimum: `12`).
- **`auto_activate_coupons`**: Automatically activate available coupons in the background when a NORMA account is configured.
- **`product_filters`**: Search terms used to generate per-keyword offer filter sensors. Removed filter terms have their stale sensor entities cleaned up automatically from the entity registry.
- **Account Credentials (`login`)**: Add or update your NORMA email and password via the options action menu.

## Diagnostics

The integration supports Home Assistant UI diagnostics downloads (`diagnostics.py`). Credentials, tokens, and cookies are automatically redacted before export.
