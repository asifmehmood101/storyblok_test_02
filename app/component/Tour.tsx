
import Image from "next/image"
export default function Tour ({blok}:any){
    return <div className="container mx-auto px-4 w-full pt-32 pb-16">
            <h1 className="text-3xl md:text-5xl font-bold">{blok.name}</h1>
            <Image
                className="mt-12"
                src={blok.main_image.filename}
                alt={blok.main_image.alt}
                width={400}
                height={400}
                // sizes="(max-width: 1538px) 100vw, 1504px"
                // priority={true}
            />
       <p className="mt-12 text-lg md:text-2xl md:leading-relaxed">{blok.introduction}</p>
    </div>
}