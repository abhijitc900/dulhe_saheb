import { useAuthContext } from "@/contexts/AuthProvider";

export default function useAuth() {
  return useAuthContext();
}