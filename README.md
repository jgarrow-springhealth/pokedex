# Pokédex 

This is a React Router client app intended to be used to demo different ways to use GraphQL using react-query and graphql-request.

To run this app, you'll also need to run the accompanying [GraphQL server](https://github.com/jgarrow-springhealth/pokedex-server/tree/main/server). It's a copy of an old GraphQL API that was originally built ~5 years ago. Don't look too closely at that one if you're trying to learn patterns and best practices. It was one of the very first GraphQL things I ever did, so it has a lot of room for improvement!

## Queries vs Fragments

To see the difference between calling `useQuery` in a nested component vs using codegen's fragment masking, you can check out the differences between the `main` and `pokemon-banner-query` branches (specifically at the `app/routes/pokemon.$pokemonId.tsx` and `app/components/pokemon-banner.tsx` files). Feel free to spin up the app and open the network panel to look at the difference in the requests.

## Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)

## Features

- 🚀 Server-side rendering
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Data loading and mutations
- 🔒 TypeScript by default
- 🎉 TailwindCSS for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
