# MovieDB - Research Movies using AI

A web app built with **Next.js** that provides detailed movie information and AI-powered  sentiment analysis. Simply enter an IMDb ID (e.g., `tt0133093`) to get started :)

## ⚡ Setup Instructions

Follow these steps to get the project running locally:

### 1. Clone the Repository

```bash
git clone https://github.com/thishumanoid/movie-db.git [YOUR_APP_NAME]

cd [YOUR_APP_NAME]
```

### 2. Install pnpm

This project uses `pnpm` as the package manager. If you don't have it installed:

```bash
npm install -g pnpm
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Environment Variables

Create a `.env` file in the root directory and add your API keys:

```env
TMDB_API_KEY=your_tmdb_api_key
GROQ_API_KEY=your_groq_api_key
```

### 5. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Testing

To run the project's test suite:

```bash
pnpm test
```

---

## 🛠 Tech Stack & Rationale

- **Next.js (App Router)**: Selected for its routing, server-side rendering, and seamless developer experience.
- **Vercel AI SDK**: Used to integrate with LLMs (Groq/Gemini) efficiently, providing a standardized way to handle AI streams and object generation.
- **Groq**: the core AI model used for generating movie sentiment analysis and also Groq have a good free tier.
- **TMDB API**: A comprehensive source for movie metadata, posters, and cast information, it's also free (for personal use).
- **Tailwind CSS & Shadcn UI**: because why not, it looks sooo good.
- **Jest & React Testing Library**: for testing

---

## 📝 Assumptions & Limitations

- **IMDb IDs Only**: The application currently expects a valid IMDb Movie ID (format: `tt` followed by 7-10 digits).
- **Movies Only**: The system is optimized for movies. Web Series IDs may result in incomplete data or errors as the current API integration focuses on movie endpoints, though i can implement web series too but you guys only mentioned movies :)
- **API Keys**: Requires active API keys for TMDB and Groq.
