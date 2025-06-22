import React from "react";
import { VideoPlayer } from "../components/VideoPlayer/VideoPlayer";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const VideoPlayerPage: React.FC = () => (
  <ShowcaseLayout
    title="VideoPlayer Component"
    description="A video player for playing video files."
    code={`<VideoPlayer src="/video/sample.mp4" />`}
  >
    <VideoPlayer src="/video/sample.mp4" />
  </ShowcaseLayout>
);

export default VideoPlayerPage;
