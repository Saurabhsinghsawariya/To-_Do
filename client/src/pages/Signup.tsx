import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
// TODO: Import useSignup hook

// Zod schema for the form (matches backend)
const signupSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be 6+ characters"),
});

// Infer type from schema
type SignupFormValues = z.infer<typeof signupSchema>;

export const Signup = () => {
  const navigate = useNavigate();
  // TODO: const { mutate: signup, isLoading } = useSignup();

  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupFormValues) => {
    console.log(data);
    // TODO: Call the mutation
    // signup(data, {
    //   onSuccess: () => {
    //     navigate('/login');
    //   },
    //   onError: (error) => {
    //     console.error(error);
    //   }
    // });
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: 15 }}>
          <label>Name</label>
          <input {...register('name')} style={{ width: '100%' }} />
          {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
        </div>
        <div style={{ marginBottom: 15 }}>
          <label>Email</label>
          <input {...register('email')} style={{ width: '100%' }} />
          {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
        </div>
        <div style={{ marginBottom: 15 }}>
          <label>Password</label>
          <input type="password" {...register('password')} style={{ width: '100%' }} />
          {errors.password && <p style={{ color: 'red' }}>{errors.password.message}</p>}
        </div>
        <button type="submit">Sign Up</button> {/* TODO: Add loading state */}
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};