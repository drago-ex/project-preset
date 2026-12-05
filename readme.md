# Drago Project Preset

Installs the complete website with administration into a Drago Project at once and brings the administration
assets composed for all its packages.

[![PHP version](https://badge.fury.io/ph/drago-ex%2Fproject-preset.svg)](https://badge.fury.io/ph/drago-ex%2Fproject-preset)
[![Coding Style](https://github.com/drago-ex/project-preset/actions/workflows/coding-style.yml/badge.svg)](https://github.com/drago-ex/project-preset/actions/workflows/coding-style.yml)

## Requirements

- PHP >= 8.3, < 9
- [Drago Project](https://github.com/drago-ex/project)

## Installation

```bash
composer require drago-ex/project-preset
```

[Project Tools](https://github.com/drago-ex/project-tools) copies the files of the package into the project,
where you adapt them.

## Included Packages

- [Docker Database](https://github.com/drago-ex/project-docker-db)
- [Front UI](https://github.com/drago-ex/project-front-ui)
- [Backend](https://github.com/drago-ex/project-backend)
- [Drago UI](https://github.com/drago-ex/drago-ui)
- [User](https://github.com/drago-ex/project-user)
- [Authentication](https://github.com/drago-ex/project-auth)
- [Account](https://github.com/drago-ex/project-account)
- [Settings](https://github.com/drago-ex/project-settings)
- [Permissions](https://github.com/drago-ex/project-permission)
- [Blog](https://github.com/drago-ex/project-blog)
- [Static Pages](https://github.com/drago-ex/project-static-page)
- [Gallery](https://github.com/drago-ex/project-gallery)

They bring their own dependencies.

## Settings

`BasePresenter` and `BaseTemplate` of Front UI are replaced once with ones that load the settings (`SettingsRequire`
of [Settings](https://github.com/drago-ex/project-settings)) into every template: the brand of every layout shows
the name of the website, the website its description.

## User menu

The user menu in the navbar of the administration (`Backend/@navbar-user.latte` of Drago UI) is replaced once with
one for the signed-in user: the name of the account, the roles (custom roles of
[Permission](https://github.com/drago-ex/project-permission) by their title), a link to the account, the theme switch
and the sign out.

## Permissions

Drago UI leaves its menu editor open to everyone, so a bare project without users can be clicked through. The
preset replaces its `Backend/Menu/acl.neon` once with one for administrators only; another role gets the menu
editor on the permissions page.

## Assets

The preset copies `assets/admin.js` and `assets/admin.scss` into the project, replacing the ones of the other
packages once. They already register the scripts and import the styles of all included packages, so the
administration works after `npm install` and `npm run vite:build` without further changes.
