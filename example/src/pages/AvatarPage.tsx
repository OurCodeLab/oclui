import React from "react";
import { Avatar } from "../components/Avatar/Avatar";
import "../components/Avatar/Avatar.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const AvatarPage: React.FC = () => (
  <ShowcaseLayout
    title="Avatar Component"
    description="A circular user avatar image with modern border and hover effect."
    code={`<Avatar src="https://randomuser.me/api/portraits/men/32.jpg" alt="User Avatar" size={64} />`}
  >
    <Avatar src="https://randomuser.me/api/portraits/men/32.jpg" alt="User Avatar" size={64} />
  </ShowcaseLayout>
);

export default AvatarPage;
