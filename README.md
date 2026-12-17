# 🗽 NYC UNBOUND

### THE ULTIMATE CITY EXPERIENCE

**One City. Five Boroughs. Infinite Stories.**

![Next.js](https://img.shields.io/badge/Next.js-16.5.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Build](https://img.shields.io/badge/Production_Build-Passing-success?style=for-the-badge)
![Pages](https://img.shields.io/badge/Pages_Generated-16%2F16-D4AF37?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Development_Complete-success?style=for-the-badge)

---

> New York is more than a destination. It is an experience,
> a collection of stories, and a city of endless possibilities.

## 🌆 Project Overview

NYC UNBOUND is a modern, responsive tourism web application
designed to showcase the extraordinary experiences, iconic
landmarks, diverse neighborhoods, and cultural richness
of New York City.

Built with Next.js, React, and TypeScript, the application
combines modern web development practices with an elegant
midnight navy and luxury gold visual identity.

From the timeless Statue of Liberty to the electric energy
of Times Square, NYC UNBOUND transforms city exploration
into an engaging digital experience.

Visitors can discover attractions, explore individual
destination pages, experience the five boroughs, plan
their visits, and curate their own collection of
favorite destinations.

---

## 🎯 Project Objectives

- Build a modern and responsive tourism application.
- Implement reusable React components.
- Utilize Next.js App Router and file-based routing.
- Implement dynamic routes for individual attractions.
- Apply TypeScript for maintainable, type-safe development.
- Create reusable custom React hooks.
- Implement persistent favorites functionality.
- Apply accessible and responsive design principles.
- Establish a consistent premium visual identity.
- Validate code quality using TypeScript and ESLint.
- Generate an optimized production build.

---

## ✨ Key Features

### 🏙️ Discover the Icons

Explore five legendary New York City attractions.

| Attraction | Experience |
|---|---|
| Statue of Liberty | Historic Landmark |
| Empire State Building | Architecture |
| Central Park | Nature & Leisure |
| Brooklyn Bridge | Historic Landmark |
| Times Square | Entertainment |

Each attraction features:

- High-quality destination photography.
- Attraction name and category.
- Location information.
- Destination description.
- Interactive favorite button.
- Individual attraction detail navigation.

### 🔍 Dynamic Attraction Detail Pages

Every featured attraction has its own dedicated page,
powered by Next.js dynamic routing.

Features include:

- Full-width destination hero image.
- Attraction-specific metadata.
- Detailed destination descriptions.
- Must-see highlights.
- Destination overview.
- Borough and location information.
- Travel planning navigation.
- Back to Attractions navigation.
- Access to personal favorites.
- Static parameter generation.
- Invalid attraction handling.

Dynamic route structure:

```text
/attractions/[id]
```

Example:

```text
/attractions/statue-of-liberty
```

### 🌎 Five Boroughs. Infinite Experiences.

Discover the unique identity, culture, and character
of New York City's five boroughs.

| Borough | Identity |
|---|---|
| Manhattan | The iconic heart of New York City |
| Brooklyn | Creativity, culture, and community |
| Queens | A celebration of global diversity |
| The Bronx | History, heritage, and urban energy |
| Staten Island | Scenic escapes and waterfront experiences |

### ✈️ Plan Your Visit

A dedicated travel planning page designed to help
visitors prepare for their New York City adventure.

### ❤️ Your Personal Collection

The Favorites feature allows users to create their
own collection of memorable New York City destinations.

Features include:

- Add attractions to favorites.
- Remove individual saved attractions.
- Clear the entire collection.
- Display saved destination counts.
- Interactive heart icons.
- Persistent browser storage.
- Synchronization between components.
- Synchronization across browser tabs.
- Engaging empty-state experience.

Favorites are managed through a reusable custom hook:

```text
src/hooks/useFavorites.ts
```

Browser storage key:

```text
nyc-unbound-favorites
```

### 📬 Contact Page

A dedicated contact experience featuring:

- User-friendly contact form.
- Input validation.
- Responsive form layout.
- Consistent application branding.

The contact form demonstrates front-end functionality.
Backend message delivery is reserved for future development.

### 📖 About NYC UNBOUND

A dedicated page introducing the application's purpose,
identity, inspiration, and vision for city exploration.

### 🧭 Smart Navigation

- Responsive React Bootstrap navigation.
- Active navigation highlighting.
- Mobile navigation menu.
- Dynamic breadcrumbs.
- Reusable application header.
- Reusable application footer.
- Internal navigation links.
- External social media resources.

Example breadcrumb navigation:

```text
Home > Attractions > Statue of Liberty
```

### 🚧 Custom 404 Experience

Even in the city that never sleeps, some streets lead nowhere.

NYC UNBOUND features a custom branded error page:

**404 — Lost in the City?**

- Luxury gold typography.
- Midnight navy background.
- Travel-inspired messaging.
- Custom compass icon.
- Navigation recovery options.
- Quick access to attractions.

### 🎨 Premium Visual Identity

- Midnight navy and luxury gold color palette.
- Custom skyline logo.
- Branded SVG favicon.
- Elegant typography.
- High-quality destination photography.
- Responsive attraction cards.
- Smooth hover effects.
- Consistent visual hierarchy.
- Component-scoped styling.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16.5.1 | Application framework |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| Next.js App Router | File-based and dynamic routing |
| React Bootstrap | Responsive UI components |
| Bootstrap | Layout and responsive utilities |
| Bootstrap Icons | Application iconography |
| CSS Modules | Component-scoped styling |
| CSS3 | Custom styling and animations |
| React Hooks | State and application logic |
| Custom Hooks | Reusable favorites management |
| localStorage | Browser-based data persistence |
| Turbopack | Development and build tooling |
| ESLint | Source code quality validation |
| Git | Version control |
| GitHub | Source code management |
| Pexels | Destination photography |

---

## 🏗️ Application Architecture

NYC UNBOUND follows a modular architecture that
separates application pages, reusable components,
data, models, hooks, and presentation styles.

### Architecture Overview

```text
Next.js App Router
        |
        v
Application Pages
        |
        v
Reusable React Components
        |
        +-----------------------+
        |                       |
        v                       v
TypeScript Models         Custom React Hooks
        |                       |
        v                       v
Attraction Data           Browser localStorage
```

### React Concepts Applied

- Functional components.
- Component composition.
- Props and interfaces.
- State management.
- React hooks.
- Custom hooks.
- Conditional rendering.
- List rendering.
- Event handling.
- Client components.
- Server components.
- Reusable application logic.

### Next.js Concepts Applied

- App Router.
- File-based routing.
- Dynamic route segments.
- Shared root layout.
- Metadata configuration.
- Dynamic metadata generation.
- Static parameter generation.
- Static prerendering.
- Partial prerendering.
- Suspense boundaries.
- Optimized image components.
- Client-side navigation.
- Custom not-found handling.
- SVG favicon configuration.
- Production optimization.

---

## 🎨 Design System

### Color Palette

| Color | Hex Code |
|---|---|
| Midnight Navy | `#0D1428` |
| Deep Navy | `#080E1D` |
| Luxury Gold | `#D4AF37` |
| Champagne Gold | `#E6C75B` |
| Pure White | `#FFFFFF` |
| Soft Silver | `#C3CCDB` |

### Design Philosophy

The visual identity is inspired by the sophistication,
architecture, energy, and timeless elegance of
New York City.

The combination of midnight navy, luxury gold,
editorial typography, and destination photography
creates an immersive and premium tourism experience.

### Brand Identity

**Brand:** NYC UNBOUND

**Tagline:** THE ULTIMATE CITY EXPERIENCE

**Slogan:** One City. Five Boroughs. Infinite Stories.

**Mission:** Discover the extraordinary.
Explore without limits.

---

## 📂 Project Structure

```text
explore-newyork/
│
├── public/
│   └── images/
│       ├── statue-of-liberty.jpg
│       ├── empire-state.jpg
│       ├── central-park.jpg
│       ├── brooklyn-bridge.jpg
│       ├── times-square.jpg
│       └── ...
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   ├── page.tsx
│   │   │   └── about.module.css
│   │   │
│   │   ├── attractions/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── attraction.module.css
│   │   │
│   │   ├── boroughs/
│   │   │   ├── page.tsx
│   │   │   └── boroughs.module.css
│   │   │
│   │   ├── contact/
│   │   │   ├── page.tsx
│   │   │   └── contact.module.css
│   │   │
│   │   ├── favorites/
│   │   │   ├── page.tsx
│   │   │   └── favorites.module.css
│   │   │
│   │   ├── plan/
│   │   │   ├── page.tsx
│   │   │   └── plan.module.css
│   │   │
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── not-found.module.css
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── Breadcrumbs.tsx
│   │   ├── Breadcrumbs.module.css
│   │   ├── CityStats.tsx
│   │   ├── CityStats.module.css
│   │   ├── FeaturedAttractions.tsx
│   │   ├── FeaturedAttractions.module.css
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Hero.module.css
│   │   └── Logo.tsx
│   │
│   ├── data/
│   │   └── attractions.ts
│   │
│   ├── hooks/
│   │   └── useFavorites.ts
│   │
│   └── models/
│       └── Attraction.ts
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## 🗺️ Application Routes

### Main Pages

| Page | Route |
|---|---|
| Home | `/` |
| Attractions | `/attractions` |
| Boroughs | `/boroughs` |
| Plan Your Visit | `/plan` |
| Favorites | `/favorites` |
| About | `/about` |
| Contact | `/contact` |

### Dynamic Attraction Pages

| Attraction | Route |
|---|---|
| Statue of Liberty | `/attractions/statue-of-liberty` |
| Empire State Building | `/attractions/empire-state-building` |
| Central Park | `/attractions/central-park` |
| Brooklyn Bridge | `/attractions/brooklyn-bridge` |
| Times Square | `/attractions/times-square` |

### Error Handling

| Page | Route |
|---|---|
| Custom 404 | Unrecognized routes |
| Invalid Attraction | Unrecognized attraction slug |

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js compatible with Next.js 16.5.1
- npm
- Git
- Modern web browser
- Visual Studio Code or another code editor

### Install Dependencies

Navigate to the project root and run:

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

### TypeScript Validation

```bash
npx tsc --noEmit
```

### ESLint Validation

```bash
npx eslint src
```

### Create a Production Build

```bash
npm run build
```

### Run the Production Application

```bash
npm run start
```

---

## 🧪 Production Build Validation

NYC UNBOUND successfully completed production
validation using Next.js 16.5.1 and Turbopack.

### Build Results

| Validation | Result |
|---|---|
| Application Compilation | ✅ Passed |
| TypeScript Validation | ✅ Passed |
| ESLint Validation | ✅ Passed |
| Page Data Collection | ✅ Passed |
| Static Page Generation | ✅ 16/16 |
| Dynamic Attraction Routes | ✅ Generated |
| SVG Favicon Generation | ✅ Passed |
| Production Optimization | ✅ Passed |

### Build Performance

| Metric | Result |
|---|---|
| Compilation | 1,306 ms |
| TypeScript Validation | 1,197 ms |
| Page Data Collection | 191 ms |
| Static Page Generation | 301 ms |
| Final Page Optimization | 10 ms |
| Static Pages Generated | 16/16 |

### Production Build Summary

```text
✓ Compiled successfully
✓ TypeScript validation completed
✓ ESLint validation completed
✓ Page data collection completed
✓ Generating static pages (16/16)
✓ Dynamic attraction routes generated
✓ Finalizing page optimization
```

The successful production build demonstrates
successful compilation, type checking, route
generation, and production optimization.

---

## 🔍 Functional Testing

Manual testing covers the following application features:

| Feature | Testing Scope |
|---|---|
| Navigation | Internal page navigation |
| Dynamic Routes | Individual attraction pages |
| Favorites | Add and remove attractions |
| Persistence | Favorites retained after refresh |
| Clear Collection | Remove all saved attractions |
| Breadcrumbs | Current route hierarchy |
| Contact Form | Input validation |
| Responsive Design | Desktop, tablet, and mobile |
| Custom 404 | Invalid route handling |
| Images | Destination image rendering |
| Branding | Logo and favicon |

Production compilation and static generation have
been verified successfully.

Manual browser testing complements automated
compilation and code-quality checks.

---

## ♿ Accessibility and Responsive Design

The application incorporates accessibility-oriented
and responsive development practices, including:

- Semantic HTML elements.
- Accessible navigation labels.
- Alternative image descriptions.
- Keyboard-friendly controls.
- Accessible favorite buttons.
- ARIA attributes.
- Current-page indicators.
- Responsive navigation.
- Responsive image layouts.
- Visible focus indicators.
- Reduced-motion support in selected components.

The application is designed to provide a consistent
experience across desktop, tablet, and mobile devices.

---

## 📸 Destination Photography

NYC UNBOUND uses destination photography to celebrate
the architecture, landscapes, culture, and vibrant
energy of New York City.

### Statue of Liberty

![Statue of Liberty](./public/images/statue-of-liberty.jpg)

### Empire State Building

![Empire State Building](./public/images/empire-state.jpg)

### Central Park

![Central Park](./public/images/central-park.jpg)

### Brooklyn Bridge

![Brooklyn Bridge](./public/images/brooklyn-bridge.jpg)

### Times Square

![Times Square](./public/images/times-square.jpg)

---

## 📷 Image Credits and Attribution

Destination photography sourced from Pexels is used
to enhance the visual storytelling and immersive
tourism experience of NYC UNBOUND.

- Photography platform: [Pexels](https://www.pexels.com/)
- License information: [Pexels License](https://www.pexels.com/license/)
- New York photography: [Explore NYC on Pexels](https://www.pexels.com/search/new%20york/)

Images remain subject to their respective licensing
terms and ownership rights.

Special appreciation to the talented photographers
whose creative work captures the extraordinary
beauty and character of New York City.

---

## 📱 Application Showcase

The application includes the following experiences:

- Premium homepage.
- Featured attraction cards.
- Individual attraction detail pages.
- Five boroughs exploration.
- Travel planning experience.
- Personal favorites collection.
- About page.
- Contact page.
- Dynamic breadcrumb navigation.
- Custom branded 404 page.
- Responsive navigation and footer.

---

## 🔮 Future Enhancements

NYC UNBOUND provides a foundation for additional
tourism and travel planning functionality.

Potential future enhancements include:

- Interactive maps.
- Attraction location markers.
- Advanced search functionality.
- Category and borough filters.
- Personalized travel itineraries.
- Real-time weather integration.
- Public transportation information.
- Attraction operating hours.
- Ticket and reservation integration.
- Backend contact form integration.
- User authentication.
- Database-powered favorites.
- Cloud synchronization.
- Multilingual support.
- Progressive Web App functionality.
- Automated unit and integration testing.

---

## 📚 Learning Outcomes

Through the development of NYC UNBOUND, I strengthened
my understanding of modern web application development,
component architecture, routing, responsive design,
and production deployment preparation.

Key learning outcomes include:

- Next.js App Router and file-based routing.
- Dynamic route implementation.
- React functional components.
- Component composition and reusability.
- Client and server component architecture.
- TypeScript interfaces and data models.
- Centralized application data.
- React state management.
- Custom React hooks.
- Browser-based data persistence.
- Component synchronization.
- Suspense and asynchronous route parameters.
- Static generation and partial prerendering.
- Responsive design using React Bootstrap.
- CSS Modules and custom styling.
- Metadata and favicon configuration.
- Custom error handling.
- TypeScript and ESLint validation.
- Debugging and troubleshooting.
- Production build optimization.
- Git and version control workflows.

This project demonstrates the integration of technical
knowledge, creative design, problem-solving, and
modern front-end development practices.

---

## 💡 Development Reflection

Developing NYC UNBOUND was an opportunity to transform
classroom concepts into a practical and visually
engaging web application.

Throughout the development process, I explored how
Next.js extends React through file-based routing,
server and client components, dynamic routes,
metadata management, and production optimization.

Implementing reusable components and a custom favorites
hook strengthened my understanding of application
architecture, state management, and code reusability.

The debugging process also reinforced the importance
of understanding error messages, validating changes,
testing navigation, and maintaining a structured
development workflow.

NYC UNBOUND represents not only a tourism application,
but also my continued growth as a web developer.

---

## 👩‍💻 Developer

### Sheila Mae Dalisay-Duremdes

**Web Development Student | Creative Problem Solver |
Continuous Learner**

NYC UNBOUND was developed as an educational web
development project, combining technical knowledge,
creative design, attention to detail, and a passion
for building meaningful digital experiences.

Every component, route, interaction, and design
decision represents another step forward in my
journey as a developer.

**GitHub:** [SheRock-ops](https://github.com/SheRock-ops)

---

## 🙏 Acknowledgments

Special thanks to:

- My instructors for their guidance and encouragement.
- The React and Next.js developer communities.
- The TypeScript and Bootstrap communities.
- The talented photographers on Pexels.
- The open-source contributors whose work makes
  modern web development possible.

### Official Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Bootstrap](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Pexels](https://www.pexels.com/)
- [GitHub](https://github.com/)

---

## 📌 Disclaimer

NYC UNBOUND is an independent educational project
and is not affiliated with the City of New York,
NYC Tourism + Conventions, or any official
tourism organization.

Destination information is provided for general
informational and educational purposes.

Third-party photographs, trademarks, icons, and
external resources remain subject to their
respective ownership and licensing terms.

---

# 🗽 NYC UNBOUND

### THE ULTIMATE CITY EXPERIENCE

**One City. Five Boroughs. Infinite Stories.**

*Built with purpose. Designed with passion.
Developed with determination.*

**Discover the extraordinary. Explore without limits.**

![Made with React](https://img.shields.io/badge/Made_with-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Powered by Next.js](https://img.shields.io/badge/Powered_by-Next.js-000000?style=for-the-badge&logo=nextdotjs)
![Designed with Passion](https://img.shields.io/badge/Designed_with-Passion-D4AF37?style=for-the-badge)

© 2026 NYC UNBOUND.