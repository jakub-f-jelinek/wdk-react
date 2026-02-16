import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { Detail } from "./components/Detail/Detail";

export function App({ postID }) {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Detail postID={postID} />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
