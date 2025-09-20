import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onLoginSuccess: () => void;
}

export function LoginForm({ onSwitchToRegister, onLoginSuccess }: LoginFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login (replace with actual authentication once Supabase is connected)
    setTimeout(() => {
      if (email && password) {
        toast({
          title: "Login successful",
          description: "Welcome back to the mentor dashboard!",
        });
        onLoginSuccess();
      } else {
        toast({
          title: "Login failed",
          description: "Please check your credentials and try again.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
      {/* Animated blurred background shapes */}
      <div className="absolute inset-0 z-0">
  <div className="absolute w-80 h-80 bg-blue-900/30 rounded-full blur-3xl top-10 left-10 animate-pulse" />
  <div className="absolute w-96 h-96 bg-blue-900/30 rounded-full blur-2xl bottom-10 right-10 animate-pulse" />
        <div className="absolute w-60 h-60 bg-cyan-300/10 rounded-full blur-2xl top-1/2 left-1/2 animate-pulse" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full z-10"
      >
  <Card className="w-full max-w-md aspect-square mx-auto shadow-2xl bg-blue-900 border border-blue-950 flex flex-col justify-center text-slate-100">
          <CardHeader className="text-center text-slate-200">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/")}
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex-1" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Mentor Login
            </CardTitle>
            <CardDescription className="text-slate-400">
              Access your student risk management dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="text-slate-100">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="mentor@school.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-4">
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Login"}
                </Button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={onSwitchToRegister}
                    className="text-primary hover:underline text-sm"
                  >
                    Don't have an account? Register here
                  </button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}