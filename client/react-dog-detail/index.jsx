import ReactDOM from "react-dom/client";
import { App } from "./src/App";

const containerReactDogDetail = document.getElementById("react-detail-dog");

if (containerReactDogDetail) {
  const postID = containerReactDogDetail.getAttribute("data-wdk-iw-id");

  if (postID) {
    const root = ReactDOM.createRoot(
      document.getElementById("react-detail-dog")
    );
    root.render(<App postID={postID} />);
  }
}
