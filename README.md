# Google Docs Clone

A modern, collaborative document editor inspired by Google Docs, built with Next.js, React, TypeScript, and a real-time backend. Create, edit, organize, and collaborate on documents through a clean, responsive interface.

## Features

- **Document Management:** Create, rename, edit, and delete documents.
- **Rich Text Editing:** Format content using a feature-rich editor powered by Tiptap.
- **Real-Time Collaboration:** Collaboration infrastructure powered by Liveblocks.
- **User Authentication:** Secure authentication with Clerk.
- **Backend & Data Management:** Convex for database operations and backend functions.
- **Document Templates:** Start with predefined document templates.
- **Responsive Interface:** Modern UI built with Tailwind CSS and shadcn/ui components.

## Tech Stack

| Technology     | Purpose                 |
|----------------|-------------------------|
| Next.js 16     | React framework         |
| React 19       | UI library              |
| TypeScript     | Type safety             |
| Tailwind CSS 4 | Styling                 |
| shadcn/ui      | UI components           |
| Tiptap         | Rich text editor        |
| Convex         | Backend and database    |
| Clerk          | Authentication          |
| Liveblocks     | Real-time collaboration |

## Getting Started

### Prerequisites

- Node.js 22 or later recommended
- npm
- A [Convex](https://www.convex.dev/) account
- A [Clerk](https://clerk.com/) account
- A [Liveblocks](https://liveblocks.io/) account

### 1. Clone the repository

```bash
git clone https://github.com/johadsalka/nextjs-google-docs-clone.git
cd nextjs-google-docs-clone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your local environment file:

**PowerShell:**
```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**
```bash
cp .env.example .env.local
```

Configure the following variables in `.env.local`:

| Variable | Description |
|---|---|
| `CONVEX_DEPLOYMENT` | Convex deployment identifier |
| `NEXT_PUBLIC_CONVEX_URL` | Convex deployment URL |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | Convex HTTP actions URL |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `LIVEBLOCKS_SECRET_KEY` | Liveblocks secret key |

Run Convex to initialize your development deployment and generate its environment configuration:

```bash
npx convex dev
```

Add your Clerk and Liveblocks credentials to `.env.local`.

**Important:** Never commit `.env.local` or expose secret keys in your repository.

### 4. Configure authentication

- Configure your Clerk application and authentication providers.
- Create a Convex JWT template in Clerk using the Convex preset.
- Configure the JWT issuer in `convex/auth.config.ts` to match your Clerk JWT issuer.
- Ensure the JWT audience is set to `convex`.

### 5. Start the application

Keep the Convex development process running in one terminal:

```bash
npx convex dev
```

Open another terminal and start Next.js:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command             | Description                      |
|---------------------|----------------------------------|
| `npm run dev`       | Start the development server     |
| `npm run build`     | Build the production application |
| `npm run start`     | Start the production server      |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run TypeScript checks            |

## Project Structure

```text
├── convex/                  # Backend functions, schema and auth config
├── public/                  # Static assets and document templates
├── src/
│   ├── app/
│   │   ├── (home)/          # Document dashboard
│   │   ├── api/              # API routes
│   │   └── documents/        # Document editor and collaboration
│   ├── components/           # Reusable UI components
│   ├── constants/            # Application constants and templates
│   ├── extensions/           # Custom Tiptap extensions
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   └── store/                # Editor state management
├── .env.example              # Environment variable template
├── package.json
└── tsconfig.json
```

## Deployment

The application can be deployed using a Next.js-compatible hosting provider such as [Vercel](https://vercel.com/).

Before deploying:

1. Configure your production Convex deployment.
2. Configure production Clerk authentication and the corresponding JWT issuer.
3. Configure your Liveblocks project.
4. Add all required environment variables to your hosting provider.
5. Deploy your application and verify authentication, document operations, and collaboration.

For production Convex deployment, refer to the [Convex deployment documentation](https://docs.convex.dev/production/hosting/vercel).

## Acknowledgements

This project was initially inspired by a Google Docs clone tutorial by [CodeWithAntonio](https://codewithantonio.com/). It has since been updated with modern dependencies, configuration changes, and application improvements.

## License

This project is available for educational and personal use. Add a license file if you intend to distribute it under a specific open-source license.
