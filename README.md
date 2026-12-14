# NTU Blockchain Builder Starter

A small **Registry** built with Solidity + Foundry, TypeScript + viem, React + Vite, and Ethereum Sepolia. The frontend is intentionally unfinished so learners can implement W6P1 and W6P2.

<!-- deployment:start -->
**Ethereum Sepolia (11155111)** · Registry: [`0xf3eea9aa5a43846490a638f1b2bebb29ac2938b1`](https://sepolia.etherscan.io/address/0xf3eea9aa5a43846490a638f1b2bebb29ac2938b1)

[Deployment transaction](https://sepolia.etherscan.io/tx/0xc825e4ce7ecd413817ae4e45c89de9f80d4f28e4b468efea5beb038ac8008cc3)
<!-- deployment:end -->

## 1. Choose your workspace

### Local setup for macOS, Linux and Windows

Install Git and use a terminal on macOS or Linux. On Windows, [install WSL 2](https://learn.microsoft.com/windows/wsl/install), open its Linux terminal, and keep the checkout in the Linux filesystem.

### Codespaces preview

Fork the starter into your personal GitHub account so you own the working repository. In the fork, choose **Code → Codespaces → Create codespace** on the compatible starter branch. The editor opens files in the remote workspace. Its terminal runs commands in that same folder. Git saves snapshots and GitHub hosts your fork. The running app opens separately from the editor.

GitHub Free personal accounts currently include 120 core-hours and 15 GB-months of storage per month. A two-core codespace uses two core-hours per active hour. Check who pays in the creation dialog and check your own quota before starting. Stop the codespace when finished. Commit and push your work before deleting an unused codespace to stop future storage usage. Use local setup if you reach the included limit. [GitHub billing and allowances](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)

The container installs the pinned tools and dependencies. Open a new terminal and run `npm run doctor`, then start at step 3. For the frontend, use **Ports → Registry frontend → Open in Browser**. Keep the port private. Use a browser profile with your disposable Sepolia wallet for the W6P1 integration. If the forwarded app cannot access the extension, open the same branch locally and use the localhost URL. Hosted wallet acceptance is pending.

## 2. Install the pinned tools locally

Use **Node 22.18.0** (npm 10.9.3), **Foundry 1.8.4**, and Git. Solidity **0.8.28** is pinned in `foundry.toml` and downloaded by Forge on first use.

- [Node installation](https://nodejs.org/en/download). If you use nvm, run `nvm install` and `nvm use` after cloning; `.nvmrc` selects the version.
- [Foundry installation](https://getfoundry.sh/introduction/installation/), then `foundryup --install v1.8.4`.
- Windows: use WSL2 for these terminal commands.

### Clone your working repository and install

```bash
git clone --recurse-submodules <URL-of-your-fork>
cd academy-builder-starter
npm ci
npm run setup
npm run doctor
```

Copy your HTTPS URL from the fork’s **Code** menu. Cloning copies the files, `npm ci` installs the locked packages, and `npm run setup` adds the default settings file only when it is absent. The doctor checks the tools, dependencies, and local tests and reports RPC problems separately.

If you forgot `--recurse-submodules`, run `git submodule update --init --recursive`. The pinned submodule is the Foundry test library, forge-std v1.9.7.

`.env.example` provides a public Sepolia `RPC_URL`. You can replace it in `.env` with your own Ethereum Sepolia provider URL if rate-limited. Leave `PRIVATE_KEY` blank for reading and running the frontend. No wallet, private key, test ETH or Anvil is needed for those steps.

## 3. Test the contract

From the repository root:

```bash
forge test
```

All six tests should pass. They check initial state, per-account writes, the event, empty/overlong reverts, and owner-only clearing. Tests run locally; they do not spend Sepolia ETH.

For a small first edit, change the visible heading in `src/App.tsx`, run the frontend in step 5, and confirm the new heading appears when you save. Run `git diff -- src/App.tsx` to see what changed. Save a Git snapshot with `git add src/App.tsx` and `git commit -m "Edit starter heading"`. Push from your own branch if you want a copy on GitHub.

## 4. Read a value from Sepolia

```bash
npm run read
```

The script uses viem and `shared/contract.ts` to read the deployed owner's record. Expected output includes:

```text
Network: Sepolia (11155111)
Contract: <the address above>
Owner: <deployer address>
Record read from Sepolia: Hello from NTU Blockchain Builder Lab
```

This is a real RPC read, not a mock. The value can change if the owner updates its record. The script rejects an RPC on the wrong chain. Public RPC outages or rate limits can be resolved by using another Sepolia RPC URL in `.env`.

## 5. Open the frontend

```bash
npm run dev
```

Open the local URL printed by Vite (normally **http://127.0.0.1:5173**). Leave the command running; stop it with Ctrl+C.

The page loads immediately and shows the shared contract metadata plus four TODO sections in `src/App.tsx`:

1. **Account/network** — connect an account and show/check its network (W6P1).
2. **One read** — read and display a Registry record (W6P1).
3. **One write** — submit `setRecord` and show pending/success/error (W6P1).
4. **Events list** — retrieve and display `RecordUpdated` logs (W6P2).

The disabled controls are placeholders, not broken features. No wallet is wired up and no read/write/event solution is included in the frontend. There is no wagmi, RainbowKit, Scaffold-ETH or UI library.

## 6. Deploy your own Registry (maintainer / optional learner step)

The published address is sufficient for steps 3–5. To create another deployment:

1. Use a **disposable Sepolia-only account** and obtain free Sepolia test ETH from an [Ethereum-listed faucet](https://ethereum.org/en/developers/docs/networks/#sepolia). Do not buy ETH for this exercise.
2. In your local `.env`, set `RPC_URL` and `PRIVATE_KEY=0x...` for that test account. Never share this file. Never put a private key in a `VITE_` variable or browser code.
3. Run:

```bash
npm run deploy
npm run read
```

The deploy script checks chain ID 11155111, compiles with Foundry, sends the deployment, waits for two confirmations, verifies the owner, and updates:

- `deployments/sepolia.json` — public deployment receipt details.
- `shared/contract.ts` — one shared export file for address, chain and generated ABI.
- The address and transaction link at the top of this README.

If a transaction was submitted but waiting timed out, run `npm run deploy` again: it resumes the recorded transaction instead of immediately sending another. `.deployment-pending.json` is local and ignored. Commit the three public files when intentionally changing the shared deployment; never commit `.env`.

## Resume after a blocker

Keep your existing branch. Save safe changes to Git, then clone a separate copy for recovery or a lab so unfinished work stays available. The starter baseline gives you a Registry contract, its ABI, local tests and a deployed read target. It can unblock script and frontend practice. It does not contain your custom contract or the W6 frontend implementation. Use the matching address and ABI from the same deployment, and return to your own branch to finish any outstanding evidence. For W7P2, the upstream debugging branch is still named `w6-2-broken-dapp` for compatibility. W7P3 has a separate legacy branch named `w6-3-security-lab`.

The browser wallet signs interactively for the frontend. `PRIVATE_KEY` is a separate input for the optional deployment script and should belong to a disposable Sepolia-only deployment account. Keep private keys, RPC credentials and recovery phrases out of frontend variables, commits, screenshots, recordings and AI prompts. Codespaces personal secrets can inject deployment-only values into the terminal. Anyone with access to a public frontend build can inspect its bundled configuration. Use only public values there.

## Small contract, shared configuration

`contracts/src/Registry.sol` is about 30 lines. Each account can set only its own record. Empty records and values over 140 UTF-8 bytes revert. The deployer is the owner and can clear any record. Writes and clears emit `RecordUpdated`. Nothing accepts or moves ETH.

| Path | Purpose |
|---|---|
| `contracts/src/Registry.sol` | Contract |
| `contracts/test/Registry.t.sol` | Six Foundry tests |
| `scripts/read.ts` | Read an actual Sepolia value using viem |
| `scripts/deploy.ts` | Deploy to Sepolia and record the address |
| `scripts/export-contract.ts` | Export ABI from `out/Registry.sol/Registry.json` |
| `shared/contract.ts` | Address, Sepolia chain and ABI; imported by scripts and frontend |
| `src/App.tsx` | Four learner TODO sections |
| `.env.example` | RPC and private-key placeholders |

Run `npm run compile` after changing Solidity to regenerate the shared ABI. It is committed so a fresh `npm ci && npm run dev` works without an extra build step. Run `npm run check` to compile, test and build everything. Dependency versions are exact in `package.json` and locked in `package-lock.json`.

The React structure comes from the official Vite `react-ts` template, generated with `npm create vite@7.1.3 … -- --template react-ts`. We kept its React entry point, Vite React plugin and TypeScript project structure, replaced the example UI with TODOs, and pinned dependency versions. [Official Vite setup guide](https://vite.dev/guide/).


Code: [MIT](LICENSE). Club logo: [attribution](public/brand/ATTRIBUTION.md), excluded from the code licence.
