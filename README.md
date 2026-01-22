# Node.js & Mongoose Database Project

## 📖 Overview
This project is a modular database management system built with **Node.js** and **Mongoose**. It demonstrates how to connect to a MongoDB Atlas database, define schemas, and perform various CRUD (Create, Read, Update, Delete) operations.

This module is designed to be a learning resource and a foundation for building scalable backend applications.

## 🚀 Features
- **Database Connection**: Secure connection to MongoDB Atlas using environment variables.
- **Schema Design**: strongly-typed 'Person' schema with validation.
- **CRUD Operations**:
  - Create single or multiple records.
  - Search by field, ID, or complex queries.
  - Update records using classic find-edit-save or atomic operators.
  - Delete records by ID or bulk deletion.
- **Query Chaining**: Advanced helpers for filtering, sorting, and limiting results.

## 🛠 Prerequisites
Before running this project, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (Node Package Manager)
- A **MongoDB Atlas** account (for the database URI)

## 📦 Installation

1. **Clone the repository** (if applicable) or download the source code.
2. **Open the terminal** in the project directory.
3. **Install dependencies**:
   ```bash
   npm install
   ```

## ⚙️ Configuration

1. Create a file named `.env` in the root directory.
2. Add your MongoDB connection string to the `.env` file:
   ```env
   MONGO_URI=mongodb+srv://<your_username>:<your_password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```
   > **Note:** Replace `<your_username>`, `<your_password>`, and `<dbname>` with your actual MongoDB credentials.

## 🏃 Usage
To run the application (although it is a module of functions, you can add a script to test them):
```bash
npm start
```
*By default, the `app.js` exports functions. You may want to call these functions in a separate script or add execution logic at the bottom of `app.js` to see results.*

## 📚 API Documentation

| Function | Description |
| :--- | :--- |
| `createAndSavePerson(done)` | Creates and saves a new Person document. |
| `createManyPeople(array, done)` | Creates multiple Person documents from an array. |
| `findPeopleByName(name, done)` | Finds all people matching the given name. |
| `findOneByFood(food, done)` | Finds a single person matching the favorite food. |
| `findPersonById(id, done)` | Finds a person by their unique `_id`. |
| `findEditThenSave(id, done)` | Finds a person, adds "hamburger" to foods, and saves. |
| `findAndUpdate(name, done)` | Finds a person by name and updates their age to 20. |
| `removeById(id, done)` | Deletes a person by their unique `_id`. |
| `removeManyPeople(done)` | Deletes all people named "Mary". |
| `queryChain(done)` | Finds burrito lovers, sorts by name, limits to 2, and hides age. |

## 📂 Project Structure
```
.
├── app.js           # Main application logic and Mongoose operations
├── package.json     # Project dependencies and scripts
├── .env             # Environment variables (not committed to Git)
└── README.md        # Project documentation
```

## 📜 License
This project is licensed under the ISC License.

## 👨‍💻 Author
Implemented by **GitHub Copilot** for learning Mongoose & Node.js integration.
