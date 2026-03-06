import { EventForm } from "@/features/create-event/ui/event-form";
import { CreateEventSchema, trpc } from "@/shared/api";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";

export default function EditEvent() {
  const router = useRouter();
  const session = useSession();
  const eventId = Number(router.query.id);

  const { data, isLoading } = trpc.event.findUnique.useQuery(
    { id: eventId },
    { enabled: !!eventId }
  );

  const { mutate } = trpc.event.update.useMutation({
    onSuccess: () => {
      router.push(`/events/${eventId}`);
    },
  });

  if (isLoading || session.status === "loading") {
    return "Loading...";
  }

  if (session.status === "unauthenticated" || !data) {
    return "Forbidden";
  }

  // Security check: only author can edit
  const isAuthor = (session.data?.user as any)?.id === data.authorId;
  if (!isAuthor && data.authorId) {
    return "Forbidden";
  }

  const handleSubmit = (formData: CreateEventSchema) => {
    mutate({ id: eventId, ...formData });
  };

  return (
    <EventForm
      onSubmit={handleSubmit}
      onCancel={() => router.back()}
      defaultValues={{
        ...data,
        description: data.description ?? undefined,
      }}
      submitText="Обновить"
    />
  );
}
