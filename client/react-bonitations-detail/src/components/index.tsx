import { Detail } from "./Detail/Detail";

type BonitationDetailProps = {
  postID: string;
};

export function BonitationDetail({ postID }: BonitationDetailProps) {
  return <Detail postID={postID} />;
}
