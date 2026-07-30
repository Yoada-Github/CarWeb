import { FaLock, FaBell } from "react-icons/fa";

const Settings = () => {
  return (
    <div className="bg-white rounded-3xl p-8">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      <div className="space-y-4">
        <button  className="border p-5 rounded-xl w-full flex gap-3 hover:bg-gray-50"
        >
          <FaLock />
          Change Password
        </button>
        <button className="border p-5 rounded-xl w-full flex gap-3 hover:bg-gray-50"
        >
          <FaBell />
          Notifications
        </button>
      </div>
    </div>
  );
};

export default Settings;
