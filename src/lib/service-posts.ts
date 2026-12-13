import { demoMode } from "@/lib/demo-mode";
import { infiniteQueryOptions } from "@tanstack/react-query";
import { listServicePosts } from "@/lib/public-reads.functions";

export const SERVICE_PHOTOS_BUCKET = "service-photos";

export const servicePostsQuery = () => infiniteQueryOptions({
  queryKey: ["service-posts"],
  initialPageParam: 0,
  staleTime: 5 * 60 * 1000,
  queryFn: ({ pageParam }) => demoMode ? Promise.resolve({ posts: [], nextOffset: undefined }) : listServicePosts({ data: { offset: pageParam } }),
  getNextPageParam: (lastPage) => lastPage.nextOffset,
});
