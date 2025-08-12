# Contact Form Application

A full-stack contact form application with email notification functionality.

## Features

- Responsive contact form with validation
- Pre-fill form fields using URL parameters
- Email notifications on form submission
- Clean and modern UI

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Gmail account (for sending emails)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following content:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-specific-password
   EMAIL_TO=recipient@example.com
   ```

   Note: For Gmail, you'll need to generate an App Password if you have 2FA enabled.

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The application will open in your default browser at `http://localhost:3000`

## Using the Application

### Pre-filling Form Fields
You can pre-fill the form fields by adding URL parameters. For example:
```
http://localhost:3000/?firstName=John&lastName=Doe&email=john.doe@example.com
```

### Form Submission
1. Fill in the form fields
2. Click the "Submit" button
3. You'll see a success message upon successful submission
4. An email will be sent to the configured email address

## Production Deployment

For production deployment, you'll need to:

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Configure environment variables in your production environment
3. Use a process manager like PM2 to keep the Node.js server running
4. Set up a reverse proxy (like Nginx) to serve both the frontend and backend

## Security Considerations

- Never commit the `.env` file to version control
- Use environment variables for sensitive information
- Consider implementing rate limiting in production
- Use HTTPS in production

## License

This project is open source and available under the [MIT License](LICENSE).
