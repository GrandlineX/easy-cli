# Changelog
All notable changes to this project will be documented in this file.

## [Unreleased]
### Changed
- The npm package no longer contains `MIGRATION.md`, it is in the repository

## [4.0.0-alpha.1] - Unreleased
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
- The README describes installation, use and settings, and links to the new documentation
### Fixed
- The interactive mode asks for parameters of the type `boolean`, before it showed a list without entries
- The message after an error names your `cmdName` instead of always `easy-script`

## [3.0.1 - 3.0.3] - 2026-09-17
First version 3 on npm.
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Changed
- Breaking: needs exactly `@inquirer/prompts` 8.7.0
### Added
- `package.json` can be imported

## [3.0.0] - 2026-08-31
Not published on npm. There is no version 2.
### Changed
- Update core to 3.0.0
### Removed
- Breaking: `ProgressBar`, now part of `@grandlinex/core`

## [1.5.1] - 2026-04-17
### Changed
- `ProgressBar` shows speed, percentage, remaining time and a text
- Needs Node.js 22 or newer

## Older versions
See the Git history.
