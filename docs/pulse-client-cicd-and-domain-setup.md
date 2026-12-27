# Pulse Client — CI/CD & Domain Setup

## CI/CD pipeline

Checked against `main` and AWS on 27/12/2026.

**Trigger chain**
- `.github/workflows/ci.yml` runs typecheck, lint, unit tests, build and e2e on every pull request and on pushes to `main` and `development`.
- `.github/workflows/deploy.yml` listens via `workflow_run` and deploys only when CI succeeded for a push to this repository's own `main`. It can also run manually via `workflow_dispatch`.

**Auth (no long-lived AWS keys in GitHub)**
- `pulse-client-gh-deploy-role` is an IAM role trusting GitHub's OIDC provider. Its trust policy only accepts tokens of the `aws-production` environment of `BarcDevs/Pulse--client`.

**Role permissions**
- ECR push/pull on the single `pulse-client-app` repository.
- `ssm:SendCommand` with the `AWS-RunShellScript` document, on instances of the `pulse-server-asg` group.
- `ssm:GetCommandInvocation`, `ListCommandInvocations` and `autoscaling:DescribeAutoScalingGroups` (not resource scoped).

**Build**
- `docker/build-push-action` builds the `runner` target of the multi-stage `Dockerfile`.
- Build args are fixed at build time: the `NEXT_PUBLIC_*` values (compiled into the JS bundle) and `SERVER_URL`, the target of the `/api` proxy (GitHub variable, `http://server:8080`).
- The image is pushed to ECR tagged by commit SHA and `latest`.

**Rollout (blue/green via SSM, no SSH from CI)**
- CI looks up the in-service instance of the group named in the `CLIENT_DEPLOY_ASG` variable and runs `scripts/deploy/ec2-redeploy.sh` on it with `aws ssm send-command`.
- The script takes a lock shared with the server deploy, pulls the image, then:
  1. Starts `pulse-client-candidate` on the `pulse_edge` network and health-checks it from inside the container. No host port is published.
  2. Gives the candidate the `client` alias, then renames the old container to `pulse-client-prev` and stops it.
  3. Starts the new `pulse-client` with the alias and health-checks it.
  4. On success removes the candidate and the old container, and records the image tag in Parameter Store (`/pulse/last-good/client`). On failure starts the old container again.
- CI waits for the command to finish, then requests `https://pulserehab.app/` and `/api/status`.
- The client container has no runtime secrets and runs with a 512 MB memory limit.

## Domain wiring (manual, not CI)

Current setup, checked against AWS on 27/12/2026.

1. `pulserehab.app` is registered and DNS-hosted at Cloudflare (proxied, orange cloud). No Route 53.
2. Traffic reaches the box through a **Cloudflare Tunnel**: the `cloudflared` compose service on the app box opens the connection outbound (server repo, `scripts/deploy/compose/docker-compose.yml`, profile `tunnel`). Its token is read from AWS Secrets Manager at boot.
3. Client, server, Redis, RabbitMQ and chat run on one app box (`pulse-server-asg`, one `t3.small`). `cloudflared` reaches the client container as `client:3000` on the `pulse_edge` Docker network.
4. The security group of the box has no inbound rules, and there is no Elastic IP. Nothing is reachable by IP address.
5. `next.config.mjs` proxies `/api/*` to `SERVER_URL` (GitHub variable, `http://server:8080`), so the browser only ever talks to `pulserehab.app`.

The tunnel's public hostname and service are set in the Cloudflare dashboard, not in any repo.

### History

Until November 2026 the client had its own EC2 instance: first a proxied `A` record to its public IP with Cloudflare SSL mode Flexible, then an Elastic IP, then the tunnel. That instance, its Elastic IP and its security group were deleted on 24/11/2026 (server repo, `docs/AWS-MIGRATION-MILESTONES.md`, step F9).
