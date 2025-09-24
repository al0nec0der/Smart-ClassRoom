import StreamProvider from "@/providers/StreamProvider";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="animate-fade-in">
      <StreamProvider>
        {children}
      </StreamProvider>
    </main>
  );
};

export default MainLayout;
