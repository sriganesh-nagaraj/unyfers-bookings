export default function Failure() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="max-w-md p-4 rounded-md shadow-md flex flex-col items-center justify-center gap-10 p-4">
        <h1 className="text-2xl font-bold">Your booking has failed</h1>
        <p className="text-sm text-gray-500">
          Please try again or contact support.
        </p>
      </div>
    </div>
  )
} 