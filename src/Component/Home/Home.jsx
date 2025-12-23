import React from 'react'

function Home() {
  return (
    <>
    <section
  className='container mx-auto h-screen flex items-center'
  style={{
    backgroundImage: "URL('https://thewondernepal.com/media/posts/bot_1.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className='px-4 sm:px-8 md:px-20 lg:px-40 xl:px-80'>
    <h1 className='text-center text-3xl sm:text-4xl font-bold text-amber-600'>About pahiran</h1>
    <p className='mt-4 text-amber-500 text-sm sm:text-base'>
      Pahiran is a clothing platform inspired by Nepali culture and modern fashion.
      The word “Pahiran” means clothing or attire, representing what people wear to express their identity, tradition, and lifestyle.
    </p>
  </div>
</section>

    </>
  )
}

export default Home