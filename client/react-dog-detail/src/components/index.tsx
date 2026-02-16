import { Detail } from "./Detail/Detail";

type DogDetailProps = {
  postID: string;
};

export function DogDetail({ postID }: DogDetailProps) {
  return <Detail postID={postID} />;
}
