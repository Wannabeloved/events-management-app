import { trpc } from "@/shared/api";
import { Button } from "@/shared/ui/button";

type LeaveEventButtonProps = {
  eventId: number;
  onSuccess?: () => void;
};

export const LeaveEventButton = ({
  eventId,
  onSuccess,
}: LeaveEventButtonProps) => {
  const { mutate } = trpc.event.leave.useMutation({ onSuccess });

  const handleClick = () => {
    mutate({ id: eventId });
  };

  return (
    <Button variant="danger" onClick={handleClick}>
      Покинуть
    </Button>
  );
};
