# Level 9: Docker and Jenkins

## Concept
- **Docker** packages the OS, browsers and libraries into an image so every run (CI, your laptop, a teammate's) is identical.
  Playwright publishes `mcr.microsoft.com/playwright:v<version>-noble`. The tag must match your `@playwright/test` version.
- In GitHub Actions, `container:` runs the whole job inside an image.
- **Jenkins** is a self-hosted CI server, still common in enterprises. Same ideas, different syntax: a `Jenkinsfile` with `pipeline { agent, stages, post }`.

## Files
- `ci.yml` GitHub Actions job inside the Playwright container (no browser install step needed).
- `Dockerfile` your own test image. `docker build -t cicd-lab-tests -f levels/09-docker-jenkins/Dockerfile .` then `docker run --rm --ipc=host cicd-lab-tests`.
- `Jenkinsfile` the same pipeline in Jenkins, with a mapping table of terms at the top.

## Task
1. Copy `ci.yml` to `.github/workflows/docker.yml`, push. Compare its duration with Level 4.
2. If you have Docker Desktop: build and run the Dockerfile locally. You just reproduced CI on your laptop.
3. Optional: run Jenkins locally (`docker run -p 8081:8080 jenkins/jenkins:lts`, then open localhost:8081; host port 8081 avoids clashing with the demo site on 8080), install the Docker Pipeline plugin, create a Pipeline job from your repo's Jenkinsfile.

## Done when
- [ ] You can explain why teams run tests in Docker.
- [ ] You can translate a GitHub Actions workflow into Jenkins terms (and back).

## Interview angle
"GitHub Actions vs Jenkins?" Actions: hosted, YAML in the repo, marketplace, pay per minute. Jenkins: self-hosted, very flexible plugins,
you maintain servers/agents/security. Concepts transfer: triggers, stages/jobs, agents/runners, credentials/secrets, artifacts, post/always.
