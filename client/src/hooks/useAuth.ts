import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import apiClient from '../api/apiClient';

// --- Signup ---
const signupSchema = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
});
type SignupInput = z.infer<typeof signupSchema>;

const signupRequest = async (data: SignupInput) => {
  const response = await apiClient.post('/auth/signup', data);
  return response.data; // Returns { message: 'User created successfully' }
};

export const useSignup = () => {
  return useMutation(signupRequest);
};


// --- Login ---
const loginSchema = z.object({
  email: z.string(),
  password: z.string(),
});
type LoginInput = z.infer<typeof loginSchema>;

// Define the shape of the successful response
const loginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
  }),
});
type LoginResponse = z.infer<typeof loginResponseSchema>;


const loginRequest = async (data: LoginInput): Promise<LoginResponse> => {
  const response = await apiClient.post('/auth/login', data);
  // You can optionally validate the response with loginResponseSchema.parse(response.data)
  return response.data;
};

export const useLogin = () => {
  return useMutation(loginRequest);
};