# Agent Guide

`drago-ex/project-preset` (type drago-tools-resource, PHP >=8.3 <9): a set of `project-*` packages for the
complete website with administration, used by netis `create-netis`. The workspace rules are in `../AGENTS.md`.

## What it contains
- `composer.json` requires the included packages; that list is the content of the preset.
- `resources/assets/admin.js` and `admin.scss` register the Naja extensions and import the styles of all
  included packages. They are installed by `replace` with `replace-once` and `replace-priority` 300, so they
  replace the `admin.*` of drago-ui once when the project is composed: they are the `admin.*` of drago-ui with
  the lines of the `## Assets` sections of the other packages added (datagrid, texy-toolbar, dropzone, datepicker,
  gallery, permission toggle). When `admin.*` of drago-ui changes, follow it here.
- `resources/app/Presentation/Backend/Menu/acl.neon` closes the menu editor of drago-ui to administrators (no
  `allow` rule: project-permission allows them everything). drago-ui opens it to `guest`, so a bare project without
  users can be clicked through, and project-auth replaces only `Admin/acl.neon`; installed by the same `replace`
  (priority 300 wins over drago-ui 200). Keep the `permissionLabels` of `Backend:Menu` equal to drago-ui.
- `resources/app/Presentation/Backend/@navbar-user.latte` replaces the placeholder of drago-ui ("Guest", sign out
  `#`) with the signed-in user: `getUserIdentity()->username` of `CurrentUser` (project-user, the `user` service), the
  link `:Account:` (project-account) and `:Sign:out` (project-auth, a confirmation page); the preset requires these
  three because its template uses them. The roles show a custom role by its title (`$roleTitles`, set by
  `BasePresenter` for a signed-in user on `Backend:` pages from `RolesRepository::getTitles()` of project-permission;
  data, not translated) and a base role translated (`guest`, `user`, `admin` in `cs.neon` of drago-ui). The rest
  (theme switch) is the markup of drago-ui; when that file changes, follow it here.
- `resources/app/Presentation/BasePresenter.php` and `BaseTemplate.php` are those of project-front-ui with the
  settings wired in (`use SettingsRequire`, `public Settings $settings`), because the brand of every layout and the
  meta description of the website read `$settings`, and with the titles of the custom roles for the user menu
  (`$roleTitles`, see above). Installed by the same `replace` (priority 300 wins over
  project-front-ui 200); project-front-ui does not know the trait. When the two files of project-front-ui change,
  follow them here.
- Nothing else: no other PHP code, no `package.json` (npm dependencies come with the packages through `npm-loader.js`
  of drago-ex/project), no menu neons (every package ships its own `Backend/<X>/N.menu.neon`), no front design
  (that is drago-ex/project-front-ui).

## Rules
- When a package is added to or removed from the preset, update `composer.json`, `admin.js`/`admin.scss` (by the
  `## Assets` section of that package's README) and the "Included Packages" list of the README.
- Permissions are always part of the preset (project-permission); there is no preset without them.

## Commands
No tests or PHPStan; CI runs only the Nette Code Checker.
