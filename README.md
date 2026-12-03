# Above The Clouds – Frontend

## Overview

Above the Clouds is an application for bouldering enthusiasts to track climbing sessions, analyze performance, and monitor their progress over time.

The original development name of the application has been `boulderino`, which may still appear throughout the codebase. Both `boulderino` and `Above the Clouds` refer to the same application and can therefore be used interchangeably.

The application goes beyond basic session tracking by providing detailed statistics, personalized performance insights, and visualizations based on a user's climbing history.

This repository contains the frontend application, built with Vue.js. It communicates with a separate backend REST API to manage climbing sessions and retrieve performance-related data.

## Features

### Session Tracking

- Create and manage bouldering sessions containing custom boulder problems with multiple attributes (grade, grip type, wall angle, climbing style, and route character).
- Record attempts, tops, zones, and flashes for individual boulder problems.
- Add personal notes and classify sessions by training type.

### Performance Analysis

- Analyze climbing performance across sessions and grade levels.
- Visualize grade distributions and performance trends over time.
- Identify strengths and weaknesses based on recorded climbing data.
- Compare individual sessions with previous training sessions.

### Personalized Insights

- Detect achievements and highlights from recent sessions.
- Identify the most efficient sends and most challenging projects.
- Generate performance insights based on a user's climbing history.

## Screenshots

For a complete visual overview and more detailed explanation of all application views and features, see the [Screenshot Gallery](docs/screenshots/README.md).

**Dashboard**

![Dashboard](docs/screenshots/ATC_DashBoard1.PNG)

**Creating Boulder Routes**

![Creating Boulder Routes](docs/screenshots/ATC_CreatingNewBoulder.PNG)

**In-depth Performance Analysis based on Attributes**

![In-depth Performance Analysis](docs/screenshots/ATC_ProgressView6.PNG)

**Insights & Highlights**

![Insights & Highlights](docs/screenshots/ATC_SessionStats3.PNG)

<table>
  <tr>
    <td align="center">Dashboard</td>
    <td align="center">Creating Boulder Routes</td>
    <td align="center">Indepth Performance Analysis based on Attributes</td>
    <td align="center">Insights & Highlights</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/ATC_DashBoard1.PNG"></td>
    <td><img src="docs/screenshots/ATC_CreatingNewBoulder.PNG"></td>
    <td><img src="docs/screenshots/ATC_ProgressView6.PNG"></td>
    <td><img src="docs\screenshots\ATC_SessionStats3.PNG"></td>
  </tr>
</table>

## Tech Stack

- **Frontend:** Vue.js, TypeScript, Vite
- **Backend:** Java, Spring Boot (Spring Web, Spring Security), Spring Data JPA (Hibernate), Maven
- **Database:** MariaDB
- **API:** REST

## Architecture

The application is divided into two separate repositories:

- **Frontend:** Vue.js application responsible for the user interface and user interactions.
- **Backend:** Java Spring Boot REST API responsible for business logic, data processing, and database communication.

The frontend communicates with the backend through HTTP requests to retrieve, create, and manage application data.

The following diagram illustrates the overall system architecture
and the communication between frontend, backend and database.

![Boulder Diary System Architecture](docs/architecture/ATC_ComponentDiagram.svg)

## Installation & Setup

### Prerequisites

- Node.js 22.18.x or later within the supported version range (or Node.js 24.12.0 or later)
- npm
- A running backend application, either locally or accessible through a configured API endpoint.

### Installation

Clone the repository:

```bash
git clone https://github.com/Kudinov413x/boulderino-Frontend
```

Navigate to the project directory:

```bash
cd boulderino-Frontend
```

Install the dependencies:

```bash
npm ci
```

### Configuration

The frontend communicates with the Spring Boot backend through a centralized API configuration.

The backend API URL is currently defined in `src/services/api.ts`:

```typescript
const API_URL = 'http://localhost:8080'
```

By default, the frontend expects the backend to be running locally on port `8080`.

If the backend is hosted at a different address or port, update the `API_URL` constant accordingly.

### Run the Development Server

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

## Related Repository

- [Boulder Diary – Backend](https://github.com/Kudinov413x/boulderino)

## API Documentation

The backend provides a RESTful API that enables communication between the Vue.js frontend and the Spring Boot application.

The API supports the management of climbing sessions, user-related data, and individualized performance feedback.

### API Features

- REST endpoints for application data
- JSON-based request and response handling
- DTO-based data transfer
- Token-based authentication using Spring Security
- Centralized request validation and error handling

### Interactive API Documentation

The API documentation is generated using OpenAPI and Swagger UI.

After starting the backend locally, the interactive Swagger UI is available at:

`http://localhost:8080/swagger-ui/index.html`

It provides an overview of the available REST endpoints and allows users to send requests and test the API directly.

The OpenAPI specification is available at:

`http://localhost:8080/v3/api-docs`

It provides machine-readable API specification as JSON.

## Future Improvements

- **Improved grip type handling:** Grip types could be implemented using a `HashSet` or `@ElementCollection` to account for different holds used on the same route.
- **Support for multiple grading scales:** Different bouldering gyms use different grading systems. Currently, the application only supports the Fontainebleau grading scale. Supporting multiple scales and implementing a central conversion function would allow grades to be translated into a unified scoring system.
- **AI-assisted boulder creation:** Introduce a feature that allows users to create boulder problems from pictures by analyzing them with AI.
- **Personalized training strategies:** Implement features for individual training strategies and long-term training plans.
- **Further testing and optimization:** Expand test coverage and continuously improve application performance and maintainability.
- **Web Hosting:** The best use of this application would be a Website. The Backend and Frontend such as a remote Database could be hosted on a web server.
- **Mobile-responsive layouts:** In case that this application is hosted as a webservice, it should be made sure that the layouts also work on mobile devices. some groundwork for this has already been made in the codebase, but it needs further adjustments.

## Author

Developed as a personal portfolio project to demonstrate skills in frontend and backend development, API integration, database design, and application architecture.
