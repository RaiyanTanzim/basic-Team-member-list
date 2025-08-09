export default function MemberProfile({ name, designation, image }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border border-amber-100 cursor-pointer hover:-translate-y-2 transition-all duration-200 ease-in-out hover:ring-2 ring-green-200">
      <img
        src={image}
        alt=""
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-2 border-blue-400"
      />
      <h2 className="text-xl font-semibold text-center text-gray-800 ">
        {name}
      </h2>
      <p className="text-gray-600 text-center">{designation}</p>
    </div>
  );
}
