# Athia

> **Your machine. Your rules.**

An independent, open-source operating system built from the ground up in Rust.

[![GitHub license](https://img.shields.io/github/license/Mr-Override/athia?style=flat-square)](LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/Mr-Override/athia?style=flat-square)](https://github.com/Mr-Override/athia/issues)
[![GitHub stars](https://img.shields.io/github/stars/Mr-Override/athia?style=flat-square)](https://github.com/Mr-Override/athia/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Mr-Override/athia?style=flat-square)](https://github.com/Mr-Override/athia/network)
[![GitHub Discussions total](https://img.shields.io/github/discussions/Mr-Override/athia?label=Discussions%20total&logo=github&style=flat-square)](https://github.com/Mr-Override/athia/discussions)
[![Website](https://img.shields.io/badge/website-live-blue?style=flat-square)](https://mr-override.github.io/athia/)

**⚠️ Early-stage project — Athia is not ready for daily use. This repository contains architectural documentation and project scaffolding. No functional operating system code has been implemented yet.**

## What is Athia?

Athia is a completely independent, open-source operating system being built from scratch, primarily in Rust. It has its own microkernel, system services, desktop environment, application framework, package manager, and developer ecosystem.

Athia is **not**:

- A Linux distribution
- A Linux-based operating system
- A customized version of an existing operating system
- A proprietary product
- A cloud-dependent operating system

## Philosophy

Athia is built around nine founding principles:

1. **User sovereignty** — You own and control your computer.
2. **Security first** — Security is a foundational architectural requirement, not an afterthought.
3. **Open source** — Development, documentation, and decision-making are transparent.
4. **Offline first** — The OS remains fully functional without internet connectivity.
5. **User-controlled updates** — Updates are never silently forced upon users.
6. **Privacy** — No mandatory accounts, telemetry, or cloud dependency.
7. **Extensibility** — Users have extensive control over their operating environment.
8. **Longevity** — Users can maintain their systems over time.
9. **Community ownership** — Athia is governed transparently and developed collaboratively.

> Built for the people who use it, owned by the people who build it, and controlled by the people who run it.

## Architecture

Athia uses an **independent microkernel architecture** written primarily in Rust. The core kernel provides only essential services — memory management, scheduling, and inter-process communication — while all other functionality runs in isolated user-space services.

Key architectural components:

- **Athia Core** — The microkernel handling memory, scheduling, IPC, and hardware abstraction.
- **System Services** — Filesystem, networking, device management, and graphics running as isolated user-space services.
- **Athia Desktop** — A modern, customizable desktop environment with dock, taskbar, animations, and the Appearance Engine.
- **Traffic Control** — A universal command center for application search, file search, system settings, commands, automation, and security management.
- **Athia Studio** — A planned integrated development environment for building Athia applications.
- **Athia Packages** — A planned package management system for distributing and updating software.
- **Athia Sentinel** — A planned security management system.

For detailed architecture, see [ARCHITECTURE.md](ARCHITECTURE.md) and the [architecture documentation](docs/documentation/architecture/).

## Current Status

Athia is in the **pre-development documentation phase**. The repository currently contains:

- Project vision and philosophy documents
- Architectural design documentation
- Proposed design decisions and rationale
- An Astro-powered project website (source in [website/](website/))
- A Cargo workspace manifest ready for future Rust crates

**No operating system code has been implemented.** All architectural descriptions represent planned or proposed designs, not working implementations.

## Project Roadmap

Athia's development is organized into six phases:

1. **Genesis** — Bootable kernel foundation
2. **Core** — Kernel functionality and process isolation
3. **Systems** — Essential hardware and system services
4. **Desktop** — Graphical environment and user interface
5. **Ecosystem** — Package management, applications, and developer tools
6. **Stable** — Daily-driver quality

See [ROADMAP.md](ROADMAP.md) for detailed milestones.

## Repository Structure

```
athia/
├── Cargo.toml              # Workspace manifest (no members yet)
├── README.md               # This file
├── ATHIA_MANIFESTO.md      # Founding manifesto
├── ARCHITECTURE.md         # Overall OS architecture
├── ROADMAP.md              # Phased development roadmap
├── CONTRIBUTING.md         # How to contribute
├── CODE_OF_CONDUCT.md      # Community code of conduct
├── SECURITY.md             # Security disclosure policy
├── GOVERNANCE.md           # Proposed governance structure
├── CHANGELOG.md            # Version history
├── SUPPORT.md              # Where to get help
├── AUTHORS.md              # Contributor attribution
├── docs/                   # Project documentation and GitHub Pages build output
│   ├── documentation/      # Architecture, design, development, decisions, community
│   └── index.html          # Generated website homepage
└── website/                # Astro source for the project website
    ├── src/                # Pages, components, and styles
    ├── public/             # Static website assets
    └── package.json        # Website dependencies and scripts
```

## License

Athia is licensed under the **GNU General Public License v3.0 or later** (GPL-3.0-or-later). See [LICENSE](LICENSE) for the full license text.

The GPL-3.0-or-later license ensures that Athia remains free and open-source software. Any derivative work must also be distributed under the same license terms, protecting the freedom of all users.

## Contributing

We welcome contributors of all experience levels. You don't need to be a systems programmer to help — documentation, design, testing, architecture discussion, and community building are all valuable contributions.

See [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to get involved.

## Website

The Athia project website is available at **<https://mr-override.github.io/athia/>**.

The website source is the Astro project in `website/`. The `docs/` directory contains the authored project documentation under `docs/documentation/` and is also the build output directory served by GitHub Pages. To work on the website, see [website/README.md](website/README.md); the production build writes the generated site to `docs/`.

## Community

Join the conversation, ask questions, share ideas, and help shape the future of Athia!

Explore **Questions & Help**, **Ideas & Proposals**, **Architecture & Design**, and **Development & Contributions** in [GitHub Discussions](https://github.com/Mr-Override/athia/discussions). See [SUPPORT.md](SUPPORT.md) for the full category guide, issue tracker, and other ways to get help.

## Security

If you discover a security vulnerability, please follow the responsible disclosure process described in [SECURITY.md](SECURITY.md).

## Contributors

Thanks goes to all the wonderful people who contribute to Athia.

<!-- prettier-ignore-start -->

<!-- markdownlint-disable -->
<a href="https://github.com/Mr-Override/athia/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Mr-Override/athia" alt="Contributors" />
</a>
<!-- markdownlint-restore -->

<!-- prettier-ignore-end -->

Contributions of any kind are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for details on how to get involved.