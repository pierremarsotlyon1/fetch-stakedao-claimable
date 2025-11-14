# StakeDAO Claimable Rewards Calculator

This project contains a simple TypeScript script that uses `viem` to query StakeDAO smart contracts on the Ethereum mainnet. The goal is to calculate the total claimable (unclaimed) rewards for a specific user within a given vault.

## Prerequisites

* [Node.js](https://nodejs.org/) (version 18 or higher recommended)
* [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## ⚙️ Installation

1.  Clone this repository (or copy the files into a new folder).
2.  Install the project dependencies:

    ```bash
    npm install
    ```

## Configuration

The script requires environment variables to identify the user, vault, and the "Accountant" contract.

1.  Create a file named `.env` in the root of the project.
2.  Copy and paste the following content into your `.env` file:

    ```env
    USER_ADDRESS=0x
    VAULT=0x
    ACCOUNTANT=0x
    ```

* `USER_ADDRESS`: The user's address for which you want to check rewards.
* `VAULT`: The address of the StakeDAO vault contract.
* `ACCOUNTANT`: The address of the StakeDAO `Accountant` contract, which tracks rewards.

## 🚀 Usage

To run the script and calculate the rewards, execute the following command:

```bash
npm run dev