# HashTalk 🚀
### Decentralized Global Chat App powered by Blockchain

**HashTalk** is a secure, decentralized chat application built on the Ethereum blockchain. Unlike traditional apps that store messages in a central database (like WhatsApp or Telegram), ![HashTalk Preview](image.png)s every message directly on the blockchain, making them **immutable** and **uncensorable**.

---

### 📚 How It Works

1.  **The Smart Contract (`Chat.sol`)**:
    -   This is the "backend" logic written in Solidity.
    -   It acts as a public ledger that stores an array of messages forever.
    -   Anyone can read the messages, and anyone with an Ethereum Wallet (like MetaMask) can write to it.
2.  **The Frontend (`index.html`)**:
    -   A modern web interface connected to the blockchain.
    -   It uses **Ethers.js** to communicate with your Smart Contract.
3.  **The Wallet (MetaMask)**:
    -   Acts as your digital identity.
    -   Signs transactions to prove *you* sent the message.
    -   Pays the small "Gas Fee" (in fake ETH) to write data to the blockchain.

---

### 🛠️ Installation Guide

Follow these steps to run your own localized BlockchainChat.

#### 1. Prerequisites
You need the following installed:
-   **[Node.js](https://nodejs.org/)** (Required to run the tools)
-   **[MetaMask Extension](https://metamask.io/)** (Your browser wallet)
-   **[Git](https://git-scm.com/)** (To clone the code)

#### 2. Clone the Repository
Open your terminal (Command Prompt or PowerShell) and run:
```bash
git clone https://github.com/H-ario-m/HashTalk.git
cd HashTalk
npm install
```
*This downloads the code and installs necessary tools like Hardhat.*

#### 3. Start the Local Blockchain
We need a "fake" blockchain running on your computer to test safely.
```bash
npx hardhat node
```
> **Keep this terminal open!** It acts as the server.
> You will see a list of "Accounts" with Private Keys. These are your fake wallets with 10,000 ETH.

#### 4. Deploy the Smart Contract
Open a **second terminal window** (keep the first one running) and run:
```bash
npx hardhat run scripts/deploy.js --network localhost
```
You will see a success message:
`Address: 0xe7f1...` (or similar).

**Important:** If the address is different from the one in `scripts/ethers.js`, you must update the file with the new address.

#### 5. Configure MetaMask
1.  Open MetaMask in your browser.
2.  Click the Network Dropdown (top left).
3.  Select **"Add Network"** -> **"Add a network manually"**.
    -   **Network Name**: `Localhost 8545`
    -   **RPC URL**: `http://127.0.0.1:8545`
    -   **Chain ID**: `31337`
    -   **Currency Symbol**: `ETH`
4.  **Import a Wallet**:
    -   Copy the `Private Key` from `Account #0` in your first terminal.
    -   In MetaMask: Click Circle Icon -> **Import Account** -> Paste Key.
    -   You should now see **10,000 ETH**.

#### 6. Run the App
In your second terminal:
```bash
npx http-server .
```
Open **[http://127.0.0.1:8080](http://127.0.0.1:8080)** in your browser.

---

### 🎮 How to Use
1.  **Login**: Click the "Connect Wallet" button. MetaMask will ask for permission.
2.  **Chat**: Type a message and hit Send.
3.  **Confirm**: MetaMask will popup to confirm the transaction. Click **Confirm**.
4.  **Success**: Your message is minted to the blockchain and appears for everyone!

---

### 👨‍💻 Author
**Anshuman**
*   [GitHub](https://github.com/H-ario-m)

---
*Built with Solidity, Hardhat, & Ethers.js*
