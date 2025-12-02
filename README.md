# 🚀 Satish Sharma Portfolio

A modern, performant portfolio website showcasing expertise in **GraphQL**, **Next.js**, and **React**. Built with cutting-edge technologies and best practices.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=flat-square&logo=graphql)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss)

## ✨ Features

- **🎨 Modern UI/UX** - Beautiful, responsive design with smooth animations
- **⚡ GraphQL API** - Full-featured GraphQL server with Apollo
- **🔄 Real-time Updates** - Apollo Client with caching and optimistic updates
- **📱 Fully Responsive** - Works seamlessly on all devices
- **🎭 Framer Motion** - Elegant animations and transitions
- **🔒 Type Safety** - Full TypeScript support with generated types
- **🎯 SEO Optimized** - Meta tags, Open Graph, and structured data
- **♿ Accessible** - WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library with Server Components
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Backend / API
- **Apollo Server** - GraphQL server
- **GraphQL** - Query language for APIs
- **Apollo Client** - State management and caching

### Development Tools
- **ESLint** - Code linting
- **GraphQL Code Generator** - TypeScript type generation
- **PostCSS** - CSS processing

## 📁 Project Structure

```
satish-sharma-portfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/graphql/        # GraphQL API endpoint
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/             # Layout components (Navbar, Footer)
│   │   └── sections/           # Page sections (Hero, Projects, etc.)
│   ├── graphql/
│   │   ├── data.ts             # Portfolio data
│   │   ├── queries.ts          # GraphQL queries & mutations
│   │   ├── resolvers.ts        # GraphQL resolvers
│   │   └── schema.ts           # GraphQL type definitions
│   └── lib/
│       ├── apollo-client.ts    # Apollo Client configuration
│       ├── apollo-provider.tsx # Apollo Provider wrapper
│       └── utils.ts            # Utility functions
├── public/                     # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/satish-sharma/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm run start
```

## 🔧 GraphQL API

The portfolio includes a fully-functional GraphQL API. Access the GraphQL Playground at:

```
http://localhost:3000/api/graphql
```

### Available Queries

```graphql
# Get profile information
query GetProfile {
  profile {
    name
    title
    bio
    email
    socialLinks {
      github
      linkedin
      twitter
    }
  }
}

# Get all projects
query GetProjects($featured: Boolean) {
  projects(featured: $featured) {
    id
    title
    description
    technologies
    githubUrl
    liveUrl
  }
}

# Get skills by category
query GetSkills($category: SkillCategory) {
  skills(category: $category) {
    name
    proficiency
    yearsOfExperience
  }
}
```

### Generate TypeScript Types

```bash
npm run graphql:codegen
```

## 🎨 Customization

### Updating Portfolio Data

Edit `src/graphql/data.ts` to update:
- Profile information
- Projects
- Skills
- Work experience
- Education
- Testimonials

### Styling

The project uses Tailwind CSS. Customize the theme in `tailwind.config.js`:

- Colors
- Fonts
- Animations
- Breakpoints

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Export it from `src/components/sections/index.ts`
3. Add the GraphQL query if needed
4. Include it in `src/app/page.tsx`

## 📦 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/satish-sharma/portfolio)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy automatically

### Deploy to Other Platforms

The app can be deployed to any platform supporting Next.js:

- **Netlify**: `npm run build` → Deploy `out` directory
- **AWS Amplify**: Connect GitHub repo for automatic deployments
- **Docker**: Use the included Dockerfile (coming soon)

## 🔒 Private GitHub Repository Setup

1. **Create a new private repository** on GitHub

2. **Initialize and push**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio with GraphQL & Next.js"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

3. **Set up repository secrets** (for CI/CD)
   - Go to Settings → Secrets and Variables → Actions
   - Add any required environment variables

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run graphql:codegen` | Generate GraphQL types |

## 🤝 Contributing

This is a personal portfolio project, but suggestions and feedback are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Satish Sharma**
- GitHub: [@satish-sharma](https://github.com/satish-sharma)
- LinkedIn: [Satish Sharma](https://linkedin.com/in/satish-sharma)
- Twitter: [@satish_sharma](https://twitter.com/satish_sharma)

---

<p align="center">
  Built with ❤️ using Next.js, React & GraphQL
</p>

