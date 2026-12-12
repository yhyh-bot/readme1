
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Items from "./pages/Items";
import Item from "./pages/Item";
import ItemAdmin from "./pages/ItemAdmin";

import "@aws-amplify/ui-react/styles.css";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";

// AWS Amplify configuration
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "us-east-1_Sf5dDcaBt",
      userPoolClientId: "5i8uj5ushttfih95k2n8giksis",
    },
  },
});

function App() {
  return (
    <Authenticator.Provider>
      <BrowserRouter>

        <Authenticator
          loginMechanisms={["email"]}
          signUpAttributes={["name"]}
        >
          <Navbar />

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
