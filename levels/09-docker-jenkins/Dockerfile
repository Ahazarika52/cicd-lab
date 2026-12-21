# LEVEL 9c: build your own test image (useful for Jenkins agents or running the suite anywhere).
#   docker build -t cicd-lab-tests -f levels/09-docker-jenkins/Dockerfile .
#   docker run --rm --ipc=host -v "$PWD/playwright-report:/app/playwright-report" cicd-lab-tests
FROM mcr.microsoft.com/playwright:v1.66.1-noble
WORKDIR /app
ENV CI=true
# Copy the lockfile first so the npm ci layer is cached until dependencies change.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]
