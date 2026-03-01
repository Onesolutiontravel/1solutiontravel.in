# React Query Migration Plan for Authentication

## Current State Analysis

### Existing Infrastructure ✅
The project already has:
1. **React Query Mutation Hooks** (in `frontend/src/hooks/mutations/authMutation.js`):
   - `useRegisterUser`
   - `useVerifyOTP`
   - `useLoginUser`
   - `useLogoutUser`
   - `useForgotPassword`
   - `useResetPassword`
   - `useResendOTP`
   - `useChangePassword`

2. **React Query Query Hooks** (in `frontend/src/hooks/queries/authQuery.js`):
   - `useGetCurrentUser`

3. **Service Layer** (in `frontend/src/services/auth.js`):
   - All API functions are properly defined

### Current Issues ❌
The authentication hooks exist but are **NOT being used**. Instead, components are:
1. **Directly importing and calling service functions** (e.g., `loginUser`, `registerUser` from `@/services/auth`)
2. **Using Context API** (`AuthContext`, `AdminAuthContext`) which internally calls service functions directly
3. **Manual state management** with `useState` for loading, error states

## Files That Need Updates

### 🔴 **Critical: Components calling services directly**
1. **`frontend/src/components/LoginForm.jsx`**
   - Currently: `import { loginUser } from '@/services/auth'`
   - Needs: Use `useLoginUser()` hook
   - Manual loading/error states need to be replaced

2. **`frontend/src/components/RegisterForm.jsx`**
   - Currently: `import { registerUser } from '@/services/auth'`
   - Needs: Use `useRegisterUser()` hook
   - Manual loading/error states need to be replaced

3. **`frontend/src/components/OTPVerification.jsx`** (assumed to exist)
   - Needs: Use `useVerifyOTP()` and `useResendOTP()` hooks

### 🔴 **Critical: Context files using services directly**
4. **`frontend/src/context/AuthContext.jsx`**
   - Currently: Directly imports `getCurrentUser, loginUser, registerUser, logoutUser, verifyOTP`
   - Approach Options:
     - **Option A (Recommended)**: Refactor to use React Query hooks internally
     - **Option B**: Keep context but simplify it as a thin wrapper over React Query
     - **Option C**: Deprecate context entirely and use hooks directly in components

5. **`frontend/src/context/AdminAuthContext.jsx`**
   - Currently: Directly imports admin service functions
   - Needs: Similar refactoring approach as `AuthContext`

## Recommended Migration Strategy

### Phase 1: Direct Component Updates (Fastest Impact)
**Goal**: Replace direct service calls in components with React Query hooks

#### Step 1.1: Update LoginForm
- Replace `loginUser` service import with `useLoginUser` hook
- Remove manual `loading` and `error` useState
- Use mutation's `isPending`, `isError`, `error` states
- Use mutation's `mutate` or `mutateAsync` function

#### Step 1.2: Update RegisterForm
- Replace `registerUser` service import with `useRegisterUser` hook
- Follow same pattern as LoginForm

#### Step 1.3: Update OTPVerification
- Replace direct OTP service calls with `useVerifyOTP` and `useResendOTP` hooks

#### Step 1.4: Add Missing Form Components
- Check for ForgotPassword, ResetPassword, ChangePassword components
- Ensure they use appropriate hooks

### Phase 2: Context Refactoring (Architecture Improvement)
**Goal**: Modernize context to work with React Query

#### Option A: Hybrid Approach (Recommended)
Keep contexts but simplify them:
- Remove internal state management (loading, error, user)
- Use `useGetCurrentUser()` hook for user data
- Provide mutation hooks through context
- Context becomes a convenience wrapper

**Benefits**:
- Backward compatible with existing code
- Gradual migration path
- Best of both worlds

#### Option B: Full React Query Migration
Remove contexts entirely:
- Components use hooks directly: `useLoginUser()`, `useGetCurrentUser()`
- Create a custom `useAuth()` hook that wraps `useGetCurrentUser()`
- More modern, less abstraction layers

**Benefits**:
- Cleaner architecture
- Less code to maintain
- Direct access to React Query features

### Phase 3: Create Missing Hooks (If Needed)
Check if admin authentication needs dedicated hooks:
- `useAdminLogin` (mutation)
- `useAdminLogout` (mutation)
- `useGetAdminProfile` (query)

## Implementation Details

### Example: LoginForm Migration

**Before:**
```jsx
import { loginUser } from '@/services/auth';

const LoginForm = ({ onClose }) => {
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');

   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      setError('');
      
      try {
         const response = await loginUser(loginPayload);
         if (response.success) {
            onClose();
            window.location.reload();
         }
      } catch (err) {
         setError(err.response?.data?.message || 'Login failed');
      } finally {
         setLoading(false);
      }
   };
};
```

**After:**
```jsx
import { useLoginUser } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';

const LoginForm = ({ onClose }) => {
   const queryClient = useQueryClient();
   
   const { mutate: login, isPending, isError, error } = useLoginUser({
      onSuccess: (data) => {
         if (data.success) {
            // Invalidate user query to refetch
            queryClient.invalidateQueries(['GET_CURRENT_USER']);
            onClose();
            // Optional: navigate instead of reload
            window.location.reload();
         }
      },
   });

   const handleSubmit = (e) => {
      e.preventDefault();
      login(loginPayload);
   };

   // Use isPending instead of loading
   // Use error?.response?.data?.message instead of error state
};
```

### Example: AuthContext Migration (Hybrid Approach)

**Before:**
```jsx
export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [isLoading, setIsLoading] = useState(true);
   
   useEffect(() => {
      const initializeAuth = async () => {
         const response = await getCurrentUser();
         // ... set states
      };
      initializeAuth();
   }, []);
   
   const login = async (credentials) => {
      const response = await loginUser(credentials);
      // ... manual state updates
   };
};
```

**After (Hybrid):**
```jsx
import { useGetCurrentUser, useLoginUser, useLogoutUser } from '@/hooks';

export const AuthProvider = ({ children }) => {
   // Use React Query hook for user data
   const { 
      data: userData, 
      isLoading, 
      isError 
   } = useGetCurrentUser({
      retry: 1,
      refetchOnMount: true,
   });
   
   const loginMutation = useLoginUser();
   const logoutMutation = useLogoutUser();
   
   const user = userData?.user || null;
   const isAuthenticated = !!user && !isError;
   
   const login = (credentials) => {
      return loginMutation.mutateAsync(credentials);
   };
   
   const logout = () => {
      return logoutMutation.mutateAsync();
   };
   
   const value = {
      user,
      isAuthenticated,
      isLoading,
      login,
      logout,
      loginError: loginMutation.error,
      logoutError: logoutMutation.error,
   };
   
   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
```

## Benefits of Migration

### Performance
- ✅ Automatic caching and deduplication
- ✅ Background refetching
- ✅ Optimistic updates support
- ✅ Reduced unnecessary API calls

### Developer Experience
- ✅ Less boilerplate code
- ✅ Built-in loading and error states
- ✅ Automatic retry logic
- ✅ DevTools for debugging
- ✅ Better TypeScript support

### Maintainability
- ✅ Centralized query/mutation management
- ✅ Consistent error handling
- ✅ Easier testing
- ✅ Less manual state management

## Testing Checklist

After migration, test:
- [ ] User login flow
- [ ] User registration + OTP verification
- [ ] User logout
- [ ] Forgot password flow
- [ ] Reset password flow
- [ ] Change password flow
- [ ] Admin login/logout
- [ ] Automatic user data refetch on page focus
- [ ] Error handling for network failures
- [ ] Loading states display correctly

## Migration Priority

### High Priority (Do First)
1. ✅ Hooks already exist - just need to use them!
2. Update `LoginForm.jsx` and `RegisterForm.jsx` 
3. Update `OTPVerification.jsx`

### Medium Priority
4. Refactor `AuthContext.jsx` to use hooks
5. Check/update other auth-related components

### Low Priority
6. Refactor `AdminAuthContext.jsx`
7. Create admin-specific hooks if needed

## Next Steps

1. **Review this plan** - Decide on context strategy (Hybrid vs Full Migration)
2. **Start with LoginForm** - Quickest win, immediate benefit
3. **Update RegisterForm** - Similar pattern
4. **Refactor contexts** - Once component pattern is proven
5. **Test thoroughly** - Ensure no breaking changes
6. **Update documentation** - Document new patterns for team

## Questions to Answer

1. **Do you want to keep the AuthContext?**
   - If yes → Use Hybrid Approach
   - If no → Use Full React Query Migration

2. **Should we update all forms at once?**
   - Recommended: One at a time for safer migration
   
3. **Do you want to handle navigation differently?**
   - Current: `window.location.reload()`
   - Better: Use React Router's `navigate()` and rely on query invalidation

4. **Admin authentication strategy?**
   - Should admin auth follow the same pattern as user auth?
