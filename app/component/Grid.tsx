import { StoryblokServerComponent } from "@storyblok/react/rsc"
export function Grid ({blok}:any){
    return <section className="bg-blue-100 py-16">
        <div className="container mx-auto w-full px-4">
        <h1>{blok.name}</h1>
         <div className="grid md:grid-flow-col auto-cols-fr mt-12 gap-8">

        {blok.items.map((item:any)=>{
            return <StoryblokServerComponent blok={item} key={item._uid} />
        })}
         </div>
        </div>
    </section>
}