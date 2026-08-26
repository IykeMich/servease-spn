# SPN web deployment

The development site is hosted at `https://spn-dev.serveaseapp.com` using a
private S3 bucket behind CloudFront. Route 53 owns the DNS aliases and ACM
issues the TLS certificate. The S3 bucket is not publicly accessible.

## Deployment flow

Pull requests into `development` run dependency installation, linting, and a
production build. A push to `development` runs those same checks and deploys
only after they pass. The workflow updates the CloudFormation stack, uploads
the exact bundle produced by CI, assigns immutable caching to versioned assets,
assigns no-cache to `index.html`, and invalidates CloudFront.

The workflow authenticates to AWS with GitHub OIDC. No long-lived AWS access
key is stored in GitHub. The IAM trust is restricted to this repository's
`dev` Environment and uses the organization's immutable organization and
repository IDs in the custom OIDC subject claim.

## One-time bootstrap

An AWS operator runs this once with the Servease profile:

```bash
aws cloudformation deploy \
  --profile servease \
  --region us-east-1 \
  --stack-name servease-spn-web-dev-bootstrap \
  --template-file infra/cloudformation/bootstrap.yaml \
  --capabilities CAPABILITY_NAMED_IAM
```

Configure the resulting `DeployRoleArn` output as the repository Actions
variable `AWS_ROLE_ARN`. Configure the repository Actions variable
`VITE_API_BASE_URL=https://spn-api-dev.serveaseapp.com` as well. The workflow
still runs inside the `dev` Environment so that the OIDC trust is scoped to
that deployment environment.

## Local build

```bash
cp .env.example .env
yarn install --frozen-lockfile
yarn lint
yarn build
yarn preview
```
