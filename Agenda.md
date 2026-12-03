# Agenda (OE01)


> ## Reminder:
>
> Commit your coding exercises on your Student Workbook for your day-to-day activities.
> This is highly recommended, but not required.
> You can track your own day-to-day learning progress by committing your coding exercises.
> 



----

## Sept-Dec 2026 Schedule

### Sept 3 (Day 1)

- Lecture: [Overview of Front-End Frameworks](./docs/slides/DMIT2008-Week1-Day1-new.pptx)
- Required Tools
   - [X] VS Code
   - [X] git
   - [X] Node (Latest LTS)
   - [X] npm
- Grant access on your Student Workbook Git Repo

### Sept 10 (Day 2)

- Lecture: [JS Refresh - Language Fundamentals](./docs/slides/DMIT2008-Week1-Day2-new.pptx)
  - Expectations
  - ES5 vs Newer versions of ECMA Script
  - Review
  - Variables and block scoping
  - Functions
  - If statements
  - Dom API
  - Events
  - Arrays and loops
  - Extra Note - ES6 IIFE
  - Spread Operator
  - Destructuring
  - Exports & Imports
- Examples in VSCode
  - [X] Block Scope
  - [X] Template Literals
  - [X] Functions Destructuring
- Coding Exercise: JS Review Break Activities
- **SELF-DIRECTED TASKS:**
  - [X] Read the instructions for the *Astronauts* demo and set up the Node project for that starter kit.

### Sept 14 (Day 3)

  - Lecture: [JS Refresh - NPM ES Modules](./docs/slides/DMIT2008-Week2-Day1-new.pptx)
    - JS Object Fundamentals
    - JS Object functions and this
    - Node and NPM
    - ES Modules
    - Fetch
    - Sync and Async code
    - Custom Promises
    - Async and Await
  - [X] Node Project Setup
  - Coding Exercise: JavaScript Review with the [Astronaut](./src/A/review-astronauts-example-START/README.md) demo

- **ASSIGNMENTS:**
  - Assignment 1 - (Job Search App) Overview, Due in 2 weeks. (Sept 30)

### Sept 17 (Day 4)

  - Lecture: [JS Wrap-up](./docs/slides/DMIT2008-Week2-Day2.pptx)
  - [X] Sign up for the [Open Weather API](https://home.openweathermap.org/users/sign_up)
  - [X] Get the Starter Kit for the Weather App in-class demo; this is an *ad-hoc* starter kit that you can quickly grab using `pnpm`.

      ```ps
      pnpm dlx tiged --disable-cache --force DG-InClass/DMIT-2008-A01-Jan-2026/sk/A/weather-app-start ./src/A/weather-app
      ```
  - [X] Follow the instructions provided by Prof. Dan on this website: (https://dgilleland.github.io/DMIT-2008/lessons/w02-d2/#weather-app)
  - [X] Use VITE as build tool and dev server (alternative to parcel)
  
  - **SELF-DIRECTED TASKS:**
  - [X] Adhoc REACT + VITE project
  
      ```ps
      pnpm dlx tiged --disable-cache --force dmit-2008/DMIT2008-OE01-Fall-2026/sk/A/react-vite-start ./src/A/react-vite-start
      ```
  - [X] Once you have the codes in your local dev environment, right click on the project folder, open integrated terminal. Run `npm install` to install the node module. Then, run `npm run dev` to start the website. Explore REACT and VITE documentations.


### Sept 21 (Day 5)

 - 5pm - 6pm: Student Work Period (Assignment #1 - Job Search App, Weather App, Astronaut, VITE)
 - Begin Topic B at 6pm
  - [X] Lecture: [React & Next.js](./docs/slides/DMIT2008-Week3-Day1-react-new.pptx)
  - [X] Examples in Student Workbook Topic B:
    - [NextJS Intro](./src/B/nextjs-intro-START/README.md)


### Sept 24 (Day 6)

  - [X] Lecture: [React Props & Wrapper MUI](./docs/slides/DMIT2008-Week3-Day2-react-props-and-wrappers-mui.pptx)
  - [X] Continue Examples in Student Workbook Topic B:
    - [NextJS Components Intro](./src/B/nextjs-components-intro-START/README.md)
    - [NextJS Component Lists](./src/B/nextjs-component-lists-START/README.md)
  - [X] TO DO : Coding Challenge - [Working with Props](./src/B/nextjs-components-intro-START/TO-DO.md)
  - [X] Announcement: Assigment 2 - Dashboard User Interface using MUI will be released on Friday (Sept 25), due after 2 weeks - Friday (Oct 9)


### Sept 28 (Day 7)

  - [X] Announcement: Assignment 1 DUE ON SEPT 30
  - [X] Complete Part B - Bootstrap and MUI
    - [Bootstrap Component Library](./src/B/nextjs-bootstrap-component-library-START/README.md)
    - [MUI Component Library](./src/B/nextjs-mui-component-library-START/README.md)
  - [X] Summary of Topic B [**main takeaways**](./src/B/Takeaways.md)
  - [X] Discuss Assignment 2 Dashboard User Interface using MUI
    - Already has a `package.json` and a `package-lock.json`, implying that you should use `npm` for further dependency installs.
    - This requires you to read the official documentation on MUI components used in this assignment.
      - Avoid copy/paste! Type in the code you need.
      - Design doesn't need to be *pixel-perfect*, but it does need to be close to what you see in the screenshots.
    - Bonus marks will *NOT* raise your mark over 100%.
    - You can loose up to 50% of your mark if your commit history is insufficient or unbalanced. I expect a *realistic* commit history showing your progression through the lab.
    - Unit tests are NOT being looked at. I am doing manual review of all your code.

### Oct 1 (Day 8)

  - [X] Begin [Part C](./src/C/ReadMe.md)
  - [X] Lecture: [SASS](./docs/slides/DMIT2008-Week4-Day1-sass.pptx)
    - [X] In-Class Demo: [SASS Modules](./src/C/nextjs-sass-modules-START/README.md)
  - [X] Lecture: Material Theming (docs/slides/DDMIT2008-Week4-Day2-Material-UI-CSS.pptx)
    - [X] In-Class Demo: [MUI Theming](./src/C/nextjs-mui-theming-START/README.md)


### Oct 5 (Day 9) Week 5

  - [X] Begin [Part D](./src/D/ReadMe.md)
  - [X] Lecture: [React State & Events](./docs/slides/DMIT2008-Week5-Day1-newest-React-effect-state-jsx-conditionals.pptx)
  - [X] Important Feature of REACT: Component Instances Work In Isolation [See Example](https://codesandbox.io/p/sandbox/r2yvlq?file=%2Fsrc%2FApp.js)
    - Click each button separately and notice how each button "remembers" its own count state and doesn't affect other buttons.
    - Thus, if you render the same component multiple times, each will get its own state.
  - [X] Theory 1 - QUIZ in Brightspace

### Oct 8 (Day 10)

-  [X] Announcement: Assignment 2 DUE ON OCT 9
  - [X] In-Class Demo: [D - Event/State Fundamentals](./src/D/nextjs-event-state-fundamentals-START/README.md)
- [X] Announcement: Assignment 3 - Job Posting Form will be released on Friday, October 9 and due after 2 weeks, Friday October 23.

### October 12 – Thanksgiving Day - Institute closed.


### Oct 15 (Day 11) Week 6

  - [X] In-Class Demo: [D - JSX Conditionals](./src/D/nextjs-event-state-jsx-conditionals-START/README.md)
  - [X] Code Refactoring to create MovieFilterForm and MovieList on seperate components
  - [X] Identify the [**main takeaways**](./src/D/Takeaways.md)


### Oct 19 (Day 12) Week 7

- [X] Lecture: [React State and REST APIs](./docs/slides/DMIT2008-Week7-Day2-newest-React-state-and-rest-apis.pptx)
- Begin Topic E [API Calls](./src/E/react-rest-fundamentals-START/README.md)
    - **Use a custom back-end since Quote API is broken**
-   In-Class Demo: [REST Calls on an API](./src/E/react-rest-reviews-app-START/README.md)
  - [X] Identify the [**main takeaways**](./src/E/Takeaways.md)
  - [X] Refactoring of the [Rest Review Day 2](./src/E/react-rest-reviews-app-START/README-DAY-2.md)
   
  - Additional References:
  - Read on your own time: [Sharing State](https://dgilleland.github.io/DMIT-2008/reference/00350/)
  - Watch on your own time: **What is REST?**
    - 📺 [REST APIs Explained in 30 secs](https://youtube.com/shorts/hQUjpbb75eY?si=HQ_pLE1seM5Ry34a) (**0:30**)
    - 📺 [What is a Rest API? (in 2 Minutes)](https://youtu.be/WRsKs-K6iII?si=KmY0EUARM7WsNVsx) (**2:10**)
    - 📺 [What Is REST API? Examples And How To Use It: Crash Course System Design](https://youtu.be/-mN3VyJuCjM?si=mSE4UNsvRJ9p_xTO) (**5:20**)
  

### Oct 22 (Day 13)

-  Announcement: Assignment 3 DUE ON OCT 23
  - [X] Get the Starter Kit for the demo on lifting state up in React; this is an *ad-hoc* starter kit that you can quickly grab using `pnpm`.

      ```ps
      pnpm dlx tiged --disable-cache --force DG-InClass/DMIT-2008-A01-Jan-2026/sk/E/lift-state-up ./src/E/lift-state-up
      ```
- [X] [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [X] Discuss Assignment 4a - Reimplementing our Job Board with React will be released on Friday, October 23 and due after 2 weeks, Friday November 6.

### Oct 26 (Day 14) Week 8

  - Lecture: [Deployment with Vercel](./docs/slides/DMIT2008-Week8-Day1-Deployment-with-vercel.pptx)
  - [X] [Part F](./src/F/ReadMe.md) - **Deploying to Vercel**
    - [X] Try the [Deploy-React-App](https://github.com/dgilleland/Deploy-React-App) as a starter kit.
    - We'll need to **adapt the instructions** so that you use your **personal GitHub account** for this demo
    - 🚨 **NEVER** publish marked assignments outside of the provided *GitHub Classroom assignment repos*. This includes *after you finish this course*.
- **Your Task**
  - Try deploying another website of yours to Vercel.



### Oct 29 (Day 15)

  - Lecture: [React Component Lifecycle](./docs/slides/DMIT2008-Week8-Day1-component-lifecycle-new.pptx)
  - [Part G](./src/G/ReadMe.md) Intro - **React Components and LifeCycle**
  - [X] [In-class Demo](./src/G/reviews-app-with-lifecycle-START)
  - More about [useEffect](./src/G/useEffect.md)
- **Your Tasks**
  - Install the [React Dev Tools](https://react.dev/learn/react-developer-tools) for your browser.
  - Review the [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
  - Read [useEffect - Connecting to an External System](https://react.dev/reference/react/useEffect#connecting-to-an-external-system)



### Nov 2 (Day 16) Week 9

  - REACT Concept Reviews, Questions and Catch-up!
  - [X] Lecture: [Next.js Pages and Routing](./docs/slides/DMIT2008-Week10-Day1-new-nextjs-pages-and-routing.pptx)


### Nov 5 (Day 17)

  - Announcement: Assignment 4a DUE ON NOV 6 
  - [X] In-class Demo [Part H](./src/H/ReadMe.md) - **NextJS Routing and Pages**
  - Announcement: Assignment 4b - Routing and Pages with our Job Board will be released on Friday November 6 and due after 2.5 weeks, at Friday November 25.



### Nov 9 (Day 18) Week 10

  - Continue [Part H](./src/H/ReadMe.md) - **NextJS Routing and Pages**
    - [Takeaways](./src/H/Takeaways.md)

# November 12 & 13– Fall Break (combined with Remembrance Day on November 11).

### Nov 16 (Day 19) Week 11

- Lecture: [Next.js 12 Frontend Features](./docs/slides/DMIT2008-Week13-Day2-Next.js-Framework-Features.pptx)
  - [Part I](./src/I/ReadMe.md) - **SSR**
    - [Space Station](./src/I/nextjs-12-space-page-ssr-START/README.md)
    - [Takeaways](./src/I/Takeaways.md)
    - [SSR Calls to the Backend](./src/I/nextjs-12-reviews-app-ssr-START/README.md)
    - Extra references: [**Week 10, Day 1**](http://dgilleland.github.io/DMIT-2008/lessons/w10-d1/)


### Nov 19 (Day 20)

- [x] [Summary of SSR](./src/I/requests_client_side_and_server_side_rendering.png)
- [X] [Sample of App Router - Foodies](./src/I/nextjs15-approuter-foodies-starting-project)
- *Assignment 4b* - QnA + Lab Time
- Announcement: Final Project - Theory 2 will be released on November 20 and will be due after 2 weeks December 4. It's NOT a regular provisioned repo/starter kit, you have to follow the instructions provided (https://github.com/DMIT-2008-Jan-2026/STARTER-KIT-Theory-2)



### Nov 23 (Day 21) Week 12

- [X] Lecture - [React Next.js and Testing](./docs/slides/DMIT2008-Week13-Day2-Testing-intro-new.pptx)
  - Testing - the start of a multi-day journey....
  - **Bonus Time:** Listen to me Lecture about Automated Testing... 😃
  - Begin [Part J](./src/J/ReadMe.md)
  - Review notes on [**Week 10, Day 2**](https://dgilleland.github.io/DMIT-2008/lessons/w12-d1/)
- Announcement: Assignment 4b DUE ON NOV 25



### Nov 26 (Day 22)

- [ ] [A TDD Example](https://dgilleland.github.io/DMIT-2008/lessons/w12-d2/#a-tdd-example)
- [ ] Lecture - [Testing with Jest, Expect and Mocks](./docs/slides/DMIT2008-Week14-Day2-Testing-jest-with-Mocks.pptx)
  - Testing (cont.)
  - Continue [Part J](./src/J/ReadMe.md)
    - *Watch for 🐞 - Snag hit in outdated demo*



### Nov 30 (Day 23) Week 13

- Announcement: Assignment 5 - Testing an Application with Jest and React Testing Library released today November 30 and will be due in 2.5 weeks December 16
  - [Review App Router](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
  - [App Router Example](https://github.com/dmit-2008/DMIT2008-OE01-Fall-2026/tree/main/src/I/nextjs15-approuter-foodies-starting-project)
  -  *Work Period*



### Dec 3 (Day 24)


- Announcement: Final Project (Theory 2) DUE ON DEC 4
  - [React Query (Tanstack Query) Overview](https://tanstack.com/query/latest/docs/framework/react/overview)
  - [React Query (Tanstack Query) Example](https://github.com/dmit-2008/DMIT2008-OE01-Fall-2026/tree/main/src/J/starting-project-with-react-query)
  - Get the Starter Kit for the React Query in-class demo; this is an ad-hoc starter kit that you can quickly grab using pnpm.
  
  ```ps
  pnpm dlx tiged --disable-cache --force https://github.com/dmit-2008/DMIT2008-OE01-Fall-2026/tree/main/src/J/starting-project-with-react-query ./src/J/starting-project-with-react-query
  ```

  - *Work Period*



### Dec 7 (Day 25) Week 14

  - Begin [Part K](./src/K/ReadMe.md)
    - `useContext()` and Application State
    - This has a [**backend**](./src/K/rest-reviews-with-context-toast-START/reviews-mock-backend) and a [**front-end**](./src/K/rest-reviews-with-context-toast-START/reviews-rest-app)
    - We will follow the [**instructions**](./src/K/rest-reviews-with-context-toast-START/README.md) and see where they lead....




### Dec 10 (Day 26)

  - Continue [Part K](./src/K/ReadMe.md)
    - Authentication
      - Video (6:22): [Why OAuth is Breaking Your App - Fix These 10 Mistakes](https://youtu.be/WrA1XVtaU0g?si=lsGyTqYhl9vmoSfb)
    - This also has a [*backend*](./src/K/authentication-example-START/authentication-mock-backend/) and a [*front-end*](./src/K/authentication-example-START/app-state-auth-example-new/)
    - Again, we will follow the [*instructions*](./src/K/authentication-example-START/README.md) and see where we end up.




### Dec 14 (Day 27) Week 15

- Announcement: Assignment 5 DUE ON DEC 16
  - Complete [Part K](https://github.com/DG-InClass/DMIT-2008-A01-Sep-2025/blob/main/src/K/authentication-example-START/README.md#9-lets-protect-our-dashboard-page-this-should-only-available-to-users-that-are-authenticated-so-we-want-to-reroute-our-unauthenticated-users-lets-do-this-with-our-useauth-hook) <!-- ewww -- >
  - General Review



