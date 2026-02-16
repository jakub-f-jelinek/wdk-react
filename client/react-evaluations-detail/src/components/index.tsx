import { Detail } from "./Detail/Detail";

type EvaluationDetailProps = {
  postID: string;
};

export function EvaluationDetail({ postID }: EvaluationDetailProps) {
  return <Detail postID={postID} />;
}
