
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('automation') {
                    bat 'npm ci'
                }
            }
        }

        stage('Install Application Dependencies') {
            steps {
                dir('application/server') {
                    bat 'npm install'
                }
                dir('application/client') {
                    bat 'npm install'
                }
            }
        }

        stage('Install Chromium') {
            steps {
                dir('automation') {
                    bat 'npx playwright install chromium'
                }
            }
        }

        stage('Start Backend') {
            steps {
                dir('application/server') {
                    bat 'start "ShopSphere Backend" /B npm start'
                }
            }
        }

        stage('Start Frontend') {
            steps {
                dir('application/client') {
                    bat 'start "ShopSphere Frontend" /B npm run dev -- --host 127.0.0.1 --port 5173 --strictPort'
                }
            }
        }

        stage('Wait for Servers') {
            steps {
                powershell '''
                    $ports = @(5000, 5173)
                    foreach ($port in $ports) {
                        $ready = $false
                        for ($i = 0; $i -lt 30; $i++) {
                            if (Test-NetConnection -ComputerName 127.0.0.1 -Port $port -InformationLevel Quiet) {
                                $ready = $true
                                break
                            }
                            Start-Sleep -Seconds 2
                        }
                        if (-not $ready) {
                            throw "Server on port $port did not start."
                        }
                    }
                '''
            }
        }

        stage('Run Playwright Tests') {
            steps {
                dir('automation') {
                    bat 'npx playwright test'
                }
            }
        }

        stage('Publish HTML Report') {
            steps {
                publishHTML(target: [
                    reportName: 'ShopSphere Playwright Report',
                    reportDir: 'automation/playwright-report',
                    reportFiles: 'index.html',
                    keepAll: true,
                    alwaysLinkToLastBuild: true,
                    allowMissing: false
                ])
            }
        }
    }
}
