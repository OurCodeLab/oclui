import React from "react";
import { FileUpload } from "../components/FileUpload/FileUpload";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const FileUploadPage: React.FC = () => (
  <ShowcaseLayout
    title="FileUpload Component"
    description="A file upload input for uploading files."
    code={`<FileUpload />`}
  >
    <FileUpload onChange={() => {}} />
  </ShowcaseLayout>
);

export default FileUploadPage;
