const core = require('@actions/core');
const exec = require('@actions/exec');
const fs = require('fs');
const path = require('path');

async function run() {
  try {
    const kubeconfigBase64 = core.getInput('kubeconfig');
    const decodedKubeconfig = Buffer.from(kubeconfigBase64, 'base64').toString('utf8');

    const kubeconfigPath = path.join(process.env['HOME'], '.kube');
    await exec.exec(`mkdir -p ${kubeconfigPath}`);
    const kubeconfigFile = path.join(kubeconfigPath, 'config');
    fs.writeFileSync(kubeconfigFile, decodedKubeconfig);
    core.exportVariable('KUBECONFIG', kubeconfigFile);

    core.info('✅ Wrote kubeconfig to ~/.kube/config');

    // Install kubectl
    await exec.exec('curl -LO https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl');
    await exec.exec('chmod +x kubectl && sudo mv kubectl /usr/local/bin/');
    core.info('✅ kubectl installed');

    // Install eksctl
    await exec.exec('curl --silent --location "https://github.com/weaveworks/eksctl/releases/latest/download/eksctl_$(uname -s)_amd64.tar.gz" | tar xz -C /tmp');
    await exec.exec('sudo mv /tmp/eksctl /usr/local/bin');
    core.info('✅ eksctl installed');

    // Install Docker (Ubuntu based GitHub runner)
    await exec.exec('sudo apt-get update');
    await exec.exec('sudo apt-get install -y docker.io');
    await exec.exec('sudo systemctl start docker');
    await exec.exec('sudo usermod -aG docker $USER');

    core.info('✅ Docker installed and started');

  } catch (error) {
    core.setFailed(`❌ Action failed: ${error.message}`);
  }
}

run();
