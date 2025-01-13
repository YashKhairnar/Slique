// This file sets up the API route that Auth.js uses to handle authentication requests.
// Maps /api/auth/* routes to the logic defined in auth.ts.

import { handlers } from "@/app/auth" // Referring to the auth.ts we just created
export const { GET, POST } = handlers  // The GET and POST handlers are extracted from the handlers object and exported.These handlers are responsible for:
                                       // Processing authentication requests (e.g., signing in, signing out).
                                       // Handling session-related actions.


