import ReactDOM from "react-dom/client";
import { App } from "./src/App";

const containerReactBonitationsDetail = document.getElementById(
  "react-bonitations-detail"
);

if (containerReactBonitationsDetail) {
  const postID = containerReactBonitationsDetail.getAttribute(
    "data-wdk-term-bonitation-id"
  );

  if (postID) {
    const root = ReactDOM.createRoot(
      document.getElementById("react-bonitations-detail")
    );
    root.render(<App postID={postID} />);
  }
}
