import { FiInbox } from "react-icons/fi";

const EmptyState = ({ title, description, action, icon = <FiInbox /> }) => (
  <div className="glass-card rounded-[28px] border border-dashed border-slate-200 p-10 text-center shadow-sm">
    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600">
      <span className="text-2xl">{icon}</span>
    </div>
    <h3 className="mt-5 text-xl font-semibold text-slate-800">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-slate-500">{description}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
