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

<!-- Add screenshots of your application here -->

| Dashboard           | Performance Feedback |
| ------------------- | -------------------- |
| Add screenshot here | Add screenshot here  |

For a complete visual overview of all application views and features, see the [Screenshot Gallery](docs/screenshots/README.md).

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

- Node.js
- npm
- A running backend application, either locally or accessible through a configured API endpoint.

### Installation

Clone the repository:

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd YOUR_FRONTEND_PROJECT_DIRECTORY
```

Install the dependencies:

```bash
npm install
```

### Configuration

<!-- Document environment variables or API configuration here -->

Configure the backend API URL if required by the application.

### Run the Development Server

```bash
npm run dev
```

The application will be available at the local address displayed in your terminal.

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

After starting the backend locally, the interactive documentation can be accessed at:

`http://localhost:8080/swagger-ui.html`

The OpenAPI specification is available at:

`http://localhost:8080/v3/api-docs`

## Future Improvements

- **Improved grip type handling:** Grip types could be implemented using a `HashSet` or `@ElementCollection` to account for different holds used on the same route.
- **Support for multiple grading scales:** Different bouldering gyms use different grading systems. Currently, the application only supports the Fontainebleau grading scale. Supporting multiple scales and implementing a central conversion function would allow grades to be translated into a unified scoring system.
- **AI-assisted boulder creation:** Introduce a feature that allows users to create boulder problems from pictures by analyzing them with AI.
- **Personalized training strategies:** Implement features for individual training strategies and long-term training plans.
- **Further testing and optimization:** Expand test coverage and continuously improve application performance and maintainability.

## Author

Developed as a personal portfolio project to demonstrate skills in frontend and backend development, API integration, database design, and application architecture.
