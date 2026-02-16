import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { ListBonitationResults } from "./components/List";

export function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ListBonitationResults />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
