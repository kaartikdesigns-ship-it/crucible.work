import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { Brain, Mail, Lock, User, AtSign, Loader2 } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { toast } from 'sonner';

interface AuthModalProps {
isOpen: boolean;
onClose: () => void;
onSuccess?: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
const [isSignUp, setIsSignUp] = useState(false);
const [formData, setFormData] = useState({
name: '',
username: '',
email: '',
password: '',
confirmPassword: ''
});
const [errors, setErrors] = useState<string[]>([]);
  const { signIn, signUp, loading } = useAuth();

  const resetForm = () => {
  setFormData({
  name: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
  });
  setErrors([]);
  };

  const handleClose = () => {
  resetForm();
  onClose();
  };

  const validateForm = () => {
  const newErrors: string[] = [];

  if (!formData.email) {
  newErrors.push('Email is required');
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
  newErrors.push('Please enter a valid email address');
  }

  if (!formData.password) {
  newErrors.push('Password is required');
  } else if (formData.password.length < 6) {
    newErrors.push('Password must be at least 6 characters');
  }
  if (isSignUp) {
    if (!formData.name.trim()) { newErrors.push('Full name is required'); }
    if (!formData.username.trim()) { newErrors.push('Username is required'); }
    else if (formData.username.length < 3) { newErrors.push('Username must be at least 3 characters'); }
    if (formData.password !== formData.confirmPassword) { newErrors.push('Passwords do not match'); }
  }
  setErrors(newErrors);
  return newErrors.length === 0;
};

const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!validateForm()) return;

    let success = false;

    if (isSignUp) {
    success = await signUp({
    name: formData.name,
    email: formData.email,
    password: formData.password,
    username: formData.username
    });
    } else {
    success = await signIn(formData.email, formData.password);
    }

    if (success) {
    // Show success toast
    toast.success(
    isSignUp
    ? 'Account created successfully! Welcome to crucible!'
    : 'Successfully signed in! Welcome back!',
    {
    description: isSignUp
    ? 'You can now start building your AI profile and showcase your projects.'
    : 'You can now access your profile and explore opportunities.',
    duration: 4000,
    }
    );
    handleClose();
    onSuccess?.();
    } else {
    setErrors([isSignUp ? 'Failed to create account. Please try again.' : 'Invalid email or password. Please try again.']);
    }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
    handleSubmit();
    }
    };

    const switchMode = () => {
    setIsSignUp(!isSignUp);
    resetForm();
    };

    return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md w-[95vw] max-h-[90vh] overflow-y-auto mx-4">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground">
              <Brain className="w-6 h-6" />
            </div>
          </div>
          <DialogTitle className="text-center text-xl sm:text-2xl">
            {isSignUp ? 'Join crucible' : 'Welcome back'}
          </DialogTitle>
          <DialogDescription className="text-center text-sm sm:text-base">
            {isSignUp
            ? 'Create your account to showcase your AI projects'
            : 'Sign in to your crucible account'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {errors.map((error, index) => (
                <li key={index}>{error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
          )}

          {isSignUp && (
          <>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="name" type="text" placeholder="Enter your full name" value={formData.name} onChange={(e)=>
                setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="pl-10 h-12 text-base"
                disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm">Username</Label>
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="username" type="text" placeholder="Choose a username" value={formData.username}
                  onChange={(e)=> setFormData(prev => ({ ...prev, username: e.target.value }))}
                className="pl-10 h-12 text-base"
                disabled={loading}
                />
              </div>
            </div>
          </>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="Enter your email" value={formData.email} onChange={(e)=>
              setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="pl-10 h-12 text-base"
              disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="Enter your password" value={formData.password}
                onChange={(e)=> setFormData(prev => ({ ...prev, password: e.target.value }))}
              onKeyDown={!isSignUp ? handleKeyDown : undefined}
              className="pl-10 h-12 text-base"
              disabled={loading}
              />
            </div>
          </div>

          {isSignUp && (
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input id="confirmPassword" type="password" placeholder="Confirm your password"
                value={formData.confirmPassword} onChange={(e)=> setFormData(prev => ({ ...prev, confirmPassword:
              e.target.value }))}
              onKeyDown={handleKeyDown}
              className="pl-10 h-12 text-base"
              disabled={loading}
              />
            </div>
          </div>
          )}

          <Button type="submit" className="w-full h-12 text-base" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isSignUp ? 'Creating Account...' : 'Signing In...'}
              </>
            ) : (
              isSignUp ? 'Create Account' : 'Sign In'
            )}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            </span>
          </div>
        </div>

        <Button variant="outline" onClick={switchMode} className="w-full h-12 text-base" disabled={loading}>
          {isSignUp ? 'Sign In Instead' : 'Create New Account'}
        </Button>

        {!isSignUp && (
        <div className="text-center">
          <Button variant="link" className="text-sm text-muted-foreground">
            Forgot your password?
          </Button>
        </div>
        )}
      </DialogContent>
    </Dialog>
  );
}