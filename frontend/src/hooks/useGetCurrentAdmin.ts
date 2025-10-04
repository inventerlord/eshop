// hooks/useGetCurrentUser.ts
import { getCurrentAdmin } from "@/services/auth_admin.service";
import { getAuthAdminToken } from "@/store/authAdminSlice";
import { useAppSelector } from "@/store/hooks";
import { useQuery } from "@tanstack/react-query";

export const useGetCurrentAdmin = () => {
  const token = useAppSelector(getAuthAdminToken); // get token from Redux

  return useQuery({
    queryKey: ["currentAdmin", token],
    queryFn: ({ queryKey }) => {
      const [_key, token] = queryKey;
      return getCurrentAdmin(token as string); // safely cast token
    },
    enabled: !!token, // only fetch if token exists
    retry: false,
    staleTime: Infinity,
  });
};
