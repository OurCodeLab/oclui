import React from "react";
import { AudioPlayer } from "../components/AudioPlayer/AudioPlayer";
import "../components/AudioPlayer/AudioPlayer.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const AudioPlayerPage: React.FC = () => (
  <ShowcaseLayout
    title="AudioPlayer Component"
    description="A modern audio player for playing sound files."
    code={`<AudioPlayer src=\"/audio/sample.mp3\" />`}
  >
    <AudioPlayer src="/audio/sample.mp3" />
  </ShowcaseLayout>
);

export default AudioPlayerPage;
