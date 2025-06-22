import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { MainNav } from "./layout/MainNav";
import AccordionPage from './pages/AccordionPage';
import AlertPage from './pages/AlertPage';
import AudioPlayerPage from './pages/AudioPlayerPage';
import AvatarPage from './pages/AvatarPage';
import BackToTopButtonPage from './pages/BackToTopButtonPage';
import BadgePage from './pages/BadgePage';
import BreadcrumbPage from './pages/BreadcrumbPage';
import ButtonPage from './pages/ButtonPage';
import CardPage from './pages/CardPage';
import CarouselPage from './pages/CarouselPage';
import CheckboxPage from './pages/CheckboxPage';
import ChipPage from './pages/ChipPage';
import CodeSnippetPage from './pages/CodeSnippetPage';
import CollapsePage from './pages/CollapsePage';
import ColorPickerPage from './pages/ColorPickerPage';
import ContextMenuPage from './pages/ContextMenuPage';
import DataTablePage from './pages/DataTablePage';
import DatePickerPage from './pages/DatePickerPage';
import DrawerPage from './pages/DrawerPage';
import DropdownPage from './pages/DropdownPage';
import FileUploadPage from './pages/FileUploadPage';
import FloatingActionButtonPage from './pages/FloatingActionButtonPage';
import FormPage from './pages/FormPage';
import ImageCropperPage from './pages/ImageCropperPage';
import ImageGalleryPage from './pages/ImageGalleryPage';
import InfiniteScrollPage from './pages/InfiniteScrollPage';
import InputPage from './pages/InputPage';
import ListGroupPage from './pages/ListGroupPage';
import LottieAnimationPage from './pages/LottieAnimationPage';
import MarkdownEditorPage from './pages/MarkdownEditorPage';
import ModalPage from './pages/ModalPage';
import NavbarPage from './pages/NavbarPage';
import NotificationPage from './pages/NotificationPage';
import PaginationPage from './pages/PaginationPage';
import PasswordStrengthMeterPage from './pages/PasswordStrengthMeterPage';
import PopoverPage from './pages/PopoverPage';
import ProgressBarPage from './pages/ProgressBarPage';
import QRCodePage from './pages/QRCodePage';
import RadioPage from './pages/RadioPage';
import RatingPage from './pages/RatingPage';
import ResponsiveGridPage from './pages/ResponsiveGridPage';
import RichTextEditorPage from './pages/RichTextEditorPage';
import SearchBarPage from './pages/SearchBarPage';
import SelectPage from './pages/SelectPage';
import SignaturePadPage from './pages/SignaturePadPage';
import SkeletonLoaderPage from './pages/SkeletonLoaderPage';
import SliderPage from './pages/SliderPage';
import SpinnerPage from './pages/SpinnerPage';
import StepsPage from './pages/StepsPage';
import SwitchPage from './pages/SwitchPage';
import TablePage from './pages/TablePage';
import TabsPage from './pages/TabsPage';
import TagPage from './pages/TagPage';
import TextareaPage from './pages/TextareaPage';
import TimePickerPage from './pages/TimePickerPage';
import TimelinePage from './pages/TimelinePage';
import ToastPage from './pages/ToastPage';
import TooltipPage from './pages/TooltipPage';
import TreeViewPage from './pages/TreeViewPage';
import VideoPlayerPage from './pages/VideoPlayerPage';
import WizardPage from './pages/WizardPage';
import "./styles/layout.css";

const NotFound = () => <div style={{ padding: 32 }}>Page not found.</div>;

function App() {
  return (
    <Router>
      <div className="oclui-app-layout">
        <MainNav />
        <main className="oclui-main-content">
          <Routes>
            <Route path="/accordion" element={<AccordionPage />} />
            <Route path="/alert" element={<AlertPage />} />
            <Route path="/audio-player" element={<AudioPlayerPage />} />
            <Route path="/avatar" element={<AvatarPage />} />
            <Route path="/back-to-top" element={<BackToTopButtonPage />} />
            <Route path="/badge" element={<BadgePage />} />
            <Route path="/breadcrumb" element={<BreadcrumbPage />} />
            <Route path="/button" element={<ButtonPage />} />
            <Route path="/card" element={<CardPage />} />
            <Route path="/carousel" element={<CarouselPage />} />
            <Route path="/checkbox" element={<CheckboxPage />} />
            <Route path="/chip" element={<ChipPage />} />
            <Route path="/code-snippet" element={<CodeSnippetPage />} />
            <Route path="/collapse" element={<CollapsePage />} />
            <Route path="/color-picker" element={<ColorPickerPage />} />
            <Route path="/context-menu" element={<ContextMenuPage />} />
            <Route path="/data-table" element={<DataTablePage />} />
            <Route path="/date-picker" element={<DatePickerPage />} />
            <Route path="/drawer" element={<DrawerPage />} />
            <Route path="/dropdown" element={<DropdownPage />} />
            <Route path="/file-upload" element={<FileUploadPage />} />
            <Route path="/fab" element={<FloatingActionButtonPage />} />
            <Route path="/form" element={<FormPage />} />
            <Route path="/image-cropper" element={<ImageCropperPage />} />
            <Route path="/image-gallery" element={<ImageGalleryPage />} />
            <Route path="/infinite-scroll" element={<InfiniteScrollPage />} />
            <Route path="/input" element={<InputPage />} />
            <Route path="/list-group" element={<ListGroupPage />} />
            <Route path="/lottie" element={<LottieAnimationPage />} />
            <Route path="/markdown-editor" element={<MarkdownEditorPage />} />
            <Route path="/modal" element={<ModalPage />} />
            <Route path="/navbar" element={<NavbarPage />} />
            <Route path="/notification" element={<NotificationPage />} />
            <Route path="/pagination" element={<PaginationPage />} />
            <Route path="/password-strength" element={<PasswordStrengthMeterPage />} />
            <Route path="/popover" element={<PopoverPage />} />
            <Route path="/progress-bar" element={<ProgressBarPage />} />
            <Route path="/qrcode" element={<QRCodePage />} />
            <Route path="/radio" element={<RadioPage />} />
            <Route path="/rating" element={<RatingPage />} />
            <Route path="/responsive-grid" element={<ResponsiveGridPage />} />
            <Route path="/rich-text-editor" element={<RichTextEditorPage />} />
            <Route path="/search-bar" element={<SearchBarPage />} />
            <Route path="/select" element={<SelectPage />} />
            <Route path="/signature-pad" element={<SignaturePadPage />} />
            <Route path="/skeleton-loader" element={<SkeletonLoaderPage />} />
            <Route path="/slider" element={<SliderPage />} />
            <Route path="/spinner" element={<SpinnerPage />} />
            <Route path="/steps" element={<StepsPage />} />
            <Route path="/switch" element={<SwitchPage />} />
            <Route path="/table" element={<TablePage />} />
            <Route path="/tabs" element={<TabsPage />} />
            <Route path="/tag" element={<TagPage />} />
            <Route path="/textarea" element={<TextareaPage />} />
            <Route path="/time-picker" element={<TimePickerPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/toast" element={<ToastPage />} />
            <Route path="/tooltip" element={<TooltipPage />} />
            <Route path="/tree-view" element={<TreeViewPage />} />
            <Route path="/video-player" element={<VideoPlayerPage />} />
            <Route path="/wizard" element={<WizardPage />} />
            {/* ...add more routes as you add pages */}
            <Route path="/" element={<Navigate to="/avatar" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
