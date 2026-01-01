# Link in Bio

A modern, customizable link-in-bio page built with React, TypeScript, and shadcn/ui. Perfect for showcasing your social links and professional presence.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000000?style=flat-square)

## Features

- **Dark/Light Theme** - Toggle between dark and light mode with smooth transitions
- **Responsive Design** - Looks great on all devices (mobile, tablet, desktop)
- **Modern UI** - Built with shadcn/ui components for a polished look
- **Easy Customization** - Simple config file to update your profile and links
- **SEO Optimized** - Meta tags for better social media sharing
- **Fast & Lightweight** - Built with Vite for optimal performance
- **Animations** - Subtle hover animations for better UX

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety |
| [Vite](https://vite.dev/) | Build Tool |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | UI Components |
| [Lucide Icons](https://lucide.dev/) | Icons |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/link-in-bio.git
cd link-in-bio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customization

### Update Your Profile

Edit the `src/config/profile.ts` file to update your information:

```typescript
export const profile = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio description here.",
  location: "Your Location",
  avatar: "/avatar.jpg", // Add your image to public folder
  status: "Available for hire",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",
    icon: Github,
    color: "hover:bg-gray-800 hover:text-white dark:hover:bg-gray-700",
  },
  // Add more links...
];
```

### Add Your Avatar

1. Add your profile image to the `public/` folder
2. Update the `avatar` path in `src/config/profile.ts`

### Add Custom Links

You can add any link by adding a new object to the `socialLinks` array:

```typescript
{
  name: "Link Name",
  url: "https://your-link.com",
  icon: IconComponent, // Import from lucide-react
  color: "hover:bg-color-500 hover:text-white",
}
```

## Project Structure

```
link-in-bio/
├── public/
│   └── avatar.jpg          # Your profile image
├── src/
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   ├── LinkButton.tsx  # Social link button
│   │   ├── ProfileCard.tsx # Profile section
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx # Dark/Light toggle
│   ├── config/
│   │   └── profile.ts      # Your profile configuration
│   ├── lib/
│   │   └── utils.ts        # Utility functions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/link-in-bio)

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your repository
4. Set build command: `npm run build`
5. Set publish directory: `dist`

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Mochammad Ilham Ramadhan**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Mochammad Ilham Ramadhan](https://linkedin.com/in/yourusername)

---

If you found this project helpful, please give it a star!
