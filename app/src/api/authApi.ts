import { api } from './api';
import { setCredentials, logOut } from '../redux/features/authSlice';
import { User } from '../redux/features/authSlice'; 


export interface RegisterBody {
    fullName: string;
    email: string;
    password: string;
    mobile: string;
    address: string;
    passportOrAadhar: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

export const authApi = api.injectEndpoints({
  endpoints: builder => ({

    register: builder.mutation<AuthResponse, RegisterBody>({
            query: (credentials) => ({
                url: 'auth/register',
                method: 'POST',
                body: credentials,
            }),
            // We don't need to invalidate tags, but we do need to
            // save the token to our authSlice.
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    // On success, dispatch setCredentials to save token & user
                    dispatch(setCredentials({ 
                        user: data.user, 
                        token: data.token 
                    }));
                } catch (error) {
                    // queryFulfilled will throw an error if it fails
                    console.error('Registration failed:', error);
                }
            },
        }),


    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: credentials => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
      
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials(data));
        } catch (error) {
          // You can dispatch an error to the authSlice here if you want
          console.error('Login failed:', error);
        }
      },
    }),

    


    logout: builder.mutation<void, void>({
      // Optional: a query to invalidate the token on the server
      query: () => ({
        url: 'auth/logout',
        method: 'POST',
      }),
     
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled; // Wait for server logout
        } catch (error) {
          // Don't care if server logout fails, still log out client
        }
        dispatch(logOut());
      },
    }),



  }),
});




export const { useLoginMutation, useLogoutMutation, useRegisterMutation } = authApi;