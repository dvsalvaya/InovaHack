import { demoMode } from "@/lib/demo-mode";
import { demoTopics, demoReplies } from "./demo-data";
import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { getCommunityTopic, listCommunityReplies, listCommunityTopics } from "@/lib/public-reads.functions";

export const topicSchema = z.object({
  title: z.string().trim().min(5, "O título precisa de pelo menos 5 caracteres.").max(120, "Use até 120 caracteres no título."),
  area: z.string().trim().min(2, "Informe sua área de atuação.").max(60, "Use até 60 caracteres na área."),
  body: z.string().trim().min(10, "Conte sua dúvida em pelo menos 10 caracteres.").max(3000, "Use até 3.000 caracteres na mensagem."),
});
export const replySchema = z.string().trim().min(2, "Escreva uma resposta com pelo menos 2 caracteres.").max(3000, "Use até 3.000 caracteres na resposta.");
export const communityTopicsQuery = () => infiniteQueryOptions({
  queryKey: ["community", "topics"], initialPageParam: 0,
  queryFn: ({ pageParam }) => demoMode ? Promise.resolve({ rows: demoTopics, next: undefined }) : listCommunityTopics({ data: { offset: pageParam } }),
  getNextPageParam: (page) => page.next,
});
export const communityTopicQuery = (id: string) => queryOptions({
  queryKey: ["community", "topic", id],
  queryFn: async () => {
    const data = demoMode ? (demoTopics.find(topic=>topic.id===id)) : await getCommunityTopic({ data: { id } });
    if (!data) throw notFound();
    return data;
  },
});
export const communityRepliesQuery = (id: string) => infiniteQueryOptions({
  queryKey: ["community", "replies", id], initialPageParam: 0,
  queryFn: ({ pageParam }) => demoMode ? Promise.resolve({ rows: demoReplies(id), next: undefined }) : listCommunityReplies({ data: { id, offset: pageParam } }),
  getNextPageParam: (page) => page.next,
});
