pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')   // checks GitHub about every 2 minutes
    }

    environment {
        IMAGE     = 'yourdockerhubusername/random-challenge-app'   // all lowercase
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

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DH_USER',
                    passwordVariable: 'DH_PASS')]) {
                    sh '''
                    echo $DH_PASS | docker login -u $DH_USER --password-stdin
                    docker push $IMAGE:$BUILD_NUMBER
                    docker push $IMAGE:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker pull $IMAGE:latest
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
        always {
            sh 'docker logout || true'
        }
    }
}