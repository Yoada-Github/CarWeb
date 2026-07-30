import { FaEdit } from "react-icons/fa";

const Profile = ({ image, user }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-8">
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      <div className="flex flex-col md:flex-row gap-8">
        <img src={image} className="w-40 h-40 rounded-full object-cover border-4 border-red-600" />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500">Name</p>
            <h3 className="font-bold">{user?.name}</h3>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <h3 className="font-bold">{user?.email}</h3>
          </div>
          <div>
            <p className="text-gray-500">Phone</p>
            <h3 className="font-bold">{user?.phone}</h3>
          </div>
          <div>
            <p className="text-gray-500">Location</p>
            <h3 className="font-bold">{user?.location}</h3>
          </div>
        </div>
      </div>
      <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-xl flex gap-2 items-center">
        <FaEdit />
        Edit Profile
      </button>
    </div>
  );
};

export default Profile;
