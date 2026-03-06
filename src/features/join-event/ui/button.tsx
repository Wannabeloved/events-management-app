import { trpc } from "@/shared/api";
import { Button } from "@/shared/ui/button";

type JoinEventButtonProps = {
  eventId: number;
  onSuccess?: () => void;
};

export const JoinEventButton = ({
  eventId,
  onSuccess,
}: JoinEventButtonProps) => {
  const { mutate } = trpc.event.join.useMutation({ onSuccess });

  const handleClick = () => {
    mutate({ id: eventId });
  };

  return (
    <Button variant="black" onClick={handleClick}>
      Присоединиться
    </Button>
  );
};

