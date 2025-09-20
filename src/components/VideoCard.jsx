export default function VideoCard({ video }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4">
      <h2 className="font-semibold mb-3">{video.title}</h2>
      <iframe
        src={video.url}
        className="w-full h-64 rounded-lg"
        frameBorder="0"
        allow="autoplay; fullscreen"
        allowFullScreen
        title={video.title}
      ></iframe>
    </div>
  )
}