export const ProgressBar = ({ currentTime, duration, onSeek }) => {
  const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex-1 max-w-full h-1 group relative flex items-center cursor-pointer"
         onClick={(e) => {
           const rect = e.currentTarget.getBoundingClientRect();
           const percentClicked = (e.clientX - rect.left) / rect.width;
           onSeek(percentClicked * duration);
         }}>
      <div className="w-full h-[4px] bg-[#4D4D4D] rounded-full overflow-hidden absolute"></div>
      <div 
        className="h-[4px] bg-white group-hover:bg-spotify rounded-full absolute pointer-events-none"
        style={{ width: `${percent}%` }}
      ></div>
      <div 
        className="h-3 w-3 bg-white rounded-full absolute opacity-0 group-hover:opacity-100 shadow transition-opacity pointer-events-none"
        style={{ left: `calc(${percent}% - 6px)` }}
      ></div>
    </div>
  );
};
