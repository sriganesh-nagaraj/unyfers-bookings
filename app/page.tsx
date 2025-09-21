import Image from 'next/image'
import Link from 'next/link'

export default async function Home(searchParams: {
  searchParams: { cId: string; influencerName: string; influencerProfilePicture: string }
}) {
  const { cId, influencerName } = await searchParams.searchParams
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      
      <div className="max-w-md bg-gray-100 p-4 rounded-md shadow-md flex flex-col items-center justify-center gap-16 p-4">
      <Image src={'/avatar-bg.webp'} alt={influencerName} width={100} height={100} className="rounded-full" />
        <p className="text-center text-2xl font-bold">
          Preparing your meet with {influencerName}
        </p>
        <Link
          href={`/bookings?cId=${cId}&influencerName=${influencerName}`}
          className="text-sm text-blue-500"
        >
          <button className="bg-[#814EEA] text-white px-4 py-2 rounded-2xl hover:bg-[#6538C4] text-lg font-bold">
            Proceed to know more
          </button>
        </Link>
      </div>
    </div>
  )
}
