pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        IMAGE     = 'random-challenge-app'
        CONTAINER = 'challenge-app'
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

        stage('Deploy') {
            steps {
                sh '''
                docker stop $CONTAINER || true
                docker rm $CONTAINER || true
                docker run -d --name $CONTAINER -p 80:80 --restart unless-stopped $IMAGE:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployed! Open http://18.206.209.17'
        }
        failure {
            echo 'Build failed. Check the Console Output.'
        }
    }
}