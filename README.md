# 🎲 Random Challenge App

A simple web app that shows a random challenge every time you click a button. The app is small on purpose: the main goal of this project is the **automated CI/CD pipeline** that builds and deploys it to AWS EC2 on every `git push`.

**Live demo:** http://YOUR_EC2_PUBLIC_IP

![App Screenshot](screenshot.png)

---

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Web server | Nginx (Alpine) |
| Containerization | Docker, Docker Compose |
| CI/CD | Jenkins (Pipeline as Code) |
| Source control | Git, GitHub |
| Cloud | AWS EC2 |

---

## 🔄 CI/CD Flow

```
Developer → git push → GitHub → Jenkins (Poll SCM) → Docker build → Docker run → AWS EC2 (live)
```

1. I push code to GitHub.
2. Jenkins checks the repository every 2 minutes (Poll SCM) and detects the new commit.
3. Jenkins reads the `Jenkinsfile` from the repo and starts the pipeline.
4. The pipeline builds a new Docker image and tags it with the build number.
5. The old container is replaced with a new one, so the live site updates automatically.

### Pipeline stages

| Stage | What it does |
|---|---|
| Checkout | Pulls the latest code from GitHub |
| Build Image | Builds the Docker image from the `Dockerfile` |
| Deploy | Stops the old container and runs the new one on port 80 |

### Why Poll SCM instead of a webhook?
GitHub webhooks come from many changing IP addresses, so using them means opening the Jenkins port to the public internet. I used **Poll SCM** instead, so Jenkins pulls changes by itself and port 8080 stays restricted to my own IP.

---

## 📁 Project Structure

```
random-challenge-app/
├── index.html          # Page layout
├── style.css           # Styling
├── script.js           # Random challenge logic
├── challenges.js       # List of challenges
├── Dockerfile          # Nginx image for the app
├── docker-compose.yml  # Run locally with one command
├── Jenkinsfile         # CI/CD pipeline definition
├── .dockerignore
├── .gitignore
└── README.md
```

---

## 🚀 Run Locally

**With Docker Compose**
```bash
docker compose up -d --build
```
Open http://localhost:8080

**With plain Docker**
```bash
docker build -t random-challenge-app .
docker run -d --name challenge-app -p 8080:80 random-challenge-app
```

**Stop and clean up**
```bash
docker rm -f challenge-app
```

---

## ☁️ Deployment Setup (AWS EC2)

- EC2 instance with Docker and Jenkins installed
- Jenkins job type: **Pipeline script from SCM** (reads the `Jenkinsfile` from this repo)
- Security group rules:
  - Port **80**: public (website)
  - Port **22** (SSH) and **8080** (Jenkins): restricted to my IP only

---

## 🔒 Security Notes

- No secrets, keys, or passwords are stored in this repo (`.gitignore` blocks `*.pem` and `.env`).
- Admin ports are open only to my own IP address.

---

## 📈 Future Improvements

- Push images to Docker Hub
- Add a test stage before deployment
- Add HTTPS with a custom domain
- Grafana alerts for server health

---

## 👤 Author

**Aswin Kumar M**
GitHub: [aswinnk2006](https://github.com/aswinnk2006)
