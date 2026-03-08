import Link from "next/link"

export default function FeaturedTour({blok}:any){
    
    return <div className="bg-white rounded-sm shadow">
         <img 
            className="aspect-video object-cover w-full"
            src={`${blok.content.main_image.filename}`}
            width={736}
            height={414}
            alt={blok.content.main_image.alt}
            loading={"lazy"}
         />
         <div className="p-8">
        <div className="flex gap-4 justify-between text-lg font-bold">
          <h3>{blok.content.name}</h3>
          <p>
            {Number(blok.content.price).toLocaleString("en-US", {
              style: "currency",
              currency: "TWD",
              minimumFractionDigits: 0,
            })}
          </p>
        </div>
        <p className="text-gray-700 uppercase font-bold mt-2 text-sm tracking-wide">
          {blok.content.location}, Taiwan
        </p>
        <Link
          className="font-bold text-base mt-8 block underline"
          href={`/${blok.full_slug}`}
        >
          View Tour
        </Link>
      </div>
    </div>
}