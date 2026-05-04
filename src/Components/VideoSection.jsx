import React, { useState } from 'react'
import videoImg from '../assets/video-img.jpg'
import { Play, X } from 'lucide-react'


const VideoSection = () => {

  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className='px-4 sm:px-20 flex justify-center items-center mt-24 bg-white head-reveal'>
      <div className='relative w-full max-w-7xl'>
        {/* {image container} */}
        <img src={videoImg} alt="BMW Cars" className='w-full sm:h-[450px] h-[350px] rounded-xl object-cover shadow-lg' />


        {/* {Play Buttons} */}

        <button
  onClick={() => setShowVideo(true)}
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
>
  <div className="relative flex items-center justify-center">

    {/* Main Circle */}
    <span className="flex items-center justify-center w-20 h-20 rounded-full bg-white/80 shadow-xl">
      <Play className="w-8 h-8 text-red-500" />
    </span>

    {/* Ripple 1 */}
    <span className="absolute w-20 h-20 rounded-full bg-white/40 animate-ping"></span>

    {/* Ripple 2 */}
    <span className="absolute w-28 h-28 rounded-full bg-white/20 animate-ping delay-200"></span>

  </div>
</button>

        {/* Video Modal */}
        {showVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center px-4">
            <div className="relative w-full max-w-3xl">
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-2 right-2 text-white text-2xl hover:text-red-500"
              >
                <X className='cursor-pointer' />
              </button>
              <div className="aspect-w-16 aspect-h-9 h-[400px] w-full">
                <iframe
                  src="https://www.youtube.com/embed/tgbNymZ7vqY"
                  title="Demo Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        )}
          </div>
    </section>
  )
}

export default VideoSection
