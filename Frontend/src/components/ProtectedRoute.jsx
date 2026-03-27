import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal"; // Adjust path if needed

export default function ProtectedRoute({ children }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || token === "null" || token === "undefined") {
      setShowAuthModal(true);
    }
  }, []);

  return (
    <>
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            setShowAuthModal(false);
            navigate("/"); // go back
          }}
          onSuccess={() => {
            setShowAuthModal(false);
          }}
        />
      )}

      {!showAuthModal && children}
    </>
  );
}