# FoodHub

FoodHub is a restaurant food-ordering and table-booking web application. Users can browse food categories, search for dishes, add items to a cart, create an account or sign in, and submit a table booking with their selected food items.

The project uses **HTML, CSS, and JavaScript** with **Firebase Authentication** and **Cloud Firestore**. It does not use a frontend framework or require a PHP backend.

**Live website:** https://rishibala-b.github.io/FoodHub/

## Features

### User authentication
- Sign up and sign in with email and password.
- Sign in using Google.
- Remember-me option and password reset.
- Firebase Authentication manages user identity and sessions.

### Food menu and search
- Browse categorized food menus, including North Indian, South Indian, Chinese, Italian, desserts, and drinks.
- Scroll through food cards using category carousels.
- Search for dishes with dynamic suggestions.

### Cart
- Add food items, change quantities, and remove items.
- View the subtotal, booking fee, tax, and total.
- Cart contents are stored in browser localStorage.

### Table booking and order storage
- Enter a table number and select a booking date and time.
- Submit the cart as an order.
- Orders are stored in the Firebase Cloud Firestore `orders` collection.
- Each order is associated with the authenticated Firebase user's UID.
- Order records include customer details, selected items, quantities, prices, booking information, totals, a creation timestamp, and an initial status.

> Order submission requires the user to be signed in and the website to be connected to Firebase. This project does not process online payments.

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Authentication | Firebase Authentication |
| Database | Firebase Cloud Firestore |
| Cart persistence | Browser localStorage |
| Hosting | GitHub Pages |
| Development tools | VS Code, Git, GitHub |

## Repository Structure

```
FoodHub/
├── Images/                 # Food images and other visual assets
├── FoodHub.html            # Main menu page
├── FoodHub.css             # Main page styles
├── FoodHub.js              # Search, menu interactions, and auth UI
├── signin.html              # Sign-in page
├── signin.css               # Authentication page styles
├── signin.js                # Firebase sign-in logic
├── signup.html              # Registration page
├── signup.css               # Registration page styles
├── signup.js                # Firebase registration logic
├── cart.html                # Cart and table-booking page
├── cart.css                 # Cart page styles
├── cart.js                  # Cart operations and order submission
├── firebase-orders.js       # Firebase Firestore order service
├── faq.html                 # Frequently asked questions
├── faq.css                  # FAQ page styles
├── index.html               # GitHub Pages entry point
├── README.md                # Project documentation
└── .gitignore
```

## Firebase Setup

To run your own copy, configure Firebase:

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Web App in the project.
3. Enable **Email/Password** and **Google** providers under Authentication.
4. Add the domain you use to **Authentication → Settings → Authorized domains**. For the deployed project, this is `rishibala-b.github.io`.
5. Create a **Cloud Firestore** database.
6. Add your Firebase web-app configuration to the Firebase configuration objects in `signin.js`, `signup.js`, `FoodHub.js`, and `firebase-orders.js`.

The Firebase web configuration is intended for client-side use. Do not commit service-account credentials or private server keys.

### Firestore security rules

The following rules allow signed-in users to create orders only for their own UID and read only their own orders. Updates and deletes are disabled.

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      allow create: if request.auth != null
                    && request.resource.data.userId == request.auth.uid;

      allow read: if request.auth != null
                  && resource.data.userId == request.auth.uid;

      allow update, delete: if false;
    }
  }
}
```

Publish the rules in **Firestore Database → Rules**. Review and adapt them before using the project for a production restaurant; the current rules intentionally do not provide staff/admin order access.

## Run Locally

Because the project uses Firebase modules, run it through a local development server rather than opening the HTML files directly.

For example, in VS Code, install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**. Make sure your local development host is included in Firebase Authentication's authorized domains if required.

## Deployment

The project is hosted using GitHub Pages:

1. Push the project files to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and the root folder, and save.
4. Add the published GitHub Pages domain to Firebase Authentication's authorized domains.

GitHub Pages serves static files only. It does not run PHP or other server-side scripts; FoodHub uses Cloud Firestore for saving orders instead of a PHP endpoint.

## License

This project is developed for educational and learning purposes.
