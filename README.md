# Poll App

A web app for creating and participating in polls. Anyone can create a poll or submit a response, and no login is required. Results can be viewed live.

## Features

- Create polls with a title, an end date, and at least two answer options
- Add an optional description
- Participate in polls without an account
- View poll results live
- Store polls and responses in Supabase

## Built with

- Angular
- TypeScript
- Supabase

## Run locally

Install the dependencies:

```bash
npm install
```

Configure the Supabase connection in `src/environments/environment.ts`, then start the development server:

```bash
npx ng serve
```

Open `http://localhost:4200/` in your browser.

## Supabase configuration

The app uses Supabase to store poll data and responses. Configure the required project settings in `src/environments/environment.ts`.

Do not put a Supabase service-role key or other secrets in this client-side app. Use the public client key and protect database access with appropriate Row Level Security policies.