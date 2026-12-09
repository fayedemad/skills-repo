---
name: install-missing-tool
description: Use when a command or tool the task needs is missing or not found, or when a task would change the machine (install a program, edit PATH, change a trust store). Detect the system, ask the owner, install, verify.
---

# Install a missing tool

The owner decides what changes on their machine. Never install silently.

## 1. Confirm it is really missing
- Look for the tool before installing: `command -v <tool>` or `where <tool>` or `Get-Command <tool>`.
- It may be installed but not on PATH. Search the usual install locations and the package manager's list (`winget list`, `brew list`, `dpkg -l`, `rpm -q`, and so on). Fixing PATH is a smaller change than installing.
- Check for a project-local way first: a version-pinned tool in the repo, a container image, a language-level package (`npx`, `dotnet tool`, `pipx`, `go install`). Prefer what the project already uses.

## 2. Discover the system, do not assume
- OS and shell: `uname -s`, `$OS`, `$PSVersionTable`, the shell the tool runs in. Note that a POSIX shell on Windows (Git Bash, WSL) is not the same as the host.
- Package manager: test which exist, for example winget, choco, scoop, brew, apt, dnf, yum, pacman, zypper, apk, nix, or a language manager. Use the one the owner already uses. Search it for the real package id: `<pm> search <tool>`. Do not guess ids.
- Privileges: say if the install needs admin or sudo.

## 3. Ask first
Tell the owner, briefly: the tool, why it is needed, the exact command, the source, and what it changes (files, PATH, services, system trust stores, certificates). Wait for a yes. A yes covers only that tool and that action, not later ones.
Treat these as extra-sensitive: trust stores and certificate authorities, system-wide PATH, services or startup items, anything that downloads and runs a script.

## 4. Install, then verify
- Run the owner-approved command. Prefer exact ids and pinned versions.
- If the package manager says it is already installed or up to date, the real problem is PATH.
- A PATH change may not reach the current shell. Use the full path or extend PATH for this session, and tell the owner the permanent fix.
- Verify with the tool's version command and with the task that needed it. Do not report success on install output alone.

## 5. Leave a record
Add the tool, version and one-line install hint to the project's setup docs (README or a local-env doc), and to the handoff note. If an install failed or was declined, say so and continue without it where you can, marking the dependent check as unverified.

## Do not
- Install, trust a certificate, or change PATH without the owner's yes.
- Work around a refusal with a different tool or an alternate download.
- Pipe a remote script into a shell without showing the owner the source first.
