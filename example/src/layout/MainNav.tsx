import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/layout.css";

const navLinks = [
  { to: "/accordion", label: "Accordion" },
  { to: "/alert", label: "Alert" },
  { to: "/audio-player", label: "AudioPlayer" },
  { to: "/avatar", label: "Avatar" },
  { to: "/back-to-top", label: "BackToTopButton" },
  { to: "/badge", label: "Badge" },
  { to: "/breadcrumb", label: "Breadcrumb" },
  { to: "/button", label: "Button" },
  { to: "/card", label: "Card" },
  { to: "/carousel", label: "Carousel" },
  { to: "/checkbox", label: "Checkbox" },
  { to: "/chip", label: "Chip" },
  { to: "/code-snippet", label: "CodeSnippet" },
  { to: "/collapse", label: "Collapse" },
  { to: "/color-picker", label: "ColorPicker" },
  { to: "/context-menu", label: "ContextMenu" },
  { to: "/data-table", label: "DataTable" },
  { to: "/date-picker", label: "DatePicker" },
  { to: "/drawer", label: "Drawer" },
  { to: "/dropdown", label: "Dropdown" },
  { to: "/file-upload", label: "FileUpload" },
  { to: "/fab", label: "FloatingActionButton" },
  { to: "/form", label: "Form" },
  { to: "/image-cropper", label: "ImageCropper" },
  { to: "/image-gallery", label: "ImageGallery" },
  { to: "/infinite-scroll", label: "InfiniteScroll" },
  { to: "/input", label: "Input" },
  { to: "/list-group", label: "ListGroup" },
  { to: "/lottie", label: "LottieAnimation" },
  { to: "/markdown-editor", label: "MarkdownEditor" },
  { to: "/modal", label: "Modal" },
  { to: "/navbar", label: "Navbar" },
  { to: "/notification", label: "Notification" },
  { to: "/pagination", label: "Pagination" },
  { to: "/password-strength", label: "PasswordStrengthMeter" },
  { to: "/popover", label: "Popover" },
  { to: "/progress-bar", label: "ProgressBar" },
  { to: "/qrcode", label: "QRCode" },
  { to: "/radio", label: "Radio" },
  { to: "/rating", label: "Rating" },
  { to: "/responsive-grid", label: "ResponsiveGrid" },
  { to: "/rich-text-editor", label: "RichTextEditor" },
  { to: "/search-bar", label: "SearchBar" },
  { to: "/select", label: "Select" },
  { to: "/signature-pad", label: "SignaturePad" },
  { to: "/skeleton-loader", label: "SkeletonLoader" },
  { to: "/slider", label: "Slider" },
  { to: "/spinner", label: "Spinner" },
  { to: "/steps", label: "Steps" },
  { to: "/switch", label: "Switch" },
  { to: "/table", label: "Table" },
  { to: "/tabs", label: "Tabs" },
  { to: "/tag", label: "Tag" },
  { to: "/textarea", label: "Textarea" },
  { to: "/time-picker", label: "TimePicker" },
  { to: "/timeline", label: "Timeline" },
  { to: "/toast", label: "Toast" },
  { to: "/tooltip", label: "Tooltip" },
  { to: "/tree-view", label: "TreeView" },
  { to: "/video-player", label: "VideoPlayer" },
  { to: "/wizard", label: "Wizard" }
];

export const MainNav: React.FC = () => (
  <aside className="oclui-sidebar" style={{ overflowY: 'auto', maxHeight: '100vh' }}>
    <h1 style={{ color: "#ffb86c", fontWeight: 800, fontSize: 24, marginBottom: 32 }}>oclui Demo</h1>
    <nav>
      <ul>
        {navLinks.map(link => (
          <li key={link.to}>
            <NavLink to={link.to} className={({ isActive }) => isActive ? "active" : undefined}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  </aside>
);
