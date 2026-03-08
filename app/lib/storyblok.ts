// important: RSC is important because we are dealing with react server component
import Feature from "@/app/component/Feature"
import { Grid } from "@/app/component/Grid"
import { Hero } from "@/app/component/Hero"
import Page from "@/app/component/Page"
import RecommendedTour from "@/app/component/RecommendedTour"
import Testimonial from "@/app/component/Testimonial"
import Tour from "@/app/component/Tour"
import { apiPlugin, storyblokInit } from "@storyblok/react/rsc"


// apiPlugin 
/*
what does it do?
its enable your app to talk to the storyblok content delivery api 

in simple terms 
its the piece that lets you fetch content(stories,components,data) from stroyblok

what you get
- Function like getStoryblokApi()
- Ability to request content (stories, links)
- Handle api call behind the scene 

*/

// storyblokInit
/*

what it does:
    its intializes storyblok in your app
    in simple terms 
    its where you configure everthing

    like access token , your plugin and custom components

*/

// const noStoreFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
//   return fetch(input, {
//     ...init,
//     cache: "no-store",
//   });
// };

export const getStoryblokApi = storyblokInit({
    accessToken:process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN,
    use:[apiPlugin],
    components:{
        tour: Tour,
        page:Page,
        hero:Hero,
        grid:Grid,
        feature:Feature,
        testimonial:Testimonial,
        recommened_tours:RecommendedTour
    },
   
})