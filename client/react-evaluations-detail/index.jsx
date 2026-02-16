import ReactDOM from "react-dom/client";
import { App } from "./src/App";

const containerReactEvaluationsDetail = document.getElementById("react-evaluations-detail");

if (containerReactEvaluationsDetail) {
  const postID = containerReactEvaluationsDetail.getAttribute("data-wdk-term-young-evaluation-id");

  if (postID) {
    const root = ReactDOM.createRoot(
      document.getElementById("react-evaluations-detail")
    );
    root.render(<App postID={postID} />);
  }
}
