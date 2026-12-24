# Kenneth Wilder | Executive Portfolio

Public professional portfolio for Kenneth Wilder, focused on cybersecurity

strategy, enterprise risk, executive leadership, and organizational resilience.

**Production website:** [https://www.kennethwilder.com/](https://www.kennethwilder.com/)

## Architecture

- Static website generated with Jekyll 4.4.1
- Ruby 3.3 series
- Custom HTML, CSS, and JavaScript
- GitHub Pages hosting
- GitHub Actions deployment
- Namecheap DNS management
- HTTPS enforced

## Repository Structure

- `index.html`: Homepage
- `leadership/`: Leadership Experience
- `perspectives/`: Executive Perspectives
- `_includes/`: Shared components
- `_layouts/`: Page layouts
- `assets/`: Stylesheets, scripts, fonts, and images
- `.github/workflows/deploy-pages.yml`: Production deployment workflow
- `docs/OPERATIONS.md`: Operational procedures
- `docs/ROADMAP.md`: Future-work register

## Development

Prerequisites:

- Ruby 3.3
- Bundler
- Git

Install dependencies:

    bundle install

Start the local development server:

    bundle exec jekyll serve

Local preview:

    [http://127.0.0.1:4000/](http://127.0.0.1:4000/)

Build the site:

    bundle exec jekyll build

## Deployment

The production website deploys through GitHub Actions when changes are

merged into `main`.

Development occurs on feature branches and is integrated through

the repository's protected-branch workflow.

See `docs/OPERATIONS.md` for deployment, security, and recovery procedures.

## Release Status

**Public Professional Portfolio v1.0**

- Production deployment completed
- Custom domain and HTTPS validated
- Desktop and mobile acceptance approved
- Repository security baseline reviewed

## Content Governance

Public portfolio content must remain consistent with the approved

executive positioning and publication decisions.

Do not publish confidential information, client-sensitive materials,

credentials, or unapproved content.
