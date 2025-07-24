
```
🧪 5. Example GitHub Workflow (.github/workflows/deploy.yaml)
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

      - name: Setup K8s Environment
        uses: ./eks-k8s-action
        with:
          kubeconfig: ${{ secrets.KUBECONFIG_B64 }}

      - name: Test kubectl
        run: kubectl get nodes
```        
🔐 6. Setup secrets in GitHub
Encode your kubeconfig:

base64 ~/.kube/config
Add it to GitHub Secrets:

Go to your repo → Settings → Secrets → New secret → KUBECONFIG_B64

🧼 Notes
The GitHub runner is Ubuntu-based, so package installation uses apt.

This action doesn't create the EKS cluster—it assumes it's already set up.

You can build/push Docker images after this since Docker is installed.