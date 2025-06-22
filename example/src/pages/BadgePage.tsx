import React from "react";
import { Badge } from "../components/Badge/Badge";
import "../components/Badge/Badge.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const BadgePage: React.FC = () => (
  <ShowcaseLayout
    title="Badge Component"
    description="A small badge for status or count display."
    code={`<Badge>Default</Badge>\n<Badge className='oclui-badge-primary'>Primary</Badge>\n<Badge className='oclui-badge-success'>Success</Badge>\n<Badge className='oclui-badge-warning'>Warning</Badge>\n<Badge className='oclui-badge-danger'>Danger</Badge>`}
  >
    <div style={{ display: 'flex', gap: 16 }}>
      <Badge>Default</Badge>
      <Badge className="oclui-badge-primary">Primary</Badge>
      <Badge className="oclui-badge-success">Success</Badge>
      <Badge className="oclui-badge-warning">Warning</Badge>
      <Badge className="oclui-badge-danger">Danger</Badge>
    </div>
  </ShowcaseLayout>
);

export default BadgePage;
