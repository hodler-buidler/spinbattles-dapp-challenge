# SpinBattles Web3 DApp Developer Challenge

This short practical assessment evaluates real DApp development skills for the SpinBattles Web3 DApp Developer role.

---

## Setup

**Requirements:** Node.js 18+, a browser wallet extension (MetaMask recommended)

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

> The app works out of the box with MetaMask and other browser-injected wallets. No account registration or wallet funds are required.

> Some dependency warnings may appear during installation. They do not affect the assessment if the app installs and starts successfully. Please do not run `npm audit fix --force`, as it may change project dependencies.

---

## Bug Fix: Claim State Ordering

The main bug was in the order of the claim flow. The app was calling `/api/rewards/claim` and showing `confirmed` before `waitForConfirmation(txHash)` finished. That meant the backend could mark a reward as claimed even if the transaction failed later.

I fixed it by waiting for the transaction result first. Now the app submits the transaction, shows the tx hash, waits for the simulated receipt, and only then updates the backend and refreshes the reward data. If the wallet rejects the transaction or the receipt fails, the UI shows `failed` and the reward stays pending so it can be tried again.

## Display Improvements

I also made the claim state easier to check from the UI. The wallet card now shows the full address, the claim button has clearer empty and retry states, and the backend status card shows the latest claim with its amount, reward id, claimed time, and tx hash.

For the wallet integration, I kept RainbowKit and Wagmi focused on the browser-only wallet work. The first render now uses the same simple wallet placeholder on the server and in the browser, then shows the real wallet button and address after the page mounts. That avoids hydration mismatches while still keeping the connected wallet state clear once MetaMask is available.

## Things I would improve If I had more time

- Add a simple transaction timeline so users can see each step of the claim.
- Add copy buttons for the wallet address and tx hash.
- Show a short claim history, not only the latest claim.
