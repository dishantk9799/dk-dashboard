import { MapPin, Briefcase, Home, Globe, Share2, Camera, UserCheck, Heart, MessageSquare } from 'lucide-react';

const Profile = () => {
  const skills = ["HTML", "JavaScript", "Sass", "Angular", "Vue", "React", "Redux", "UI", "UX"];

  return (
    <div className="max-w-[1600px] mx-auto p-6 text-gray-300">
      <h1 className="text-2xl font-bold text-white mb-8">Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#1c2434] p-8 rounded-sm border border-gray-800/50 text-center">
            <p className="text-sm font-semibold text-gray-400 text-left mb-6">Profile Details</p>
            <img
              src="https://i.pravatar.cc/150?u=a"
              className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-800 object-cover"
              alt="avatar"
            />
            <h2 className="text-xl font-bold text-white">Charles Hall</h2>
            <p className="text-sm text-gray-500 mb-6">Designer</p>

            <div className="flex justify-center gap-3">
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded transition">Follow</button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded transition flex items-center gap-2">
                <MessageSquare size={14} /> Message
              </button>
            </div>
          </div>

          <div className="bg-[#1c2434] p-6 rounded-sm border border-gray-800/50">
            <p className="text-sm font-semibold text-gray-400 mb-4">Skills</p>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill} className="bg-blue-600/90 text-white text-[10px] font-bold px-2 py-1 rounded">{skill}</span>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-sm font-semibold text-gray-400 mb-4">About</p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-gray-400"><MapPin size={16} /> Lives in <span className="text-blue-500 font-medium">San Francisco, SA</span></li>
                <li className="flex items-center gap-3 text-gray-400"><Briefcase size={16} /> Works at <span className="text-blue-500 font-medium">GitHub</span></li>
                <li className="flex items-center gap-3 text-gray-400"><Home size={16} /> From <span className="text-blue-500 font-medium">Boston</span></li>
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-sm font-semibold text-gray-400 mb-4">Elsewhere</p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-blue-500 cursor-pointer hover:underline"><Globe size={16} /> staciehall.co</li>
                <li className="flex items-center gap-3 text-blue-500 cursor-pointer hover:underline"><Share2 size={16} /> Twitter</li>
                <li className="flex items-center gap-3 text-blue-500 cursor-pointer hover:underline"><Share2 size={16} /> Facebook</li>
                <li className="flex items-center gap-3 text-blue-500 cursor-pointer hover:underline"><Camera size={16} /> Instagram</li>
                <li className="flex items-center gap-3 text-blue-500 cursor-pointer hover:underline"><UserCheck size={16} /> LinkedIn</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8 bg-[#1c2434] p-6 rounded-sm border border-gray-800/50">
          <h3 className="text-white font-bold mb-8">Activities</h3>

          <div className="space-y-10">
            <ActivityItem
              avatar="https://i.pravatar.cc/150?u=1"
              name="Vanessa Tucker"
              action="started following"
              target="Christina Mason"
              time="5m ago"
              date="Today 7:51 pm"
            />
            <ActivityItem
              avatar="https://i.pravatar.cc/150?u=2"
              name="Charles Hall"
              action="posted something on"
              target="Christina Mason's timeline"
              time="30m ago"
              date="Today 7:21 pm"
              content="Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem."
              showLike
            />
            <ActivityItem
              avatar="https://i.pravatar.cc/150?u=4"
              name="William Harris"
              action="posted two photos on"
              target="Christina Mason's timeline"
              time="3h ago"
              date="Today 5:12 pm"
              images={[
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&auto=format&fit=crop"
              ]}
              showLike
            />
          </div>

          <button className="w-full mt-12 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition">
            Load more
          </button>
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ avatar, name, action, target, time, date, content, images, showLike }) => (
  <div className="flex gap-4">
    <img src={avatar} className="w-10 h-10 rounded-full object-cover shadow-lg" alt="user" />
    <div className="flex-1">
      <div className="flex justify-between items-start mb-1">
        <p className="text-sm">
          <span className="font-bold text-white">{name}</span> {action} <span className="font-bold text-white">{target}</span>
        </p>
        <span className="text-xs text-gray-500">{time}</span>
      </div>
      <p className="text-xs text-gray-500 mb-3">{date}</p>

      {content && (
        <div className="p-4 bg-gray-800/20 border border-gray-800 rounded-sm mb-3 text-sm leading-relaxed italic text-gray-400">
          {content}
        </div>
      )}

      {images && (
        <div className="grid grid-cols-2 gap-2 mb-3">
          {images.map((img, i) => <img key={i} src={img} className="rounded-sm w-full h-48 object-cover" alt="activity" />)}
        </div>
      )}

      {showLike && (
        <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded transition">
          <Heart size={14} fill="white" /> Like
        </button>
      )}

      <div className="mt-8 border-b border-gray-800/50 w-full"></div>
    </div>
  </div>
);

export default Profile;