
import { getAddressFromPrivateKey, TransactionVersion } from '@stacks/transactions';
import { randomBytes } from 'crypto';

const privKey = randomBytes(32).toString('hex') + '01';
console.log('Private Key:', privKey);

try {
    const addr = getAddressFromPrivateKey(privKey, TransactionVersion.Testnet);
    console.log('Address:', addr);
} catch (e) {
    console.error('Error deriving address:', e);
}
