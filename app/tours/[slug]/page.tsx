import { getStoryblokApi, StoryblokStory } from "@storyblok/react/rsc";


// getStoryblokApi its use to fetch the stories from storyblok
// This is the URL that is use to fetch the tour detail so thats why we need to use cdn/stories to make the actual URL
// if we use client.get and if we use getStory fn the we can just call it like tours/slug 
// https://api.storyblok.com/v2/cdn/stories/tours/santorini-sunset-tour?token=Do6doVwCrbDOCfMuYiUbWAtt&version=draft


// Mental modal
/*
    Storyblok CMS content
            ↓
    fetchTour(slug)
            ↓
    StoryblokStory
            ↓
    Your React components render the page
*/


const fetchTour = async (slug: string)=>{
    const client = getStoryblokApi()
    // getStory is use for single story
    const res = await client.getStory(`tours/${slug}`,{
        version:"draft"
    })

    return res.data.story
}

export default async function Tour(props:any) {
    const { slug } = await props.params
    const story = await fetchTour(slug)
    return (    
        <StoryblokStory story={story}/>
    );
}