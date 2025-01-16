'use server'
import { signOut } from "../auth"

export async function signOutFunc() {
  console.log("hello")
  await signOut()
}