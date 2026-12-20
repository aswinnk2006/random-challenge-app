# Random Challenge App 🎲

A simple web app that gives you a random challenge every time you click a button.

## Tech Stack
HTML, CSS, JavaScript, Docker, Nginx, Jenkins, AWS EC2, Docker Hub

## CI/CD Flow
GitHub push → Webhook → Jenkins → Docker build → Docker Hub → AWS EC2

## Run Locally
```bash
docker compose up -d --build
```
Open http://localhost:8080

## Docker Hub
`YOUR_DOCKERHUB_USERNAME/random-challenge-app`