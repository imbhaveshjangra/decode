type TaskCardProps = {
  title: string;
  assignedTo: string;
  dueDate: string;
  priority: string;
  status: string;
  onDelete: () => void;
  onStatusChange: () => void;
};

export default function TaskCard({
  title,
  assignedTo,
  dueDate,
  priority,
  status,
  onDelete,
  onStatusChange,
}: TaskCardProps) {

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-2xl font-semibold">
            {title}
          </h2>

          <p className="text-white/50 mt-1">
            Assigned to {assignedTo}
          </p>

          <div className="flex gap-3 mt-4">

            <div className="bg-white/10 px-3 py-1 rounded-lg text-sm">
              Due: {dueDate}
            </div>

            <div
              className={`
                px-3 py-1 rounded-lg text-sm

                ${
                  priority === "High"
                    ? "bg-red-500/20 text-red-300"

                    : priority === "Medium"
                    ? "bg-yellow-500/20 text-yellow-300"

                    : "bg-green-500/20 text-green-300"
                }
              `}
            >
              {priority} Priority
            </div>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={onStatusChange}
            className={`
              px-4 py-2 rounded-xl text-sm

              ${
                status === "Todo"
                  ? "bg-yellow-500/20 text-yellow-300"

                  : status === "In Progress"
                  ? "bg-blue-500/20 text-blue-300"

                  : "bg-green-500/20 text-green-300"
              }
            `}
          >
            {status}
          </button>

          <button
            onClick={onDelete}
            className="bg-red-500/20 text-red-300 px-4 py-2 rounded-xl text-sm"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}