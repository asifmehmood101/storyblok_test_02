// To render the block we need to use StoryblokServerComponet as we are using them from rsc 
// Why using form rsc 

import { StoryblokServerComponent } from "@storyblok/react/rsc"

/*
Why Storyblok has /rsc

    Storyblok provides two different builds of its React SDK:

Import	Used For
@storyblok/react	Client-side React
@storyblok/react/rsc	React Server Components (Next.js App Router)

The /rsc version is optimized so it works inside server components without sending unnecessary JS to the browser.

*/
export default function Page(props:any){

    return <main>
        {props.blok.body.map((bk:any)=>{
            return <StoryblokServerComponent blok={bk} key={bk._uid} />
        })}
    </main>
}