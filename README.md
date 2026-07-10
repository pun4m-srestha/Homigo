# 🏡 Homigo

A full-stack Airbnb-inspired property rental web application built with Node.js, Express.js, MongoDB Atlas, Passport.js, Cloudinary, and EJS.

Homigo is a full-stack property rental web application inspired by Airbnb. It allows users to browse rental properties, create their own listings, upload property images, and share reviews. The application is built using Node.js, Express.js, MongoDB Atlas, and Cloudinary, and is deployed on Render.

---

## 🌐 Live Demo

**Live Website:** https://homigo-1-5lws.onrender.com

**GitHub Repository:** https://github.com/pun4m-srestha/Homigo

---

## ✨ Features

* User Registration & Login
* Secure Authentication using Passport.js
* Session Management with Express Session and Connect-Mongo
* Create, Read, Update, and Delete (CRUD) property listings
* Upload listing images using Cloudinary
* Add and delete reviews with ratings
* Authorization to ensure only owners can edit or delete their listings
* Responsive user interface built with Bootstrap
* MongoDB Atlas cloud database
* Deployed on Render

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* Bootstrap
* JavaScript
* EJS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* Passport.js
* Passport Local
* Express Session
* Connect-Mongo

### Image Storage

* Cloudinary
* Multer
* Multer Storage Cloudinary

### Deployment

* Render

---

## 📂 Project Structure

```
Homigo/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── utils/
├── middleware.js
├── schema.js
├── cloudConfig.js
├── app.js
├── package.json
└── README.md
```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/pun4m-srestha/Homigo.git
```

Move into the project directory:

```bash
cd Homigo
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and add:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Start the server:

```bash
npm start
```

The application will run on:

```
http://localhost:8080
```

---

## 📸 Screenshots

Add screenshots of:

* Home Page
* Listing Details
* Create Listing
* Login Page
* Reviews Section

---

## 📚 What I Learned

While developing Homigo, I gained hands-on experience with:

* RESTful routing
* MVC architecture
* Authentication and authorization
* Session management
* MongoDB Atlas integration
* Cloudinary image uploads
* Error handling
* Full-stack deployment using Render
* Git and GitHub version control

---

## 🔮 Future Improvements

* Search functionality
* Property filters
* Interactive maps
* Wishlist/Favorites
* Booking system
* Email verification
* Password reset
* User profile page

---

## 👩‍💻 Author

**Punam Srestha**

Master of Computer Applications (MCA)

GitHub: https://github.com/pun4m-srestha

---

## 📄 License

This project is developed for learning purposes and portfolio demonstration.

**Note:** This project uses environment variables for sensitive configuration. Create a `.env` file with the required variables before running the application locally.

> **Note:** This application is hosted on Render's free tier. If it has been inactive, the first request may take a few seconds while the server wakes up.
