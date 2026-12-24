import { Redirect } from "expo-router";

import { useAuth } from "@/features/auth/hooks/useAuth";

export default function Index() {
  const { isAuthenticated } = useAuth();

  return <Redirect href={isAuthenticated ? "/dashboard" : "/login"} />;
}
