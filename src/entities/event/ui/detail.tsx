import { RouterOutput } from "@/shared/api";
import { ReactNode } from "react";

type EventDetailProps = NonNullable<RouterOutput["event"]["findUnique"]> & {
  action?: ReactNode;
};

export const EventDetail = ({
  title,
  description,
  date,
  participations,
  action,
}: EventDetailProps) => {
  return (
    <div>
      <div className="flex items-center justify-between px-4 sm:px-0 mb-6">
        <h3 className="text-xl font-semibold leading-7 text-gray-900">
          Информация о событии
        </h3>
        {action && <div>{action}</div>}
      </div>
      <div className="mt-6 border-t border-gray-100">
        <dl className="divide-y divide-gray-100">
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-500">
              Название
            </dt>
            <dd className="mt-1 text-sm leading-6 text-gray-900 sm:col-span-2 sm:mt-0">
              {title}
            </dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-500">
              Описание
            </dt>
            <dd className="mt-1 text-sm leading-6 text-gray-900 sm:col-span-2 sm:mt-0">
              {description}
            </dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-500">
              Дата проведения
            </dt>
            <dd className="mt-1 text-sm leading-6 text-gray-900 sm:col-span-2 sm:mt-0">
              {new Date(date).toLocaleDateString()}
            </dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-500">
              Участники
            </dt>
            <dd className="mt-1 text-sm leading-6 text-gray-900 sm:col-span-2 sm:mt-0">
              {participations.map(({ user }: { user: { name: string } }) => user.name).join(", ")}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};
