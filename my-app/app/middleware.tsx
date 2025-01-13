export {auth as middleware} from '@/app/auth'


// In the context of Auth.js and Next.js, middleware is used to intercept incoming requests before they reach your application's route handlers.
// The middleware exported from auth.ts (via export { auth as middleware }) ensures that the user's session is kept alive and valid by refreshing it as needed.