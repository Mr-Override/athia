# Athia Documentation

This directory contains the detailed documentation for the Athia operating system project, alongside the generated files for the project website published through GitHub Pages.

## Structure

- **[documentation/architecture/](documentation/architecture/)** — Deep-dives into the system architecture, including the microkernel, desktop environment, graphics, security, and IPC.
- **[documentation/design/](documentation/design/)** — Design documents covering the desktop environment, appearance engine, window manager, display server, extension system, and design principles.
- **[documentation/development/](documentation/development/)** — Development guidelines, Rust coding standards, testing strategy, and build strategy.
- **[documentation/decisions/](documentation/decisions/)** — Architecture Decision Records (ADRs) documenting significant architectural decisions and their rationale.
- **[documentation/community/](documentation/community/)** — Community resources, including how to join the project and frequently asked questions.

The authored website source is maintained separately in [`../website/`](../website/) as an Astro project. Its production build is written to this directory for GitHub Pages; the Astro configuration is set to preserve existing files here.

## Status

All documentation in this directory describes **proposed** or **planned** designs. No components have been implemented. The documentation may evolve as development progresses and community feedback is incorporated.

## Contributing

If you find errors, inconsistencies, or areas that need improvement, please contribute. See [CONTRIBUTING.md](../../CONTRIBUTING.md) for guidelines.
