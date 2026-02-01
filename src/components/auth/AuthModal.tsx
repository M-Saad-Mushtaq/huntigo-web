import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultView?: "login" | "signup";
}

const AuthModal: React.FC<AuthModalProps> = ({ 
  isOpen, 
  onClose,
  defaultView = "login"
}) => {
  const [currentView, setCurrentView] = useState<"login" | "signup">(defaultView);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Sync currentView with defaultView prop
  useEffect(() => {
    setCurrentView(defaultView);
  }, [defaultView]);

  const handleSwitchToSignup = () => {
    setCurrentView("signup");
  };

  const handleSwitchToLogin = () => {
    setCurrentView("login");
  };

  const handleSuccess = () => {
    onClose();
  };

  const handleForgotPassword = () => {
    // TODO: Implement forgot password flow
    setShowForgotPassword(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden">
        <div className="p-6">
          {showForgotPassword ? (
            <div className="space-y-6">
              <DialogHeader>
                <DialogTitle className="text-2xl">Reset Password</DialogTitle>
                <p className="text-muted-foreground text-sm">
                  Enter your email and we'll send you a link to reset your password.
                </p>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label 
                    htmlFor="reset-email" 
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="m@example.com"
                  />
                </div>
                
                <div className="flex flex-col space-y-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                  >
                    Send Reset Link
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(false)}
                    className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 rounded-md"
                  >
                    Back to {currentView === "login" ? "Login" : "Sign Up"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>
                </DialogTitle>
              </DialogHeader>

              {currentView === "login" ? (
                <LoginForm
                  onSuccess={handleSuccess}
                  onSwitchToSignup={handleSwitchToSignup}
                  onForgotPassword={handleForgotPassword}
                />
              ) : (
                <SignupForm
                  onSuccess={handleSuccess}
                  onSwitchToLogin={handleSwitchToLogin}
                />
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
