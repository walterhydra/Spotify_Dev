export const VolumeSlider = ({ volume, setVolume }) => {
  const percent = volume * 100;

  return (
    <div className="w-24 h-1 group relative flex items-center cursor-pointer flex-shrink-0"
         onClick={(e) => {
           const rect = e.currentTarget.getBoundingClientRect();
           let percentClicked = (e.clientX - rect.left) / rect.width;
           percentClicked = Math.max(0, Math.min(1, percentClicked));
           setVolume(percentClicked);
         }}>
      <div className="w-full h-[4px] bg-[#4D4D4D] rounded-full overflow-hidden absolute"></div>
      <div 
        className="h-[4px] bg-white group-hover:bg-spotify rounded-full absolute pointer-events-none transition-all duration-75"
        style={{ width: `${percent}%` }}
      ></div>
      <div 
        className="h-3 w-3 bg-white rounded-full absolute opacity-0 group-hover:opacity-100 shadow pointer-events-none"
        style={{ left: `calc(${percent}% - 6px)` }}
      ></div>
    </div>
  );
};
