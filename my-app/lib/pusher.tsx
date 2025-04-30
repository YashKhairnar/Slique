//here we setup the pusher client
import Pusher from 'pusher-js';
import PusherServer from 'pusher';

// server-side Pusher instance
export const pusherServer = new PusherServer( {
    cluster : process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    appId : process.env.NEXT_PUBLIC_PUSHER_APP_ID!,
    key : process.env.NEXT_PUBLIC_PUSHER_PUBLISHABLE_KEY!,
    secret : process.env.PUSHER_SECRET_KEY!,
})

// client-side Pusher instance
export const pusherClient = new Pusher( 
    process.env.NEXT_PUBLIC_PUSHER_PUBLISHABLE_KEY!, 
    {
        cluster : process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    }
)