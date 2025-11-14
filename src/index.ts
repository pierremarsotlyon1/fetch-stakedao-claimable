import { createPublicClient, formatUnits, getAddress, http, parseAbi } from "viem";
import { mainnet } from "viem/chains";
import dotenv from 'dotenv'

dotenv.config();

const abi = parseAbi([
    'function accounts(address,address) external view returns(uint128,uint256,uint256)',
    'function vaults(address) external view returns(uint256,uint128,uint128,uint128,uint128,uint128,uint128)',
]);
const USER = getAddress(process.env.USER_ADDRESS || "");
const VAULT = getAddress(process.env.VAULT || "");
const ACCOUNTANT = getAddress(process.env.ACCOUNTANT || "");

const main = async () => {
    const client = createPublicClient({
        chain: mainnet,
        transport: http()
    });

    const [accounts, vault] = await Promise.all([
        client.readContract({
            address: ACCOUNTANT,
            abi,
            functionName: 'accounts',
            args: [VAULT, USER]
        }),
        client.readContract({
            address: ACCOUNTANT,
            abi,
            functionName: 'vaults',
            args: [VAULT]
        })
    ]);

    const accountsPendingRewards = parseFloat(formatUnits(accounts[2], 18));
    const vaultIntegral = parseFloat(formatUnits(vault[0], 18));
    const accountIntegral = parseFloat(formatUnits(accounts[1], 18));
    const accountBalance = parseFloat(formatUnits(accounts[0], 18));

    let claimableAmount = accountsPendingRewards;
    if(vaultIntegral > accountIntegral) {
        claimableAmount += (vaultIntegral - accountIntegral) * accountBalance / 1000000000;
    }
    
    console.log(claimableAmount)
};

main().catch(e => console.log(e)); 