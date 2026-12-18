# Angular Mastermind Game

[![Angular](https://img.shields.io/badge/Angular-22-red.svg)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue.svg)](https://www.typescriptlang.org/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-purple.svg)](https://rxjs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-5.0-yellow.svg)](https://vitest.dev/)

A web implementation of the **Mastermind** code-breaking game built with Angular.

This project allows users to play locally or connect to a remote backend to register, sign in, create games and maintain global and personal score rankings.

## Features

- Code-breaking gameplay with black and white feedback pegs
- Local game engine for unauthenticated users
- Remote game engine for authenticated users
- User registration and sign-in
- Username availability validation
- Reactive and template-driven Angular forms
- Authentication guard and HTTP interceptor
- Personal and global score rankings
- Local game score fallback
- Responsive navigation and game interface

## Technologies

- Angular 22
- TypeScript
- RxJS
- Angular Router
- Angular Reactive Forms
- Angular Signals
- Vitest
- CSS
- REST API integration

## Project structure

```text
src/app/
├── home/
├── navbar/
├── play/
│   ├── model/
│   └── services/
├── register/
├── signin/
├── scores/
│   ├── model/
│   ├── pipes/
│   └── services/
└── shared/
    ├── guards/
    ├── interceptors/
    ├── model/
    ├── services/
    └── validators/
```

## Game modes

### Local mode

Users who are not authenticated can play through the `LocalGameService`.

### Remote mode

Authenticated users interact with the remote game API through the `RemoteGameService`. The application also stores and retrieves scores through the backend.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm
- Angular CLI

### Installation

```bash
npm install
```

### Development server

```bash
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production files will be generated in the `dist/` directory.

## Tests

```bash
npm test
```

## Academic context

This project was developed as an assignment for the Front-end for Web Applications course in the Web Application Engineering Master's program at UPM.

The original objective was to implement a frontend with Angular while integrating it with a pre-existing backend provided by the professor. This repository is shared as a portfolio project demonstrating component organization, routing, services, reactive forms, authentication, HTTP integration and RxJS usage.

## Possible improvements

- Improve responsive design and accessibility
- Add end-to-end tests
- Add persistent backend configuration using environment variables
- Add a production deployment
- Introduce state management for larger application flows
- Expand unit test coverage
- Replace the external backend with a public mock API or serverless implementation
