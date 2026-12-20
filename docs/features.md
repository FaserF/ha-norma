---
title: Features
description: Entities, devices, custom panel, and repair handling provided by Norma Offers & Coupons.
---

## Devices

- **NORMA Store (`NORMA <Store Name>`)**: Holds the weekly offers sensor, product filter sensors, force update button, and (when authenticated) the loyalty card QR code image.
- **NORMA Konto (`NORMA Konto`)**: Created when account credentials are configured; holds coupon sensors and the coupon activation button.

## Entities

### Sensors

- **Weekly Offers** (`offers_count`): Reports current weekly offers for the selected store with structured attributes including `title`, `price`, `base_price`, `picture`, `valid_date`, and `category`.
- **Product Filter Sensors**: One dynamically created sensor per configured entry in `product_filters`. Stale filter sensors are removed automatically when deleted from options.
- **Activated Coupons** (`activated_coupons`): Available when a NORMA account is configured.
- **Available Coupons** (`available_coupons`): Available when a NORMA account is configured.

### Buttons

- **Force Update** (`force_update`): Attached to the store device; triggers an immediate coordinator refresh.
- **Activate All Coupons** (`activate_coupons`): Attached to the account device; activates all available digital coupons.

### Image Entities

- **Loyalty Card QR Code** (`loyalty_card_qr`): Generates a high-contrast PNG QR code for checkout scanning when a NORMA account is configured and authenticated.

## Custom Panel

The integration registers an embedded Home Assistant panel (`norma-panel`) built with Lit 3 and `@faserf/ha-ui` (`v5`), providing a dynamic device/entity overview and a customizable subpage.

## Reliability & Repair Issues

- Uses `curl_cffi` for browser-impersonated requests against NORMA web endpoints.
- Tracks connection and authentication issues (`connection_error`, `auth_error`) and surfaces repair notifications when offer updates fail.
