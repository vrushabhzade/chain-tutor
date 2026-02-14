# ChainTutor - Decentralized Education Platform

A production-ready blockchain education platform built on **Stacks (Bitcoin L2)** with AI-powered personalization, smart contract-based payments, and NFT certificates.

## 🚀 Features

### Core Platform
- **Decentralized Course Marketplace**: Browse and enroll in blockchain courses secured by Bitcoin
- **Smart Contract Payments**: Automated escrow and instructor payouts via Clarity contracts
- **NFT Certificates**: Soulbound tokens proving course completion
- **Xverse Wallet Integration**: Seamless Bitcoin and Stacks blockchain interactions

### AI Personalization
- **Intelligent Recommendations**: AI-powered course suggestions based on your learning history
- **Match Scoring**: See how well each course fits your profile (0-100% match)
- **Personalized Explanations**: Understand why each course is recommended for you
- **Learning Path Visualization**: Track your progress through curated curricula

### User Roles
- **Students**: Enroll in courses, track progress, earn NFT certificates
- **Instructors**: Create courses, upload content to IPFS, manage students, withdraw earnings

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v4 with custom design system
- **Blockchain**: Stacks (Bitcoin L2) with Clarity smart contracts
- **Wallet**: Xverse wallet via @stacks/connect
- **Storage**: IPFS via Pinata
- **AI**: Mock service (ready for Claude API integration)
- **State Management**: Zustand + React Query

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd BITCOIN\ TUTOR\ APP

# Install dependencies
npm install

# Install Tailwind CSS PostCSS plugin
npm install @tailwindcss/postcss

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 🔧 Configuration

Create a `.env` file in the root directory:

```env
# Stacks Network
VITE_STACKS_NETWORK=testnet
VITE_CONTRACT_ADDRESS=<your-deployed-contract-address>

# IPFS (Pinata)
VITE_PINATA_API_KEY=<your-pinata-key>
VITE_PINATA_SECRET_KEY=<your-pinata-secret>

# AI (Optional - Phase 2)
VITE_CLAUDE_API_KEY=<your-claude-key>
```

## 📝 Smart Contracts

The platform uses three Clarity smart contracts:

### 1. Course Manager (`course-manager.clar`)
- Create courses with IPFS metadata
- Enroll students with STX payments
- Track enrollment and completion status

### 2. Payment Escrow (`payment-escrow.clar`)
- Hold student payments in escrow
- Release funds to instructors upon completion
- Instructor withdrawal functionality

### 3. Certificate NFT (`certificate-nft.clar`)
- Mint soulbound NFT certificates
- Store completion metadata on-chain
- Non-transferable proof of achievement

## 🚢 Deployment

### Smart Contracts

```bash
# Deploy to Stacks Testnet
node scripts/deploy.js
```

**Note**: You need a funded Stacks testnet wallet. Get testnet STX from the [Hiro Faucet](https://explorer.hiro.so/sandbox/faucet?chain=testnet).

### Frontend (Vercel)

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel deploy
```

## 🎯 User Flows

### Student Journey
1. **Connect Wallet**: Click "Connect Wallet" and approve Xverse connection
2. **Browse Courses**: Explore courses with search and category filters
3. **View AI Recommendations**: See personalized course suggestions on your dashboard
4. **Enroll**: Click "Enroll Now" and approve the STX transaction
5. **Learn**: Access course content (videos, quizzes, projects)
6. **Complete**: Request certificate after finishing all modules
7. **Receive NFT**: Get a soulbound NFT certificate minted to your wallet

### Instructor Journey
1. **Connect Wallet**: Same as student
2. **Create Course**: Navigate to Instructor Studio
3. **Upload Content**: Add course materials (uploaded to IPFS)
4. **Set Price**: Define course price in BTC/STX
5. **Publish**: Deploy course metadata to blockchain
6. **Manage Students**: Mark completions and mint certificates
7. **Withdraw Earnings**: Transfer accumulated STX to your wallet

## 🧪 Testing

```bash
# Run frontend tests
npm run test

# Test smart contracts (requires Clarinet)
clarinet test
```

## 🎨 Design System

- **Primary Color**: Bitcoin Orange (#F7931A)
- **Typography**: Inter (headings), System fonts (body)
- **Components**: Custom-built with Tailwind CSS
- **Animations**: Framer Motion for smooth micro-interactions

## 📚 Project Structure

```
BITCOIN TUTOR APP/
├── contracts/              # Clarity smart contracts
│   ├── course-manager.clar
│   ├── payment-escrow.clar
│   └── certificate-nft.clar
├── scripts/                # Deployment scripts
│   └── deploy.js
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   ├── CourseCard.jsx
│   │   ├── WalletButton.jsx
│   │   ├── TransactionStatus.jsx
│   │   └── AICourseRecommender.jsx
│   ├── contexts/          # React contexts
│   │   ├── WalletContext.jsx
│   │   └── BlockchainContext.jsx
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx
│   │   ├── CoursesPage.jsx
│   │   ├── CourseDetailPage.jsx
│   │   ├── DashboardPage.jsx
│   │   └── InstructorStudio.jsx
│   ├── services/          # External services
│   │   ├── blockchain.js
│   │   ├── ipfs.js
│   │   └── ai.js
│   └── utils/             # Utility functions
└── public/                # Static assets
```

## 🔐 Security

- All smart contracts use Clarity (decidable, secure-by-design language)
- NFT certificates are soulbound (non-transferable)
- Payment escrow prevents fraud
- Wallet connection uses official Stacks libraries

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built on [Stacks](https://www.stacks.co/) - Bitcoin L2
- Wallet integration via [Xverse](https://www.xverse.app/)
- IPFS storage via [Pinata](https://www.pinata.cloud/)
- UI inspired by modern Web3 platforms

---

**Built with ❤️ for the Bitcoin education community**
