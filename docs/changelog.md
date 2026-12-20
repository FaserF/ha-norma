---
title: Changelog
description: Release history and notable updates for Norma Offers & Coupons.
---

## Unreleased

- Migrated GitHub Actions workflows and Starlight Pages configuration to `FaserF/repo-template@v5`.
- Upgraded embedded custom panel dependencies to `@faserf/ha-ui` `^5.0.0`.
- Added structured documentation pages (`installation`, `configuration`, `features`, `changelog`) and fixed the `SECURITY.md` advisory link.

## v1.1.0

- Adopted centralized `faserf-ha-templates` (`v2.4.0`) and `BaseConfigFlow` with privacy confirmation step.
- Added unified `@faserf/ha-ui` custom panel with dynamic overview and multi-step settings.
- Added product filter sensors with automatic stale entity registry cleanup.
- Standardized repository configuration, README structure, and Astro Starlight Pages deployment.

## v1.0.2b0

- Beta pre-release with coordinator, diagnostics, and CI improvements.

## v1.0.1

- Maintenance and bugfix release following initial launch.

## v1.0.0

- Initial release of Norma Offers & Coupons for Home Assistant with weekly offers, product filters, optional digital coupon tracking, force update button, and loyalty card QR code generation.
