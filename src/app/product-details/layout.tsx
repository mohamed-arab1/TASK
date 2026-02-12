export default function ProductDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white w-screen -m-5 p-0">
      {children}
    </div>
  );
}

