export default function Success() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="max-w-md rounded-md shadow-md flex flex-col items-center justify-center gap-10 p-4">
        <h1 className="text-2xl font-bold">Your booking is confirmed</h1>
        <p className="text-sm text-gray-500">
          You will receive an email with the details of your booking.
        </p>
      </div>
    </div>
  )
}