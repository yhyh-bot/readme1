
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "./Layout";
import { Button } from "./Button";
import { useAuthenticator } from "@aws-amplify/ui-react";
import { fetchUserAttributes } from "aws-amplify/auth";

const Navbar: React.FC = () => {
  const { user, signOut } = useAuthenticator();
  const [name, setName] = useState("");

  // Check if the user is an admin
  const isAdmin =
    user?.signInDetails?.loginId === "admin@example.com";

  useEffect(() => {
    const loadAttributes = async () => {
      if (user) {
        try {
          const attrs = await fetchUserAttributes();

          setName(
            attrs.name ||
            attrs.given_name ||
            attrs.email ||
            user.username
          );
        } catch (error) {
          console.error("Failed to load user attributes:", error);
          setName(user.username);
        }
      } else {
        setName("");
      }
    };

    loadAttributes();
  }, [user]);

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
      <Container>
        <div className="flex justify-between items-center h-24">

          <div className="text-2xl font-black italic text-indigo-600 tracking-tighter">
            STUDENT<span className="text-slate-900">LAB</span>
          </div>

          <div className="hidden md:flex items-center gap-10">

            <Link to="/" className="text-sm font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-widest">
              Home
            </Link>

            <Link to="/items" className="text-sm font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-widest">
              Items
            </Link>

            {/* Only show Admin link to administrator */}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-sm font-bold text-slate-500 hover:text-indigo-600 uppercase tracking-widest"
              >
                Admin
              </Link>
            )}

          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <span>Hi {name || user.username}</span>

                <Button variant="info" onClick={signOut}>
                  Sign out
                </Button>
              </>
            ) : (
              <span>Sign In or Register to see more</span>
            )}
          </div>

        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
