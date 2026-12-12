import { BrowserRouter, Routes, Route } from "react-router-dom";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Items from "./pages/Items";
import Item from "./pages/Item";
import ItemAdmin from "./pages/ItemAdmin";

// Amplify (AWS sign-in) imports
import "@aws-amplify/ui-react/styles.css";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";

// Connects the app to your AWS Cognito user pool (handles sign-in and sign-up)
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "us-east-1_Sf5dDcaBt",
      userPoolClientId: "5i8uj5ushttfih95k2n8giksis",
    },
  },
});

// Main app: sets up sign-in, the navbar, the pages and the footer
function App() {
  return (
    // Lets any component (like Navbar) read who is signed in
    <Authenticator.Provider>
      {/* Enables page navigation */}
      <BrowserRouter>

        {/* Shows the sign-in / register screen until the user is logged in.
            Users sign in with their email and give their name when registering. */}
        <Authenticator
          loginMechanisms={["email"]}
          signUpAttributes={["name"]}
        >
          <Navbar />

          {/* Each route shows a different page depending on the web address */}
          <main className="p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/items" element={<Items />} />
              <Route path="/items/:id" element={<Item />} />
              <Route path="/admin" element={<ItemAdmin />} />
            </Routes>
          </main>

          <Footer />
        </Authenticator>

      </BrowserRouter>
    </Authenticator.Provider>
  );
}

export default App;