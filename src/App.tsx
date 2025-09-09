import Extension_card from "./components/Extension_card";
import "./index.css";

function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <Extension_card
        Title="Title"
        Description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam efficitur erat lorem, sit amet malesuada velit placerat bibendum. Suspendisse potenti."
        ImageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png"
      ></Extension_card>
      <Extension_card
        Title="Title_2"
        Description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam efficitur erat lorem, sit amet malesuada velit placerat bibendum. Suspendisse potenti."
        ImageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png"
      ></Extension_card>
      <Extension_card
        Title="Title_3"
        Description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam efficitur erat lorem, sit amet malesuada velit placerat bibendum. Suspendisse potenti."
        ImageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/2300px-React-icon.svg.png"
      ></Extension_card>
    </div>
  );
}

export default App;
