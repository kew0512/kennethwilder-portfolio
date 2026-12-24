# Portfolio Operations Runbook

## 1. Production Baseline

| Component | Configuration |

|---|---|

| Production website | [https://www.kennethwilder.com/](https://www.kennethwilder.com/) |

| Canonical hostname | [www.kennethwilder.com](http://www.kennethwilder.com) |

| Apex domain | [kennethwilder.com](http://kennethwilder.com) |

| Hosting | GitHub Pages |

| DNS provider | Namecheap |

| Production branch | main |

| Development branch | develop |

| Static site generator | Jekyll 4.4.1 |

| Ruby | 3.3 series |

| Deployment | GitHub Actions |

| Workflow | .github/workflows/deploy-pages.yml |

| HTTPS | Enforced |

The apex domain redirects to the canonical `www` hostname.

## 2. DNS Configuration

### Canonical hostname

| Type | Host | Destination |

|---|---|---|

| CNAME | www | [kew0512.github.io](http://kew0512.github.io) |

### Apex domain

| Type | Host | Address |

|---|---|---|

| A | @ | 185.199.108.153 |

| A | @ | 185.199.109.153 |

| A | @ | 185.199.110.153 |

| A | @ | 185.199.111.153 |

Preserve unrelated DNS records, including email forwarding,

domain verification, and DNSSEC configuration.

## 3. Deployment Procedure

1. Create a feature branch from the current development baseline.

2. Implement and review the proposed changes.

3. Run the local Jekyll build.

4. Validate the affected pages and navigation.

5. Commit and push the feature branch.

6. Create a pull request for review.

7. Merge approved changes through the protected branch workflow.

8. Confirm the GitHub Actions build and deployment jobs succeed.

9. Validate the production website.

Production deployment occurs from `main`.

Do not bypass branch protection to publish changes.

## 4. Production Validation

Run:

    curl -IL [https://www.kennethwilder.com](https://www.kennethwilder.com)

Expected final response:

    HTTP/2 200

Run:

    curl -IL [https://kennethwilder.com](https://kennethwilder.com)

Expected:

    HTTP/2 301

    location: [https://www.kennethwilder.com/](https://www.kennethwilder.com/)

Followed by a successful response from the canonical hostname.

Also verify:

- Homepage

- Leadership Experience

- Perspectives

- Desktop and mobile navigation

- Images, fonts, and CSS

- HTTPS certificate validity

- Internal and external links

## 5. Security Baseline

The repository uses:

- Protected production branch

- Restricted GitHub Actions permissions

- Dependabot vulnerability alerts

- Dependabot malware alerts

- Dependabot security updates

- Secret Protection

- Push protection

- Manual review of security findings

Automatic vulnerability and malware alert dismissal are disabled.

The previous rubyzip dependency vulnerability was resolved by

replacing the legacy github-pages dependency bundle with standalone Jekyll.

## 6. Maintenance

### Monthly

- Review Dependabot alerts.

- Review dependency update requests.

- Confirm deployment workflow health.

- Check website availability and HTTPS.

### Quarterly

- Review portfolio content for accuracy.

- Validate navigation and accessibility.

- Review dependency versions and build compatibility.

- Review repository access and security settings.

- Confirm DNS and domain renewal status.

### After Every Production Release

- Confirm successful deployment.

- Validate critical pages.

- Check HTTPS and redirects.

- Record the release commit.

- Review new security alerts.

## 7. Troubleshooting

### Deployment Failure

1. Open GitHub Actions.

2. Identify the failed workflow and job.

3. Review the exact error.

4. Correct the issue on a feature branch.

5. Validate locally.

6. Deploy through an approved pull request.

### DNS Failure

1. Check Namecheap records.

2. Query public DNS resolvers.

3. Check authoritative nameservers.

4. Review GitHub Pages custom-domain status.

5. Avoid changing DNSSEC without a verified cause.

### HTTPS Failure

1. Confirm DNS resolves correctly.

2. Check GitHub Pages domain verification.

3. Check certificate provisioning status.

4. Verify Enforce HTTPS is available and enabled.

5. Do not bypass certificate validation.

## 8. Recovery

### Application Rollback

For a faulty website release:

1. Identify the last known-good production commit.

2. Prepare a revert through a new branch and pull request.

3. Validate the reverted site locally.

4. Merge the approved rollback.

5. Confirm successful GitHub Actions deployment.

6. Validate the production website.

### DNS Recovery

For a confirmed hosting or DNS incident:

1. Capture the current DNS configuration.

2. Identify the intended recovery destination.

3. Confirm the destination is operational.

4. Apply only the necessary DNS changes.

5. Verify resolution, HTTPS, and redirects.

Do not assume the former Google Sites configuration remains

available indefinitely.

## 9. Change Control

Changes affecting production hosting, DNS, branch protection,

security controls, or public content require explicit authorization.