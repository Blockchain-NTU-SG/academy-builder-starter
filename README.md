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

When the editor opens, choose **Terminal → New Terminal** and run
`npm run doctor`. It checks the workspace and prints a next step if a local
tool is missing. Follow steps 3–5 below. In step 5, start Vite with
`npm run dev` before opening **Ports → Registry frontend → Open in Browser**.
Keep port 5173 private and open the app in a tab in the browser with your
disposable Sepolia wallet. If the extension cannot connect to the forwarded
site, open the same branch locally and use the address printed by Vite.
Hosted wallet acceptance is pending.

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

For a first edit, change the heading in `src/App.tsx` and save. Vite watches
the file and refreshes your page. Once you see the new heading, press
**Ctrl+C** in the Vite terminal to stop the server. In the terminal, run
`git diff -- src/App.tsx` to see your edit, then save it with
`git add src/App.tsx` and `git commit -m "Edit starter heading"`.
Push the branch to your fork if you want to open it again from another
workspace. If you are using Codespaces, stop the codespace in GitHub after
saving and pushing your work. Stopping Vite leaves the codespace running.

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

Commit any safe work you want to keep and leave your learner branch available.

**Entering W6 with a blocked W5 deployment.** Use a separate checkout of the
compatible Starter revision. Its shared Registry address and matching ABI
already work together. Practise reading and connecting an interface against
that deployment. If a task asks you to demonstrate your own contract or
deployment, return to your learner branch and collect that evidence when the
blocker clears.

**Entering W7 or W8 with an unfinished frontend.** Use the compatible Starter to
run contract tests for W7P1 and practise a static build or preview for W8.
W7P2 has a self-contained debugging lab. Resume from your own W6 commit when a
task requires your working wallet flow, and collect any outstanding W6
evidence separately. A successful practice run supports the activities it
demonstrates.

### Open the W7P2 debugging workspace

From a clean checkout of the compatible Starter commit, run
`npm run lab:debug -- ../academy-w7p2`. This creates a separate checkout of
the pinned debugging lab, applies the Starter's environment files, and
initialises its test library. Your current branch stays available. Enter the
new folder and run `npm ci`, `npm run setup`, `npm run doctor`, then
`npm run dev`. Follow the user reports in `LAB-W6-2.md`.
For hosted practice, first commit the imported environment files in the lab
checkout, add your own fork as its remote, push your lab branch, and launch
the codespace from that branch. Its port should stay private.

### Open the W7P3 defensive security lab

The lab comes with this Starter revision. In your terminal, move to the
folder that contains your existing Builder project and open a fresh copy
alongside it. If `academy-w7p3` already exists, choose a new folder name
in both commands.

```bash
git clone --recurse-submodules https://github.com/Blockchain-NTU-SG/academy-builder-starter.git academy-w7p3
cd academy-w7p3
npm run lab:security
```

The clone command also downloads the pinned Foundry test library. Use the
Node and Foundry versions from step 2. You should see one passing test. It checks that a
reader can see the opening notice and that the registry records the
designated editor.

Follow the [W7P3 lesson](https://blockchain-ntu-sg.github.io/academy-handbook/tracks/builder/week-7/part-3-security-engineering.html)
to test and implement the editing rule. The only code you need for the
exercise is in `contracts/src/NoticeRegistry.sol` and
`contracts/test/NoticeRegistry.t.sol`. Foundry creates a fresh local test
instance for each test. The lab command uses no wallet, RPC or deployment
script.

## Wallets and deployment credentials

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
