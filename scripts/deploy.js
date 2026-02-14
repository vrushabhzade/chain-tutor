
import { makeContractDeploy, broadcastTransaction, AnchorMode, TransactionVersion, getAddressFromPrivateKey } from '@stacks/transactions';
import { StacksTestnet } from '@stacks/network';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomBytes } from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

const KEY_FILE = path.join(projectRoot, '.deployer-key');

const getOrGenerateKey = () => {
    if (process.env.DEPLOYER_PRIVATE_KEY) {
        return process.env.DEPLOYER_PRIVATE_KEY;
    }

    if (fs.existsSync(KEY_FILE)) {
        return fs.readFileSync(KEY_FILE, 'utf8').trim();
    }

    console.log('No private key found. Generating a new Stacks Testnet wallet...');
    // Generate 32 bytes random key + 01 for compressed (standard)
    const privKey = randomBytes(32).toString('hex') + '01';
    fs.writeFileSync(KEY_FILE, privKey);
    console.log(`Generated new private key and saved to ${KEY_FILE}`);
    return privKey;
};

const deployContracts = async () => {
    const network = new StacksTestnet();
    const senderKey = getOrGenerateKey();
    // Use getAddressFromPrivateKey to derive address
    const senderAddress = getAddressFromPrivateKey(senderKey, TransactionVersion.Testnet);

    console.log(`\nDeployer Address: ${senderAddress}`);
    console.log('Checking balance...');

    try {
        const balanceUrl = `https://api.testnet.hiro.so/extended/v1/address/${senderAddress}/balances`;
        const response = await fetch(balanceUrl);
        const data = await response.json();
        const stxBalance = data.stx.balance;

        // Convert uSTX to STX for display
        const stxAmount = parseInt(stxBalance) / 1000000;
        console.log(`Balance: ${stxAmount} STX`);

        // Check if balance is 0 or very low (need ~0.5 STX for 3 contracts roughly)
        if (parseInt(stxBalance) < 500000) {
            console.log('\n⚠️  INSUFFICIENT FUNDS ⚠️');
            console.log(`Please fund this address to deploy contracts: ${senderAddress}`);
            console.log('1. Go to Stacks Faucet: https://explorer.hiro.so/sandbox/faucet?chain=testnet');
            console.log(`2. Enter address: ${senderAddress}`);
            console.log('3. Request STX');
            console.log('4. Run this script again after receiving funds.');

            // Write address to a file for easy copying if needed
            fs.writeFileSync(path.join(projectRoot, 'FUND_THIS_ADDRESS.txt'), senderAddress);
            return;
        }

        console.log('\nStarting deployment...');

        const contractsDir = path.join(projectRoot, 'contracts');
        const contracts = [
            { name: 'course-manager', file: 'course-manager.clar' },
            { name: 'payment-escrow', file: 'payment-escrow.clar' },
            { name: 'certificate-nft', file: 'certificate-nft.clar' }
        ];

        for (const contract of contracts) {
            console.log(`Deploying ${contract.name}...`);

            const contractPath = path.join(contractsDir, contract.file);
            const codeBody = fs.readFileSync(contractPath, 'utf8');

            const transaction = await makeContractDeploy({
                codeBody,
                contractName: contract.name,
                senderKey,
                network,
                anchorMode: AnchorMode.Any,
                fee: 100000, // Explicit fee
            });

            const broadcastResponse = await broadcastTransaction(transaction, network);

            if (broadcastResponse.error) {
                console.error(`Error deploying ${contract.name}:`, broadcastResponse.error);
                console.error('Reason:', broadcastResponse.reason);
            } else {
                const txId = broadcastResponse.txid;
                console.log(`✅ Submitted ${contract.name}`);
                console.log(`   TxID: ${txId}`);
                console.log(`   Explorer: https://explorer.hiro.so/txid/${txId}?chain=testnet`);
                // Wait to avoid nonce issues
                await new Promise(r => setTimeout(r, 5000));
            }
        }

    } catch (error) {
        console.error('Deployment validation failed:', error);
    }
};

deployContracts();
