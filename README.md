# Student & Staff Portal

A secure, role-based login and registration system for an educational institution. This portal provides separate access for students, instructors, and administrators, built with a modern technology stack.

The front end is a single-page application that handles both login for all user roles and a multi-step registration process for new students.

## Features

-   **Role-Based Access Control:** Secure login for Students, Instructors, and Admins.
-   **New Student Registration:** A user-friendly, multi-step registration form.
-   **PDF Generation:** Dynamically generates an official registration slip in PDF format upon successful student registration.
-   **Modern UI:** A clean, responsive user interface built with HTML, CSS, and vanilla JavaScript.
-   **Secure Backend:** Built with Node.js and MongoDB for data persistence.

## Tech Stack

-   **Backend:** Node.js, Express.js (assumed)
-   **Database:** MongoDB
-   **Frontend:** HTML, CSS, Vanilla JavaScript
-   **Key npm Packages:**
    -   `mongodb`: For database interaction.
    -   `dotenv`: For managing environment variables.
    -   `pdfkit`: For generating PDF documents on the server.
    -   (Likely others for authentication like `jsonwebtoken`, `bcryptjs`)

## Setup and Installation

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js and npm installed on your machine.
-   A running instance of MongoDB.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd Login-System
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add the necessary configuration. Based on the project's dependencies, you will likely need:
    ```env
    # MongoDB Connection String
    MONGODB_URI=mongodb://localhost:27017/university_portal

    # JWT Secret for signing tokens
    JWT_SECRET=your_super_secret_jwt_key

    # Port for the server to run on
    PORT=3000
    ```

4.  **Run the application:**
    You will need a start script in your `package.json`. If you don't have one, add this to the `scripts` section:
    ```json
    "start": "node server.js" 
    ```
    Then, run the application:
    ```sh
    npm start
    ```
    The application should now be running on `http://localhost:3000`.

## API Endpoints

The application exposes the following RESTful API endpoints:

-   `POST /api/auth/login`
    -   Authenticates a user based on their identifier (username/email), password, and role.
    -   Returns a JWT and user data on success.

-   `POST /api/students/register`
    -   Registers a new student with the provided personal, contact, and academic details.
    -   Hashes the password before storing it in the database.

-   `GET /api/students/registration-pdf?userId=<ID>`
    -   Generates and returns a PDF registration slip for the specified student, including their credentials for their first login.

## License

Distributed under the MIT License. See the `LICENSE` file for more information.