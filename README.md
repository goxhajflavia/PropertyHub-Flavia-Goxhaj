# PropertyHub – MERN Stack Real Estate Management Platform

## Overview

PropertyHub is a full-stack web application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The platform provides a centralized environment for managing real estate properties, enabling users to register, authenticate, browse available properties, and view detailed information about individual listings.

The project was developed as a university course assignment to demonstrate the implementation of modern web development technologies, RESTful API architecture, database integration, and client-server communication.

## Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap
* Vite

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt.js

### Database

* MongoDB
* Mongoose ODM

## System Features

### User Authentication

* User registration
* User login
* JWT-based authentication
* Protected routes

### Property Management

* Add new property listings
* View available properties
* Browse property details
* Store and retrieve property data from MongoDB

### User Interface

* Responsive design
* Navigation bar
* Property catalog
* Detailed property view pages

## Project Structure

```text
PropertyHub
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   └── services
│   └── vite.config.js
│
└── .gitignore
```

## Application Architecture

The application follows a client-server architecture.

1. The user interacts with the React frontend.
2. HTTP requests are sent to the Express backend.
3. The backend processes requests and communicates with MongoDB through Mongoose models.
4. Responses are returned to the frontend and displayed to the user.

## Installation

### Clone Repository

```bash
git clone https://github.com/goxhajflavia/PropertyHub-Flavia-Goxhaj.git
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Learning Objectives

This project demonstrates:

* Full-stack web application development
* RESTful API implementation
* MongoDB database integration
* User authentication and authorization
* React component-based architecture
* Client-server communication
* Modern JavaScript development practices

## Author

**Flavia Goxhaj**

Master of Science in Software Engineering

European University of Tirana (UET)

## License

This project was developed for academic and educational purposes.
