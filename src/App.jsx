import { useState } from "react"
import VideoCard from "./components/VideoCard"

export default function App() {
  const [videos, setVideos] = useState([
    { id: 1, title: "Video Exclusivo #1", url: "https://player.vimeo.com/video/123456" },
    { id: 2, title: "Video Exclusivo #2", url: "https://player.vimeo.com/video/654321" }
  ])

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">🎥 Raissa Privé</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {videos.map(video => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}