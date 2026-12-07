🛒 Mini E-Commerce Microservices Backend

A backend project built using Node.js, Express.js, MongoDB and Microservices Architecture.

This project is a simple e-commerce backend where users, products and orders are managed through separate microservices.

🚀 Project Overview

The project is divided into four services:

* User Service: Manages customer information.
* Product Service: Manages product details.
* Order Service: Manages customer orders.
* API Gateway: Acts as a common entry point for all services.

Each service runs independently on a different port.

🛠️ Technologies Used

* JavaScript
* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* REST APIs
* Postman
* npm

🏗️ Project Architecture

Service	Port	Purpose
User Service	3001	User Management
Product Service	3002	Product Management
Order Service	3003	Order Management
API Gateway	3000	Common Entry Point

📁 Project Structure

mini-ecommerce/
│
├── user-service/
├── product-service/
├── order-service/
├── api-gateway/
├── screenshots/
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

✨ Features

User Service

* Create User
* Get All Users
* Get Single User
* Update User
* Delete User

Product Service

* Create Product
* Get All Products
* Get Single Product
* Update Product
* Delete Product

Order Service

* Create Order
* Get All Orders
* Get Single Order
* Update Order
* Delete Order

API Gateway

* Common entry point for client requests.
* Routes requests to the appropriate services.

🌐 API Endpoints

Base URL: http://localhost:3000

Method	Endpoint	Description
POST	/api/users	Create User
GET	/api/users	Get All Users
GET	/api/users/:id	Get Single User
PUT	/api/users/:id	Update User
DELETE	/api/users/:id	Delete User
POST	/api/products	Create Product
GET	/api/products	Get All Products
GET	/api/products/:id	Get Single Product
PUT	/api/products/:id	Update Product
DELETE	/api/products/:id	Delete Product
POST	/api/orders	Create Order
GET	/api/orders	Get All Orders
GET	/api/orders/:id	Get Single Order
PUT	/api/orders/:id	Update Order
DELETE	/api/orders/:id	Delete Order

📸 Project Screenshots

1. Project Structure
   ![alt text](screenshots/01-project-structure.png)

2. User Service
   ![alt text](screenshots/02-user-service.png)

3. Product Service
   ![alt text](screenshots/03-product-service.png)

4. Order Creation
   ![alt text](screenshots/04-order-creation.png)

5. Get All Orders
   ![alt text](screenshots/05-get-all-orders.png)

6. Update Order
   ![alt text](screenshots/06-update-order.png)

7. API Gateway
   ![alt text](screenshots/07-api-gateway.png)

8. **MongoDB Users Collection**

   ![MongoDB Users](screenshots/08-users-database.png)

9. **MongoDB Orders Collection**

   ![MongoDB Orders](screenshots/09-orders-database.png)

10. **MongoDB Products Collection**

    ![MongoDB Products](screenshots/10-products-database.png)

⚙️ Installation & Setup

1. Clone Repository

git clone https://github.com/MamtaGupta4/mini-ecommerce-microservices.git

2. Open Project

cd mini-ecommerce-microservices

3. Install Dependencies

Run npm install inside each service folder.

4. Configure Environment Variables

Create .env files in the respective service folders and configure the required ports and MongoDB connection strings.

Example:

PORT=3001
MONGO_URI=your_mongodb_connection_string

Use the correct configuration for each service.

5. Start Services

Open separate terminals and run:

cd user-service
npm run dev
cd product-service
npm run dev
cd order-service
npm run dev
cd api-gateway
npm run dev

Make sure all required services are running before testing through the gateway.

🧪 API Testing

All APIs are tested using Postman.

CRUD operations for Users, Products and Orders have been tested successfully.

📚 What I Learned

* Building REST APIs using Node.js and Express.js.
* Performing CRUD operations.
* Connecting applications with MongoDB Atlas.
* Using Mongoose models and schemas.
* Understanding Microservices Architecture.
* Working with API Gateway.
* Testing APIs using Postman.
* Managing Node.js project dependencies.

🔮 Future Improvements

* Service-to-service communication.
* Docker and Docker Compose.
* User Authentication using JWT.
* Payment Service.
* AWS Deployment.

👩‍💻 Author

Mamta Gupta

* GitHub: github.com/MamtaGupta4
* LinkedIn: linkedin.com/in/mamtagupta2

⸻

⭐ Thank you for visiting my project!