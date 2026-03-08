import { getStoryblokApi, StoryblokStory } from "@storyblok/react/rsc";


const fetchHome = async ()=>{
    const client = getStoryblokApi()
    const res = await client.getStory("home",{
        version:"draft",
        resolve_relations:["recommened_tours.tours"]
    })

    return res.data.story
}


export default async function Home() {
    const story = await fetchHome()
  return (
    <StoryblokStory story={story}/>
  );
}