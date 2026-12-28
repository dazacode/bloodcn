# Security policy

## Supported versions

Only the latest commit on `main` gets fixes. bloodcn is pinned to Blood 0.0.26, which is early pre-alpha: its ownership checker has known gaps and its cryptography and TLS are unaudited. Don't use it in production.

## Reporting a vulnerability

Please don't post vulnerability details in a public issue. [Open an issue](https://github.com/dazacode/bloodcn/issues/new) that says only that you have a security report, and the maintainer will arrange a private way to send the details.

Once you have a private channel, include the affected file or component, the commit, the steps to reproduce and the impact.

## Scope

This policy covers the code in this repository: the components, the gallery, the example and the web demo, including the changes to Blood's web host listed in [docs/demo/NOTICE.md](docs/demo/NOTICE.md).

Report problems in the Blood compiler, standard library or `pkg/ui` upstream, following the [Blood security policy](https://github.com/anomalyco/blood/blob/dev/.github/SECURITY.md).
