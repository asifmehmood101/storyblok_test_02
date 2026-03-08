import FeaturedTour from "@/app/component/FeaturedTour";
import { getStoryblokApi, StoryblokStory } from "@storyblok/react/rsc";

const fetchTours = async ()=>{
    const client = getStoryblokApi()
    const res = await client.getStory("tours",{
        version:"draft"
    })

    return res.data.story
}

    const fetchAllTours = async()=>{
        const client = getStoryblokApi()
        // to fetch the any story with specific content type we can use getStories and pass the content type in the parameter
        const res = await client.getStories({
            content_type:"tour",
            version:"draft"
        })
        return res.data.stories
    }

export default async function Tours() {
    const story = await fetchTours()
    const allTours = await fetchAllTours()

    console.log(allTours)

  return (
    <div>
    
    <StoryblokStory story={story}/>
     <div className="grid md:grid-cols-2 gap-8 container mx-auto px-4 w-full py-16">
        {allTours.map((tour:any)=>{
            return <FeaturedTour blok={tour} key={tour.content._uid} />
        })}
     </div>
    </div>
  );
}