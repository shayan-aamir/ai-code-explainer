# Code Explainer

AI-powered code analysis tool that provides detailed explanations, bug detection, and improvement suggestions for your code snippets.

## Features

- **Multi-language Support**: Analyze code in C++, Python, JavaScript, and TypeScript
- **AI-Powered Analysis**: Uses Gemini AI to explain code functionality and identify issues
- **Bug Detection**: Automatically detects potential bugs and errors
- **Improvement Suggestions**: Provides recommendations for code optimization
- **Professional Interface**: Clean, modern dark theme designed for developers
- **Usage Tracking**: Daily limit tracking to manage API usage

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **AI Service**: Google Gemini AI
- **Backend**: Supabase Edge Functions
- **Code Highlighting**: Prism.js
- **Routing**: React Router

## Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- Google Gemini API access

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd code-companion-ai-main
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

## Usage

1. Paste your code snippet into the editor
2. Select the programming language
3. Click "Analyze Code" to get AI-powered explanations
4. Review the analysis results including potential bugs and improvements

You can also use the "Load Example" button to try sample code snippets with known issues.

## Daily Limits

The application has a daily limit of 5 analysis requests per user. The usage counter in the header displays remaining requests.

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

[Specify your license here]
