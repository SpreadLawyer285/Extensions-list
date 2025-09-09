import ToggleSwitch from "./ToggleSwitch";

type Props = {
  Title: string;
  Description: string;
  ImageSrc: string;
};

function Extension_card(props: Props) {
  return (
    <div className="w-[30rem] h-[12rem] bg-white shadow-md rounded-lg p-4 flex flex-col justify-between m-5">
      <div className="w-full flex">
        <div className="w-1/3 aspect-square rounded-lg mr-4 flex items-center justify-center">
          <img src={props.ImageSrc} alt="" />
        </div>
        <div>
          <h1 className="text-xl font-bold mb-2">{props.Title}</h1>
          <p className="text-gray-600 text-sm">{props.Description}</p>
        </div>
      </div>
      <div className="w-full flex items-center justify-between">
        <button>Remove</button>
        <ToggleSwitch></ToggleSwitch>
      </div>
    </div>
  );
}

export default Extension_card;
