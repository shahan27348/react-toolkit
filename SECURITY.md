# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 0.1.x | Yes |
| < 0.1 | No |

We currently support the latest published `0.1.x` line of `@react-toolkitshahan348/*` packages. Security fixes are released as patch updates when possible.

## Reporting a vulnerability

Please **do not** report security vulnerabilities through public GitHub issues, discussions, or pull requests.

Instead, email the maintainers at:

**security@react-toolkit.dev**

*(If this address is not yet active for your fork or organization, open a private security advisory on GitHub: **Security â†’ Advisories â†’ Report a vulnerability**, or contact the repository owners directly.)*

Include as much of the following as you can:

- Description of the issue and potential impact
- Affected package(s) and version(s)
- Steps to reproduce, or a proof of concept
- Suggested remediation, if you have one
- Whether you plan to disclose publicly and any preferred timeline

### What to expect

- **Acknowledgement** within a few business days when possible
- An initial assessment of severity and scope
- Coordination on a fix and disclosure timeline
- Credit in the advisory or changelog if you wish to be named

We ask that you give us reasonable time to investigate and release a fix before any public disclosure.

## Scope notes

React Toolkit packages are designed to run **client-side** and do not require AI or third-party API keys. Still, vulnerabilities may include (non-exhaustive):

- XSS or unsafe HTML rendering in UI packages
- Prototype pollution or unsafe object merges
- Clipboard, file, or canvas handling that leaks sensitive data unexpectedly
- Dependency issues with a realistic exploit path in our published packages

Out of scope examples: issues only present in unmodified third-party dependencies with no practical impact on these packages, or social-engineering reports without a technical vulnerability.

## Prefer private disclosure

Thank you for helping keep React Toolkit and its users safe.
