import { FiLoader } from "react-icons/fi";

const LoadingState = ({ message = "Loading..." }) => (
  <div className="flex min-h-[60vh] items-center justify-center px-6 py-10">
    <div className="glass-card w-full max-w-md rounded-[28px] border border-slate-200 p-8 text-center shadow-xl">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <FiLoader className="animate-spin text-2xl" />
      </div>
      <p className="mt-5 text-lg font-semibold text-slate-900">{message}</p>
      <p className="mt-2 text-sm text-slate-500">Preparing the latest marketplace experience for you.</p>
    </div>
  </div>
);

export default LoadingState;
