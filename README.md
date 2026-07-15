# Local Marketplace Platform (Phase 1)

Welcome to the **Local Marketplace Platform**, built as a Phase 1 MERN stack web application. This platform enables local customers to browse nearby sellers, allows vendors to self-onboard and manage store product lists, and offers administrators a dashboard to monitor platform counts, approve/reject vendors, and enable/disable stores.

---

## 🚀 Project Overview

The objective of the platform is to empower local commerce by connecting users with neighborhood stores. Customers can search for local vendors, browse their catalogs, maintain shopping carts, and place Cash on Delivery (COD) orders.

---

## 🛠️ Technology Stack

* **Frontend**: React (v19) with React Router (v7), Axios for requests, and Tailwind CSS (v4) for styling.
* **Backend**: Node.js & Express.js.
* **Database**: MongoDB (via Mongoose ODM).
* **Authentication**: JWT-based stateless authentication, with `bcrypt` for secure hashing.

---

## 📂 Folder Structure

```
client/ 
 └── src/
      ├── components/       # Reusable UI widgets and layout modules
      ├── context/          # React Context providers (AuthContext, CartContext)
      ├── hooks/            # Custom hooks
      ├── layouts/          # Page layouts (Main, Vendor, Admin)
      ├── pages/            # Role-specific pages (auth, customer, vendor, admin)
      ├── services/         # Axios API connection files
      ├── utils/            # Shared front-end utility functions
      ├── App.jsx           # Routing definition
      └── main.jsx          # Front-end entry point

server/ 
 ├── config/            # DB configuration details
 ├── controllers/       # Business logic handlers
 ├── middleware/        # JWT auth, role validation, Multer configuration
 ├── models/            # Mongoose schemas (User, Store, Product, etc.)
 ├── routes/            # Express router mappings
 ├── uploads/           # Storage folder for uploaded images
 ├── utils/             # Helper code (token generation)
 └── server.js          # Core server script
```

---

## 🔐 Environment Variables

Create a `.env` file under the `/server` directory:

```env
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-signing-secret
```

---

## 🔧 Installation & Setup

### Prerequisites
* Node.js (v18+)
* MongoDB (Local or Atlas)

### Backend Installation
1. Navigate to `/server`:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

### Frontend Installation
1. Navigate to `/client`:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

The application will default to running on `http://localhost:5173`.

---

## 🔌 API Endpoints Reference

### 1. Authentication (`/api/auth`)
* `POST /register`: Create a customer or vendor account.
* `POST /login`: Log in and retrieve a JWT.
* `POST /logout` `[Protected]`: Discard active credentials.

### 2. Vendor Store & Products (`/api/store` & `/api/product`)
* `POST /store/create`: Instantiate a new store (requires multipart upload).
* `GET /store/my-store`: Retrieve current vendor's store details.
* `PUT /store/update`: Modify active store details.
* `DELETE /store/delete`: Remove active store listing.
* `POST /product/create`: Insert a new item into the vendor's catalog.
* `PUT /product/update/:id`: Edit product fields or image.
* `DELETE /product/delete/:id`: Delete a catalog item.

### 3. Customer Actions
* `GET /store/all`: Browse all stores.
* `GET /product`: Browse all catalog products.
* `GET /product/:id`: Inspect individual item details.
* `GET /product/search`: Search products by name (query: `keyword`).
* `GET /product/store-search`: Search products by store name (query: `keyword`).
* `GET /product/category/:categoryId`: Filter items by category.
* `GET /cart` `[Protected]`: Inspect items in cart.
* `POST /cart/add` `[Protected]`: Put a product into the cart.
* `PUT /cart/update/:productId` `[Protected]`: Modify quantity in cart.
* `DELETE /cart/remove/:productId` `[Protected]`: Remove items from cart.
* `POST /order/place` `[Protected]`: Check out order with COD.
* `GET /order/my-orders` `[Protected]`: Retrieve order history.

### 4. Admin Management (`/api/admin`)
* `GET /admin/dashboard`: Stats counts for stores, customers, products, etc.
* `GET /admin/vendors`: Check vendor registration records.
* `PUT /admin/approve/:id`: Approve vendor onboarding.
* `PUT /admin/reject/:id`: Reject vendor onboarding.
* `GET /admin/stores`: Browse all stores.
* `PUT /admin/store-enable/:id`: Enable a vendor store.
* `PUT /admin/store-disable/:id`: Disable a vendor store.
* `DELETE /admin/product/:id`: Delete inappropriate product listings.

---

## 🌐 Deployed Links

local-market-place-omega.vercel.app

## 🔮 Future Scope
* **Cloudinary Storage**: Move media assets from local storage to cloud storage for high availability.
* **Proximity Map Search**: Use Google Maps API/Geolocation API to search and sort vendors by actual user distance.
* **Payment Gateways**: Integrate Stripe or Razorpay for online transactions.
* **Notifications**: Set up real-time socket connections for vendor order notifications.
