import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "@/shared/ui/button";


type EventCardProps = {
  id: number;
  title: string;
  description: string | null;
  date: Date | string;
  action: ReactNode;
};

export const EventCard = ({
  id,
  title,
  description,
  date,
  action,
}: EventCardProps) => {
  return (
    <div className="flex bg-white rounded-lg shadow-md overflow-hidden min-h-[160px]">
      <div className="flex-none w-[200px] relative">
        <Image
          src="/poster.png"
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          fill
        />
      </div>
      <div className="flex-auto p-6 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <div className="text-sm font-medium text-slate-500">
            {new Date(date).toDateString()}
          </div>
        </div>
        <div className="text-sm text-slate-600 mb-6">
          {description}
        </div>
        <div className="mt-auto flex items-center gap-4">
          {action}
          <Link href={`/events/${id}`}>
            <Button variant="outline">Подробнее</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
