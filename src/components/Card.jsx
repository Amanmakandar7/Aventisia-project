const Card = ({ title, description, date }) => {
  return (
     <div className="border border-gray-200 rounded-xl p-5 h-55 flex flex-col justify-between hover:shadow-sm transition">
      
      {/* Top */}
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <span className="text-black cursor-pointer">⋮</span>
      </div>

      {/* Middle */}
      <p className="text-sm text-gray-500 leading-relaxed">
        {description}
      </p>
        <div className="border-t border-gray-200 "></div>

      {/* Bottom */}
      <p className="text-xs text-gray-400">
        {date}
      </p>

    </div>
  );
};

export default Card;