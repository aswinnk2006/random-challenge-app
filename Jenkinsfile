pipeline {
    agent any

    environment {
        IMAGE    = 'YOUR_DOCKERHUB_USERNAME/random-challenge-app'
        EC2_HOST = 'ubuntu@YOUR_EC2_PUBLIC_IP'   // use ec2-user for Amazon Linux
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DH_USER',
                    passwordVariable: 'DH_PASS')]) {
                    sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
                    sh 'docker push $IMAGE:$BUILD_NUMBER'
                    sh 'docker push $IMAGE:latest'
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh """
                    ssh -o StrictHostKeyChecking=no $EC2_HOST '
                      docker pull $IMAGE:latest &&
                      docker stop challenge-app || true &&
                      docker rm challenge-app || true &&
                      docker run -d --name challenge-app -p 80:80 --restart unless-stopped $IMAGE:latest
                    '
                    """
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}