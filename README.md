## ✅  Example Usage: .github/workflows/deploy.yaml
```
name: Deploy to EKS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup K8s + AWS environment
        uses: cholaraju/setup-eks-k8s-action@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
          kubeconfig: ${{ secrets.KUBECONFIG_B64 }}

      - name: Show EKS nodes
        run: kubectl get nodes

      - name: (Optional) Build + push Docker image
        run: |
          docker build -t cholaraju/my-app:latest .
          echo "${{ secrets.DOCKER_PASSWORD }}" | docker login -u "${{ secrets.DOCKER_USERNAME }}" --password-stdin
          docker push cholaraju/my-app:latest
```          
### 🔐 Required Secrets
Secret Name	Description
AWS_ACCESS_KEY_ID	Your IAM access key
AWS_SECRET_ACCESS_KEY	Your IAM secret key
KUBECONFIG_B64	Base64 encoded ~/.kube/config file
DOCKER_USERNAME	Docker Hub username
DOCKER_PASSWORD	Docker Hub password or access token

## 🧪 How to base64 encode kubeconfig
```
base64 -w 0 ~/.kube/config
# On macOS:
base64 ~/.kube/config | pbcopy
```