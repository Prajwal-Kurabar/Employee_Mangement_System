export default function Loading({ isVisible }) {
  if (!isVisible) return null;
  return (
    <div className="w-full flex justify-center py-4">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600" />
    </div>
  );
}

