'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Client-side validation
    if (!email || !password) {
      toast.error('Validation Error', {
        description: 'Please fill in all fields.',
      });
      setIsLoading(false);
      return;
    }

    if (!email.includes('@')) {
      toast.error('Validation Error', {
        description: 'Please enter a valid email address.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        toast.error('Login Failed', {
          description: 'Invalid email or password. Please try again.',
        });
        setIsLoading(false);
        return;
      }

      toast.success('Success!', {
        description: 'Login successful! Redirecting...',
      });
      
      router.push('/dashboard');
      router.refresh();
    } catch {
      toast.error('Network Error', {
        description: 'Unable to connect to server. Please try again.',
      });
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email address
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="username"
          className="h-11 rounded-xl bg-background/70 px-4"
          required
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
        </div>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="h-11 rounded-xl bg-background/70 px-4 pr-12"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute right-1 top-1/2 size-9 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </Button>
        </div>
      </div>
      <Button
        type="submit"
        className="h-11 w-full rounded-xl text-sm font-semibold shadow-md shadow-primary/15"
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : 'Continue to dashboard'}
        {!isLoading && <ArrowRight aria-hidden="true" className="size-4" />}
      </Button>
    </form>
  );
}