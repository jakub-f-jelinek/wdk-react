import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { List } from "./components/List/List";

interface AppProps {}

export const App: React.FC<AppProps> = (props) => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <List />
    </QueryClientProvider>
  );
};
