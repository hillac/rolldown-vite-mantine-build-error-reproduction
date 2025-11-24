import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";

export default function App() {
  return (
    <MantineProvider defaultColorScheme="light">
      <ModalsProvider
        modalProps={{}}
        modals={{}}
      >
        <>hello</>
      </ModalsProvider>
    </MantineProvider>
  );
}
